import React from 'react';
import { type BadgeId } from '../types';

export function CertificateCornerOrnament({
  corner,
  accentHex = '#FFC928',
  muted = false,
}: {
  corner: 'tl' | 'tr' | 'bl' | 'br';
  accentHex?: string;
  muted?: boolean;
}) {
  const transforms: Record<typeof corner, string> = {
    tl: 'top-2 start-2',
    tr: 'top-2 end-2 scale-x-[-1]',
    bl: 'bottom-2 start-2 scale-y-[-1]',
    br: 'bottom-2 end-2 scale-[-1]',
  };
  const strokeMain = muted ? '#A8A29E' : '#28543A';
  const leafFill = muted ? '#D6D3D1' : '#4F8B45';
  const goldFill = muted ? '#D6D3D1' : accentHex;

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute w-12 h-12 sm:w-14 sm:h-14 ${transforms[corner]} ${
        muted ? 'opacity-45' : 'opacity-85'
      }`}
    >
      {/* Ornate double corner frame */}
      <path d="M6 54V12C6 8.686 8.686 6 12 6H54" stroke={strokeMain} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M13 42V15C13 13.895 13.895 13 15 13H42" stroke={goldFill} strokeWidth="1.8" strokeLinecap="round" />
      {/* Botanical mango leaves & golden berry */}
      <path d="M16 16C26 11 36 14 40 22C30 27 20 24 16 16Z" fill={leafFill} />
      <path d="M16 16C11 26 14 36 22 40C27 30 24 20 16 16Z" fill={leafFill} fillOpacity="0.85" />
      <circle cx="15" cy="15" r="4.5" fill={goldFill} stroke={strokeMain} strokeWidth="1.2" />
      <circle cx="48" cy="13" r="2.2" fill={goldFill} />
      <circle cx="13" cy="48" r="2.2" fill={goldFill} />
    </svg>
  );
}

export function CertificateRibbonDivider({
  accentHex = '#FFC928',
  muted = false,
}: {
  accentHex?: string;
  muted?: boolean;
}) {
  const leafColor = muted ? '#D6D3D1' : '#4F8B45';
  const mainColor = muted ? '#A8A29E' : accentHex;
  const lineColor = muted ? '#D6D3D1' : '#28543A';

  return (
    <div className="flex items-center justify-center gap-2 my-1" aria-hidden="true">
      <div className="h-[1.5px] flex-1 max-w-[90px]" style={{ backgroundColor: lineColor, opacity: 0.25 }} />
      <svg viewBox="0 0 90 26" className="w-20 h-6 shrink-0" fill="none">
        <path d="M12 13C20 7 30 7 37 13C30 19 20 19 12 13Z" fill={leafColor} />
        <path d="M78 13C70 7 60 7 53 13C60 19 70 19 78 13Z" fill={leafColor} />
        <path
          d="M45 3C39 3 36 8 36 13.5C36 19 40 23 44.8 23C49.5 23 53.5 19 53.5 13.5C53.5 8 50.5 3 45 3Z"
          fill={mainColor}
          stroke={lineColor}
          strokeWidth="1.4"
        />
        <path d="M45 3.5C47 1 50 1 52 2.5" stroke={lineColor} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <div className="h-[1.5px] flex-1 max-w-[90px]" style={{ backgroundColor: lineColor, opacity: 0.25 }} />
    </div>
  );
}

export function CertificateGoldSealSvg({
  label = 'EJS · G9',
  accentHex = '#FFC928',
  sizeClass = 'w-16 h-16 sm:w-20 sm:h-20',
}: {
  label?: string;
  accentHex?: string;
  sizeClass?: string;
}) {
  const gradId = `seal-grad-${label.replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <svg viewBox="0 0 100 112" fill="none" className={`${sizeClass} shrink-0 drop-shadow-sm`} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="16" y1="12" x2="84" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE066" />
          <stop offset="50%" stopColor={accentHex} />
          <stop offset="100%" stopColor="#E66424" />
        </linearGradient>
      </defs>
      {/* Trailing ribbons */}
      <path d="M36 74L26 106L39 98L48 108L50 76Z" fill="#28543A" />
      <path d="M64 74L74 106L61 98L52 108L50 76Z" fill="#4F8B45" />
      {/* Scalloped outer rosette */}
      <path
        d="M50 6L57 12L66 9L70 17L79 18L79 27L87 32L83 41L88 49L81 56L82 65L73 68L70 77L61 76L55 83L45 83L39 76L30 77L27 68L18 65L19 56L12 49L17 41L13 32L21 27L21 18L30 17L34 9L43 12L50 6Z"
        fill={`url(#${gradId})`}
        stroke="#28543A"
        strokeWidth="2"
      />
      <circle cx="50" cy="46" r="25" fill="#FFFDF6" stroke="#28543A" strokeWidth="1.6" strokeDasharray="3 2.5" />
      {/* Center mango motif */}
      <path
        d="M50.5 30C44 30 40 35.5 40 42C40 49 44.5 54 49.5 54C55 54 59.5 49 59.5 42C59.5 35.5 56 30 50.5 30Z"
        fill="#FF9638"
        stroke="#28543A"
        strokeWidth="1.3"
      />
      <path d="M51 30.5C54 25.5 60 25.5 62 29C58.5 32.5 54 32.5 51 30.5Z" fill="#4F8B45" />
      <text
        x="50"
        y="65"
        textAnchor="middle"
        fill="#28543A"
        fontSize="7.5"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        {label}
      </text>
    </svg>
  );
}

export function BadgeMedallionSvg({
  badgeId,
  unlocked,
}: {
  badgeId: BadgeId;
  unlocked: boolean;
}) {
  const gradId = `medallion-${badgeId}`;

  const palettes: Record<BadgeId, { ring: string; fillA: string; fillB: string; ribbon: string }> = {
    mango_beginner: { ring: '#FFC928', fillA: '#FFE066', fillB: '#FF9638', ribbon: '#4F8B45' },
    mango_explorer: { ring: '#4F8B45', fillA: '#82C368', fillB: '#28543A', ribbon: '#FFC928' },
    mango_expert: { ring: '#FF9638', fillA: '#FFC928', fillB: '#E66424', ribbon: '#28543A' },
    ismailia_ambassador: { ring: '#28543A', fillA: '#4F8B45', fillB: '#1F422D', ribbon: '#FFC928' },
    mango_master: { ring: '#E66424', fillA: '#FFD54A', fillB: '#E66424', ribbon: '#28543A' },
  };

  const p = palettes[badgeId];

  return (
    <svg
      viewBox="0 0 120 110"
      fill="none"
      className={`w-24 h-22 sm:w-28 sm:h-24 mx-auto drop-shadow-sm ${unlocked ? '' : 'grayscale opacity-55'}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="25" y1="15" x2="95" y2="85" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.fillA} />
          <stop offset="100%" stopColor={p.fillB} />
        </linearGradient>
      </defs>

      {/* Laurel leaves wreath behind medallion */}
      <path d="M26 70C15 58 14 40 24 27C28 38 29 52 26 70Z" fill="#4F8B45" fillOpacity="0.85" />
      <path d="M94 70C105 58 106 40 96 27C92 38 91 52 94 70Z" fill="#4F8B45" fillOpacity="0.85" />
      <path d="M34 83C20 77 14 64 17 50C25 58 30 69 34 83Z" fill="#709F3B" fillOpacity="0.85" />
      <path d="M86 83C100 77 106 64 103 50C95 58 90 69 86 83Z" fill="#709F3B" fillOpacity="0.85" />

      {/* Bottom decorative ribbon banner */}
      <path d="M24 80L38 74V96L22 92L28 86L24 80Z" fill={p.ribbon} />
      <path d="M96 80L82 74V96L98 92L92 86L96 80Z" fill={p.ribbon} />
      <rect x="34" y="75" width="52" height="17" rx="6" fill={p.ring} stroke="#28543A" strokeWidth="1.8" />

      {/* Medallion circle */}
      <circle cx="60" cy="46" r="34" fill="#FFFDF6" stroke="#28543A" strokeWidth="2.5" />
      <circle cx="60" cy="46" r="28" fill={`url(#${gradId})`} stroke="#FFF9E9" strokeWidth="2" />

      {/* Badge-specific illustrated emblem */}
      {badgeId === 'mango_beginner' && (
        <>
          {/* Mango sprout & golden fruit */}
          <circle cx="60" cy="46" r="21" fill="#FFFDF6" fillOpacity="0.22" />
          <path
            d="M61 28C51 28 45 36 45 45C45 55 52 62 59.5 62C67.5 62 74 55 74 45.5C74 36 69 28 61 28Z"
            fill="#FFF9E9"
            stroke="#28543A"
            strokeWidth="1.8"
          />
          <path d="M62 28.5C66 20 75 20 78 26C73 31 66 31 62 28.5Z" fill="#4F8B45" stroke="#28543A" strokeWidth="1.2" />
          <path d="M53 38C50 43 50 49 53 54" stroke="#FFC928" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}

      {badgeId === 'mango_explorer' && (
        <>
          {/* Compass + duo mangoes */}
          <circle cx="60" cy="46" r="21" stroke="#FFF9E9" strokeWidth="1.6" strokeDasharray="3 3" />
          <path d="M60 22L64 38L80 46L64 50L60 68L56 50L40 46L56 38L60 22Z" fill="#FFC928" stroke="#28543A" strokeWidth="1.5" />
          <circle cx="60" cy="46" r="6.5" fill="#FF9638" stroke="#28543A" strokeWidth="1.5" />
        </>
      )}

      {badgeId === 'mango_expert' && (
        <>
          {/* Golden Crown + Mango Trio */}
          <path
            d="M42 42L46 27L54 36L60 24L66 36L74 27L78 42H42Z"
            fill="#FFF9E9"
            stroke="#28543A"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="51" cy="54" r="8" fill="#FFC928" stroke="#28543A" strokeWidth="1.4" />
          <circle cx="69" cy="54" r="8" fill="#4F8B45" stroke="#28543A" strokeWidth="1.4" />
          <circle cx="60" cy="57" r="9" fill="#FF9638" stroke="#28543A" strokeWidth="1.5" />
        </>
      )}

      {badgeId === 'ismailia_ambassador' && (
        <>
          {/* Sunburst + Canal waves + Ismailia mango */}
          <circle cx="60" cy="36" r="11" fill="#FFC928" />
          <path d="M39 55C45 50 51 58 58 54C64 50 72 58 80 54" stroke="#FFF9E9" strokeWidth="3" strokeLinecap="round" />
          <path d="M42 62C48 58 54 64 61 60C67 57 73 63 78 60" stroke="#FFC928" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M60 33C53 33 49 38 49 45C49 52 54 56 59 56C65 56 69 51 69 45C69 38 65.5 33 60 33Z"
            fill="#FF9638"
            stroke="#FFF9E9"
            strokeWidth="1.6"
          />
          <path d="M61 33.5C64 28 70 28 72 32C68 36 64 36 61 33.5Z" fill="#82C368" />
        </>
      )}

      {badgeId === 'mango_master' && (
        <>
          {/* Grand Star & Royal Mango */}
          <path
            d="M60 19L66 32L80 34L70 44L72 58L60 51L48 58L50 44L40 34L54 32L60 19Z"
            fill="#FFF9E9"
            stroke="#28543A"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M60 32C54 32 51 37 51 43C51 49 55 53 59.5 53C64.5 53 68 49 68 43C68 37 65 32 60 32Z"
            fill="#FF9638"
            stroke="#28543A"
            strokeWidth="1.4"
          />
          <path d="M61 32.5C63.5 28 68.5 28 70 31.5C67 34.5 63.5 34.5 61 32.5Z" fill="#4F8B45" />
        </>
      )}

      {/* Three tiny crown stars on ribbon */}
      <circle cx="48" cy="83.5" r="2.2" fill="#28543A" />
      <circle cx="60" cy="83.5" r="2.8" fill="#FFF9E9" stroke="#28543A" strokeWidth="1.2" />
      <circle cx="72" cy="83.5" r="2.2" fill="#28543A" />
    </svg>
  );
}

export function drawRichCertificateCanvasPng(opts: {
  filename: string;
  heading: string;
  subHeading: string;
  recipient: string;
  bodyLine: string;
  dateStr: string;
  accentColor: string;
}) {
  const canvas = document.createElement('canvas');
  canvas.width = 1400;
  canvas.height = 980;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;

  // Soft warm gradient parchment
  const bgGrad = ctx.createRadialGradient(w / 2, h / 2, 80, w / 2, h / 2, 760);
  bgGrad.addColorStop(0, '#FFFDF7');
  bgGrad.addColorStop(1, '#FFF4D6');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle decorative sunburst rays from center
  ctx.save();
  ctx.translate(w / 2, h / 2 - 40);
  for (let i = 0; i < 24; i++) {
    ctx.rotate((Math.PI * 2) / 24);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 201, 40, 0.06)' : 'rgba(79, 139, 69, 0.035)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-22, -520);
    ctx.lineTo(22, -520);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Outer emerald frame
  ctx.strokeStyle = '#28543A';
  ctx.lineWidth = 14;
  ctx.strokeRect(36, 36, w - 72, h - 72);

  // Inner accent double border
  ctx.strokeStyle = opts.accentColor;
  ctx.lineWidth = 5;
  ctx.strokeRect(58, 58, w - 116, h - 116);

  ctx.save();
  ctx.setLineDash([8, 8]);
  ctx.strokeStyle = 'rgba(40, 84, 58, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(72, 72, w - 144, h - 144);
  ctx.restore();

  // Corner botanical leaves & golden nodes on all 4 corners
  const drawCorner = (cx: number, cy: number, sx: number, sy: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(sx, sy);

    ctx.fillStyle = '#4F8B45';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(44, -18, 72, 16);
    ctx.quadraticCurveTo(32, 34, 0, 0);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-18, 44, 16, 72);
    ctx.quadraticCurveTo(34, 32, 0, 0);
    ctx.fill();

    ctx.fillStyle = opts.accentColor;
    ctx.strokeStyle = '#28543A';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  };

  drawCorner(88, 88, 1, 1);
  drawCorner(w - 88, 88, -1, 1);
  drawCorner(88, h - 88, 1, -1);
  drawCorner(w - 88, h - 88, -1, -1);

  // Top center mango emblem + laurel leaves
  ctx.save();
  ctx.translate(w / 2, 130);
  // Leaves
  ctx.fillStyle = '#4F8B45';
  ctx.beginPath();
  ctx.ellipse(-42, 0, 26, 11, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(42, 0, 26, 11, 0.35, 0, Math.PI * 2);
  ctx.fill();
  // Mango fruit circle
  const mangoGrad = ctx.createLinearGradient(-24, -30, 24, 30);
  mangoGrad.addColorStop(0, '#FFC928');
  mangoGrad.addColorStop(1, '#FF9638');
  ctx.fillStyle = mangoGrad;
  ctx.strokeStyle = '#28543A';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Brand Header
  ctx.fillStyle = '#4F8B45';
  ctx.font = 'bold 26px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('MANKAY MANGO · ISMAILIA', w / 2, 198);

  // Main Certificate Heading
  ctx.fillStyle = '#28543A';
  ctx.font = 'bold 52px sans-serif';
  ctx.fillText(opts.heading, w / 2, 265);

  // Ribbon pill behind SubHeading
  const pillW = 620;
  const pillH = 54;
  ctx.fillStyle = opts.accentColor;
  ctx.beginPath();
  ctx.roundRect(w / 2 - pillW / 2, 294, pillW, pillH, 27);
  ctx.fill();
  ctx.strokeStyle = '#28543A';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = opts.accentColor === '#28543A' || opts.accentColor === '#4F8B45' || opts.accentColor === '#E66424'
    ? '#FFFFFF'
    : '#1A2B20';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText(opts.subHeading, w / 2, 330);

  // Presentation line
  ctx.fillStyle = '#28543A';
  ctx.font = '26px sans-serif';
  ctx.fillText('This official certificate is proudly awarded to', w / 2, 412);

  // Recipient Name Banner Box
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.strokeStyle = 'rgba(40, 84, 58, 0.25)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(260, 442, w - 520, 108, 22);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#E66424';
  ctx.font = 'bold 50px sans-serif';
  ctx.fillText(opts.recipient, w / 2, 513);

  // Body Description
  ctx.fillStyle = '#1A2B20';
  ctx.font = '24px sans-serif';
  ctx.fillText(opts.bodyLine, w / 2, 610);

  // Date
  ctx.fillStyle = '#4F8B45';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText(`Date of Award: ${opts.dateStr}`, w / 2, 675);

  // Bottom-right Golden Rosette Seal with Ribbons
  ctx.save();
  ctx.translate(w - 220, h - 205);
  // Ribbons
  ctx.fillStyle = '#28543A';
  ctx.beginPath();
  ctx.moveTo(-22, 35);
  ctx.lineTo(-42, 102);
  ctx.lineTo(-16, 86);
  ctx.lineTo(0, 104);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#4F8B45';
  ctx.beginPath();
  ctx.moveTo(22, 35);
  ctx.lineTo(42, 102);
  ctx.lineTo(16, 86);
  ctx.lineTo(0, 104);
  ctx.closePath();
  ctx.fill();

  // Serrated Gold Seal
  ctx.fillStyle = '#FFC928';
  ctx.strokeStyle = '#28543A';
  ctx.lineWidth = 3;
  ctx.beginPath();
  const spikes = 20;
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? 60 : 50;
    const angle = (i * Math.PI) / spikes;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFFDF7';
  ctx.beginPath();
  ctx.arc(0, 0, 38, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#28543A';
  ctx.font = 'bold 14px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('VERIFIED', 0, -4);
  ctx.fillStyle = '#E66424';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('EJS · G9', 0, 16);
  ctx.restore();

  // Footer signature line
  ctx.strokeStyle = 'rgba(40, 84, 58, 0.3)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(180, h - 175);
  ctx.lineTo(540, h - 175);
  ctx.stroke();

  ctx.fillStyle = '#28543A';
  ctx.font = 'bold 21px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Egyptian Japanese School – Ismailia', 180, h - 140);
  ctx.fillStyle = '#4F8B45';
  ctx.font = '18px sans-serif';
  ctx.fillText('Grade 9 (G9) Project · MANKAY🥭MANGO', 180, h - 110);

  const link = document.createElement('a');
  link.download = opts.filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
