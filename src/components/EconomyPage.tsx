import React from 'react';
import { type Language } from '../types';
import { ECONOMIC_POINTS } from '../data/mangoes';
import { UI_TEXT } from '../data/translations';
import { EconomyIllustration } from './MangoIllustrations';

export function EconomyPage({ language }: { language: Language }) {
  const t = UI_TEXT[language];
  const isAr = language === 'ar';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <header className="border-b border-[#28543A]/12 pb-6">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#28543A]">
          {t.economyTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#28543A]/75 mt-1 max-w-2xl">
          {t.economySubtitle}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ECONOMIC_POINTS.map((point) => (
          <article
            key={point.id}
            className="bg-white border border-[#28543A]/12 rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-5">
                <EconomyIllustration id={point.id} />
                <span className="font-mono-num text-sm font-bold text-[#FF9638]">
                  {point.number}
                </span>
              </div>
              <h2 className="font-display font-bold text-xl text-[#28543A] mb-2">
                {isAr ? point.titleAr : point.titleEn}
              </h2>
              <p className="text-sm sm:text-base text-[#1A2B20]/85 leading-relaxed">
                {isAr ? point.descriptionAr : point.descriptionEn}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
