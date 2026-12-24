import React, { useRef, useState } from 'react';
import { Clapperboard, Play, Clock, MapPin, Film, RotateCcw, Video, ExternalLink } from 'lucide-react';
import { type Language } from '../types';

const VLOG_OUTRO_START_SECONDS = 136; // 02:16
const VLOG_OUTRO_DOMAIN = 'mankaymango.vercel.app';
const VLOG_OUTRO_URL = 'https://mankaymango.vercel.app';

export interface VlogChapter {
  id: string;
  timeSeconds: number;
  timeLabel: string;
  titleEn: string;
  titleAr: string;
}

export interface FeaturedVlogConfig {
  videoUrl: string;
  thumbnailUrl: string;
  durationLabel: string;
  locationEn: string;
  locationAr: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  chapters: VlogChapter[];
}

/**
 * Replace `videoUrl` with a new uploaded video path (e.g. '/assets/...')
 * or a direct MP4 URL. Set `videoUrl` to '' to display the placeholder state.
 */
export const FEATURED_VLOG: FeaturedVlogConfig = {
  videoUrl: '/assets/aistudio/vlog_7b1f4cf0.mp4',
  thumbnailUrl: '/assets/vlog_poster.jpg',
  durationLabel: '02:34',
  locationEn: 'Salah Haisam Farm · Ismailia',
  locationAr: 'مزرعة صلاح هيصم · الإسماعيلية',
  titleEn: 'Our Journey Inside an Ismailia Mango Orchard',
  titleAr: 'رحلتنا داخل مزارع المانجو بالإسماعيلية',
  descriptionEn:
    'Join Grade 9 students from the Egyptian Japanese School in Ismailia for a behind-the-scenes vlog documenting our visit to Salah Haisam Farm, the history and global reach of Ismailia mangoes, and how we built the MANKAY MANGO app.',
  descriptionAr:
    'انضم إلى طلاب الصف التاسع (G9) بالمدرسة المصرية اليابانية بالإسماعيلية في فلوج يوثق زيارتنا لمزرعة صلاح هيصم، وكواليس التصوير، وتاريخ مانجو الإسماعيلية وانتشارها وتصديرها للعالم، ورحلة إنشاء تطبيق MANKAY MANGO.',
  chapters: [
    {
      id: 'welcome',
      timeSeconds: 0,
      timeLabel: '00:00',
      titleEn: 'Welcome from Ismailia Orchard',
      titleAr: 'ترحيب من داخل مزرعة صلاح هيصم',
    },
    {
      id: 'history',
      timeSeconds: 30,
      timeLabel: '00:30',
      titleEn: 'History of Mango in Egypt',
      titleAr: 'تاريخ المانجو في مصر والإسماعيلية',
    },
    {
      id: 'fame',
      timeSeconds: 65,
      timeLabel: '01:05',
      titleEn: 'Why Ismailia Is Famous',
      titleAr: 'لماذا تشتهر الإسماعيلية بالمانجو؟',
    },
    {
      id: 'exports',
      timeSeconds: 86,
      timeLabel: '01:26',
      titleEn: 'Mango Exports Worldwide',
      titleAr: 'تصدير مانجو الإسماعيلية للخارج',
    },
    {
      id: 'farm_app',
      timeSeconds: 105,
      timeLabel: '01:45',
      titleEn: 'Behind the Scenes & Our App',
      titleAr: 'رسالتنا من المزرعة والتعريف بالتطبيق',
    },
    {
      id: 'outro_link',
      timeSeconds: VLOG_OUTRO_START_SECONDS,
      timeLabel: '02:16',
      titleEn: 'Visit mankaymango.vercel.app',
      titleAr: 'زوروا موقعنا mankaymango.vercel.app',
    },
  ],
};

function isExternalEmbedUrl(url: string): boolean {
  const lower = url.toLowerCase();
  return (
    lower.includes('youtube.com/embed/') ||
    lower.includes('player.vimeo.com/')
  );
}

export function MankayMangoVlogSection({
  language,
  vlog = FEATURED_VLOG,
}: {
  language: Language;
  vlog?: FeaturedVlogConfig;
}) {
  const isAr = language === 'ar';
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlayingStarted, setIsPlayingStarted] = useState(false);
  const [hasLoadError, setHasLoadError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [hasEnded, setHasEnded] = useState(false);

  const hasVideo = Boolean(vlog.videoUrl && vlog.videoUrl.trim().length > 0) && !hasLoadError;
  const isEmbed = hasVideo && isExternalEmbedUrl(vlog.videoUrl);
  const showOutroLink =
    hasVideo && !isEmbed && isPlayingStarted && (hasEnded || currentTime >= VLOG_OUTRO_START_SECONDS);

  const activeChapterId = (() => {
    let active = vlog.chapters[0]?.id ?? '';
    for (const ch of vlog.chapters) {
      if (currentTime >= ch.timeSeconds - 0.5) {
        active = ch.id;
      }
    }
    return active;
  })();

  const startPlayback = (seekSeconds?: number) => {
    if (!hasVideo) return;
    setIsPlayingStarted(true);
    setHasEnded(false);

    if (isEmbed) return;

    requestAnimationFrame(() => {
      const el = videoRef.current;
      if (!el) return;
      if (typeof seekSeconds === 'number') {
        try {
          el.currentTime = seekSeconds;
          setCurrentTime(seekSeconds);
        } catch {
          // ignore if metadata is still loading
        }
      }
      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // User can press native controls if browser blocks autoplay
        });
      }
    });
  };

  const handleChapterClick = (timeSeconds: number) => {
    if (!hasVideo) return;
    setHasEnded(false);
    if (!isPlayingStarted) {
      startPlayback(timeSeconds);
      return;
    }
    const el = videoRef.current;
    if (el) {
      el.currentTime = timeSeconds;
      setCurrentTime(timeSeconds);
      const p = el.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }
    }
  };

  return (
    <section
      id="mankay-mango-vlog"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      aria-labelledby="mankay-mango-vlog-heading"
    >
      <div className="bg-white border border-[#28543A]/12 rounded-3xl overflow-hidden shadow-xs">
        {/* Top Warm Accent Ribbon */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#FFC928] via-[#FF9638] to-[#4F8B45]" />

        <div className="p-6 sm:p-8 lg:p-10 space-y-6">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#28543A]/10 pb-5">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFC928]/25 text-[#28543A] text-xs font-bold">
                <Clapperboard className="w-3.5 h-3.5 text-[#E66424]" />
                <span>
                  {isAr
                    ? 'فيديو مميز · كواليس وزيارات ميدانية'
                    : 'Featured Video · Behind the Scenes & Farm Visit'}
                </span>
              </div>
              <h2
                id="mankay-mango-vlog-heading"
                className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#28543A] tracking-tight"
                dir="ltr"
                style={{ textAlign: isAr ? 'right' : 'left' }}
              >
                MANKAY MANGO VLOG
              </h2>
              <p className="text-sm sm:text-base text-[#28543A]/75 max-w-2xl">
                {isAr
                  ? 'شاهد رحلة مشروع مانكاي مانجو مباشرة داخل التطبيق مع لقطات من مزرعة صلاح هيصم بالإسماعيلية.'
                  : 'Watch our MANKAY MANGO project journey, farm visits, and student activities right inside the app.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#28543A]/80 shrink-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFF9E9] border border-[#28543A]/12">
                <MapPin className="w-3.5 h-3.5 text-[#4F8B45]" />
                <span>{isAr ? vlog.locationAr : vlog.locationEn}</span>
              </span>
              {hasVideo && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#4F8B45]/10 text-[#28543A]">
                  <Clock className="w-3.5 h-3.5 text-[#4F8B45]" />
                  <span className="font-mono-num">{vlog.durationLabel}</span>
                </span>
              )}
            </div>
          </div>

          {/* Main Featured Player + Journey Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Large Responsive Video Player / Thumbnail */}
            <div className="lg:col-span-8 flex flex-col">
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#1A2B20] border-2 border-[#28543A]/15 shadow-sm">
                {!hasVideo ? (
                  /* Clean Placeholder State when no video URL is configured or video cannot load */
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FFF9E9] via-[#FFF1C7] to-[#E6F2E0] flex flex-col items-center justify-center p-6 text-center space-y-3">
                    <div className="w-16 h-16 rounded-2xl bg-white border border-[#28543A]/15 shadow-xs flex items-center justify-center text-[#4F8B45]">
                      <Video className="w-8 h-8" />
                    </div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-[#28543A]">
                      {isAr ? 'الفلوج قريبًا' : 'MANKAY MANGO Vlog Coming Soon'}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#28543A]/75 max-w-md leading-relaxed">
                      {hasLoadError
                        ? isAr
                          ? 'تعذّر تشغيل ملف الفيديو حاليًا. يمكنك إعادة المحاولة أو تحديث رابط الفيديو.'
                          : 'The vlog video could not be loaded right now. You can retry or replace the video URL.'
                        : isAr
                          ? 'سيتم عرض فيديو رحلتنا داخل مزارع المانجو بالإسماعيلية وكواليس المشروع هنا فور إضافته.'
                          : 'Our project journey, orchard visits, and behind-the-scenes moments will appear here once a video is added.'}
                    </p>
                    {hasLoadError && (
                      <button
                        type="button"
                        onClick={() => {
                          setHasLoadError(false);
                          setIsPlayingStarted(false);
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#28543A] text-white text-xs font-bold hover:bg-[#1f422d] transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>{isAr ? 'إعادة المحاولة' : 'Try Again'}</span>
                      </button>
                    )}
                  </div>
                ) : isEmbed && isPlayingStarted ? (
                  <iframe
                    src={vlog.videoUrl}
                    title={isAr ? vlog.titleAr : vlog.titleEn}
                    className="absolute inset-0 w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <>
                    {/* Native inline video element */}
                    <video
                      ref={videoRef}
                      src={vlog.videoUrl}
                      poster={vlog.thumbnailUrl}
                      controls={isPlayingStarted}
                      playsInline
                      preload="metadata"
                      onTimeUpdate={(e) => {
                        const t = e.currentTarget.currentTime;
                        setCurrentTime(t);
                        if (hasEnded && t < e.currentTarget.duration - 0.5) {
                          setHasEnded(false);
                        }
                      }}
                      onSeeked={(e) => {
                        const t = e.currentTarget.currentTime;
                        setCurrentTime(t);
                        if (t < VLOG_OUTRO_START_SECONDS) {
                          setHasEnded(false);
                        }
                      }}
                      onPlay={() => setHasEnded(false)}
                      onEnded={() => setHasEnded(true)}
                      onError={() => setHasLoadError(true)}
                      className={`absolute inset-0 w-full h-full object-contain bg-[#1A2B20] ${
                        isPlayingStarted ? 'opacity-100' : 'opacity-0 pointer-events-none'
                      }`}
                    />

                    {/* Large Clickable Outro Link Overlay from 02:16 until the end */}
                    {showOutroLink && (
                      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4 pb-12 sm:pb-16 bg-gradient-to-t from-[#1A2B20]/70 via-[#1A2B20]/45 to-[#1A2B20]/35">
                        <a
                          href={VLOG_OUTRO_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          dir="ltr"
                          className="pointer-events-auto group inline-flex flex-col items-center gap-2 sm:gap-3 rounded-3xl bg-[#1A2B20]/88 backdrop-blur-md border-2 border-[#FFC928] px-6 py-4 sm:px-10 sm:py-6 shadow-2xl hover:bg-[#28543A] hover:scale-[1.03] transition-all text-center max-w-full"
                        >
                          <span className="text-[11px] sm:text-sm font-semibold text-[#FFC928] tracking-wide">
                            {isAr ? 'زوروا موقع MANKAY MANGO الآن' : 'Visit MANKAY MANGO Now'}
                          </span>
                          <span className="font-display font-extrabold text-xl sm:text-4xl lg:text-5xl text-white tracking-tight break-all sm:break-normal inline-flex items-center gap-2 sm:gap-3">
                            <span>{VLOG_OUTRO_DOMAIN}</span>
                            <ExternalLink className="w-5 h-5 sm:w-8 sm:h-8 text-[#FFC928] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </span>
                        </a>
                      </div>
                    )}

                    {/* Attractive Thumbnail & Play Button Overlay */}
                    {!isPlayingStarted && (
                      <button
                        type="button"
                        onClick={() => startPlayback(0)}
                        aria-label={isAr ? 'تشغيل فيديو فلوج مانكاي مانجو' : 'Play MANKAY MANGO Vlog video'}
                        className="group absolute inset-0 w-full h-full text-start focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC928]"
                      >
                        {vlog.thumbnailUrl && (
                          <img
                            src={vlog.thumbnailUrl}
                            alt={isAr ? vlog.titleAr : vlog.titleEn}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1A2B20]/85 via-[#1A2B20]/30 to-[#1A2B20]/15 group-hover:from-[#1A2B20]/75 transition-colors" />

                        {/* Duration pill */}
                        <div className="absolute top-3 end-3 sm:top-4 sm:end-4 px-3 py-1 rounded-full bg-[#1A2B20]/80 backdrop-blur-xs text-white text-xs font-mono-num font-semibold border border-white/15">
                          {vlog.durationLabel}
                        </div>

                        {/* Center Play Button */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FFC928] text-[#28543A] shadow-xl flex items-center justify-center ring-4 sm:ring-8 ring-[#FFC928]/30 group-hover:scale-110 group-hover:bg-[#FF9638] group-hover:text-white transition-all duration-300">
                            <Play className="w-7 h-7 sm:w-9 sm:h-9 fill-current ms-1" />
                          </div>
                        </div>

                        {/* Bottom Overlay Caption */}
                        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 text-white space-y-1">
                          <div className="text-[11px] sm:text-xs font-bold text-[#FFC928]">
                            {isAr ? 'اضغط للمشاهدة داخل التطبيق' : 'Click to watch inside the app'}
                          </div>
                          <div className="font-display font-bold text-base sm:text-xl leading-snug">
                            {isAr ? vlog.titleAr : vlog.titleEn}
                          </div>
                        </div>
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Right / Side Info & Video Chapters Card */}
            <div className="lg:col-span-4 bg-gradient-to-br from-[#FFF9E9] via-[#FFFDF6] to-[#EDF6E8] border border-[#28543A]/12 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#4F8B45]">
                    <Film className="w-4 h-4 text-[#FF9638]" />
                    <span>{isAr ? 'عن هذا الفلوج' : 'About This Vlog'}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#28543A] leading-snug">
                    {isAr ? vlog.titleAr : vlog.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#1A2B20]/80 leading-relaxed">
                    {isAr ? vlog.descriptionAr : vlog.descriptionEn}
                  </p>
                </div>

                {/* Clickable Chapters List */}
                {vlog.chapters.length > 0 && hasVideo && !isEmbed && (
                  <div className="space-y-2 pt-2 border-t border-[#28543A]/10">
                    <div className="text-xs font-bold text-[#28543A]">
                      {isAr ? 'فقرات الفيديو' : 'Vlog Moments'}
                    </div>
                    <div className="space-y-1.5">
                      {vlog.chapters.map((ch) => {
                        const isActive = isPlayingStarted && activeChapterId === ch.id;
                        return (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => handleChapterClick(ch.timeSeconds)}
                            className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl border text-start text-xs transition-colors ${
                              isActive
                                ? 'bg-[#28543A] border-[#28543A] text-white font-semibold'
                                : 'bg-white border-[#28543A]/10 text-[#28543A] hover:border-[#FF9638] hover:bg-[#FFC928]/15'
                            }`}
                          >
                            <span className="truncate">{isAr ? ch.titleAr : ch.titleEn}</span>
                            <span
                              className={`font-mono-num text-[11px] px-2 py-0.5 rounded-md shrink-0 ${
                                isActive
                                  ? 'bg-[#FFC928] text-[#28543A] font-bold'
                                  : 'bg-[#FFF9E9] text-[#4F8B45] font-semibold'
                              }`}
                            >
                              {ch.timeLabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {hasVideo && !isPlayingStarted && (
                <button
                  type="button"
                  onClick={() => startPlayback(0)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#FFC928] text-[#28543A] font-bold text-sm hover:bg-[#f5be18] transition-colors shadow-xs"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{isAr ? 'مشاهدة الفلوج الآن' : 'Watch Vlog Now'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
