import React, { useState, useRef, useEffect } from 'react';
import { Send, Image as ImageIcon, Film, MessageSquare, Upload, Download, AlertCircle, Loader2 } from 'lucide-react';
import { type Language } from '../types';

interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

export function AILabSection({ language }: { language: Language }) {
  const isAr = language === 'ar';
  const [activeTool, setActiveTool] = useState<'chat' | 'image' | 'video'>('chat');

  // Chatbot state
  const [chatModel, setChatModel] = useState<
    'gemini-4-hydrogen' | 'gemini-3.1-flash-lite' | 'gemini-4-carbon' | 'gemini-4-neon'
  >('gemini-4-hydrogen');
  const [chatRole, setChatRole] = useState<'guide' | 'historian' | 'nutrition'>('guide');
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<ChatTurn[]>([
    {
      role: 'model',
      text: isAr
        ? 'مرحبًا! أنا مساعد MANKAY🥭MANGO الذكي. اسألني عن أصناف مانجو الإسماعيلية، تاريخ المانجو، إحصائيات 2026، أو فوائدها الغذائية.'
        : 'Hello! I am the MANKAY🥭MANGO AI Assistant. Ask me about Ismailia mango varieties, mango history, 2026 cultivation statistics, or nutritional facts.',
    },
  ]);
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const threadEndRef = useRef<HTMLDivElement>(null);

  // Image Studio state
  const [imgPrompt, setImgPrompt] = useState('');
  const [imgAspectRatio, setImgAspectRatio] = useState<'1:1' | '4:3' | '16:9' | '3:4' | '9:16'>('4:3');
  const [imgSourceBase64, setImgSourceBase64] = useState<string | null>(null);
  const [imgSourceMime, setImgSourceMime] = useState<string>('image/png');
  const [imgSourcePreview, setImgSourcePreview] = useState<string | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [imgLoading, setImgLoading] = useState(false);
  const [imgError, setImgError] = useState<string | null>(null);

  // Video Animator state
  const [vidPrompt, setVidPrompt] = useState('');
  const [vidAspectRatio, setVidAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [vidSourceBase64, setVidSourceBase64] = useState<string | null>(null);
  const [vidSourceMime, setVidSourceMime] = useState<string>('image/png');
  const [vidSourcePreview, setVidSourcePreview] = useState<string | null>(null);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  const [vidLoading, setVidLoading] = useState(false);
  const [vidError, setVidError] = useState<string | null>(null);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed || chatLoading) return;

    const prevHistory = [...chatHistory];
    setChatHistory((prev) => [...prev, { role: 'user', text: trimmed }]);
    setChatInput('');
    setChatError(null);
    setChatLoading(true);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: chatModel,
          role: chatRole,
          language,
          history: prevHistory,
          message: trimmed,
        }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        throw new Error(data.error || 'Failed to get response.');
      }
      setChatHistory((prev) => [...prev, { role: 'model', text: data.reply! }]);
    } catch (err) {
      setChatError(err instanceof Error ? err.message : 'Chat error.');
    } finally {
      setChatLoading(false);
    }
  };

  const readFileAsBase64 = (
    file: File,
    onDone: (base64: string, mime: string, previewUrl: string) => void
  ) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const commaIdx = result.indexOf(',');
      if (commaIdx !== -1) {
        onDone(result.slice(commaIdx + 1), file.type || 'image/png', result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imgPrompt.trim() || imgLoading) return;
    setImgLoading(true);
    setImgError(null);
    try {
      const res = await fetch('/api/gemini/image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: imgPrompt.trim(),
          aspectRatio: imgAspectRatio,
          imageSize: '1K',
          imageBase64: imgSourceBase64 || undefined,
          mimeType: imgSourceMime,
        }),
      });
      const data = (await res.json()) as { imageUrl?: string; error?: string };
      if (!res.ok || !data.imageUrl) {
        throw new Error(data.error || 'Image generation failed.');
      }
      setGeneratedImageUrl(data.imageUrl);
    } catch (err) {
      setImgError(err instanceof Error ? err.message : 'Image error.');
    } finally {
      setImgLoading(false);
    }
  };

  const handleGenerateVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vidSourceBase64 || !vidPrompt.trim() || vidLoading) return;
    setVidLoading(true);
    setVidError(null);
    try {
      const res = await fetch('/api/gemini/video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: vidPrompt.trim(),
          aspectRatio: vidAspectRatio,
          imageBase64: vidSourceBase64,
          mimeType: vidSourceMime,
        }),
      });
      const data = (await res.json()) as { videoUrl?: string; error?: string };
      if (!res.ok || !data.videoUrl) {
        throw new Error(data.error || 'Video animation failed.');
      }
      setGeneratedVideoUrl(data.videoUrl);
    } catch (err) {
      setVidError(err instanceof Error ? err.message : 'Video error.');
    } finally {
      setVidLoading(false);
    }
  };

  return (
    <div className="bg-white border border-[#28543A]/12 rounded-3xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#28543A]/10 pb-5">
        <div>
          <h2 className="font-display font-bold text-2xl text-[#28543A]">
            {isAr ? 'مختبر الذكاء الاصطناعي لـ MANKAY🥭MANGO' : 'MANKAY🥭MANGO AI Creative & Learning Lab'}
          </h2>
          <p className="text-sm text-[#28543A]/75 mt-1">
            {isAr
              ? 'تحدث مع المساعد التعليمي، أو صمّم وعدّل صور المانجو، أو حوّل صور المانجو إلى فيديو متحرك.'
              : 'Chat with the MANKAY🥭MANGO tutor, create or edit mango artwork, or animate uploaded orchard photos into video.'}
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 self-start">
          <button
            type="button"
            onClick={() => setActiveTool('chat')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTool === 'chat' ? 'bg-[#28543A] text-white' : 'text-[#28543A]'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{isAr ? 'المساعد الذكي' : 'AI Tutor Chat'}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTool('image')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTool === 'image' ? 'bg-[#28543A] text-white' : 'text-[#28543A]'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>{isAr ? 'توليد وتعديل الصور' : 'Create & Edit Images'}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTool('video')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTool === 'video' ? 'bg-[#28543A] text-white' : 'text-[#28543A]'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            <span>{isAr ? 'تحريك الصور لفيديو' : 'Animate Photo'}</span>
          </button>
        </div>
      </div>

      {/* Tool 1: Multi-turn Gemini Chatbot */}
      {activeTool === 'chat' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#28543A] mb-1">
                {isAr ? 'دور المساعد' : 'Assistant Role'}
              </label>
              <select
                value={chatRole}
                onChange={(e) => setChatRole(e.target.value as 'guide' | 'historian' | 'nutrition')}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A]"
              >
                <option value="guide">
                  {isAr ? 'دليل MANKAY🥭MANGO العام' : 'Ismailia MANKAY🥭MANGO Guide'}
                </option>
                <option value="historian">
                  {isAr ? 'مؤرخ رحلة المانجو' : 'Mango History & Heritage Tutor'}
                </option>
                <option value="nutrition">
                  {isAr ? 'مرشد التغذية والزراعة' : 'Nutrition & Agriculture Advisor'}
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#28543A] mb-1">
                {isAr ? 'نموذج Gemini' : 'Gemini Model'}
              </label>
              <select
                value={chatModel}
                onChange={(e) =>
                  setChatModel(
                    e.target.value as
                      | 'gemini-4-hydrogen'
                      | 'gemini-3.1-flash-lite'
                      | 'gemini-4-carbon'
                      | 'gemini-4-neon'
                  )
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A]"
              >
                <option value="gemini-4-hydrogen">
                  {isAr ? 'Gemini 4 Hydrogen (عام وسريع)' : 'Gemini 4 Hydrogen (General Tasks)'}
                </option>
                <option value="gemini-3.1-flash-lite">
                  {isAr ? 'Gemini 3.1 Flash Lite (استجابة فورية)' : 'Gemini 3.1 Flash Lite (Fast)'}
                </option>
                <option value="gemini-4-neon">
                  {isAr ? 'Gemini 4 Neon (تفاعلي متقدم - مفتاح مدفوع)' : 'Gemini 4 Neon (Complex Interactive)'}
                </option>
                <option value="gemini-4-carbon">
                  {isAr ? 'Gemini 4 Carbon (تفكير عميق - مفتاح مدفوع)' : 'Gemini 4 Carbon (Deep Reasoning)'}
                </option>
              </select>
            </div>
          </div>

          <div className="h-80 overflow-y-auto rounded-2xl bg-[#FFF9E9] border border-[#28543A]/12 p-4 space-y-3">
            {chatHistory.map((turn, idx) => (
              <div
                key={idx}
                className={`flex ${turn.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    turn.role === 'user'
                      ? 'bg-[#28543A] text-white'
                      : 'bg-white border border-[#28543A]/12 text-[#1A2B20]'
                  }`}
                >
                  {turn.text}
                </div>
              </div>
            ))}
            {chatLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#28543A]/12 rounded-2xl px-4 py-3 text-sm text-[#28543A]/70 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{isAr ? 'يفكر...' : 'Thinking...'}</span>
                </div>
              </div>
            )}
            <div ref={threadEndRef} />
          </div>

          {chatError && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{chatError}</span>
            </div>
          )}

          <form onSubmit={handleSendChat} className="flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={
                isAr ? 'اكتب سؤالك عن مانجو الإسماعيلية...' : 'Ask anything about Ismailia mangoes...'
              }
              className="flex-1 px-4 py-3 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A] focus:outline-none focus:border-[#FF9638]"
            />
            <button
              type="submit"
              disabled={chatLoading || !chatInput.trim()}
              className="px-5 py-3 rounded-xl bg-[#28543A] text-white text-sm font-semibold hover:bg-[#1f422d] disabled:opacity-50 inline-flex items-center gap-2 transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>{isAr ? 'إرسال' : 'Send'}</span>
            </button>
          </form>
        </div>
      )}

      {/* Tool 2: Create & Edit Images (gemini-nano-banana-2.1) */}
      {activeTool === 'image' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <form onSubmit={handleGenerateImage} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#28543A] mb-1">
                {isAr ? 'وصف الصورة أو التعديل المطلوب (gemini-nano-banana-2.1)' : 'Image Prompt or Edit Instruction (gemini-nano-banana-2.1)'}
              </label>
              <textarea
                rows={3}
                value={imgPrompt}
                onChange={(e) => setImgPrompt(e.target.value)}
                placeholder={
                  isAr
                    ? 'مثال: سلة مملوءة بمانجو نعومي وكيت في مزرعة مشمسة بالإسماعيلية...'
                    : 'e.g., A sunlit wooden basket of ripe Ismailia Naomi mangoes with fresh green leaves...'
                }
                className="w-full px-4 py-3 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A] focus:outline-none focus:border-[#FF9638]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#28543A] mb-1">
                  {isAr ? 'نسبة الأبعاد' : 'Aspect Ratio'}
                </label>
                <select
                  value={imgAspectRatio}
                  onChange={(e) =>
                    setImgAspectRatio(e.target.value as '1:1' | '4:3' | '16:9' | '3:4' | '9:16')
                  }
                  className="w-full px-3 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A]"
                >
                  <option value="1:1">1:1</option>
                  <option value="4:3">4:3</option>
                  <option value="16:9">16:9</option>
                  <option value="3:4">3:4</option>
                  <option value="9:16">9:16</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#28543A] mb-1">
                  {isAr ? 'صورة للتعديل (اختياري)' : 'Source Image to Edit (Optional)'}
                </label>
                <label className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-dashed border-[#28543A]/30 bg-[#FFF9E9] text-xs font-semibold text-[#28543A] cursor-pointer hover:bg-[#FFC928]/20">
                  <Upload className="w-4 h-4" />
                  <span>{imgSourcePreview ? (isAr ? 'تغيير الصورة' : 'Change') : isAr ? 'رفع صورة' : 'Upload'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        readFileAsBase64(file, (b64, mime, preview) => {
                          setImgSourceBase64(b64);
                          setImgSourceMime(mime);
                          setImgSourcePreview(preview);
                        });
                      }
                    }}
                  />
                </label>
              </div>
            </div>

            {imgSourcePreview && (
              <div className="flex items-center gap-3 p-2 rounded-xl bg-[#FFF9E9]">
                <img src={imgSourcePreview} alt="Source" className="w-14 h-14 object-cover rounded-lg" />
                <button
                  type="button"
                  onClick={() => {
                    setImgSourceBase64(null);
                    setImgSourcePreview(null);
                  }}
                  className="text-xs font-semibold text-red-700 hover:underline"
                >
                  {isAr ? 'إزالة الصورة' : 'Remove source image'}
                </button>
              </div>
            )}

            {imgError && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{imgError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={imgLoading || !imgPrompt.trim()}
              className="w-full py-3 rounded-xl bg-[#FFC928] text-[#28543A] font-bold text-sm hover:bg-[#f5be18] disabled:opacity-50 inline-flex items-center justify-center gap-2 transition-colors"
            >
              {imgLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>
                {imgLoading
                  ? isAr
                    ? 'جارٍ الإنشاء...'
                    : 'Generating...'
                  : imgSourceBase64
                    ? isAr
                      ? 'تعديل الصورة'
                      : 'Edit Image'
                    : isAr
                      ? 'إنشاء صورة'
                      : 'Create Image'}
              </span>
            </button>
          </form>

          <div className="rounded-2xl bg-[#FFF9E9] border border-[#28543A]/12 min-h-[260px] flex flex-col items-center justify-center p-4">
            {generatedImageUrl ? (
              <div className="space-y-3 w-full">
                <img
                  src={generatedImageUrl}
                  alt="Generated Mango Artwork"
                  className="w-full rounded-xl object-contain max-h-80"
                />
                <a
                  href={generatedImageUrl}
                  download="mango-world-art.png"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#28543A] hover:underline"
                >
                  <Download className="w-4 h-4" />
                  <span>{isAr ? 'تحميل الصورة' : 'Download Image'}</span>
                </a>
              </div>
            ) : (
              <p className="text-sm text-[#28543A]/60 text-center">
                {isAr ? 'ستظهر الصورة المُنشأة هنا.' : 'Your generated or edited image will appear here.'}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Tool 3: Animate Photo into Video (gemini-omni-1.2-flash via Interactions API) */}
      {activeTool === 'video' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <form onSubmit={handleGenerateVideo} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#28543A] mb-1">
                {isAr ? 'ارفع صورة لتحريكها (gemini-omni-1.2-flash)' : 'Upload Photo to Animate (gemini-omni-1.2-flash)'}
              </label>
              <label className="flex items-center justify-center gap-2 px-4 py-4 rounded-xl border border-dashed border-[#28543A]/30 bg-[#FFF9E9] text-sm font-semibold text-[#28543A] cursor-pointer hover:bg-[#FFC928]/20">
                <Upload className="w-4 h-4" />
                <span>{vidSourcePreview ? (isAr ? 'تم اختيار صورة — اضغط للتغيير' : 'Photo selected — click to replace') : isAr ? 'اختر صورة من جهازك' : 'Choose Photo'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      readFileAsBase64(file, (b64, mime, preview) => {
                        setVidSourceBase64(b64);
                        setVidSourceMime(mime);
                        setVidSourcePreview(preview);
                      });
                    }
                  }}
                />
              </label>
            </div>

            {vidSourcePreview && (
              <img src={vidSourcePreview} alt="Upload preview" className="w-32 h-24 object-cover rounded-xl border border-[#28543A]/15" />
            )}

            <div>
              <label className="block text-xs font-semibold text-[#28543A] mb-1">
                {isAr ? 'وصف الحركة المطلوبة في الفيديو' : 'Motion Prompt'}
              </label>
              <textarea
                rows={3}
                value={vidPrompt}
                onChange={(e) => setVidPrompt(e.target.value)}
                placeholder={
                  isAr
                    ? 'مثال: نسيم لطيف يحرك أوراق أشجار المانجو تحت أشعة الشمس الذهبية...'
                    : 'e.g., Gentle breeze rustling mango leaves in golden hour sunlight as camera pans slowly...'
                }
                className="w-full px-4 py-3 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm text-[#28543A] focus:outline-none focus:border-[#FF9638]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#28543A] mb-1">
                {isAr ? 'نسبة أبعاد الفيديو' : 'Video Aspect Ratio'}
              </label>
              <div className="inline-flex p-1 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15">
                <button
                  type="button"
                  onClick={() => setVidAspectRatio('16:9')}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold ${
                    vidAspectRatio === '16:9' ? 'bg-[#28543A] text-white' : 'text-[#28543A]'
                  }`}
                >
                  16:9 ({isAr ? 'أفقي' : 'Landscape'})
                </button>
                <button
                  type="button"
                  onClick={() => setVidAspectRatio('9:16')}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold ${
                    vidAspectRatio === '9:16' ? 'bg-[#28543A] text-white' : 'text-[#28543A]'
                  }`}
                >
                  9:16 ({isAr ? 'عمودي' : 'Portrait'})
                </button>
              </div>
            </div>

            {vidError && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{vidError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={vidLoading || !vidSourceBase64 || !vidPrompt.trim()}
              className="w-full py-3 rounded-xl bg-[#FF9638] text-[#1A2B20] font-bold text-sm hover:bg-[#f28726] disabled:opacity-50 inline-flex items-center justify-center gap-2 transition-colors"
            >
              {vidLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>
                {vidLoading
                  ? isAr
                    ? 'جارٍ إنشاء الفيديو...'
                    : 'Animating Video...'
                  : isAr
                    ? 'تحريك الصورة إلى فيديو'
                    : 'Animate Photo to Video'}
              </span>
            </button>
          </form>

          <div className="rounded-2xl bg-[#FFF9E9] border border-[#28543A]/12 min-h-[260px] flex flex-col items-center justify-center p-4">
            {generatedVideoUrl ? (
              <div className="space-y-3 w-full">
                <video
                  src={generatedVideoUrl}
                  controls
                  autoPlay
                  loop
                  className="w-full rounded-xl max-h-80 bg-black"
                />
                <a
                  href={generatedVideoUrl}
                  download="mango-world-animation.mp4"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#28543A] hover:underline"
                >
                  <Download className="w-4 h-4" />
                  <span>{isAr ? 'تحميل الفيديو' : 'Download Video'}</span>
                </a>
              </div>
            ) : (
              <p className="text-sm text-[#28543A]/60 text-center">
                {isAr
                  ? 'ارفع صورة وحدد نسبة العرض 16:9 أو 9:16 لعرض الفيديو هنا.'
                  : 'Upload a photo and choose 16:9 or 9:16 to animate it into a video here.'}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
