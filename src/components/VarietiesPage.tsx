import React, { useState, useMemo } from 'react';
import { Search, X, CheckCircle2, Info } from 'lucide-react';
import { type Language } from '../types';
import { MANGO_VARIETIES, type MangoVariety } from '../data/mangoes';
import { UI_TEXT } from '../data/translations';
import { VarietyBotanicalArt } from './MangoIllustrations';

interface VarietiesPageProps {
  language: Language;
  discoveredVarieties: string[];
  onDiscoverVariety: (varietyId: string) => void;
}

export function VarietiesPage({
  language,
  discoveredVarieties,
  onDiscoverVariety,
}: VarietiesPageProps) {
  const [filter, setFilter] = useState<'all' | 'foreign' | 'local'>('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<MangoVariety | null>(null);
  const t = UI_TEXT[language];
  const isAr = language === 'ar';

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MANGO_VARIETIES.filter((v) => {
      if (filter !== 'all' && v.category !== filter) return false;
      if (!q) return true;
      return (
        v.nameEn.toLowerCase().includes(q) ||
        v.nameAr.toLowerCase().includes(q) ||
        v.tasteEn.toLowerCase().includes(q) ||
        v.tasteAr.toLowerCase().includes(q) ||
        v.colorEn.toLowerCase().includes(q) ||
        v.colorAr.toLowerCase().includes(q)
      );
    });
  }, [filter, search]);

  const foreignList = filtered.filter((v) => v.category === 'foreign');
  const localList = filtered.filter((v) => v.category === 'local');

  const handleOpenVariety = (variety: MangoVariety) => {
    setSelected(variety);
    onDiscoverVariety(variety.id);
  };

  const renderCard = (variety: MangoVariety) => {
    const isDiscovered = discoveredVarieties.includes(variety.id);
    return (
      <article
        key={variety.id}
        className="bg-white border border-[#28543A]/12 rounded-2xl overflow-hidden flex flex-col hover:border-[#FF9638] transition-colors"
      >
        <div className="aspect-[4/3] bg-[#FFFDF6] relative overflow-hidden border-b border-[#28543A]/8">
          {variety.imagePath ? (
            <img
              src={variety.imagePath}
              alt={`${variety.nameEn} – ${variety.nameAr}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <VarietyBotanicalArt variety={variety} className="w-full h-full" />
          )}
        </div>

        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <h3 className="font-display font-bold text-xl text-[#28543A]">
                  {isAr ? `${variety.nameAr} – ${variety.nameEn}` : `${variety.nameEn} – ${variety.nameAr}`}
                </h3>
                <p className="text-xs text-[#28543A]/65 mt-0.5">
                  {variety.category === 'foreign'
                    ? isAr
                      ? 'صنف أجنبي'
                      : 'Foreign Variety'
                    : isAr
                      ? 'صنف إسماعيلاوي / مصري'
                      : 'Ismailia & Egyptian Variety'}
                  {' · '}
                  {isAr ? variety.weightAr : variety.weightEn}
                </p>
              </div>
              {isDiscovered && (
                <span
                  title={isAr ? 'تم استكشافه' : 'Discovered'}
                  className="text-[#4F8B45] shrink-0"
                >
                  <CheckCircle2 className="w-5 h-5" />
                </span>
              )}
            </div>

            <dl className="space-y-1.5 text-sm text-[#1A2B20]/85 mt-3">
              <div>
                <dt className="inline font-semibold text-[#28543A]">{t.shapeLabel}: </dt>
                <dd className="inline">{isAr ? variety.shapeAr : variety.shapeEn}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#28543A]">{t.colorLabel}: </dt>
                <dd className="inline">{isAr ? variety.colorAr : variety.colorEn}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#28543A]">{t.tasteLabel}: </dt>
                <dd className="inline">{isAr ? variety.tasteAr : variety.tasteEn}</dd>
              </div>
            </dl>
          </div>

          <button
            type="button"
            onClick={() => handleOpenVariety(variety)}
            className="w-full py-2.5 px-4 rounded-xl bg-[#FFF9E9] border border-[#28543A]/15 text-sm font-semibold text-[#28543A] hover:bg-[#FFC928] transition-colors"
          >
            {t.viewDetails}
          </button>
        </div>
      </article>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#28543A]/12 pb-6">
        <div>
          <p className="text-xs font-semibold text-[#4F8B45] mb-1">
            {isAr
              ? `تم استكشاف ${discoveredVarieties.length} من 13 صنفًا`
              : `${discoveredVarieties.length} of 13 varieties discovered`}
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#28543A]">
            {t.varietiesTitle}
          </h1>
          <p className="text-sm sm:text-base text-[#28543A]/75 mt-1 max-w-2xl">
            {t.varietiesSubtitle}
          </p>
        </div>

        {/* Filter & Search */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="inline-flex p-1 rounded-xl bg-white border border-[#28543A]/15">
            {(['all', 'foreign', 'local'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  filter === tab
                    ? 'bg-[#28543A] text-white'
                    : 'text-[#28543A]/80 hover:text-[#28543A]'
                }`}
              >
                {tab === 'all' ? t.filterAll : tab === 'foreign' ? t.filterForeign : t.filterLocal}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-[#28543A]/50 absolute top-1/2 -translate-y-1/2 start-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full sm:w-64 ps-9 pe-4 py-2.5 rounded-xl bg-white border border-[#28543A]/15 text-sm text-[#28543A] placeholder:text-[#28543A]/45 focus:outline-none focus:border-[#FF9638]"
            />
          </div>
        </div>
      </header>

      {/* Foreign Varieties */}
      {foreignList.length > 0 && (
        <section className="space-y-5">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display font-bold text-2xl text-[#28543A]">
              {t.foreignSectionTitle}
            </h2>
            <span className="text-xs font-mono-num text-[#28543A]/65">
              {foreignList.length} {isAr ? 'أصناف' : 'varieties'}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {foreignList.map(renderCard)}
          </div>
        </section>
      )}

      {/* Ismailia & Egyptian Varieties */}
      {localList.length > 0 && (
        <section className="space-y-5 pt-4 border-t border-[#28543A]/12">
          <div>
            <div className="flex items-baseline justify-between">
              <h2 className="font-display font-bold text-2xl text-[#28543A]">
                {t.localSectionTitle}
              </h2>
              <span className="text-xs font-mono-num text-[#28543A]/65">
                {localList.length} {isAr ? 'أصناف' : 'varieties'}
              </span>
            </div>
            <div className="mt-3 p-4 rounded-2xl bg-white border border-[#28543A]/15 flex items-start gap-3 text-sm text-[#28543A]/85">
              <Info className="w-5 h-5 text-[#FF9638] shrink-0 mt-0.5" />
              <p>{t.localNotice}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {localList.map(renderCard)}
          </div>
        </section>
      )}

      {filtered.length === 0 && (
        <div className="bg-white border border-[#28543A]/12 rounded-2xl p-10 text-center text-[#28543A]/70">
          {isAr ? 'لم يتم العثور على أصناف مطابقة لبحثك.' : 'No mango varieties match your search.'}
        </div>
      )}

      {/* Variety Full Details Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#1A2B20]/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="variety-modal-title"
        >
          <div className="bg-white border border-[#28543A]/15 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="aspect-[16/9] bg-[#FFFDF6] relative border-b border-[#28543A]/10">
              {selected.imagePath ? (
                <img
                  src={selected.imagePath}
                  alt={`${selected.nameEn} – ${selected.nameAr}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <VarietyBotanicalArt variety={selected} className="w-full h-full" />
              )}
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={t.closeModal}
                className="absolute top-4 end-4 w-10 h-10 rounded-full bg-white/95 border border-[#28543A]/15 flex items-center justify-center text-[#28543A] hover:bg-[#FFC928] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#4F8B45] mb-1">
                  {selected.category === 'foreign'
                    ? isAr
                      ? 'صنف أجنبي'
                      : 'Foreign Mango Variety'
                    : isAr
                      ? 'صنف إسماعيلاوي / مصري'
                      : 'Ismailia & Egyptian Mango Variety'}
                </p>
                <h2 id="variety-modal-title" className="font-display font-bold text-2xl sm:text-3xl text-[#28543A]">
                  {isAr ? `${selected.nameAr} – ${selected.nameEn}` : `${selected.nameEn} – ${selected.nameAr}`}
                </h2>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-2xl bg-[#FFF9E9]">
                  <dt className="font-semibold text-[#28543A] mb-1">{t.shapeLabel}</dt>
                  <dd className="text-[#1A2B20]/85">{isAr ? selected.shapeAr : selected.shapeEn}</dd>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFF9E9]">
                  <dt className="font-semibold text-[#28543A] mb-1">{t.colorLabel}</dt>
                  <dd className="text-[#1A2B20]/85">{isAr ? selected.colorAr : selected.colorEn}</dd>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFF9E9]">
                  <dt className="font-semibold text-[#28543A] mb-1">{t.fleshLabel}</dt>
                  <dd className="text-[#1A2B20]/85">{isAr ? selected.fleshAr : selected.fleshEn}</dd>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFF9E9]">
                  <dt className="font-semibold text-[#28543A] mb-1">{t.tasteLabel}</dt>
                  <dd className="text-[#1A2B20]/85">{isAr ? selected.tasteAr : selected.tasteEn}</dd>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFF9E9]">
                  <dt className="font-semibold text-[#28543A] mb-1">{t.usesLabel}</dt>
                  <dd className="text-[#1A2B20]/85">{isAr ? selected.usesAr : selected.usesEn}</dd>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFF9E9]">
                  <dt className="font-semibold text-[#28543A] mb-1">{t.weightLabel}</dt>
                  <dd className="text-[#1A2B20]/85 font-mono-num">{isAr ? selected.weightAr : selected.weightEn}</dd>
                </div>
              </dl>

              <div className="p-4 rounded-2xl bg-[#4F8B45]/10 border border-[#4F8B45]/20 text-sm">
                <span className="font-semibold text-[#28543A]">{t.advantageLabel}: </span>
                <span className="text-[#1A2B20]/90">{isAr ? selected.advantageAr : selected.advantageEn}</span>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-6 py-2.5 rounded-xl bg-[#28543A] text-white text-sm font-semibold hover:bg-[#1f422d] transition-colors"
                >
                  {t.closeModal}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
