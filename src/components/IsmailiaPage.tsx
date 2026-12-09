import React from 'react';
import { MapPin, Calendar, Sprout, ArrowRight, ArrowLeft } from 'lucide-react';
import { type Language, type PageId } from '../types';
import { UI_TEXT, ARABIC_INTRODUCTION_PARAGRAPHS, ENGLISH_INTRODUCTION_PARAGRAPHS } from '../data/translations';
import { HERO_ORCHARD_IMAGE, HARVEST_BASKETS_IMAGE, MANGO_VARIETIES } from '../data/mangoes';

interface IsmailiaPageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

export function IsmailiaPage({ language, onNavigate }: IsmailiaPageProps) {
  const t = UI_TEXT[language];
  const isAr = language === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const localVarieties = MANGO_VARIETIES.filter((v) => v.category === 'local');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <header className="border-b border-[#28543A]/12 pb-6">
        <p className="text-xs font-semibold text-[#4F8B45] mb-1">
          {isAr ? 'عاصمة المانجو في مصر' : 'Egypt’s Mango Capital'}
        </p>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#28543A]">
          {t.ismailiaTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#28543A]/75 mt-1 max-w-2xl">
          {t.ismailiaSubtitle}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white border border-[#28543A]/12 rounded-3xl p-7 sm:p-8 space-y-5">
          <h2 className="font-display font-bold text-2xl text-[#28543A]">
            {isAr ? 'هوية الإسماعيلية وتراثها الزراعي' : 'Ismailia’s Agricultural Identity & Heritage'}
          </h2>
          <p className="text-base text-[#1A2B20]/90 leading-relaxed">
            {isAr ? ARABIC_INTRODUCTION_PARAGRAPHS[0] : ENGLISH_INTRODUCTION_PARAGRAPHS[0]}
          </p>
          <p className="text-base text-[#1A2B20]/90 leading-relaxed">
            {isAr
              ? 'تجمع مزارع الإسماعيلية بين الأصناف المصرية التراثية المحبوبة والأصناف الأجنبية الحديثة، وتستضيف المحافظة مهرجان المانجو السنوي الذي يجذب الزوار لدعم السياحة والزراعة والتجارة المحلية.'
              : 'Ismailia orchards cultivate both cherished traditional Egyptian cultivars and modern foreign varieties. The governorate also hosts the annual Mango Festival, welcoming visitors and spotlighting local growers, markets, and orchards.'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
            <div className="p-4 rounded-2xl bg-[#FFF9E9]">
              <MapPin className="w-5 h-5 text-[#FF9638] mb-2" />
              <div className="font-bold text-sm text-[#28543A]">
                {isAr ? 'الإسماعيلية' : 'Ismailia'}
              </div>
              <div className="text-xs text-[#28543A]/75">
                {isAr ? 'موطن أشهر مزارع المانجو بمصر' : 'Renowned hub of Egyptian mango orchards'}
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-[#FFF9E9]">
              <Calendar className="w-5 h-5 text-[#4F8B45] mb-2" />
              <div className="font-bold text-sm text-[#28543A]">
                {isAr ? 'مهرجان المانجو' : 'Mango Festival'}
              </div>
              <div className="text-xs text-[#28543A]/75">
                {isAr ? 'فعالية سنوية تدعم السياحة والترويج' : 'Annual celebration supporting tourism & growers'}
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-[#FFF9E9]">
              <Sprout className="w-5 h-5 text-[#28543A] mb-2" />
              <div className="font-bold text-sm text-[#28543A] font-mono-num">
                143,000
              </div>
              <div className="text-xs text-[#28543A]/75">
                {isAr ? 'فدان تقريبًا في 2026' : 'Approx. cultivated feddans (2026)'}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-rows-2 gap-4">
          <div className="rounded-2xl overflow-hidden border border-[#28543A]/12 bg-white">
            <img
              src={HERO_ORCHARD_IMAGE}
              alt={isAr ? 'حدائق المانجو بالإسماعيلية' : 'Ismailia mango orchards'}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover min-h-[180px]"
            />
          </div>
          <div className="rounded-2xl overflow-hidden border border-[#28543A]/12 bg-white">
            <img
              src={HARVEST_BASKETS_IMAGE}
              alt={isAr ? 'موسم حصاد المانجو بالإسماعيلية' : 'Ismailia mango harvest'}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover min-h-[180px]"
            />
          </div>
        </div>
      </div>

      {/* Classic Ismailia & Egyptian Names */}
      <section className="bg-white border border-[#28543A]/12 rounded-3xl p-7 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-2xl text-[#28543A]">
              {isAr ? 'أشهر الأصناف المصرية والإسماعيلاوية' : 'Iconic Ismailia & Egyptian Cultivars'}
            </h2>
            <p className="text-sm text-[#28543A]/75 mt-1">
              {isAr
                ? 'تعرف على أسماء الأصناف المحلية الستة المعروفة في الإسماعيلية.'
                : 'Explore the six locally renowned Egyptian mango varieties highlighted in our project.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('varieties')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFC928] text-[#28543A] text-sm font-bold hover:bg-[#f5be18] transition-colors self-start"
          >
            <span>{isAr ? 'استعراض جميع الأصناف' : 'Browse All Varieties'}</span>
            <ArrowIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {localVarieties.map((v) => (
            <div
              key={v.id}
              className="p-4 rounded-2xl bg-[#FFF9E9] border border-[#28543A]/10 text-center"
            >
              <div className="font-display font-bold text-lg text-[#28543A]">
                {isAr ? v.nameAr : v.nameEn}
              </div>
              <div className="text-xs text-[#28543A]/65 mt-0.5">
                {isAr ? v.nameEn : v.nameAr}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-3 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('statistics')}
            className="px-4 py-2.5 rounded-xl border border-[#28543A]/20 text-sm font-semibold text-[#28543A] hover:bg-[#FFF9E9] transition-colors"
          >
            {isAr ? 'عرض إحصائيات 2026' : 'View 2026 Cultivation Stats'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('games')}
            className="px-4 py-2.5 rounded-xl bg-[#28543A] text-white text-sm font-semibold hover:bg-[#1f422d] transition-colors"
          >
            {isAr ? 'ابدأ تحدي سفير الإسماعيلية' : 'Try Ismailia Challenges'}
          </button>
        </div>
      </section>
    </div>
  );
}
