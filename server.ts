import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import fs from 'fs';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '18mb' }));

function getAiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function parseGeminiError(err: unknown): { status: number; message: string; code: string } {
  const raw = err instanceof Error ? err.message : String(err);
  const lower = raw.toLowerCase();
  if (lower.includes('429') || lower.includes('resource_exhausted') || lower.includes('quota')) {
    return {
      status: 429,
      code: 'RESOURCE_EXHAUSTED',
      message:
        'This model requires a billing-enabled Gemini API key or has reached its quota. Please select a paid API key in Settings > Secrets, or switch to a free-tier model like Gemini 4 Hydrogen.',
    };
  }
  if (lower.includes('403') || lower.includes('permission_denied') || lower.includes('api_key_invalid') || lower.includes('400')) {
    return {
      status: 403,
      code: 'PERMISSION_DENIED',
      message:
        'Gemini API access was rejected. Please verify your GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (lower.includes('404') || lower.includes('not_found')) {
    return {
      status: 404,
      code: 'NOT_FOUND',
      message: 'The requested Gemini model endpoint was not found.',
    };
  }
  return {
    status: 500,
    code: 'INTERNAL_ERROR',
    message: raw || 'An unexpected Gemini API error occurred.',
  };
}

// Config endpoint (never exposes private keys)
app.get('/api/config', (_req: Request, res: Response) => {
  const supportEmail = (process.env.SUPPORT_EMAIL || '').trim();
  res.json({
    supportEmailConfigured: Boolean(supportEmail),
    supportEmail: supportEmail || null,
  });
});

// Authoritative server-side score calculation for games & quizzes
app.post('/api/gamification/score', (req: Request, res: Response) => {
  const body = req.body as {
    activityType?: string;
    difficulty?: string;
    correctCount?: number;
    totalQuestions?: number;
    alreadyCompleted?: boolean;
  };

  const validTypes = ['guess_variety', 'true_false', 'multiple_choice', 'match_variety', 'who_am_i'];
  const validDiffs = ['easy', 'medium', 'hard'];

  if (
    !body ||
    typeof body.activityType !== 'string' ||
    !validTypes.includes(body.activityType) ||
    typeof body.difficulty !== 'string' ||
    !validDiffs.includes(body.difficulty)
  ) {
    res.status(400).json({ error: 'Invalid activity type or difficulty.' });
    return;
  }

  const totalQuestions = Math.max(1, Math.min(20, Math.floor(Number(body.totalQuestions) || 1)));
  const correctCount = Math.max(0, Math.min(totalQuestions, Math.floor(Number(body.correctCount) || 0)));
  const alreadyCompleted = Boolean(body.alreadyCompleted);
  const passed = correctCount >= Math.ceil(totalQuestions / 2);

  const answerPoints = correctCount * 10;
  let completionBonus = 0;

  if (!alreadyCompleted && passed) {
    if (body.activityType === 'multiple_choice') {
      completionBonus = 50;
    } else {
      completionBonus = 20;
    }
  }

  const totalPointsEarned = Math.min(200, answerPoints + completionBonus);

  res.json({
    activityKey: `${body.activityType}:${body.difficulty}`,
    correctCount,
    totalQuestions,
    passed,
    answerPoints,
    completionBonus,
    totalPointsEarned,
    bonusAwarded: completionBonus > 0,
  });
});

// Multi-turn Gemini Chatbot
app.post('/api/gemini/chat', async (req: Request, res: Response) => {
  try {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured on the server. Please add it in Settings > Secrets.',
      });
      return;
    }

    const body = req.body as {
      model?: string;
      role?: string;
      language?: 'en' | 'ar';
      history?: Array<{ role: 'user' | 'model'; text: string }>;
      message?: string;
    };

    const allowedModels = [
      'gemini-4-hydrogen',
      'gemini-3.1-flash-lite',
      'gemini-4-carbon',
      'gemini-4-neon',
    ];
    const model = body.model && allowedModels.includes(body.model) ? body.model : 'gemini-4-hydrogen';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    if (!message || message.length > 2000) {
      res.status(400).json({ error: 'Please provide a message between 1 and 2000 characters.' });
      return;
    }

    const langInstruction =
      body.language === 'ar'
        ? 'Respond primarily in clear, student-friendly Arabic unless the user writes in English.'
        : 'Respond primarily in clear, student-friendly English unless the user writes in Arabic.';

    const roleInstructions: Record<string, string> = {
      guide:
        'You are the Mango World Educational Guide created for Grade 9 students at the Egyptian Japanese School in Ismailia. Help users explore Ismailia mango heritage, varieties (Naomi, Keitt, Crimson, Kent, Tommy Atkins, Palmer, Heidi, and Egyptian varieties like Owais, Sokary, Zebda, Hindi, Fons, Mabrouka), mango history, and 2026 Ismailia statistics (143,000 feddans in 2026 vs 120,000 in 2025). Do not invent unverified weights or medical cure claims.',
      historian:
        'You are the Mango World Historical & Ismailia Heritage Tutor. Explain the verified milestones of mango cultivation from India (~4,000 years ago) through Southeast Asia, East Africa, Brazil, Barbados, Jamaica, Florida, and Egypt (1825–1832 under Muhammad Ali Pasha, noting historical references differ on the exact year). Keep answers concise and accurate.',
      nutrition:
        'You are the Mango World Nutrition & Agriculture Advisor. Explain mango nutritional facts (Vitamin C, Vitamin A/beta-carotene, dietary fiber, water content, balanced diet role) without making exaggerated medical claims or disease-cure claims.',
    };

    const systemInstruction = `${roleInstructions[body.role || 'guide'] || roleInstructions.guide} ${langInstruction}`;

    const safeHistory = Array.isArray(body.history)
      ? body.history.slice(-14).map((turn) => ({
          role: turn.role === 'model' ? 'model' : 'user',
          parts: [{ text: String(turn.text || '').slice(0, 2000) }],
        }))
      : [];

    const config: Record<string, unknown> = {
      systemInstruction,
    };

    if (model === 'gemini-4-carbon' || model === 'gemini-4-neon') {
      config.thinkingConfig = { thinkingLevel: ThinkingLevel.MEDIUM };
    } else if (model === 'gemini-4-hydrogen') {
      config.thinkingConfig = { thinkingLevel: ThinkingLevel.LOW };
    }

    const chat = ai.chats.create({
      model,
      history: safeHistory,
      config,
    });

    const response = await chat.sendMessage({ message });
    res.json({
      reply: response.text || '',
      model,
    });
  } catch (err) {
    const parsed = parseGeminiError(err);
    res.status(parsed.status).json({ error: parsed.message, code: parsed.code });
  }
});

// Create & Edit Mango Images using gemini-nano-banana-2.1
app.post('/api/gemini/image', async (req: Request, res: Response) => {
  try {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured on the server. Please add it in Settings > Secrets.',
      });
      return;
    }

    const body = req.body as {
      prompt?: string;
      aspectRatio?: string;
      imageSize?: string;
      imageBase64?: string;
      mimeType?: string;
    };

    const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
    if (!prompt || prompt.length > 1000) {
      res.status(400).json({ error: 'Please provide an image prompt (1–1000 characters).' });
      return;
    }

    const allowedRatios = ['1:1', '3:4', '4:3', '9:16', '16:9'];
    const aspectRatio = body.aspectRatio && allowedRatios.includes(body.aspectRatio) ? body.aspectRatio : '1:1';
    const allowedSizes = ['1K', '2K', '4K'];
    const imageSize = body.imageSize && allowedSizes.includes(body.imageSize) ? body.imageSize : '1K';

    const parts: Array<Record<string, unknown>> = [];
    if (body.imageBase64 && typeof body.imageBase64 === 'string') {
      parts.push({
        inlineData: {
          data: body.imageBase64,
          mimeType: body.mimeType || 'image/png',
        },
      });
    }
    parts.push({ text: prompt });

    const response = await ai.models.generateContent({
      model: 'gemini-nano-banana-2.1',
      contents: { parts },
      config: {
        imageConfig: {
          aspectRatio,
          imageSize,
        },
      },
    });

    let imageUrl: string | null = null;
    let textNote = '';

    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
      if (part.inlineData?.data) {
        const mime = part.inlineData.mimeType ?? 'image/png';
        imageUrl = `data:${mime};base64,${part.inlineData.data}`;
      } else if (part.text) {
        textNote += part.text;
      }
    }

    if (!imageUrl) {
      res.status(502).json({ error: 'The image model did not return an image. Try refining your prompt.' });
      return;
    }

    res.json({ imageUrl, note: textNote });
  } catch (err) {
    const parsed = parseGeminiError(err);
    res.status(parsed.status).json({ error: parsed.message, code: parsed.code });
  }
});

// Animate Image into Video using gemini-omni-1.2-flash via Interactions API
app.post('/api/gemini/video', async (req: Request, res: Response) => {
  try {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured on the server. Please add it in Settings > Secrets.',
      });
      return;
    }

    const body = req.body as {
      prompt?: string;
      aspectRatio?: string;
      imageBase64?: string;
      mimeType?: string;
    };

    const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
    const imageBase64 = typeof body.imageBase64 === 'string' ? body.imageBase64 : '';
    if (!imageBase64) {
      res.status(400).json({ error: 'Please upload a photo to animate into video.' });
      return;
    }
    if (!prompt || prompt.length > 800) {
      res.status(400).json({ error: 'Please describe the desired motion (1–800 characters).' });
      return;
    }

    const aspectRatio = body.aspectRatio === '9:16' ? '9:16' : '16:9';

    const interaction = await ai.interactions.create(
      {
        model: 'gemini-omni-1.2-flash',
        input: [
          {
            type: 'image',
            mime_type: body.mimeType || 'image/png',
            data: imageBase64,
          },
          {
            type: 'text',
            text: prompt,
          },
        ],
        background: false,
        store: false,
        stream: false,
        response_format: {
          type: 'video',
          aspect_ratio: aspectRatio,
          duration: '6s',
          resolution: '720p',
        },
      },
      { timeout: 300000 }
    );

    const videoPart = interaction.output_video;
    if (!videoPart || (!videoPart.data && !videoPart.uri)) {
      res.status(502).json({ error: 'Video generation completed without a video output.' });
      return;
    }

    const mime = videoPart.mime_type || 'video/mp4';
    const videoUrl = videoPart.data
      ? `data:${mime};base64,${videoPart.data}`
      : videoPart.uri;

    res.json({ videoUrl, aspectRatio });
  } catch (err) {
    const parsed = parseGeminiError(err);
    res.status(parsed.status).json({ error: parsed.message, code: parsed.code });
  }
});

// Technical Support via Gmail API (uses client-side OAuth Bearer token with user confirmation)
app.post('/api/support/send-gmail', async (req: Request, res: Response) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({
        error:
          'Google sign-in with Gmail send permission is required to send support messages via Gmail.',
      });
      return;
    }

    const body = req.body as {
      fullName?: string;
      email?: string;
      recipientEmail?: string;
      subject?: string;
      message?: string;
    };

    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const configuredRecipient = (process.env.SUPPORT_EMAIL || '').trim();
    const recipientEmail =
      configuredRecipient || (typeof body.recipientEmail === 'string' ? body.recipientEmail.trim() : '');
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!fullName || fullName.length > 120) {
      res.status(400).json({ error: 'Valid full name is required.' });
      return;
    }
    if (!emailRegex.test(email)) {
      res.status(400).json({ error: 'Valid sender email address is required.' });
      return;
    }
    if (!emailRegex.test(recipientEmail)) {
      res.status(400).json({
        error:
          'No configured technical support recipient email is set. Please provide a valid recipient email or configure SUPPORT_EMAIL on the server.',
      });
      return;
    }
    if (!subject || subject.length > 180) {
      res.status(400).json({ error: 'Valid subject is required.' });
      return;
    }
    if (!message || message.length > 3000) {
      res.status(400).json({ error: 'Valid message (1–3000 chars) is required.' });
      return;
    }

    const sanitizeHeader = (val: string) => val.replace(/[\r\n]+/g, ' ').trim();
    const safeSubject = sanitizeHeader(`[Mango World Support] ${subject}`);
    const safeReplyTo = sanitizeHeader(email);
    const safeTo = sanitizeHeader(recipientEmail);

    const rawMime = [
      `To: ${safeTo}`,
      `Reply-To: ${safeReplyTo}`,
      `Subject: =?UTF-8?B?${Buffer.from(safeSubject, 'utf8').toString('base64')}?=`,
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset="UTF-8"',
      'Content-Transfer-Encoding: base64',
      '',
      Buffer.from(
        `Mango World – Technical Support Inquiry\n\nFrom: ${fullName} <${email}>\nSubject: ${subject}\n\nMessage:\n${message}\n`,
        'utf8'
      ).toString('base64'),
    ].join('\r\n');

    const encodedMessage = Buffer.from(rawMime, 'utf8')
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');

    const gmailRes = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
      method: 'POST',
      headers: {
        Authorization: authHeader,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ raw: encodedMessage }),
    });

    const gmailData = (await gmailRes.json()) as { id?: string; error?: { message?: string } };
    if (!gmailRes.ok || !gmailData.id) {
      res.status(gmailRes.status || 502).json({
        error:
          gmailData.error?.message ||
          'Gmail API failed to send the message. Please ensure Gmail permissions were granted during Google Sign-In.',
      });
      return;
    }

    res.json({
      sent: true,
      messageId: gmailData.id,
      recipient: safeTo,
    });
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Failed to send support email.',
    });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(process.cwd(), 'dist');

  if (!isProd || !fs.existsSync(distDir)) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Mango World server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
