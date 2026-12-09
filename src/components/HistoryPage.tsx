import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { type Language } from '../types';
import { HISTORY_MILESTONES } from '../data/mangoes';
import { UI_TEXT } from '../data/translations';
import { HistoryIllustration } from './MangoIllustrations';

export function HistoryPage({ language }: { language: Language }) {
  const [layoutMode, setLayoutMode] = useState<'horizontal' | 'vertical'>('horizontal');
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const t = UI_TEXT[language];
  const isAr = language === 'ar';

  const scrollByCard = (dir: -1 | 1) => {
    const nextIdx = Math.max(0, Math.min(HISTORY_MILESTONES.length - 1, activeIndex + dir));
    setActiveIndex(nextIdx);
    if (scrollRef.current) {
      const container = scrollRef.current;
      const cardWidth = 340;
      container.scrollBy({
        left: (isAr ? -dir : dir) * cardWidth,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#28543A]/12 pb-6">
        <div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#28543A]">
            {t.historyTitle}
          </h1>
          <p className="text-sm sm:text-base text-[#28543A]/75 mt-1 max-w-2xl">
            {t.historySubtitle}
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-white border border-[#28543A]/15 self-start">
          <button
            type="button"
            onClick={() => setLayoutMode('horizontal')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              layoutMode === 'horizontal' ? 'bg-[#28543A] text-white' : 'text-[#28543A]/80'
            }`}
          >
            {isAr ? 'عرض أفقي' : 'Horizontal View'}
          </button>
          <button
            type="button"
            onClick={() => setLayoutMode('vertical')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              layoutMode === 'vertical' ? 'bg-[#28543A] text-white' : 'text-[#28543A]/80'
            }`}
          >
            {isAr ? 'عرض رأسي' : 'Vertical View'}
          </button>
        </div>
      </header>

      <div className="bg-white border border-[#28543A]/12 rounded-2xl p-4 flex items-start gap-3 text-sm text-[#28543A]/85">
        <Info className="w-5 h-5 text-[#FF9638] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="font-bold text-[#28543A] text-xs sm:text-sm">
            {isAr ? 'ملحوظة تاريخية' : 'Historical Note'}
          </div>
          <p>
            {isAr
              ? 'يجب التمييز بين دخول المانجو إلى مصر في القرن التاسع عشر، وانتشار زراعتها في الإسماعيلية خلال القرن العشرين.'
              : 'It is important to distinguish between the introduction of mango to Egypt in the 19th century and the spread of its cultivation in Ismailia during the 20th century.'}
          </p>
        </div>
      </div>

      {layoutMode === 'horizontal' ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono-num text-[#28543A]/70">
              {isAr
                ? `المحطة ${activeIndex + 1} من ${HISTORY_MILESTONES.length}`
                : `Milestone ${activeIndex + 1} of ${HISTORY_MILESTONES.length}`}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label={isAr ? 'السابق' : 'Previous milestone'}
                className="w-10 h-10 rounded-xl bg-white border border-[#28543A]/15 flex items-center justify-center text-[#28543A] hover:bg-[#FFC928] transition-colors"
              >
                {isAr ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label={isAr ? 'التالي' : 'Next milestone'}
                className="w-10 h-10 rounded-xl bg-white border border-[#28543A]/15 flex items-center justify-center text-[#28543A] hover:bg-[#FFC928] transition-colors"
              >
                {isAr ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory"
          >
            {HISTORY_MILESTONES.map((item, idx) => (
              <article
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`snap-start shrink-0 w-80 sm:w-[340px] bg-white border rounded-2xl p-6 cursor-pointer transition-colors flex flex-col justify-between gap-4 ${
                  activeIndex === idx ? 'border-[#FF9638]' : 'border-[#28543A]/12'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <HistoryIllustration id={item.id} />
                    <span className="font-mono-num text-xs text-[#28543A]/60">
                      {String(idx + 1).padStart(2, '0')} / {String(HISTORY_MILESTONES.length).padStart(2, '0')}
                    </span>
                  </div>

                  <p className="font-mono-num text-sm font-bold text-[#FF9638] mb-1">
                    {isAr ? item.dateAr : item.dateEn}
                  </p>
                  <h2 className="font-display font-bold text-xl text-[#28543A] mb-2">
                    {isAr ? item.regionAr : item.regionEn}
                  </h2>
                  <p className="text-sm text-[#1A2B20]/85 leading-relaxed">
                    {isAr ? item.descriptionAr : item.descriptionEn}
                  </p>
                </div>

                {(item.noteEn || item.noteAr) && (
                  <p className="text-xs text-[#28543A]/70 pt-3 border-t border-[#28543A]/10">
                    {isAr ? item.noteAr : item.noteEn}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {HISTORY_MILESTONES.map((item, idx) => (
            <article
              key={item.id}
              className="bg-white border border-[#28543A]/12 rounded-2xl p-6 flex flex-col sm:flex-row items-start gap-5"
            >
              <HistoryIllustration id={item.id} />
              <div className="flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#28543A]/65">
                  <span className="font-mono-num font-bold text-[#FF9638] text-sm">
                    {isAr ? item.dateAr : item.dateEn}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{isAr ? item.regionAr : item.regionEn}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <h2 className="font-display font-bold text-xl text-[#28543A]">
                  {isAr ? item.regionAr : item.regionEn}
                </h2>
                <p className="text-base text-[#1A2B20]/90 leading-relaxed">
                  {isAr ? item.descriptionAr : item.descriptionEn}
                </p>
                {(item.noteEn || item.noteAr) && (
                  <p className="text-xs text-[#28543A]/70 pt-1">
                    {isAr ? item.noteAr : item.noteEn}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
