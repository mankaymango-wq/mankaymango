import React, { useState, useEffect } from 'react';
import { Lock, CheckCircle2, Printer, Download } from 'lucide-react';
import { type Language, type BadgeId, type UserAccountDoc } from '../types';
import { UI_TEXT } from '../data/translations';
import { MangoWorldLogo } from './MangoIllustrations';
import {
  BadgeMedallionSvg,
  CertificateCornerOrnament,
  CertificateGoldSealSvg,
  CertificateRibbonDivider,
  drawRichCertificateCanvasPng,
} from './CertificateArtwork';

interface RewardsPageProps {
  language: Language;
  account: UserAccountDoc | null;
  guestProgress: {
    points: number;
    completedGamesCount: number;
    completedQuizzesCount: number;
    correctAnswers: number;
    discoveredVarieties: string[];
    unlockedBadges: BadgeId[];
    certificateUnlocked: boolean;
    certificateDate: string;
  };
}

interface BadgeDef {
  id: BadgeId;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  accentHex: string;
  sealBg: string;
}

const BADGE_DEFS: BadgeDef[] = [
  {
    id: 'mango_beginner',
    titleEn: 'Mango Beginner',
    titleAr: 'وسام مبتدئ المانجو',
    descEn: 'Unlocked after completing your first quiz.',
    descAr: 'يُمنح بعد إكمال الاختبار الأول بنجاح.',
    accentHex: '#FFC928',
    sealBg: 'bg-[#FFC928] text-[#1A2B20]',
  },
  {
    id: 'mango_explorer',
    titleEn: 'Mango Explorer',
    titleAr: 'وسام مستكشف المانجو',
    descEn: 'Unlocked after discovering five mango varieties.',
    descAr: 'يُمنح بعد استكشاف خمسة أصناف من المانجو.',
    accentHex: '#4F8B45',
    sealBg: 'bg-[#4F8B45] text-white',
  },
  {
    id: 'mango_expert',
    titleEn: 'Mango Expert',
    titleAr: 'وسام خبير الأصناف',
    descEn: 'Unlocked after successfully completing three quizzes.',
    descAr: 'يُمنح بعد إكمال ثلاثة مستويات اختبار بنجاح.',
    accentHex: '#FF9638',
    sealBg: 'bg-[#FF9638] text-[#1A2B20]',
  },
  {
    id: 'ismailia_ambassador',
    titleEn: 'Ismailia Ambassador',
    titleAr: 'وسام سفير الإسماعيلية',
    descEn: 'Unlocked after completing the Ismailia-related challenges.',
    descAr: 'يُمنح بعد إتمام التحديات الخاصة بمانجو الإسماعيلية.',
    accentHex: '#28543A',
    sealBg: 'bg-[#28543A] text-[#FFC928]',
  },
  {
    id: 'mango_master',
    titleEn: 'Mango Master',
    titleAr: 'وسام سيد المانجو',
    descEn: 'Unlocked after reaching 500 points.',
    descAr: 'يُمنح عند الوصول إلى 500 نقطة.',
    accentHex: '#E66424',
    sealBg: 'bg-gradient-to-br from-[#FFC928] to-[#FF9638] text-[#1A2B20]',
  },
];

export function computeLevel(points: number, language: Language): string {
  const isAr = language === 'ar';
  if (points >= 500) return isAr ? 'خبير المانجو (Mango Master)' : 'Mango Master';
  if (points >= 300) return isAr ? 'حامي تراث الإسماعيلية' : 'Ismailia Steward';
  if (points >= 150) return isAr ? 'مستكشف البساتين' : 'Orchard Explorer';
  if (points >= 50) return isAr ? 'برعم المانجو' : 'Mango Sprout';
  return isAr ? 'بذرة جديدة' : 'Mango Seed';
}

export function RewardsPage({ language, account, guestProgress }: RewardsPageProps) {
  const t = UI_TEXT[language];
  const isAr = language === 'ar';

  const [guestRecipientName, setGuestRecipientName] = useState<string>(() => {
    try {
      return localStorage.getItem('mankay_certificate_name') || '';
    } catch {
      return '';
    }
  });
  const [activePrintTarget, setActivePrintTarget] = useState<string>('mango-master-certificate');

  useEffect(() => {
    if (!account) {
      try {
        localStorage.setItem('mankay_certificate_name', guestRecipientName);
      } catch {
        // ignore storage errors
      }
    }
  }, [guestRecipientName, account]);

  const stats = account ?? guestProgress;
  const fullName =
    account?.fullName?.trim() ||
    guestRecipientName.trim() ||
    (isAr ? 'طالب MANKAY🥭MANGO' : 'MANKAY🥭MANGO Learner');
  const points = stats.points;
  const progressPct = Math.min(100, Math.round((points / 500) * 100));
  const certUnlocked = stats.certificateUnlocked || points >= 500;
  const certDate = stats.certificateDate || new Date().toISOString().slice(0, 10);

  const handlePrintTarget = (targetId: string) => {
    setActivePrintTarget(targetId);
    setTimeout(() => {
      window.print();
    }, 60);
  };

  const handleDownloadBadgeCertificatePng = (badge: BadgeDef) => {
    drawRichCertificateCanvasPng({
      filename: `${badge.id}-certificate.png`,
      heading: 'CERTIFICATE OF BADGE HONOUR',
      subHeading: `BADGE: ${badge.titleEn.toUpperCase()}`,
      recipient: fullName,
      bodyLine: badge.descEn,
      dateStr: certDate,
      accentColor: badge.accentHex,
    });
  };

  const handleDownloadMasterCertificatePng = () => {
    drawRichCertificateCanvasPng({
      filename: 'mango-master-certificate.png',
      heading: 'CERTIFICATE OF ACHIEVEMENT',
      subHeading: 'TITLE: MANGO MASTER',
      recipient: fullName,
      bodyLine: `has achieved ${points} points in MANKAY MANGO and earned the title of Mango Master.`,
      dateStr: certDate,
      accentColor: '#FFC928',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <header className="border-b border-[#28543A]/12 pb-6">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#28543A]">
          {t.rewardsTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#28543A]/75 mt-1 max-w-3xl">
          {t.rewardsSubtitle}
        </p>
      </header>

      {/* Progress Dashboard */}
      <section className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white border border-[#28543A]/12 rounded-2xl p-5">
          <div className="text-xs text-[#28543A]/65">{isAr ? 'إجمالي النقاط' : 'Total Points'}</div>
          <div className="font-mono-num font-bold text-3xl text-[#FF9638] mt-1">{points}</div>
        </div>
        <div className="bg-white border border-[#28543A]/12 rounded-2xl p-5">
          <div className="text-xs text-[#28543A]/65">{isAr ? 'المستويات المكتملة (ألعاب)' : 'Game Levels Passed'}</div>
          <div className="font-mono-num font-bold text-3xl text-[#28543A] mt-1">
            {stats.completedGamesCount}
          </div>
        </div>
        <div className="bg-white border border-[#28543A]/12 rounded-2xl p-5">
          <div className="text-xs text-[#28543A]/65">{isAr ? 'مستويات الاختبارات' : 'Quiz Levels Passed'}</div>
          <div className="font-mono-num font-bold text-3xl text-[#28543A] mt-1">
            {stats.completedQuizzesCount}
          </div>
        </div>
        <div className="bg-white border border-[#28543A]/12 rounded-2xl p-5">
          <div className="text-xs text-[#28543A]/65">{isAr ? 'الإجابات الصحيحة' : 'Correct Answers'}</div>
          <div className="font-mono-num font-bold text-3xl text-[#4F8B45] mt-1">
            {stats.correctAnswers}
          </div>
        </div>
        <div className="col-span-2 lg:col-span-1 bg-[#28543A] text-white rounded-2xl p-5">
          <div className="text-xs text-white/75">{isAr ? 'المستوى الحالي' : 'Current Level'}</div>
          <div className="font-display font-bold text-lg mt-1">
            {computeLevel(points, language)}
          </div>
        </div>
      </section>

      {/* Progress Bar Toward 500 Points */}
      <section className="bg-white border border-[#28543A]/12 rounded-3xl p-6 sm:p-7 space-y-3">
        <div className="flex items-center justify-between text-sm font-semibold text-[#28543A]">
          <span>
            {isAr ? 'التقدم نحو شهادة خبير المانجو (500 نقطة)' : 'Progress Toward Mango Master Certificate (500 pts)'}
          </span>
          <span className="font-mono-num">{points} / 500 ({progressPct}%)</span>
        </div>
        <div className="h-4 rounded-full bg-[#FFF9E9] border border-[#28543A]/12 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#FFC928] to-[#FF9638] transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </section>

      {/* Recipient Name Banner for Badges & Certificates */}
      {!account && (
        <section className="bg-white border border-[#28543A]/12 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-base text-[#28543A]">
              {isAr ? 'اسمك على الأوسمة والشهادات' : 'Your Name on Badge Certificates'}
            </h2>
            <p className="text-xs text-[#28543A]/70">
              {isAr
                ? 'أدخل اسمك ليظهر فورًا على جميع شهادات الأوسمة، أو سجّل الدخول لحفظه تلقائيًا.'
                : 'Enter your name to display it on every badge certificate, or sign in to link your account name automatically.'}
            </p>
          </div>
          <input
            type="text"
            value={guestRecipientName}
            onChange={(e) => setGuestRecipientName(e.target.value)}
            placeholder={isAr ? 'اكتب اسمك الكامل هنا...' : 'Enter your full name...'}
            className="px-4 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/20 text-sm text-[#28543A] min-w-[240px]"
          />
        </section>
      )}

      {/* Certificate-Style Achievement Badges */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-[#28543A]">
            {isAr ? 'شهادات الأوسمة والإنجازات' : 'Badge Certificates & Honours'}
          </h2>
          <p className="text-xs sm:text-sm text-[#28543A]/75 mt-1">
            {isAr
              ? 'يُصدر كل وسام كشهادة تقدير معتمدة باسمك مع إمكانية الطباعة والتحميل عند فتحه.'
              : 'Each unlocked badge is issued as an official certificate in your name, ready to print or download.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {BADGE_DEFS.map((badge) => {
            const unlocked = stats.unlockedBadges.includes(badge.id);
            const domId = `badge-cert-${badge.id}`;
            const isActivePrint = activePrintTarget === domId;

            return (
              <article
                key={badge.id}
                id={domId}
                className={`relative rounded-3xl p-3.5 sm:p-4 transition-all overflow-hidden ${
                  isActivePrint ? 'printable-certificate-active' : ''
                } ${
                  unlocked
                    ? 'bg-gradient-to-br from-[#FFF9E9] via-[#FFF4D1] to-[#ECF5E6] border-4 border-[#28543A] shadow-md'
                    : 'bg-stone-100 border-2 border-dashed border-stone-300 text-stone-500'
                }`}
              >
                {/* Inner ornate certificate frame with 4 corner botanical ornaments */}
                <div
                  className={`relative rounded-2xl border-2 p-5 sm:p-7 flex flex-col justify-between gap-4 h-full overflow-hidden ${
                    unlocked ? 'border-[#FFC928] bg-[#FFFDF8]/95' : 'border-stone-200 bg-stone-50/80'
                  }`}
                >
                  <CertificateCornerOrnament corner="tl" accentHex={badge.accentHex} muted={!unlocked} />
                  <CertificateCornerOrnament corner="tr" accentHex={badge.accentHex} muted={!unlocked} />
                  <CertificateCornerOrnament corner="bl" accentHex={badge.accentHex} muted={!unlocked} />
                  <CertificateCornerOrnament corner="br" accentHex={badge.accentHex} muted={!unlocked} />

                  {/* Subtle dashed inner guilloche line */}
                  <div
                    className="pointer-events-none absolute inset-3 rounded-xl border border-dashed"
                    style={{ borderColor: unlocked ? `${badge.accentHex}55` : 'rgba(168,162,158,0.35)' }}
                  />

                  {/* Certificate Top Bar */}
                  <div className="relative z-10 flex items-center justify-between gap-3 border-b border-[#28543A]/12 pb-3 pt-1 px-2">
                    <div className="flex items-center gap-2.5">
                      <MangoWorldLogo className={`w-9 h-9 ${unlocked ? '' : 'grayscale opacity-50'}`} />
                      <div className="text-start">
                        <div className="font-display font-bold text-xs text-[#28543A]">
                          MANKAY🥭MANGO
                        </div>
                        <div className="text-[10px] font-bold tracking-wider text-[#4F8B45]">
                          {isAr ? 'شهادة وسام استحقاق وتقدير' : 'CERTIFICATE OF BADGE HONOUR'}
                        </div>
                      </div>
                    </div>

                    {unlocked ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#4F8B45]/15 border border-[#4F8B45]/30 text-[#28543A] text-[11px] font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#4F8B45]" />
                        <span>{isAr ? 'مفتوح' : 'Earned'}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-stone-200 text-stone-600 text-[11px] font-semibold">
                        <Lock className="w-3 h-3" />
                        <span>{isAr ? 'مقفل' : 'Locked'}</span>
                      </span>
                    )}
                  </div>

                  {/* Certificate Center Body with Custom Medallion & Mango Ribbon */}
                  <div className="relative z-10 text-center space-y-2.5 py-2 px-2">
                    <BadgeMedallionSvg badgeId={badge.id} unlocked={unlocked} />

                    <h3
                      className={`font-display font-bold text-xl sm:text-2xl ${
                        unlocked ? 'text-[#28543A]' : 'text-stone-500'
                      }`}
                    >
                      {isAr ? badge.titleAr : badge.titleEn}
                    </h3>

                    <CertificateRibbonDivider accentHex={badge.accentHex} muted={!unlocked} />

                    <p className="text-xs text-[#28543A]/75">
                      {isAr ? 'يُمنح هذا الوسام التقديري إلى:' : 'This badge certificate is proudly awarded to'}
                    </p>

                    <div
                      className={`font-display font-bold text-xl sm:text-2xl py-2 px-5 rounded-xl border mx-auto max-w-sm shadow-2xs ${
                        unlocked
                          ? 'text-[#E66424] bg-gradient-to-r from-[#FFF9E9] via-white to-[#FFF9E9] border-[#FFC928]/60'
                          : 'text-stone-400 bg-stone-100/60 border-stone-200'
                      }`}
                    >
                      {fullName}
                    </div>

                    <p
                      className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto pt-1 ${
                        unlocked ? 'text-[#1A2B20]/85' : 'text-stone-500'
                      }`}
                    >
                      {isAr ? badge.descAr : badge.descEn}
                    </p>
                  </div>

                  {/* Certificate Footer, Gold Seal & Actions */}
                  <div className="relative z-10 pt-3 border-t border-[#28543A]/12 flex flex-wrap items-center justify-between gap-3 px-2">
                    <div className="flex items-center gap-3">
                      {unlocked && (
                        <CertificateGoldSealSvg
                          label="EJS · G9"
                          accentHex={badge.accentHex}
                          sizeClass="w-12 h-14"
                        />
                      )}
                      <div className="text-[11px] text-[#28543A]/75 text-start">
                        <div className="font-medium">{t.credits}</div>
                        {unlocked && (
                          <div className="font-mono-num text-[#4F8B45] font-bold mt-0.5">
                            {isAr ? `تاريخ المنح: ${certDate}` : `Awarded: ${certDate}`}
                          </div>
                        )}
                      </div>
                    </div>

                    {unlocked ? (
                      <div className="flex items-center gap-2 print:hidden">
                        <button
                          type="button"
                          onClick={() => handlePrintTarget(domId)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#28543A]/20 text-xs font-semibold text-[#28543A] hover:bg-[#FFF9E9]"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>{isAr ? 'طباعة' : 'Print'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDownloadBadgeCertificatePng(badge)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#28543A] text-white text-xs font-semibold hover:bg-[#1f422d]"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{isAr ? 'تحميل' : 'Download'}</span>
                        </button>
                      </div>
                    ) : (
                      <span className="text-[11px] font-medium text-stone-500">
                        {isAr ? 'أكمل الشرط لفتح الشهادة باسمك' : 'Complete requirement to unlock'}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Grand Mango Master Certificate Section */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-display font-bold text-2xl text-[#28543A]">
            {isAr ? 'شهادة خبير المانجو (Mango Master)' : 'Mango Master Certificate'}
          </h2>
          {certUnlocked && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handlePrintTarget('mango-master-certificate')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#28543A]/20 text-sm font-semibold text-[#28543A] hover:bg-[#FFF9E9]"
              >
                <Printer className="w-4 h-4" />
                <span>{isAr ? 'طباعة الشهادة' : 'Print Certificate'}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadMasterCertificatePng}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#28543A] text-white text-sm font-semibold hover:bg-[#1f422d]"
              >
                <Download className="w-4 h-4" />
                <span>{isAr ? 'تحميل الشهادة' : 'Download Certificate'}</span>
              </button>
            </div>
          )}
        </div>

        {certUnlocked ? (
          <div
            id="mango-master-certificate"
            className={`relative bg-gradient-to-br from-[#FFF9E9] via-[#FFF1C7] to-[#E9F5E3] border-8 border-[#28543A] rounded-3xl p-4 sm:p-6 shadow-lg overflow-hidden ${
              activePrintTarget === 'mango-master-certificate' ? 'printable-certificate-active' : ''
            }`}
          >
            <div className="relative rounded-2xl border-4 border-[#FFC928] bg-[#FFFDF8]/95 p-6 sm:p-12 text-center space-y-5 overflow-hidden">
              <CertificateCornerOrnament corner="tl" accentHex="#FFC928" />
              <CertificateCornerOrnament corner="tr" accentHex="#FFC928" />
              <CertificateCornerOrnament corner="bl" accentHex="#FFC928" />
              <CertificateCornerOrnament corner="br" accentHex="#FFC928" />

              {/* Subtle dashed royal inner border */}
              <div className="pointer-events-none absolute inset-4 rounded-xl border-2 border-dashed border-[#4F8B45]/25" />

              <div className="relative z-10 flex items-center justify-center gap-3">
                <MangoWorldLogo className="w-12 h-12" />
                <span className="font-display font-bold text-xl text-[#28543A]">
                  MANKAY🥭MANGO
                </span>
              </div>

              <div className="relative z-10">
                <BadgeMedallionSvg badgeId="mango_master" unlocked={true} />
              </div>

              <div className="relative z-10 inline-block px-5 py-1.5 rounded-full bg-[#FFC928]/25 border border-[#FFC928] text-xs font-bold text-[#28543A] tracking-wider">
                {isAr ? 'شهادة إنجاز وتفوق معتمدة' : 'OFFICIAL CERTIFICATE OF ACHIEVEMENT'}
              </div>

              <h3 className="relative z-10 font-display font-bold text-3xl sm:text-5xl text-[#28543A]">
                Mango Master
              </h3>

              <CertificateRibbonDivider accentHex="#FF9638" />

              <p className="relative z-10 text-sm sm:text-base text-[#1A2B20]/80">
                {isAr ? 'تُمنح هذه الشهادة التقديرية بكل فخر إلى:' : 'This grand certificate is proudly awarded to'}
              </p>

              <div className="relative z-10 font-display font-bold text-2xl sm:text-4xl text-[#E66424] py-3 px-6 rounded-2xl bg-gradient-to-r from-[#FFF9E9] via-white to-[#FFF9E9] border-2 border-[#FFC928]/70 max-w-lg mx-auto shadow-xs">
                {fullName}
              </div>

              <div className="relative z-10 flex flex-wrap items-center justify-center gap-6 text-sm text-[#28543A] pt-1">
                <span className="px-4 py-1.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15">
                  {isAr ? 'مجموع النقاط:' : 'Total Points:'}{' '}
                  <strong className="font-mono-num text-[#E66424]">{points}</strong>
                </span>
                <span className="px-4 py-1.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15">
                  {isAr ? 'تاريخ الإنجاز:' : 'Achievement Date:'}{' '}
                  <strong className="font-mono-num text-[#4F8B45]">{certDate}</strong>
                </span>
              </div>

              <div className="relative z-10 pt-4 border-t border-[#28543A]/15 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-2xl mx-auto">
                <div className="text-xs text-[#28543A]/80 text-center sm:text-start space-y-1">
                  <div className="font-bold text-[#28543A]">
                    {isAr ? 'المدرسة المصرية اليابانية بالإسماعيلية' : 'Egyptian Japanese School – Ismailia'}
                  </div>
                  <div>{t.credits}</div>
                </div>
                <CertificateGoldSealSvg label="MASTER · 500" accentHex="#FFC928" sizeClass="w-18 h-20" />
              </div>
            </div>
          </div>
        ) : (
          <div className="relative bg-gradient-to-br from-white via-[#FFFDF7] to-[#FFF6DB] border-2 border-dashed border-[#FFC928] rounded-3xl p-8 sm:p-10 text-center space-y-4 overflow-hidden">
            <CertificateCornerOrnament corner="tl" accentHex="#FFC928" muted />
            <CertificateCornerOrnament corner="tr" accentHex="#FFC928" muted />
            <CertificateCornerOrnament corner="bl" accentHex="#FFC928" muted />
            <CertificateCornerOrnament corner="br" accentHex="#FFC928" muted />

            <div className="relative z-10 space-y-3">
              <BadgeMedallionSvg badgeId="mango_master" unlocked={false} />
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#28543A]/10 text-[#28543A] text-xs font-bold">
                <Lock className="w-3.5 h-3.5" />
                <span>{isAr ? 'مقفلة حتى 500 نقطة' : 'Locked until 500 points'}</span>
              </div>
              <p className="font-display font-bold text-lg sm:text-xl text-[#28543A]">
                {isAr
                  ? `تبقى لك ${Math.max(0, 500 - points)} نقطة لفتح الشهادة تلقائيًا`
                  : `${Math.max(0, 500 - points)} more points needed to automatically unlock your certificate`}
              </p>
              <p className="text-sm text-[#28543A]/75 max-w-xl mx-auto">
                {isAr
                  ? 'العب المستويات وأجب عن الاختبارات لجمع النقاط وفتح شهادة خبير المانجو المزيّنة باسمك.'
                  : 'Play the game levels and quizzes to reach 500 points and unlock your illustrated printable Mango Master certificate.'}
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
