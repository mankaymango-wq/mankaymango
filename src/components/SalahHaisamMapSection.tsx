import React from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { ExternalLink, Navigation } from 'lucide-react';
import { type Language } from '../types';
import { ISMAILIA_FARMS } from '../data/farms';
import { FarmGoogleMap, buildFarmDirectionsHref } from './FarmGoogleMap';

export function SalahHaisamMapSection({ language }: { language: Language }) {
  const isAr = language === 'ar';
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '').trim();
  const salahFarm = ISMAILIA_FARMS[0];

  if (!apiKey) {
    return (
      <div className="bg-[#FFF9E9] border border-[#FFC928]/60 rounded-2xl p-6 text-center space-y-3">
        <p className="text-sm font-medium text-[#28543A]">
          {isAr
            ? 'خريطة جوجل التفاعلية جاهزة للعمل فور تفعيل مفتاح Google Maps API.'
            : 'Interactive Google Map is ready once VITE_GOOGLE_MAPS_API_KEY is available.'}
        </p>
        <a
          href={buildFarmDirectionsHref(salahFarm, null)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFC928] text-[#28543A] text-sm font-bold hover:bg-[#f5be18] transition-colors"
        >
          <Navigation className="w-4 h-4" />
          <span>{isAr ? 'الحصول على الاتجاهات' : 'Get Directions'}</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      libraries={['marker', 'places']}
      language={isAr ? 'ar' : 'en'}
      region="EG"
    >
      <FarmGoogleMap farm={salahFarm} language={language} />
    </APIProvider>
  );
}
