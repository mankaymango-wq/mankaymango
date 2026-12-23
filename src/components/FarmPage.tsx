import React, { useCallback, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import {
  BookOpen,
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Coffee,
  Compass,
  ExternalLink,
  Globe,
  GraduationCap,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Sparkles,
  Sprout,
  Trees,
  Users,
  X,
} from 'lucide-react';
import { type Language } from '../types';
import { type FarmPhoto } from '../data/mangoes';
import {
  ISMAILIA_FARMS,
  type FarmActivityItem,
  type IsmailiaFarm,
} from '../data/farms';
import { UI_TEXT } from '../data/translations';
import {
  FarmGoogleMap,
  type VerifiedFarmPlace,
  buildFarmDirectionsHref,
} from './FarmGoogleMap';
import { FarmEducationalVideoPlayer } from './FarmEducationalVideo';

function ActivityIcon({ icon }: { icon: FarmActivityItem['icon'] }) {
  switch (icon) {
    case 'picking':
      return <Sprout className="w-4 h-4 text-[#E66424] shrink-0" />;
    case 'orchard':
      return <Trees className="w-4 h-4 text-[#4F8B45] shrink-0" />;
    case 'cultivation':
      return <BookOpen className="w-4 h-4 text-[#28543A] shrink-0" />;
    case 'varieties':
      return <Sparkles className="w-4 h-4 text-[#FF9638] shrink-0" />;
    case 'workshops':
      return <GraduationCap className="w-4 h-4 text-[#4F8B45] shrink-0" />;
    case 'heritage':
      return <Coffee className="w-4 h-4 text-[#E66424] shrink-0" />;
    case 'photography':
      return <Camera className="w-4 h-4 text-[#28543A] shrink-0" />;
    default:
      return <Compass className="w-4 h-4 text-[#4F8B45] shrink-0" />;
  }
}

function PendingFarmIllustration({ farmNameAr, farmNameEn, isAr }: { farmNameAr: string; farmNameEn: string; isAr: boolean }) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#FFF9E9] via-[#FFF1CC] to-[#E9F5E4] flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      <svg
        viewBox="0 0 220 150"
        className="w-44 h-32 mb-2 drop-shadow-xs"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="110" cy="75" r="56" fill="#FFC928" fillOpacity="0.22" />
        <path d="M50 112C76 98 144 98 170 112" stroke="#4F8B45" strokeWidth="4" strokeLinecap="round" />
        <path
          d="M112 34C88 34 74 52 74 74C74 96 90 110 108 110C126 110 142 96 142 74C142 52 130 34 112 34Z"
          fill="#FFC928"
          stroke="#28543A"
          strokeWidth="2.5"
        />
        <path
          d="M113 35C122 21 140 21 146 31C136 41 122 41 113 35Z"
          fill="#4F8B45"
          stroke="#28543A"
          strokeWidth="1.5"
        />
        <path
          d="M90 54C84 65 84 79 89 90"
          stroke="#FFF9E9"
          strokeWidth="4"
          strokeLinecap="round"
          strokeOpacity="0.8"
        />
      </svg>
      <div className="px-3 py-1 rounded-full bg-white/90 border border-[#28543A]/15 text-[11px] font-bold text-[#28543A]">
        {isAr ? 'صور المزرعة الحقيقية قيد التوثيق' : 'Real Farm Photos Pending Verification'}
      </div>
      <div className="mt-1 text-xs text-[#28543A]/70">
        {isAr ? farmNameAr : farmNameEn}
      </div>
    </div>
  );
}

export function FarmPage({ language }: { language: Language }) {
  const t = UI_TEXT[language];
  const isAr = language === 'ar';
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '').trim();

  // Track which farm's dedicated interactive Google Map panel is expanded
  const [activeMapFarmId, setActiveMapFarmId] = useState<IsmailiaFarm['id'] | null>('salah_heisam');
  const [verifiedPlaces, setVerifiedPlaces] = useState<Partial<Record<IsmailiaFarm['id'], VerifiedFarmPlace | null>>>({});

  // Per-farm gallery filters & expansion
  const [salahFilter, setSalahFilter] = useState<'all' | FarmPhoto['category']>('all');
  const [salahExpanded, setSalahExpanded] = useState(false);

  // Lightbox state scoped to a specific farm's photos
  const [lightboxState, setLightboxState] = useState<{
    farmId: IsmailiaFarm['id'];
    photos: FarmPhoto[];
    index: number;
  } | null>(null);

  const handleVerifiedPlaceChange = useCallback(
    (farmId: IsmailiaFarm['id'], place: VerifiedFarmPlace | null) => {
      setVerifiedPlaces((prev) => ({ ...prev, [farmId]: place }));
    },
    []
  );

  const toggleFarmMap = (farmId: IsmailiaFarm['id']) => {
    setActiveMapFarmId((prev) => {
      const next = prev === farmId ? null : farmId;
      if (next) {
        setTimeout(() => {
          document.getElementById(`farm-map-panel-${farmId}`)?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
          });
        }, 100);
      }
      return next;
    });
  };

  const scrollToFarmCard = (farmId: IsmailiaFarm['id']) => {
    document.getElementById(`farm-card-${farmId}`)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const salahFilters: Array<{
    id: 'all' | FarmPhoto['category'];
    labelEn: string;
    labelAr: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'all',
      labelEn: `All (${ISMAILIA_FARMS[0].photos.length})`,
      labelAr: `الكل (${ISMAILIA_FARMS[0].photos.length})`,
      icon: <Camera className="w-3.5 h-3.5" />,
    },
    {
      id: 'orchard',
      labelEn: 'Orchard & Trees',
      labelAr: 'البستان والأشجار',
      icon: <Trees className="w-3.5 h-3.5" />,
    },
    {
      id: 'hospitality',
      labelEn: 'Rural Heritage',
      labelAr: 'الضيافة الريفية',
      icon: <Coffee className="w-3.5 h-3.5" />,
    },
    {
      id: 'visit',
      labelEn: 'Student Visit',
      labelAr: 'الزيارة الميدانية',
      icon: <Users className="w-3.5 h-3.5" />,
    },
  ];

  const stepLightbox = (delta: -1 | 1) => {
    setLightboxState((prev) => {
      if (!prev || prev.photos.length === 0) return prev;
      return {
        ...prev,
        index: (prev.index + delta + prev.photos.length) % prev.photos.length,
      };
    });
  };

  const farmsContent = (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Lush Natural Header */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[#FFFDF5] via-[#FFF5D2] to-[#EAF5E4] border border-[#28543A]/15 rounded-3xl p-6 sm:p-9 shadow-xs">
        {/* Decorative mango & leaf vector corner */}
        <svg
          viewBox="0 0 180 180"
          className="hidden sm:block absolute -end-6 -top-6 w-44 h-44 opacity-25 pointer-events-none"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="95" cy="85" r="65" fill="#FFC928" />
          <path d="M55 45C78 22 124 22 140 44C116 66 78 66 55 45Z" fill="#4F8B45" />
          <path d="M110 70C85 70 70 90 70 116C70 142 88 158 108 158C128 158 144 140 144 114C144 90 130 70 110 70Z" fill="#FF9638" />
        </svg>

        <div className="relative z-10 max-w-4xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4F8B45]/15 text-[#28543A] text-xs font-bold">
            <Trees className="w-3.5 h-3.5 text-[#4F8B45]" />
            <span>
              {isAr
                ? 'السياحة الزراعية في الإسماعيلية · بيانات وصور موثقة'
                : 'Ismailia Agritourism Guide · Verified Information Only'}
            </span>
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#28543A] leading-tight">
            {isAr ? 'اكتشف مزارع المانجو في الإسماعيلية' : 'Explore Mango Farms in Ismailia'}
          </h1>

          <p className="text-sm sm:text-base text-[#28543A]/85 leading-relaxed">
            {isAr
              ? 'تعرّف على أبرز مزارع المانجو في محافظة الإسماعيلية واستمتع بتجارب البساتين والحصاد والضيافة الريفية الأصيلة، مع معارض صور حقيقية ومواقع تفاعلية مستقلة على خرائط جوجل لكل مزرعة.'
              : 'Discover Ismailia’s mango farms, authentic orchard experiences, photo galleries, visitor activities, and separate interactive Google Maps locations to plan your visit.'}
          </p>

          {/* Quick Jump Farm Tabs */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            {ISMAILIA_FARMS.map((farm, idx) => (
              <button
                key={farm.id}
                type="button"
                onClick={() => scrollToFarmCard(farm.id)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white border border-[#28543A]/15 hover:border-[#FF9638] text-xs sm:text-sm font-bold text-[#28543A] shadow-2xs transition-colors"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: farm.accentHex }}
                />
                <span>{isAr ? `${idx + 1}. ${farm.nameAr}` : `${idx + 1}. ${farm.nameEn}`}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* 3 Separate Attractive Farm Cards */}
      <div className="space-y-8">
        {ISMAILIA_FARMS.map((farm, farmIdx) => {
          const isMapOpen = activeMapFarmId === farm.id;
          const verifiedPlace = verifiedPlaces[farm.id] ?? null;
          const directionsHref = buildFarmDirectionsHref(farm, verifiedPlace);

          // Photos for this farm
          const farmPhotos =
            farm.id === 'salah_heisam' && salahFilter !== 'all'
              ? farm.photos.filter((p) => p.category === salahFilter)
              : farm.photos;

          const visiblePhotos =
            farm.id === 'salah_heisam' && !salahExpanded
              ? farmPhotos.slice(0, 6)
              : farmPhotos;

          const heroPhoto = farm.photos[0] ?? null;

          return (
            <article
              key={farm.id}
              id={`farm-card-${farm.id}`}
              className="bg-white border-2 border-[#28543A]/12 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-shadow"
            >
              {/* Colored top ribbon */}
              <div
                className="h-2 w-full"
                style={{
                  background: `linear-gradient(90deg, ${farm.accentHex}, #4F8B45, #FF9638)`,
                }}
              />

              <div className="p-5 sm:p-8 space-y-7">
                {/* Top Row: Real Farm Photo + Names + Intro + Map/Directions Buttons */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-5 rounded-2xl overflow-hidden aspect-[16/11] bg-[#FFF9E9] border border-[#28543A]/10 relative">
                    {heroPhoto ? (
                      <>
                        <img
                          src={heroPhoto.src}
                          alt={isAr ? `${farm.nameAr} - ${heroPhoto.titleAr}` : `${farm.nameEn} - ${heroPhoto.titleEn}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-3 start-3 px-3 py-1 rounded-full bg-[#28543A]/85 text-[#FFC928] text-[11px] font-bold backdrop-blur-xs">
                          {isAr ? farm.badgeTextAr : farm.badgeTextEn}
                        </div>
                      </>
                    ) : (
                      <PendingFarmIllustration
                        farmNameAr={farm.nameAr}
                        farmNameEn={farm.nameEn}
                        isAr={isAr}
                      />
                    )}
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFC928]/25 text-[#28543A] text-xs font-bold">
                        <span className="font-mono-num">0{farmIdx + 1}</span>
                        <span>·</span>
                        <span>{isAr ? farm.subtitleAr : farm.subtitleEn}</span>
                      </span>
                    </div>

                    {/* Bilingual Farm Name (Always both Arabic & English visible) */}
                    <div>
                      <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#28543A]">
                        {isAr ? farm.nameAr : farm.nameEn}
                      </h2>
                      <p className="text-sm sm:text-base font-semibold text-[#4F8B45] mt-0.5">
                        {isAr ? farm.nameEn : farm.nameAr}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base text-[#1A2B20]/85 leading-relaxed">
                      {isAr ? farm.introAr : farm.introEn}
                    </p>

                    {/* Primary Action Buttons: Google Maps Location + Get Directions */}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => toggleFarmMap(farm.id)}
                        className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold transition-colors shadow-xs ${
                          isMapOpen
                            ? 'bg-[#28543A] text-[#FFC928]'
                            : 'bg-[#4F8B45] text-white hover:bg-[#3f7237]'
                        }`}
                      >
                        <MapPin className="w-4 h-4" />
                        <span>
                          {isMapOpen
                            ? isAr
                              ? 'إخفاء خريطة جوجل'
                              : 'Hide Google Map'
                            : isAr
                              ? 'الموقع على خرائط جوجل'
                              : 'Google Maps Location'}
                        </span>
                        {isMapOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>

                      <a
                        href={directionsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#FFC928] text-[#28543A] text-sm font-bold hover:bg-[#f5be18] transition-colors shadow-xs"
                      >
                        <Navigation className="w-4 h-4" />
                        <span>{isAr ? 'الحصول على الاتجاهات' : 'Get Directions'}</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Middle Grid: Visitor Activities + Contact & Address */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2 border-t border-[#28543A]/10">
                  {/* Visitor Activities */}
                  <div className="lg:col-span-7 bg-[#FFF9E9]/70 border border-[#28543A]/10 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#FF9638]" />
                      <h3 className="font-display font-bold text-base sm:text-lg text-[#28543A]">
                        {isAr ? 'الأنشطة والتجارب المتاحة للزوار' : 'Activities Visitors Can Enjoy'}
                      </h3>
                    </div>

                    {farm.activities.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {farm.activities.map((act) => (
                          <div
                            key={act.id}
                            className="flex items-start gap-2.5 bg-white border border-[#28543A]/10 rounded-xl px-3.5 py-2.5"
                          >
                            <div className="mt-0.5">
                              <ActivityIcon icon={act.icon} />
                            </div>
                            <span className="text-xs sm:text-sm font-medium text-[#1A2B20] leading-snug">
                              {isAr ? act.labelAr : act.labelEn}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex items-start gap-2.5 bg-white border border-[#FFC928]/50 rounded-xl p-4 text-xs sm:text-sm text-[#28543A]/85">
                        <Info className="w-4 h-4 text-[#FF9638] shrink-0 mt-0.5" />
                        <span>{isAr ? farm.activitiesNoteAr : farm.activitiesNoteEn}</span>
                      </div>
                    )}
                  </div>

                  {/* Verified Address & Contact Details */}
                  <div className="lg:col-span-5 bg-[#F5F9F3] border border-[#4F8B45]/20 rounded-2xl p-5 space-y-3 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#4F8B45]" />
                        <h3 className="font-display font-bold text-base sm:text-lg text-[#28543A]">
                          {isAr ? 'العنوان ومعلومات التواصل' : 'Location & Contact Info'}
                        </h3>
                      </div>

                      <p className="text-xs sm:text-sm text-[#1A2B20]/85 leading-relaxed bg-white rounded-xl p-3 border border-[#28543A]/10">
                        {verifiedPlace?.formattedAddress ||
                          (isAr ? farm.contact.addressAr : farm.contact.addressEn)}
                      </p>

                      {farm.contact.isContactVerified ? (
                        <div className="space-y-2 text-xs sm:text-sm">
                          {farm.contact.phone && (
                            <div className="flex flex-wrap items-center gap-2">
                              <a
                                href={`tel:${farm.contact.phone.replace(/\s+/g, '')}`}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#28543A]/15 text-[#28543A] font-semibold hover:border-[#4F8B45]"
                                dir="ltr"
                              >
                                <Phone className="w-3.5 h-3.5 text-[#4F8B45]" />
                                <span>{farm.contact.phone}</span>
                              </a>
                              {farm.contact.whatsapp && (
                                <a
                                  href={farm.contact.whatsapp}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#4F8B45] text-white font-semibold hover:bg-[#3f7237]"
                                >
                                  <MessageCircle className="w-3.5 h-3.5" />
                                  <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
                                </a>
                              )}
                            </div>
                          )}

                          {farm.contact.email && (
                            <a
                              href={`mailto:${farm.contact.email}`}
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#28543A] hover:text-[#E66424]"
                              dir="ltr"
                            >
                              <Mail className="w-3.5 h-3.5 text-[#FF9638]" />
                              <span>{farm.contact.email}</span>
                            </a>
                          )}

                          {farm.contact.website && (
                            <div>
                              <a
                                href={farm.contact.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F8B45] hover:underline"
                                dir="ltr"
                              >
                                <Globe className="w-3.5 h-3.5" />
                                <span>{farm.contact.website.replace(/^https?:\/\//, '')}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-[#28543A]/10 text-xs text-[#28543A]/75">
                          <Info className="w-3.5 h-3.5 text-[#FF9638] shrink-0" />
                          <span>
                            {isAr
                              ? 'بيانات الهاتف أو البريد: معلومات قيد التأكيد'
                              : 'Phone & email contact: Information to be confirmed'}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Inline Educational Video (shown inside Salah Heisam's existing card) */}
                {farm.educationalVideo && (
                  <FarmEducationalVideoPlayer
                    video={farm.educationalVideo}
                    language={language}
                    farmNameAr={farm.nameAr}
                    farmNameEn={farm.nameEn}
                  />
                )}

                {/* Farm Photo Gallery */}
                <div className="space-y-4 pt-2 border-t border-[#28543A]/10">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Camera className="w-4 h-4 text-[#FF9638]" />
                      <h3 className="font-display font-bold text-base sm:text-lg text-[#28543A]">
                        {isAr ? `معرض صور ${farm.nameAr}` : `${farm.nameEn} Photo Gallery`}
                      </h3>
                    </div>

                    {farm.hasCategoryFilters && (
                      <div className="flex flex-wrap gap-1.5">
                        {salahFilters.map((f) => (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => {
                              setSalahFilter(f.id);
                              setSalahExpanded(false);
                            }}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                              salahFilter === f.id
                                ? 'bg-[#28543A] text-white'
                                : 'bg-[#FFF9E9] border border-[#28543A]/15 text-[#28543A] hover:bg-[#FFC928]/25'
                            }`}
                          >
                            {f.icon}
                            <span>{isAr ? f.labelAr : f.labelEn}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {visiblePhotos.length > 0 ? (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {visiblePhotos.map((photo, idx) => (
                          <button
                            key={photo.id}
                            type="button"
                            onClick={() =>
                              setLightboxState({
                                farmId: farm.id,
                                photos: farmPhotos,
                                index: idx,
                              })
                            }
                            className="group bg-[#FFF9E9]/50 border border-[#28543A]/12 hover:border-[#FF9638] rounded-2xl overflow-hidden text-start flex flex-col transition-all shadow-2xs hover:shadow-sm"
                          >
                            <div className="aspect-[4/3] w-full bg-[#FFF9E9] overflow-hidden relative">
                              <img
                                src={photo.src}
                                alt={isAr ? photo.titleAr : photo.titleEn}
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                              />
                              <span className="absolute top-2.5 end-2.5 px-2.5 py-0.5 rounded-full bg-[#1A2B20]/70 text-white text-[11px] font-mono-num">
                                #{idx + 1}
                              </span>
                            </div>
                            <div className="p-3.5 space-y-1 flex-1">
                              <h4 className="font-display font-bold text-sm text-[#28543A]">
                                {isAr ? photo.titleAr : photo.titleEn}
                              </h4>
                              <p className="text-xs text-[#28543A]/75 leading-relaxed line-clamp-2">
                                {isAr ? photo.captionAr : photo.captionEn}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>

                      {farm.id === 'salah_heisam' && farmPhotos.length > 6 && (
                        <div className="flex justify-center pt-1">
                          <button
                            type="button"
                            onClick={() => setSalahExpanded((prev) => !prev)}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/20 text-xs sm:text-sm font-bold text-[#28543A] hover:bg-[#FFC928]/30 transition-colors"
                          >
                            <span>
                              {salahExpanded
                                ? isAr
                                  ? 'عرض صور أقل'
                                  : 'Show Fewer Photos'
                                : isAr
                                  ? `عرض جميع الصور (${farmPhotos.length})`
                                  : `Show All ${farmPhotos.length} Photos`}
                            </span>
                            {salahExpanded ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="rounded-2xl bg-[#FFF9E9] border border-dashed border-[#28543A]/25 p-5 text-center text-xs sm:text-sm text-[#28543A]/80">
                      {isAr
                        ? 'لم تُرفق صور موثقة لهذه المزرعة بعد؛ نلتزم بعرض الصور الحقيقية الخاصة بكل مزرعة فقط.'
                        : 'No verified farm photographs have been added for this farm yet; only authentic farm-specific images are displayed.'}
                    </div>
                  )}
                </div>

                {/* Expandable Separate Google Maps Location Panel for THIS Farm */}
                {isMapOpen && (
                  <div
                    id={`farm-map-panel-${farm.id}`}
                    className="pt-5 border-t-2 border-[#FFC928]/50 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-[#4F8B45]">
                          {isAr ? 'خريطة جوجل المخصصة للمزرعة' : 'Dedicated Google Maps View'}
                        </p>
                        <h3 className="font-display font-bold text-lg sm:text-xl text-[#28543A]">
                          {isAr ? `موقع ${farm.nameAr} على الخريطة` : `${farm.nameEn} · Google Maps`}
                        </h3>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#4F8B45]/10 text-[#28543A] text-xs font-semibold">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FFC928] ring-2 ring-[#4F8B45]" />
                        <span>{isAr ? 'اسحب وكبّر أو اضغط على الدبوس' : 'Zoom, pan, or tap the mango pin'}</span>
                      </span>
                    </div>

                    {!apiKey ? (
                      <div className="bg-[#FFF9E9] border border-[#FFC928]/60 rounded-2xl p-6 text-center space-y-3">
                        <p className="text-sm font-medium text-[#28543A]">
                          {isAr
                            ? 'خريطة جوجل التفاعلية جاهزة للعمل فور تفعيل مفتاح Google Maps API.'
                            : 'Interactive Google Map is ready once VITE_GOOGLE_MAPS_API_KEY is available.'}
                        </p>
                        <a
                          href={directionsHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFC928] text-[#28543A] text-sm font-bold hover:bg-[#f5be18] transition-colors"
                        >
                          <Navigation className="w-4 h-4" />
                          <span>{isAr ? 'الحصول على الاتجاهات' : 'Get Directions'}</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    ) : (
                      <FarmGoogleMap
                        key={farm.id}
                        farm={farm}
                        language={language}
                        onVerifiedPlaceChange={handleVerifiedPlaceChange}
                      />
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {lightboxState && lightboxState.photos[lightboxState.index] && (
        <div
          className="fixed inset-0 z-50 bg-[#1A2B20]/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxState(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-[#28543A]/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#28543A]/12">
              <div className="text-sm font-bold text-[#28543A]">
                {isAr
                  ? lightboxState.photos[lightboxState.index].titleAr
                  : lightboxState.photos[lightboxState.index].titleEn}
                <span className="ms-2 font-mono-num text-xs text-[#28543A]/60">
                  ({lightboxState.index + 1} / {lightboxState.photos.length})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxState(null)}
                aria-label={t.closeModal}
                className="w-9 h-9 rounded-xl bg-[#FFF9E9] text-[#28543A] flex items-center justify-center hover:bg-[#FFC928]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative bg-[#1A2B20] flex items-center justify-center max-h-[70vh]">
              <img
                src={lightboxState.photos[lightboxState.index].src}
                alt={
                  isAr
                    ? lightboxState.photos[lightboxState.index].titleAr
                    : lightboxState.photos[lightboxState.index].titleEn
                }
                className="max-h-[68vh] w-auto object-contain"
              />
              {lightboxState.photos.length > 1 && (
                <>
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
                </>
              )}
            </div>

            <div className="px-6 py-4 bg-[#FFF9E9] text-sm text-[#28543A]">
              {isAr
                ? lightboxState.photos[lightboxState.index].captionAr
                : lightboxState.photos[lightboxState.index].captionEn}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  if (!apiKey) {
    return farmsContent;
  }

  return (
    <APIProvider
      apiKey={apiKey}
      libraries={['marker', 'places']}
      language={isAr ? 'ar' : 'en'}
      region="EG"
    >
      {farmsContent}
    </APIProvider>
  );
}
