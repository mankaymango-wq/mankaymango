import React from 'react';
import { ArrowRight, ArrowLeft, BookOpen, Gamepad2, Award, BarChart3, Clock, HeartPulse, Sprout, HeadphonesIcon, Trees } from 'lucide-react';
import { type Language, type PageId } from '../types';
import {
  ARABIC_INTRODUCTION_PARAGRAPHS,
  ENGLISH_INTRODUCTION_PARAGRAPHS,
  NAV_ITEMS,
  UI_TEXT,
} from '../data/translations';
import {
  HERO_ORCHARD_IMAGE,
  HARVEST_BASKETS_IMAGE,
  SALAH_HAITHAM_FARM_PHOTOS,
  NAOMI_IMAGE,
  KEITT_IMAGE,
} from '../data/mangoes';
import { MangoWorldLogo } from './MangoIllustrations';

interface HomePageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

export function HomePage({ language, onNavigate }: HomePageProps) {
  const t = UI_TEXT[language];
  const isAr = language === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const paragraphs = isAr ? ARABIC_INTRODUCTION_PARAGRAPHS : ENGLISH_INTRODUCTION_PARAGRAPHS;

  const galleryItems = [
    {
      src: SALAH_HAITHAM_FARM_PHOTOS[1].src,
      titleEn: 'Lush Mango Orchard Canopy',
      titleAr: 'بساتين المانجو في مزرعة صلاح هيثم',
      captionEn: 'Tall mango trees shading the sunlit orchard floor in Ismailia.',
      captionAr: 'أشجار المانجو العالية وتظليلها الهادئ لأرض المزرعة في الإسماعيلية.',
    },
    {
      src: SALAH_HAITHAM_FARM_PHOTOS[7].src,
      titleEn: 'Traditional Reed Pergola & Hospitality',
      titleAr: 'عريشة الجريد والضيافة الريفية',
      captionEn: 'Hand-woven palm-rib pergola welcoming visitors inside the mango grove.',
      captionAr: 'عريشة من الجريد والسعف لاستقبال الزوار وسط مزارع الإسماعيلية.',
    },
    {
      src: SALAH_HAITHAM_FARM_PHOTOS[11].src,
      titleEn: 'Grade 9 Student Field Visit',
      titleAr: 'الزيارة الميدانية لطلاب الصف التاسع',
      captionEn: 'Students collaborating and experiencing authentic Egyptian countryside traditions.',
      captionAr: 'طلاب G9 خلال الزيارة الميدانية وتجهيز الفطير البلدي في المزرعة.',
    },
    {
      src: NAOMI_IMAGE,
      titleEn: 'Naomi Mango Cross-Section',
      titleAr: 'ثمرة مانجو نعومي الطازجة',
      captionEn: 'Smooth red-orange skin with fiberless, juicy light-orange flesh.',
      captionAr: 'قشرة ملساء حمراء برتقالية ولب برتقالي فاتح خالٍ من الألياف.',
    },
    {
      src: KEITT_IMAGE,
      titleEn: 'Keitt Mango Harvest',
      titleAr: 'صنف مانجو كيت',
      captionEn: 'Rich dark-green skin and dense, sweet deep-yellow flesh.',
      captionAr: 'لون أخضر داكن ولب أصفر داكن متماسك وحلو المذاق.',
    },
  ];

  const pageIcons: Record<PageId, React.ReactNode> = {
    home: <MangoWorldLogo className="w-6 h-6" />,
    varieties: <Sprout className="w-5 h-5 text-[#4F8B45]" />,
    history: <Clock className="w-5 h-5 text-[#FF9638]" />,
    ismailia: <BookOpen className="w-5 h-5 text-[#28543A]" />,
    farm: <Trees className="w-5 h-5 text-[#4F8B45]" />,
    economy: <Sprout className="w-5 h-5 text-[#4F8B45]" />,
    statistics: <BarChart3 className="w-5 h-5 text-[#28543A]" />,
    benefits: <HeartPulse className="w-5 h-5 text-[#E66424]" />,
    games: <Gamepad2 className="w-5 h-5 text-[#FF9638]" />,
    rewards: <Award className="w-5 h-5 text-[#FFC928]" />,
    account: <BookOpen className="w-5 h-5 text-[#28543A]" />,
    support: <HeadphonesIcon className="w-5 h-5 text-[#4F8B45]" />,
  };

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-[#28543A]/12 rounded-3xl p-7 sm:p-10">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <MangoWorldLogo className="w-11 h-11" />
                <div>
                  <div className="font-display font-bold text-xl text-[#28543A]">
                    MANKAY🥭MANGO
                  </div>
                  <div className="text-xs text-[#28543A]/65">{t.heroTag}</div>
                </div>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#28543A] leading-tight text-balance mb-5">
                {t.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-[#28543A]/80 leading-relaxed mb-8">
                {t.heroSummary}
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('varieties')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#FFC928] text-[#28543A] font-bold text-sm sm:text-base hover:bg-[#f5be18] transition-colors shadow-sm"
                >
                  <span>{t.exploreCta}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('games')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl border border-[#28543A]/20 bg-[#FFF9E9] text-[#28543A] font-semibold text-sm hover:bg-[#28543A] hover:text-white transition-colors"
                >
                  <Gamepad2 className="w-4 h-4" />
                  <span>{isAr ? 'العب وتعلم' : 'Play & Learn'}</span>
                </button>
              </div>

              <p className="text-xs text-[#28543A]/70 pt-3 border-t border-[#28543A]/10">
                {t.credits}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden border border-[#28543A]/12 min-h-[340px] bg-[#28543A]/10">
            <img
              src={HERO_ORCHARD_IMAGE}
              alt={isAr ? 'مزارع المانجو في الإسماعيلية وقت الحصاد' : 'Sunlit Ismailia mango orchard during harvest'}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A2B20]/85 via-[#1A2B20]/35 to-transparent p-6 sm:p-8 text-white">
              <p className="text-xs font-medium text-[#FFC928] mb-1">
                {isAr ? 'مزرعة صلاح هيثم · محافظة الإسماعيلية' : 'Salah Haitham Farm · Ismailia Governorate'}
              </p>
              <p className="text-sm sm:text-base font-medium leading-snug">
                {isAr
                  ? 'أشجار المانجو وخطوط الزراعة والري الحديث في مزرعة صلاح هيثم بالإسماعيلية.'
                  : 'Mango trees, cultivated rows, and drip irrigation at Salah Haitham Farm in Ismailia.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Grade 9 Introduction Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#28543A]/12 rounded-3xl p-7 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#28543A]/10 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#4F8B45] mb-1">
                {isAr ? 'رسالة طلاب الصف التاسع (G9)' : 'Grade 9 (G9) Project Introduction'}
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#28543A]">
                {t.introHeading}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#28543A]/70">{t.brandSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4 text-[#1A2B20]/90 text-base sm:text-[17px] leading-relaxed">
              {paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="lg:col-span-4 space-y-4">
              <div className="rounded-2xl overflow-hidden border border-[#28543A]/10 bg-[#FFF9E9]">
                <img
                  src={HARVEST_BASKETS_IMAGE}
                  alt={isAr ? 'الضيافة الريفية في مزرعة صلاح هيثم بالإسماعيلية' : 'Countryside hospitality at Salah Haitham Farm in Ismailia'}
                  referrerPolicy="no-referrer"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <p className="font-semibold text-sm text-[#28543A] mb-1">
                    {isAr ? 'المدرسة المصرية اليابانية بالإسماعيلية' : 'Egyptian Japanese School – Ismailia'}
                  </p>
                  <p className="text-xs text-[#28543A]/75 leading-relaxed">
                    {t.credits}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#FFF9E9] border border-[#28543A]/10 p-5 space-y-2">
                <div className="text-xs font-semibold text-[#FF9638]">
                  {isAr ? 'أبرز أرقام المشروع' : 'Quick Highlights'}
                </div>
                <div className="flex items-baseline justify-between py-1.5 border-b border-[#28543A]/10 text-sm">
                  <span>{isAr ? 'أصناف موثقة' : 'Documented Varieties'}</span>
                  <span className="font-mono-num font-bold text-[#28543A]">13</span>
                </div>
                <div className="flex items-baseline justify-between py-1.5 border-b border-[#28543A]/10 text-sm">
                  <span>{isAr ? 'ألعاب تعليمية تفاعلية' : 'Interactive Games'}</span>
                  <span className="font-mono-num font-bold text-[#28543A]">5</span>
                </div>
                <div className="flex items-baseline justify-between py-1.5 text-sm">
                  <span>{isAr ? 'مساحة 2026 بالإسماعيلية' : '2026 Ismailia Area'}</span>
                  <span className="font-mono-num font-bold text-[#28543A]">143,000</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cheerful Mango Photography Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#28543A] mb-1">
            {t.galleryHeading}
          </h2>
          <p className="text-sm sm:text-base text-[#28543A]/75">{t.gallerySubtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              className={`bg-white border border-[#28543A]/12 rounded-2xl overflow-hidden flex flex-col ${
                idx === 0 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="aspect-[4/3] bg-[#FFF9E9] overflow-hidden">
                <img
                  src={item.src}
                  alt={isAr ? item.titleAr : item.titleEn}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-4 flex-1">
                <h3 className="font-display font-bold text-base text-[#28543A] mb-1">
                  {isAr ? item.titleAr : item.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-[#28543A]/75 leading-relaxed">
                  {isAr ? item.captionAr : item.captionEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Explore All 11 Sections Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#28543A] mb-1">
            {t.directoryHeading}
          </h2>
          <p className="text-sm sm:text-base text-[#28543A]/75">{t.directorySubtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {NAV_ITEMS.filter((item) => item.id !== 'home').map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="group bg-white border border-[#28543A]/12 hover:border-[#FF9638] rounded-2xl p-5 text-start flex items-center justify-between gap-4 transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-[#FFF9E9] flex items-center justify-center shrink-0">
                  {pageIcons[item.id]}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono-num text-[#28543A]/55">
                    {String(idx + 2).padStart(2, '0')}
                  </div>
                  <div className="font-display font-bold text-base text-[#28543A] truncate">
                    {isAr ? item.labelAr : item.labelEn}
                  </div>
                </div>
              </div>
              <ArrowIcon className="w-4 h-4 text-[#28543A]/50 group-hover:text-[#FF9638] shrink-0 transition-colors" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
