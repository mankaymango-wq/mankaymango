import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Compass,
  ExternalLink,
  Layers,
  LocateFixed,
  MapPin,
  Minus,
  Navigation,
  Plus,
  RotateCcw,
  Search,
} from 'lucide-react';
import { type Language } from '../types';
import { type IsmailiaFarm } from '../data/farms';

const ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

export interface VerifiedFarmPlace {
  placeId?: string;
  displayName: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
  plusCode?: string;
  googleMapsURI?: string;
  source: 'google_places_auto' | 'google_places_search' | 'map_verified';
}

interface NearbyLandmark {
  id: string;
  displayName: string;
  formattedAddress: string;
  primaryType?: string;
  location: google.maps.LatLngLiteral;
  googleMapsURI?: string;
}

function isQuotaOrBillingError(err: unknown): boolean {
  const raw = err instanceof Error ? err.message : String(err);
  const lower = raw.toLowerCase();
  return (
    lower.includes('resource_exhausted') ||
    lower.includes('over_query_limit') ||
    lower.includes('overquotamaperror') ||
    lower.includes('quotaexceeded') ||
    lower.includes('429')
  );
}

function triggerQuotaBannerIfNeeded(err: unknown) {
  if (isQuotaOrBillingError(err)) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
}

function matchesFarmKeywords(text: string, keywords: string[]): boolean {
  const normalized = text.toLowerCase();
  return keywords.some((kw) => normalized.includes(kw.toLowerCase()));
}

export function buildFarmDirectionsHref(
  farm: IsmailiaFarm,
  place: VerifiedFarmPlace | null
): string {
  if (place) {
    const dest = `${place.location.lat},${place.location.lng}`;
    if (place.placeId) {
      return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}&destination_place_id=${encodeURIComponent(place.placeId)}`;
    }
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(farm.mapsFallbackQuery)}`;
}

function MangoPinMarker({
  farmId,
  labelAr,
  isSelected,
}: {
  farmId: string;
  labelAr: string;
  isSelected: boolean;
}) {
  const gradId = `mangoPinGrad-${farmId}`;
  return (
    <div className="flex flex-col items-center select-none cursor-pointer group">
      <div
        className={`mb-1 px-2.5 py-1 rounded-full bg-[#28543A] text-white text-xs font-bold shadow-md border-2 border-[#FFC928] whitespace-nowrap transition-transform ${
          isSelected ? 'scale-105' : 'group-hover:scale-105'
        }`}
        dir="rtl"
      >
        {labelAr}
      </div>
      <svg
        width="44"
        height="54"
        viewBox="0 0 44 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-lg transition-transform group-hover:-translate-y-0.5"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="8" y1="8" x2="36" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFC928" />
            <stop offset="55%" stopColor="#FF9638" />
            <stop offset="100%" stopColor="#E66424" />
          </linearGradient>
        </defs>
        <path
          d="M22 52C22 52 39 36.5 39 22.5C39 12.835 31.3888 5 22 5C12.6112 5 5 12.835 5 22.5C5 36.5 22 52 22 52Z"
          fill="#FFFFFF"
          stroke="#28543A"
          strokeWidth="2.5"
        />
        <path d="M22 10.5C22 7.5 23.5 5.5 26 4" stroke="#28543A" strokeWidth="2.2" strokeLinecap="round" />
        <path
          d="M22.5 10.5C26 5.5 33 5.5 36 10C31.5 14 26 14 22.5 10.5Z"
          fill="#4F8B45"
          stroke="#28543A"
          strokeWidth="1.2"
        />
        <path
          d="M23 11.5C15 11.5 10 17.5 10 24.5C10 32.5 15.5 38.5 21.8 38.5C28 38.5 33.5 33 34 25.5C34.5 17.5 30.5 11.5 23 11.5Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M15.5 18C13.8 20.8 13.5 24.8 14.8 28.5"
          stroke="#FFF9E9"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeOpacity="0.8"
        />
      </svg>
    </div>
  );
}

function PlacesSearchWidget({
  language,
  biasLat,
  biasLng,
  onSelectPlace,
  onError,
}: {
  language: Language;
  biasLat: number;
  biasLng: number;
  onSelectPlace: (place: google.maps.places.Place) => void;
  onError: (msg: string) => void;
}) {
  const placesLib = useMapsLibrary('places');
  const containerRef = useRef<HTMLDivElement>(null);
  const onSelectRef = useRef(onSelectPlace);
  const onErrorRef = useRef(onError);
  onSelectRef.current = onSelectPlace;
  onErrorRef.current = onError;

  useEffect(() => {
    if (!placesLib || !containerRef.current) return;
    const container = containerRef.current;
    container.innerHTML = '';

    const autocomplete = new placesLib.PlaceAutocompleteElement();
    autocomplete.includedRegionCodes = ['eg'];
    autocomplete.locationBias = {
      center: { lat: biasLat, lng: biasLng },
      radius: 40000,
    };
    autocomplete.internalUsageAttributionIds = ATTRIBUTION_IDS;
    autocomplete.style.width = '100%';
    container.appendChild(autocomplete);

    const handleSelect = (e: Event) => {
      const event = e as google.maps.places.PlacePredictionSelectEvent;
      const place = event.placePrediction.toPlace();
      void place
        .fetchFields({
          fields: ['id', 'displayName', 'formattedAddress', 'location', 'viewport', 'googleMapsURI', 'plusCode'],
        })
        .then(() => {
          onSelectRef.current(place);
        })
        .catch((err: unknown) => {
          triggerQuotaBannerIfNeeded(err);
          onErrorRef.current(
            language === 'ar'
              ? 'تعذّر جلب تفاصيل الموقع المختار من خرائط جوجل.'
              : 'Could not load details for the selected Google Maps place.'
          );
        });
    };

    const handleGmpError = () => {
      onErrorRef.current(
        language === 'ar'
          ? 'حدث خطأ في خدمة البحث من خرائط جوجل.'
          : 'Google Places autocomplete encountered an error.'
      );
    };

    autocomplete.addEventListener('gmp-select', handleSelect);
    autocomplete.addEventListener('gmp-error', handleGmpError);

    return () => {
      autocomplete.removeEventListener('gmp-select', handleSelect);
      autocomplete.removeEventListener('gmp-error', handleGmpError);
      container.innerHTML = '';
    };
  }, [placesLib, biasLat, biasLng, language]);

  return (
    <div
      ref={containerRef}
      className="w-full rounded-xl overflow-hidden border border-[#28543A]/20 bg-white min-h-[42px]"
      aria-label={language === 'ar' ? 'ابحث عن موقع المزرعة في خرائط جوجل' : 'Search Google Maps for farm location'}
    />
  );
}

export function FarmGoogleMap({
  farm,
  language,
  onVerifiedPlaceChange,
}: {
  farm: IsmailiaFarm;
  language: Language;
  onVerifiedPlaceChange?: (farmId: IsmailiaFarm['id'], place: VerifiedFarmPlace | null) => void;
}) {
  const isAr = language === 'ar';
  const apiStatus = useApiLoadingStatus();
  const map = useMap(farm.id);
  const placesLib = useMapsLibrary('places');

  const [markerRef, farmMarker] = useAdvancedMarkerRef();
  const [landmarkMarkerRef, landmarkMarker] = useAdvancedMarkerRef();

  const [regionCenter, setRegionCenter] = useState<google.maps.LatLngLiteral | null>(null);
  const [verifiedPlace, setVerifiedPlace] = useState<VerifiedFarmPlace | null>(null);
  const [nearbyLandmarks, setNearbyLandmarks] = useState<NearbyLandmark[]>([]);
  const [selectedLandmark, setSelectedLandmark] = useState<NearbyLandmark | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [mapType, setMapType] = useState<'roadmap' | 'hybrid'>('roadmap');
  const [zoomLevel, setZoomLevel] = useState<number>(13);

  const [loadingStatus, setLoadingStatus] = useState<'loading' | 'verified' | 'needs_verification' | 'error'>('loading');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [manualQuery, setManualQuery] = useState('');
  const [searchingManual, setSearchingManual] = useState(false);

  const initLatchRef = useRef<string | null>(null);
  const nearbyLatchRef = useRef<string | null>(null);
  const onVerifiedRef = useRef(onVerifiedPlaceChange);
  onVerifiedRef.current = onVerifiedPlaceChange;

  const updateVerifiedPlace = useCallback(
    (next: VerifiedFarmPlace | null) => {
      setVerifiedPlace(next);
      onVerifiedRef.current?.(farm.id, next);
    },
    [farm.id]
  );

  const fetchNearbyLandmarks = useCallback(
    async (center: google.maps.LatLngLiteral, excludePlaceId?: string) => {
      if (!placesLib) return;
      const nearbyKey = `${farm.id}:${center.lat.toFixed(4)},${center.lng.toFixed(4)}`;
      if (nearbyLatchRef.current === nearbyKey) return;
      nearbyLatchRef.current = nearbyKey;

      try {
        const { places } = await placesLib.Place.searchNearby({
          locationRestriction: {
            center,
            radius: 5000,
          },
          maxResultCount: 6,
          rankPreference: placesLib.SearchNearbyRankPreference.DISTANCE,
          fields: ['id', 'displayName', 'formattedAddress', 'location', 'primaryTypeDisplayName', 'googleMapsURI'],
          internalUsageAttributionIds: ATTRIBUTION_IDS,
        });

        const parsed: NearbyLandmark[] = [];
        for (const p of places || []) {
          if (!p.location || (excludePlaceId && p.id === excludePlaceId)) continue;
          parsed.push({
            id: p.id,
            displayName: p.displayName || (isAr ? 'معلم قريب' : 'Nearby Landmark'),
            formattedAddress: p.formattedAddress || '',
            primaryType: p.primaryTypeDisplayName || undefined,
            location: { lat: p.location.lat(), lng: p.location.lng() },
            googleMapsURI: p.googleMapsURI || undefined,
          });
          if (parsed.length >= 5) break;
        }
        setNearbyLandmarks(parsed);
      } catch (err: unknown) {
        triggerQuotaBannerIfNeeded(err);
      }
    },
    [placesLib, farm.id, isAr]
  );

  // Initial Google Maps Places lookup for this farm (zero guessed coordinates)
  useEffect(() => {
    if (!placesLib) return;
    if (initLatchRef.current === farm.id) return;
    initLatchRef.current = farm.id;

    let cancelled = false;

    async function resolveInitialLocation() {
      if (!placesLib) return;
      setLoadingStatus('loading');

      try {
        let savedId = '';
        try {
          savedId = localStorage.getItem(farm.storageKey) || '';
        } catch {
          savedId = '';
        }

        if (savedId) {
          const savedPlace = new placesLib.Place({ id: savedId });
          await savedPlace.fetchFields({
            fields: ['id', 'displayName', 'formattedAddress', 'location', 'viewport', 'googleMapsURI', 'plusCode'],
          });
          if (!cancelled && savedPlace.location) {
            const loc = { lat: savedPlace.location.lat(), lng: savedPlace.location.lng() };
            const info: VerifiedFarmPlace = {
              placeId: savedPlace.id,
              displayName: savedPlace.displayName || farm.nameAr,
              formattedAddress: savedPlace.formattedAddress || '',
              location: loc,
              plusCode: savedPlace.plusCode?.globalCode || undefined,
              googleMapsURI: savedPlace.googleMapsURI || undefined,
              source: 'google_places_auto',
            };
            updateVerifiedPlace(info);
            setRegionCenter(loc);
            setZoomLevel(15);
            setLoadingStatus('verified');
            void fetchNearbyLandmarks(loc, savedPlace.id);
            return;
          }
        }

        for (const textQuery of farm.mapsSearchQueries) {
          const { places } = await placesLib.Place.searchByText({
            textQuery,
            region: 'eg',
            maxResultCount: 5,
            fields: ['id', 'displayName', 'formattedAddress', 'location', 'viewport', 'googleMapsURI', 'plusCode'],
            internalUsageAttributionIds: ATTRIBUTION_IDS,
          });

          const match = (places || []).find(
            (p) =>
              p.location &&
              (matchesFarmKeywords(p.displayName || '', farm.mapsMatchKeywords) ||
                matchesFarmKeywords(p.formattedAddress || '', farm.mapsMatchKeywords))
          );

          if (!cancelled && match && match.location) {
            const loc = { lat: match.location.lat(), lng: match.location.lng() };
            const info: VerifiedFarmPlace = {
              placeId: match.id,
              displayName: match.displayName || farm.nameAr,
              formattedAddress: match.formattedAddress || '',
              location: loc,
              plusCode: match.plusCode?.globalCode || undefined,
              googleMapsURI: match.googleMapsURI || undefined,
              source: 'google_places_auto',
            };
            try {
              localStorage.setItem(farm.storageKey, match.id);
            } catch {
              // ignore storage failures
            }
            updateVerifiedPlace(info);
            setRegionCenter(loc);
            setZoomLevel(15);
            setLoadingStatus('verified');
            void fetchNearbyLandmarks(loc, match.id);
            return;
          }
        }

        // No exact public Google Place match yet — fetch verified Ismailia Governorate viewport
        const { places: regionPlaces } = await placesLib.Place.searchByText({
          textQuery: 'Ismailia, Egypt',
          region: 'eg',
          maxResultCount: 1,
          fields: ['id', 'displayName', 'formattedAddress', 'location', 'viewport'],
          internalUsageAttributionIds: ATTRIBUTION_IDS,
        });

        const ismailia = regionPlaces?.[0];
        if (!cancelled && ismailia?.location) {
          const govLoc = { lat: ismailia.location.lat(), lng: ismailia.location.lng() };
          setRegionCenter(govLoc);
          setZoomLevel(12);
          setLoadingStatus('needs_verification');
        } else if (!cancelled) {
          setLoadingStatus('error');
          setStatusMessage(
            isAr
              ? 'تعذّر تحميل بيانات المنطقة من خرائط جوجل.'
              : 'Could not retrieve Ismailia location data from Google Maps.'
          );
        }
      } catch (err: unknown) {
        if (cancelled) return;
        triggerQuotaBannerIfNeeded(err);
        setLoadingStatus('error');
        setStatusMessage(
          err instanceof Error
            ? err.message
            : isAr
              ? 'تعذّر التحقق من الموقع عبر خرائط جوجل.'
              : 'Unable to verify location through Google Maps Platform.'
        );
      }
    }

    void resolveInitialLocation();
    return () => {
      cancelled = true;
    };
  }, [placesLib, farm.id, farm.nameAr, farm.storageKey, farm.mapsSearchQueries, farm.mapsMatchKeywords, fetchNearbyLandmarks, updateVerifiedPlace, isAr]);

  const applyVerifiedPlace = useCallback(
    (place: google.maps.places.Place, source: VerifiedFarmPlace['source']) => {
      if (!place.location) return;
      const loc = { lat: place.location.lat(), lng: place.location.lng() };
      const info: VerifiedFarmPlace = {
        placeId: place.id,
        displayName: place.displayName || farm.nameAr,
        formattedAddress: place.formattedAddress || '',
        location: loc,
        plusCode: place.plusCode?.globalCode || undefined,
        googleMapsURI: place.googleMapsURI || undefined,
        source,
      };
      if (place.id) {
        try {
          localStorage.setItem(farm.storageKey, place.id);
        } catch {
          // ignore
        }
      }
      updateVerifiedPlace(info);
      setRegionCenter(loc);
      setSelectedLandmark(null);
      setInfoOpen(true);
      setLoadingStatus('verified');
      setStatusMessage('');
      if (map) {
        map.panTo(loc);
        map.setZoom(16);
      }
      void fetchNearbyLandmarks(loc, place.id);
    },
    [map, farm.nameAr, farm.storageKey, fetchNearbyLandmarks, updateVerifiedPlace]
  );

  const handleManualTextSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!placesLib || !manualQuery.trim()) return;
    setSearchingManual(true);
    setStatusMessage('');
    try {
      const { places } = await placesLib.Place.searchByText({
        textQuery: `${manualQuery.trim()} الإسماعيلية مصر`,
        region: 'eg',
        maxResultCount: 1,
        locationBias: regionCenter ? { center: regionCenter, radius: 40000 } : undefined,
        fields: ['id', 'displayName', 'formattedAddress', 'location', 'viewport', 'googleMapsURI', 'plusCode'],
        internalUsageAttributionIds: ATTRIBUTION_IDS,
      });
      const hit = places?.[0];
      if (hit && hit.location) {
        applyVerifiedPlace(hit, 'google_places_search');
      } else {
        setStatusMessage(
          isAr
            ? 'لم يُعثر على نتائج مطابقة في خرائط جوجل. جرّب كتابة اسم القرية أو الطريق أو اضغط مباشرة على الخريطة.'
            : 'No matching Google Maps result found. Try a village/road name or tap directly on the map.'
        );
      }
    } catch (err: unknown) {
      triggerQuotaBannerIfNeeded(err);
      setStatusMessage(
        isAr ? 'تعذّر إجراء البحث عبر خرائط جوجل.' : 'Google Places search could not complete.'
      );
    } finally {
      setSearchingManual(false);
    }
  };

  const handleMapTapPin = useCallback(
    async (latLng: google.maps.LatLngLiteral) => {
      if (!placesLib) return;
      setSelectedLandmark(null);
      setStatusMessage('');
      nearbyLatchRef.current = null;

      let nearestPlaceAddress = '';
      try {
        const { places } = await placesLib.Place.searchNearby({
          locationRestriction: { center: latLng, radius: 3000 },
          maxResultCount: 5,
          rankPreference: placesLib.SearchNearbyRankPreference.DISTANCE,
          fields: ['id', 'displayName', 'formattedAddress', 'location', 'primaryTypeDisplayName', 'googleMapsURI'],
          internalUsageAttributionIds: ATTRIBUTION_IDS,
        });
        const list: NearbyLandmark[] = [];
        for (const p of places || []) {
          if (!p.location) continue;
          if (!nearestPlaceAddress && p.formattedAddress) {
            nearestPlaceAddress = p.formattedAddress;
          }
          list.push({
            id: p.id,
            displayName: p.displayName || (isAr ? 'معلم قريب' : 'Nearby Landmark'),
            formattedAddress: p.formattedAddress || '',
            primaryType: p.primaryTypeDisplayName || undefined,
            location: { lat: p.location.lat(), lng: p.location.lng() },
            googleMapsURI: p.googleMapsURI || undefined,
          });
        }
        setNearbyLandmarks(list);
      } catch (err: unknown) {
        triggerQuotaBannerIfNeeded(err);
      }

      updateVerifiedPlace({
        displayName: farm.nameAr,
        formattedAddress:
          nearestPlaceAddress ||
          (isAr ? 'الإسماعيلية، مصر (نقطة محددة على الخريطة)' : 'Ismailia, Egypt (Map-verified pin)'),
        location: latLng,
        source: 'map_verified',
      });
      setInfoOpen(true);
      setLoadingStatus('verified');
      if (map) {
        map.panTo(latLng);
      }
    },
    [placesLib, map, farm.nameAr, updateVerifiedPlace, isAr]
  );

  const handleResetPin = () => {
    try {
      localStorage.removeItem(farm.storageKey);
    } catch {
      // ignore
    }
    updateVerifiedPlace(null);
    setNearbyLandmarks([]);
    setSelectedLandmark(null);
    setInfoOpen(false);
    setLoadingStatus('needs_verification');
    if (map && regionCenter) {
      map.setCenter(regionCenter);
      map.setZoom(12);
    }
  };

  const handleZoomIn = () => {
    if (!map) return;
    const next = Math.min(20, (map.getZoom() ?? zoomLevel) + 1);
    map.setZoom(next);
    setZoomLevel(next);
  };

  const handleZoomOut = () => {
    if (!map) return;
    const next = Math.max(6, (map.getZoom() ?? zoomLevel) - 1);
    map.setZoom(next);
    setZoomLevel(next);
  };

  const handleRecenter = () => {
    if (!map) return;
    const target = verifiedPlace?.location ?? regionCenter;
    if (!target) return;
    map.panTo(target);
    map.setZoom(verifiedPlace ? 16 : 12);
  };

  if (apiStatus === APILoadingStatus.AUTH_FAILURE || apiStatus === APILoadingStatus.FAILED) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-center space-y-3">
        <p className="text-sm font-semibold text-amber-900">
          {isAr
            ? 'تعذّر تحميل خرائط جوجل في هذه الجلسة. يمكنك فتح الموقع مباشرة عبر خرائط جوجل.'
            : 'Unable to load interactive Google Maps in this session. You can open the location directly on Google Maps.'}
        </p>
        <a
          href={buildFarmDirectionsHref(farm, verifiedPlace)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#28543A] text-white text-sm font-bold hover:bg-[#1f422d] transition-colors"
        >
          <Navigation className="w-4 h-4 text-[#FFC928]" />
          <span>{isAr ? 'فتح في خرائط جوجل' : 'Open in Google Maps'}</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-80" />
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {loadingStatus === 'needs_verification' && regionCenter && (
        <div className="bg-[#FFF9E9] border border-[#FFC928]/60 rounded-2xl p-4 sm:p-5 space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FFC928] text-[#28543A] flex items-center justify-center shrink-0">
              <Search className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <h4 className="font-display font-bold text-sm sm:text-base text-[#28543A]">
                {isAr
                  ? `تأكيد موقع «${farm.nameAr}» عبر خرائط جوجل`
                  : `Verify Exact Location of «${farm.nameAr}» on Google Maps`}
              </h4>
              <p className="text-xs sm:text-sm text-[#28543A]/80 leading-relaxed">
                {isAr
                  ? 'لم يُعثر على سجل عام موثق بالاسم الدقيق حتى الآن، ولا يتم تخمين أي إحداثيات. ابحث عن اسم المنطقة أو الطريق بالإسماعيلية أو اضغط مباشرة على الخريطة لتثبيت دبوس المزرعة.'
                  : 'No public Google Maps listing was found under this exact name yet, and coordinates are never guessed. Search a road or district in Ismailia below or tap the farm’s location directly on the map to pin it.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div>
              <label className="block text-[11px] font-semibold text-[#28543A]/75 mb-1">
                {isAr ? 'الإكمال التلقائي من خرائط جوجل' : 'Google Places Autocomplete'}
              </label>
              <PlacesSearchWidget
                language={language}
                biasLat={regionCenter.lat}
                biasLng={regionCenter.lng}
                onSelectPlace={(p) => applyVerifiedPlace(p, 'google_places_search')}
                onError={(msg) => setStatusMessage(msg)}
              />
            </div>
            <form onSubmit={(e) => void handleManualTextSearch(e)} className="flex flex-col justify-end">
              <label className="block text-[11px] font-semibold text-[#28543A]/75 mb-1">
                {isAr ? 'أو ابحث باسم المنطقة / الطريق بالإسماعيلية' : 'Or search road / district in Ismailia'}
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={manualQuery}
                  onChange={(e) => setManualQuery(e.target.value)}
                  placeholder={isAr ? 'مثال: أبو عطوة، طريق فايد، الكرنك...' : 'e.g. Fayed Road, Al-Karnak...'}
                  className="flex-1 min-w-0 px-3.5 py-2 rounded-xl border border-[#28543A]/20 bg-white text-sm text-[#1A2B20] focus:outline-none focus:border-[#28543A]"
                />
                <button
                  type="submit"
                  disabled={searchingManual || !manualQuery.trim()}
                  className="px-4 py-2 rounded-xl bg-[#28543A] text-white text-xs sm:text-sm font-semibold hover:bg-[#1f422d] disabled:opacity-50 shrink-0"
                >
                  {searchingManual ? (isAr ? 'بحث...' : 'Searching...') : isAr ? 'بحث' : 'Find'}
                </button>
              </div>
            </form>
          </div>

          {statusMessage && (
            <p className="text-xs font-medium text-[#B3431B] bg-[#E66424]/10 rounded-xl px-3 py-2">
              {statusMessage}
            </p>
          )}
        </div>
      )}

      {loadingStatus === 'error' && statusMessage && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs sm:text-sm text-amber-900">
          {statusMessage}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border-2 border-[#28543A]/15 bg-[#FFF9E9] shadow-xs h-[340px] sm:h-[400px] lg:h-[440px]">
          {regionCenter ? (
            <>
              <GoogleMap
                id={farm.id}
                mapId="DEMO_MAP_ID"
                defaultCenter={regionCenter}
                defaultZoom={zoomLevel}
                gestureHandling="greedy"
                zoomControl={true}
                fullscreenControl={true}
                streetViewControl={false}
                mapTypeControl={false}
                mapTypeId={mapType}
                internalUsageAttributionIds={ATTRIBUTION_IDS}
                onZoomChanged={(ev) => setZoomLevel(Math.round(ev.detail.zoom))}
                onClick={(ev) => {
                  if (ev.detail.latLng) {
                    void handleMapTapPin(ev.detail.latLng);
                  }
                }}
                style={{ width: '100%', height: '100%' }}
                className="w-full h-full"
              >
                {verifiedPlace && (
                  <AdvancedMarker
                    ref={markerRef}
                    position={verifiedPlace.location}
                    title={farm.nameAr}
                    anchorLeft="-50%"
                    anchorTop="-100%"
                    onClick={() => {
                      setSelectedLandmark(null);
                      setInfoOpen(true);
                    }}
                  >
                    <MangoPinMarker farmId={farm.id} labelAr={farm.nameAr} isSelected={infoOpen} />
                  </AdvancedMarker>
                )}

                {verifiedPlace && infoOpen && farmMarker && (
                  <InfoWindow
                    anchor={farmMarker}
                    maxWidth={260}
                    onCloseClick={() => setInfoOpen(false)}
                  >
                    <div className="p-1 space-y-2 text-start" dir={isAr ? 'rtl' : 'ltr'}>
                      <div className="flex items-center gap-2">
                        <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#FFC928] ring-2 ring-[#28543A]" />
                        <strong className="text-sm font-bold text-[#28543A]" dir="rtl">
                          {farm.nameAr}
                        </strong>
                      </div>
                      {verifiedPlace.formattedAddress && (
                        <p className="text-xs text-[#1A2B20]/80 leading-snug">
                          {verifiedPlace.formattedAddress}
                        </p>
                      )}
                      <p className="text-[11px] font-mono-num text-[#4F8B45]" dir="ltr">
                        {verifiedPlace.location.lat.toFixed(5)}, {verifiedPlace.location.lng.toFixed(5)}
                      </p>
                      <a
                        href={buildFarmDirectionsHref(farm, verifiedPlace)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFC928] text-[#28543A] text-xs font-bold hover:bg-[#f5be18]"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>{isAr ? 'الاتجاهات' : 'Get Directions'}</span>
                      </a>
                    </div>
                  </InfoWindow>
                )}

                {nearbyLandmarks.map((lm) => (
                  <AdvancedMarker
                    key={lm.id}
                    ref={selectedLandmark?.id === lm.id ? landmarkMarkerRef : undefined}
                    position={lm.location}
                    title={lm.displayName}
                    onClick={() => {
                      setInfoOpen(false);
                      setSelectedLandmark(lm);
                    }}
                  >
                    <div className="w-7 h-7 rounded-full bg-[#4F8B45] border-2 border-white shadow-md flex items-center justify-center text-white hover:scale-110 transition-transform">
                      <MapPin className="w-3.5 h-3.5" />
                    </div>
                  </AdvancedMarker>
                ))}

                {selectedLandmark && landmarkMarker && (
                  <InfoWindow
                    anchor={landmarkMarker}
                    maxWidth={220}
                    onCloseClick={() => setSelectedLandmark(null)}
                  >
                    <div className="p-1 space-y-1" dir={isAr ? 'rtl' : 'ltr'}>
                      <div className="text-xs font-bold text-[#28543A]">{selectedLandmark.displayName}</div>
                      {selectedLandmark.primaryType && (
                        <div className="text-[11px] text-[#4F8B45] font-medium">
                          {selectedLandmark.primaryType}
                        </div>
                      )}
                      {selectedLandmark.formattedAddress && (
                        <div className="text-[11px] text-[#1A2B20]/75">
                          {selectedLandmark.formattedAddress}
                        </div>
                      )}
                    </div>
                  </InfoWindow>
                )}
              </GoogleMap>

              <div className="absolute top-3 start-3 z-10 flex flex-col gap-2">
                <div className="bg-white/95 backdrop-blur-xs border border-[#28543A]/15 rounded-2xl shadow-md overflow-hidden flex flex-col">
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    aria-label={isAr ? 'تكبير الخريطة' : 'Zoom in'}
                    className="w-10 h-10 flex items-center justify-center text-[#28543A] hover:bg-[#FFC928]/35 transition-colors border-b border-[#28543A]/10"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    aria-label={isAr ? 'تصغير الخريطة' : 'Zoom out'}
                    className="w-10 h-10 flex items-center justify-center text-[#28543A] hover:bg-[#FFC928]/35 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleRecenter}
                  aria-label={isAr ? 'توسيط الخريطة على المزرعة' : 'Center on farm'}
                  className="w-10 h-10 rounded-2xl bg-white/95 backdrop-blur-xs border border-[#28543A]/15 shadow-md flex items-center justify-center text-[#28543A] hover:bg-[#FFC928]/35 transition-colors"
                >
                  <LocateFixed className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setMapType((prev) => (prev === 'roadmap' ? 'hybrid' : 'roadmap'))}
                  aria-label={isAr ? 'تبديل عرض القمر الصناعي' : 'Toggle satellite view'}
                  title={isAr ? 'تبديل القمر الصناعي' : 'Toggle satellite view'}
                  className={`w-10 h-10 rounded-2xl border shadow-md flex items-center justify-center transition-colors ${
                    mapType === 'hybrid'
                      ? 'bg-[#28543A] text-[#FFC928] border-[#28543A]'
                      : 'bg-white/95 text-[#28543A] border-[#28543A]/15 hover:bg-[#FFC928]/35'
                  }`}
                >
                  <Layers className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#FFC928]/30 text-[#28543A] flex items-center justify-center animate-pulse">
                <Compass className="w-6 h-6" />
              </div>
              <p className="text-sm font-medium text-[#28543A]/75">
                {isAr
                  ? `جارٍ التحقق من موقع ${farm.nameAr} عبر خرائط جوجل...`
                  : `Verifying ${farm.nameAr} location via Google Maps...`}
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 bg-[#FFF9E9]/65 border border-[#28543A]/12 rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFC928]/35 text-[#28543A] text-[11px] font-bold mb-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#E66424]" />
                  <span>
                    {verifiedPlace
                      ? isAr
                        ? 'موقع محدد على خرائط جوجل'
                        : 'Verified on Google Maps'
                      : isAr
                        ? 'الإسماعيلية · بانتظار تأكيد النقطة'
                        : 'Ismailia · Confirm Location'}
                  </span>
                </span>
                <h4 className="font-display font-bold text-lg text-[#28543A]" dir="rtl">
                  {farm.nameAr}
                </h4>
              </div>

              {verifiedPlace && (
                <button
                  type="button"
                  onClick={handleResetPin}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-[#28543A]/15 bg-white text-xs font-semibold text-[#28543A]/75 hover:text-[#28543A]"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{isAr ? 'تعديل' : 'Change'}</span>
                </button>
              )}
            </div>

            <div className="rounded-xl bg-white border border-[#28543A]/10 p-3.5 space-y-2">
              <div className="text-[11px] font-bold text-[#4F8B45]">
                {isAr ? 'العنوان الموثق' : 'Verified Address'}
              </div>
              <p className="text-xs sm:text-sm text-[#1A2B20] leading-relaxed">
                {verifiedPlace?.formattedAddress || (isAr ? farm.contact.addressAr : farm.contact.addressEn)}
              </p>
              {verifiedPlace && (
                <div className="pt-2 border-t border-[#28543A]/10 flex items-center justify-between text-xs text-[#28543A]/80">
                  <span className="font-semibold">{isAr ? 'الإحداثيات:' : 'Coordinates:'}</span>
                  <span className="font-mono-num" dir="ltr">
                    {verifiedPlace.location.lat.toFixed(5)}, {verifiedPlace.location.lng.toFixed(5)}
                  </span>
                </div>
              )}
              {verifiedPlace?.plusCode && (
                <div className="flex items-center justify-between text-xs text-[#28543A]/80">
                  <span className="font-semibold">Plus Code:</span>
                  <span className="font-mono-num" dir="ltr">
                    {verifiedPlace.plusCode}
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-[#28543A]">
                {isAr ? 'معالم قريبة موثقة' : 'Verified Nearby Landmarks'}
              </div>
              {nearbyLandmarks.length > 0 ? (
                <ul className="space-y-1.5 max-h-36 overflow-y-auto pe-1">
                  {nearbyLandmarks.map((lm) => (
                    <li key={lm.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setInfoOpen(false);
                          setSelectedLandmark(lm);
                          if (map) {
                            map.panTo(lm.location);
                            map.setZoom(15);
                          }
                        }}
                        className={`w-full text-start px-3 py-2 rounded-xl border text-xs transition-colors flex items-start gap-2 ${
                          selectedLandmark?.id === lm.id
                            ? 'bg-[#FFC928]/25 border-[#FF9638]'
                            : 'bg-white border-[#28543A]/10 hover:border-[#4F8B45]'
                        }`}
                      >
                        <MapPin className="w-3.5 h-3.5 text-[#4F8B45] shrink-0 mt-0.5" />
                        <div className="min-w-0 flex-1">
                          <div className="font-semibold text-[#28543A] truncate">{lm.displayName}</div>
                          {lm.primaryType && (
                            <div className="text-[11px] text-[#28543A]/65 truncate">{lm.primaryType}</div>
                          )}
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-[#28543A]/70 bg-white rounded-xl px-3 py-2.5 border border-[#28543A]/10">
                  {verifiedPlace
                    ? isAr
                      ? 'جارٍ جلب أقرب المعالم حول هذا الموقع من خرائط جوجل...'
                      : 'Fetching nearby landmarks from Google Maps...'
                    : isAr
                      ? 'ستظهر المعالم القريبة الموثقة بمجرد تثبيت موقع المزرعة.'
                      : 'Verified nearby landmarks appear once the farm pin is confirmed.'}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-[#28543A]/10">
            <a
              href={buildFarmDirectionsHref(farm, verifiedPlace)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#FFC928] text-[#28543A] font-bold text-sm hover:bg-[#f5be18] transition-colors shadow-xs"
            >
              <Navigation className="w-4 h-4" />
              <span>{isAr ? 'الحصول على الاتجاهات' : 'Get Directions'}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
            {verifiedPlace?.googleMapsURI && (
              <a
                href={verifiedPlace.googleMapsURI}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-[#28543A]/20 bg-white text-xs font-semibold text-[#28543A] hover:bg-[#FFF9E9]"
              >
                <span>{isAr ? 'فتح الصفحة على خرائط جوجل' : 'View Place on Google Maps'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
