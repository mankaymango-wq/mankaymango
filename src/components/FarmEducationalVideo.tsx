import React, { useRef, useState } from 'react';
import { Clapperboard, Clock, Play, RotateCcw, Video } from 'lucide-react';
import { type Language } from '../types';
import { type FarmEducationalVideo } from '../data/farms';

function isExternalEmbedUrl(url: string): boolean {
  const lower = url.toLowerCase();
  return lower.includes('youtube.com/embed/') || lower.includes('player.vimeo.com/');
}

export function FarmEducationalVideoPlayer({
  video,
  language,
  farmNameAr,
  farmNameEn,
}: {
  video: FarmEducationalVideo;
  language: Language;
  farmNameAr: string;
  farmNameEn: string;
}) {
  const isAr = language === 'ar';
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isStarted, setIsStarted] = useState(false);
  const [hasError, setHasError] = useState(false);

  const hasVideo = Boolean(video.videoUrl && video.videoUrl.trim().length > 0) && !hasError;
  const isEmbed = hasVideo && isExternalEmbedUrl(video.videoUrl);

  const handlePlay = () => {
    if (!hasVideo) return;
    setIsStarted(true);
    if (isEmbed) return;

    requestAnimationFrame(() => {
      const el = videoRef.current;
      if (!el) return;
      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Allow native controls if autoplay is blocked
        });
      }
    });
  };

  return (
    <div className="space-y-3 pt-2 border-t border-[#28543A]/10">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Clapperboard className="w-4 h-4 text-[#E66424]" />
          <h3 className="font-display font-bold text-base sm:text-lg text-[#28543A]">
            {isAr ? video.titleAr : video.titleEn}
          </h3>
        </div>
        {hasVideo && video.durationLabel && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#4F8B45]/10 text-[#28543A] text-xs font-semibold">
            <Clock className="w-3.5 h-3.5 text-[#4F8B45]" />
            <span className="font-mono-num">{video.durationLabel}</span>
          </span>
        )}
      </div>

      <p className="text-xs sm:text-sm text-[#1A2B20]/80 leading-relaxed">
        {isAr ? video.descriptionAr : video.descriptionEn}
      </p>

      <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#1A2B20] border-2 border-[#28543A]/15 shadow-xs">
        {!hasVideo ? (
          <div className="absolute inset-0 bg-gradient-to-br from-[#FFF9E9] via-[#FFF1C7] to-[#E6F2E0] flex flex-col items-center justify-center p-6 text-center space-y-2.5">
            <div className="w-14 h-14 rounded-2xl bg-white border border-[#28543A]/15 shadow-xs flex items-center justify-center text-[#4F8B45]">
              <Video className="w-7 h-7" />
            </div>
            <h4 className="font-display font-bold text-base sm:text-lg text-[#28543A]">
              {isAr
                ? `فيديو تعليمي لـ ${farmNameAr} قريبًا`
                : `${farmNameEn} Educational Video Coming Soon`}
            </h4>
            <p className="text-xs sm:text-sm text-[#28543A]/75 max-w-md leading-relaxed">
              {hasError
                ? isAr
                  ? 'تعذّر تحميل ملف الفيديو حاليًا. يمكنك إعادة المحاولة أو تحديث رابط الفيديو.'
                  : 'The video could not be loaded right now. Please retry or replace the video URL.'
                : isAr
                  ? 'سيتم إضافة الفيديو التعليمي لاستعراض المزرعة وأشجار المانجو والأنشطة الزراعية قريبًا.'
                  : 'An educational tour video showcasing the mango farm, trees, and agricultural activities will appear here once added.'}
            </p>
            {hasError && (
              <button
                type="button"
                onClick={() => {
                  setHasError(false);
                  setIsStarted(false);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#28543A] text-white text-xs font-bold hover:bg-[#1f422d] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? 'إعادة المحاولة' : 'Try Again'}</span>
              </button>
            )}
          </div>
        ) : isEmbed && isStarted ? (
          <iframe
            src={video.videoUrl}
            title={isAr ? video.titleAr : video.titleEn}
            className="absolute inset-0 w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <>
            <video
              ref={videoRef}
              src={video.videoUrl}
              poster={video.thumbnailUrl}
              controls={isStarted}
              playsInline
              preload="metadata"
              onError={() => setHasError(true)}
              className={`absolute inset-0 w-full h-full object-contain bg-[#1A2B20] ${
                isStarted ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            />

            {!isStarted && (
              <button
                type="button"
                onClick={handlePlay}
                aria-label={
                  isAr
                    ? `تشغيل الفيديو التعليمي لـ ${farmNameAr}`
                    : `Play educational video for ${farmNameEn}`
                }
                className="group absolute inset-0 w-full h-full text-start focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC928]"
              >
                {video.thumbnailUrl && (
                  <img
                    src={video.thumbnailUrl}
                    alt={isAr ? video.titleAr : video.titleEn}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A2B20]/80 via-[#1A2B20]/25 to-[#1A2B20]/10 group-hover:from-[#1A2B20]/70 transition-colors" />

                {video.durationLabel && (
                  <div className="absolute top-3 end-3 px-3 py-1 rounded-full bg-[#1A2B20]/80 backdrop-blur-xs text-white text-xs font-mono-num font-semibold border border-white/15">
                    {video.durationLabel}
                  </div>
                )}

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FFC928] text-[#28543A] shadow-xl flex items-center justify-center ring-4 sm:ring-8 ring-[#FFC928]/30 group-hover:scale-110 group-hover:bg-[#FF9638] group-hover:text-white transition-all duration-300">
                    <Play className="w-7 h-7 sm:w-9 sm:h-9 fill-current ms-1" />
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white space-y-0.5">
                  <div className="text-[11px] sm:text-xs font-bold text-[#FFC928]">
                    {isAr ? 'اضغط لتشغيل الفيديو التعليمي' : 'Click to play educational video'}
                  </div>
                  <div className="font-display font-bold text-sm sm:text-lg leading-snug">
                    {isAr ? video.titleAr : video.titleEn}
                  </div>
                </div>
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
