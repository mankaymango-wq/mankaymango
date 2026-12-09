import React, { useState } from 'react';
import { Camera, Trees, Coffee, Users, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { type Language } from '../types';
import { SALAH_HAITHAM_FARM_PHOTOS, type FarmPhoto } from '../data/mangoes';
import { UI_TEXT } from '../data/translations';

export function FarmPage({ language }: { language: Language }) {
  const t = UI_TEXT[language];
  const isAr = language === 'ar';

  const [filter, setFilter] = useState<'all' | FarmPhoto['category']>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos =
    filter === 'all'
      ? SALAH_HAITHAM_FARM_PHOTOS
      : SALAH_HAITHAM_FARM_PHOTOS.filter((p) => p.category === filter);

  const filters: Array<{ id: 'all' | FarmPhoto['category']; labelEn: string; labelAr: string; icon: React.ReactNode }> = [
    {
      id: 'all',
      labelEn: `All Photos (${SALAH_HAITHAM_FARM_PHOTOS.length})`,
      labelAr: `جميع الصور (${SALAH_HAITHAM_FARM_PHOTOS.length})`,
      icon: <Camera className="w-4 h-4" />,
    },
    {
      id: 'orchard',
      labelEn: 'Orchard & Trees',
      labelAr: 'البستان والأشجار',
      icon: <Trees className="w-4 h-4" />,
    },
    {
      id: 'hospitality',
      labelEn: 'Rural Hospitality & Heritage',
      labelAr: 'الضيافة والتراث الريفي',
      icon: <Coffee className="w-4 h-4" />,
    },
    {
      id: 'visit',
      labelEn: 'Student Field Visit',
      labelAr: 'الزيارة الميدانية',
      icon: <Users className="w-4 h-4" />,
    },
  ];

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  const stepLightbox = (delta: -1 | 1) => {
    if (lightboxIndex === null || filteredPhotos.length === 0) return;
    setLightboxIndex((lightboxIndex + delta + filteredPhotos.length) % filteredPhotos.length);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="border-b border-[#28543A]/12 pb-6">
        <p className="text-xs font-semibold text-[#4F8B45] mb-1">
          {isAr
            ? 'الزيارة الميدانية لطلاب الصف التاسع (G9) · الإسماعيلية'
            : 'Grade 9 (G9) Field Visit · Ismailia'}
        </p>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#28543A]">
          {t.farmTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#28543A]/75 mt-1 max-w-3xl">
          {t.farmSubtitle}
        </p>
      </header>

      {/* Featured Farm Highlight Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white border border-[#28543A]/12 rounded-3xl p-5 sm:p-7 items-center">
        <div className="lg:col-span-7 rounded-2xl overflow-hidden aspect-[16/10] bg-[#FFF9E9] border border-[#28543A]/10">
          <img
            src={SALAH_HAITHAM_FARM_PHOTOS[0].src}
            alt={isAr ? SALAH_HAITHAM_FARM_PHOTOS[0].titleAr : SALAH_HAITHAM_FARM_PHOTOS[0].titleEn}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFC928]/25 text-[#28543A] text-xs font-bold">
            <Trees className="w-3.5 h-3.5 text-[#4F8B45]" />
            <span>{isAr ? 'توثيق ميداني حقيقي' : 'Real Orchard Documentation'}</span>
          </div>
          <h2 className="font-display font-bold text-2xl text-[#28543A]">
            {isAr ? 'جولة داخل مزرعة صلاح هيثم' : 'Inside Salah Haitham Farm'}
          </h2>
          <p className="text-sm sm:text-base text-[#1A2B20]/85 leading-relaxed">
            {isAr
              ? 'يضم هذا القسم مجموعة صور حقيقية التقطها الفريق داخل مزرعة صلاح هيثم بالإسماعيلية، وتعرض صفوف أشجار المانجو، وأنظمة الري، والضيافة الريفية بالعريشة والفرن البلدي، ومشاركة الطلاب في الأنشطة الزراعية والتراثية.'
              : 'This dedicated gallery showcases authentic photographs captured during the G9 field visit to Salah Haitham Farm in Ismailia—highlighting mango tree rows, drip irrigation, traditional reed-pergola hospitality, clay oven baking, and hands-on student activities.'}
          </p>
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="p-3 rounded-2xl bg-[#FFF9E9] text-center">
              <div className="font-mono-num font-bold text-xl text-[#28543A]">
                {SALAH_HAITHAM_FARM_PHOTOS.length}
              </div>
              <div className="text-[11px] text-[#28543A]/70">
                {isAr ? 'صورة موثقة' : 'Farm Photos'}
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-[#FFF9E9] text-center">
              <div className="font-mono-num font-bold text-xl text-[#4F8B45]">
                {SALAH_HAITHAM_FARM_PHOTOS.filter((p) => p.category === 'orchard').length}
              </div>
              <div className="text-[11px] text-[#28543A]/70">
                {isAr ? 'البستان' : 'Orchard'}
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-[#FFF9E9] text-center">
              <div className="font-mono-num font-bold text-xl text-[#FF9638]">
                {SALAH_HAITHAM_FARM_PHOTOS.filter((p) => p.category !== 'orchard').length}
              </div>
              <div className="text-[11px] text-[#28543A]/70">
                {isAr ? 'ضيافة وزيارة' : 'Visit & Heritage'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => {
              setFilter(f.id);
              setLightboxIndex(null);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
              filter === f.id
                ? 'bg-[#28543A] text-white'
                : 'bg-white border border-[#28543A]/15 text-[#28543A] hover:bg-[#FFC928]/20'
            }`}
          >
            {f.icon}
            <span>{isAr ? f.labelAr : f.labelEn}</span>
          </button>
        ))}
      </div>

      {/* Responsive Photo Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPhotos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="group bg-white border border-[#28543A]/12 hover:border-[#FF9638] rounded-2xl overflow-hidden text-start flex flex-col transition-all shadow-xs hover:shadow-md"
          >
            <div className="aspect-[4/3] w-full bg-[#FFF9E9] overflow-hidden relative">
              <img
                src={photo.src}
                alt={isAr ? photo.titleAr : photo.titleEn}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
              <span className="absolute top-3 end-3 px-2.5 py-1 rounded-full bg-[#1A2B20]/70 text-white text-[11px] font-mono-num">
                #{idx + 1}
              </span>
            </div>
            <div className="p-4 flex-1 space-y-1">
              <h3 className="font-display font-bold text-base text-[#28543A]">
                {isAr ? photo.titleAr : photo.titleEn}
              </h3>
              <p className="text-xs sm:text-sm text-[#28543A]/75 leading-relaxed">
                {isAr ? photo.captionAr : photo.captionEn}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#1A2B20]/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-[#28543A]/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#28543A]/12">
              <div className="text-sm font-bold text-[#28543A]">
                {isAr ? activePhoto.titleAr : activePhoto.titleEn}
                <span className="ms-2 font-mono-num text-xs text-[#28543A]/60">
                  ({lightboxIndex + 1} / {filteredPhotos.length})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={t.closeModal}
                className="w-9 h-9 rounded-xl bg-[#FFF9E9] text-[#28543A] flex items-center justify-center hover:bg-[#FFC928]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative bg-[#1A2B20] flex items-center justify-center max-h-[70vh]">
              <img
                src={activePhoto.src}
                alt={isAr ? activePhoto.titleAr : activePhoto.titleEn}
                className="max-h-[68vh] w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => stepLightbox(isAr ? 1 : -1)}
                aria-label={isAr ? 'السابق' : 'Previous photo'}
                className="absolute start-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#28543A] flex items-center justify-center shadow hover:bg-[#FFC928]"
              >
                {isAr ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
              </button>
              <button
                type="button"
                onClick={() => stepLightbox(isAr ? -1 : 1)}
                aria-label={isAr ? 'التالي' : 'Next photo'}
                className="absolute end-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#28543A] flex items-center justify-center shadow hover:bg-[#FFC928]"
              >
                {isAr ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
              </button>
            </div>

            <div className="px-6 py-4 bg-[#FFF9E9] text-sm text-[#28543A]">
              {isAr ? activePhoto.captionAr : activePhoto.captionEn}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
