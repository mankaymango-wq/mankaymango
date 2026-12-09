import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown, Globe, HeadphonesIcon, User as UserIcon } from 'lucide-react';
import { type Language, type PageId } from '../types';
import { NAV_ITEMS, UI_TEXT } from '../data/translations';
import { MangoWorldLogo } from './MangoIllustrations';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  language: Language;
  onToggleLanguage: (lang: Language) => void;
  userName?: string;
  userPoints?: number;
}

export function Navbar({
  currentPage,
  onNavigate,
  language,
  onToggleLanguage,
  userName,
  userPoints,
}: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const guideRef = useRef<HTMLDivElement>(null);
  const t = UI_TEXT[language];

  const guideItems = NAV_ITEMS.filter((item) => item.group === 'guide');
  const isGuideActive = guideItems.some((item) => item.id === currentPage);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (guideRef.current && !guideRef.current.contains(e.target as Node)) {
        setGuideOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectPage = (page: PageId) => {
    onNavigate(page);
    setGuideOpen(false);
    setDrawerOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFF9E9]/95 backdrop-blur-md border-b border-[#28543A]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line brand mark */}
        <button
          type="button"
          onClick={() => handleSelectPage('home')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-start focus-visible:outline-2 focus-visible:outline-[#28543A] rounded-lg"
        >
          <MangoWorldLogo className="w-8 h-8 shrink-0" />
          <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-[#28543A]">
            {t.brandTitle}
          </span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#28543A]/80" aria-label="Main navigation">
          <button
            type="button"
            onClick={() => handleSelectPage('home')}
            className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
              currentPage === 'home'
                ? 'border-[#FF9638] text-[#28543A] font-semibold'
                : 'border-transparent hover:text-[#28543A]'
            }`}
          >
            {language === 'ar' ? 'الرئيسية' : 'Home'}
          </button>

          <div className="relative" ref={guideRef}>
            <button
              type="button"
              onClick={() => setGuideOpen((prev) => !prev)}
              aria-expanded={guideOpen}
              className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 flex items-center gap-1 transition-colors ${
                isGuideActive
                  ? 'border-[#FF9638] text-[#28543A] font-semibold'
                  : 'border-transparent hover:text-[#28543A]'
              }`}
            >
              <span>{t.discoverMenu}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${guideOpen ? 'rotate-180' : ''}`} />
            </button>

            {guideOpen && (
              <div className="absolute top-full mt-2 start-0 w-64 bg-white border border-[#28543A]/15 rounded-2xl shadow-lg py-2 z-50">
                {guideItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectPage(item.id)}
                    className={`w-full text-start px-4 py-2.5 text-sm transition-colors flex items-center justify-between ${
                      currentPage === item.id
                        ? 'bg-[#FFF9E9] text-[#28543A] font-semibold'
                        : 'text-[#28543A]/80 hover:bg-[#FFF9E9]/70 hover:text-[#28543A]'
                    }`}
                  >
                    <span>{language === 'ar' ? item.labelAr : item.labelEn}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleSelectPage('games')}
            className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
              currentPage === 'games'
                ? 'border-[#FF9638] text-[#28543A] font-semibold'
                : 'border-transparent hover:text-[#28543A]'
            }`}
          >
            {language === 'ar' ? 'الألعاب والاختبارات' : 'Games & Quizzes'}
          </button>

          <button
            type="button"
            onClick={() => handleSelectPage('rewards')}
            className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
              currentPage === 'rewards'
                ? 'border-[#FF9638] text-[#28543A] font-semibold'
                : 'border-transparent hover:text-[#28543A]'
            }`}
          >
            {language === 'ar' ? 'مكافآتي' : 'My Rewards'}
          </button>

          <button
            type="button"
            onClick={() => handleSelectPage('support')}
            className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
              currentPage === 'support'
                ? 'border-[#FF9638] text-[#28543A] font-semibold'
                : 'border-transparent hover:text-[#28543A]'
            }`}
          >
            {language === 'ar' ? 'الدعم الفني' : 'Technical Support'}
          </button>
        </nav>

        {/* Zone 3: Language Switcher & Primary Account Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onToggleLanguage(language === 'en' ? 'ar' : 'en')}
            aria-label={language === 'en' ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية'}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#28543A]/20 bg-white text-xs font-semibold text-[#28543A] hover:bg-[#FFC928]/20 transition-colors whitespace-nowrap shrink-0"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{language === 'en' ? 'العربية' : 'English'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectPage('account')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#28543A] text-white text-xs font-semibold hover:bg-[#1f422d] transition-colors whitespace-nowrap shrink-0"
          >
            <UserIcon className="w-3.5 h-3.5" />
            <span className="max-w-[120px] truncate">
              {userName
                ? `${userName} · ${userPoints ?? 0}`
                : language === 'ar'
                  ? 'حسابي'
                  : 'My Account'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={t.allSections}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#28543A]/20 bg-white text-[#28543A] hover:bg-[#FFC928]/20 transition-colors"
          >
            {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Full Navigation Drawer (All 11 Required Pages) */}
      {drawerOpen && (
        <div className="border-t border-[#28543A]/12 bg-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#28543A]/70">{t.allSections}</span>
              <button
                type="button"
                onClick={() => handleSelectPage('support')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F8B45] hover:underline"
              >
                <HeadphonesIcon className="w-3.5 h-3.5" />
                <span>{t.supportButton}</span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {NAV_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPage(item.id)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-start transition-colors ${
                    currentPage === item.id
                      ? 'bg-[#FFC928]/25 text-[#28543A] font-semibold'
                      : 'bg-[#FFF9E9]/60 text-[#28543A]/85 hover:bg-[#FFF9E9]'
                  }`}
                >
                  <span className="font-mono-num text-xs text-[#28543A]/60 w-5">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="truncate">{language === 'ar' ? item.labelAr : item.labelEn}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
