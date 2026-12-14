import React, { useState, useEffect } from 'react';
import { type User } from 'firebase/auth';
import { HeadphonesIcon } from 'lucide-react';
import {
  type Language,
  type PageId,
  type BadgeId,
  type ActivityType,
  type Difficulty,
  type UserAccountDoc,
  type ActivityRecord,
} from './types';
import {
  initAuth,
  ensureUserDocument,
  subscribeToUserAccount,
  subscribeToUserActivities,
  updateVarietyDiscovery,
  saveGamificationProgress,
  updateUserProfile,
} from './firebase';
import { UI_TEXT } from './data/translations';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { VarietiesPage } from './components/VarietiesPage';
import { HistoryPage } from './components/HistoryPage';
import { IsmailiaPage } from './components/IsmailiaPage';
import { FarmPage } from './components/FarmPage';
import { EconomyPage } from './components/EconomyPage';
import { StatisticsPage } from './components/StatisticsPage';
import { BenefitsPage } from './components/BenefitsPage';
import { GamesPage } from './components/GamesPage';
import { RewardsPage } from './components/RewardsPage';
import { AccountPage } from './components/AccountPage';
import { SupportPage } from './components/SupportPage';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [account, setAccount] = useState<UserAccountDoc | null>(null);
  const [activities, setActivities] = useState<ActivityRecord[]>([]);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  // Local session progress when browsing before signing in
  const [guestProgress, setGuestProgress] = useState({
    points: 0,
    completedGamesCount: 0,
    completedQuizzesCount: 0,
    correctAnswers: 0,
    discoveredVarieties: [] as string[],
    completedActivityKeys: [] as string[],
    unlockedBadges: [] as BadgeId[],
    certificateUnlocked: false,
    certificateDate: '',
  });

  // Sync HTML dir and lang attributes immediately on language switch
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsubAuth = initAuth((user) => {
      setFirebaseUser(user);
      if (user && user.emailVerified) {
        void ensureUserDocument(user, { preferredLanguage: language });
      } else {
        setAccount(null);
        setActivities([]);
      }
    });
    return () => unsubAuth();
  }, []);

  // Subscribe to Firestore user account & activities when verified user is signed in
  useEffect(() => {
    if (!firebaseUser || !firebaseUser.emailVerified) {
      return;
    }
    const unsubUser = subscribeToUserAccount(firebaseUser.uid, (docData) => {
      setAccount(docData);
      if (docData?.preferredLanguage && docData.preferredLanguage !== language) {
        setLanguage(docData.preferredLanguage);
      }
    });
    const unsubAct = subscribeToUserActivities(firebaseUser.uid, (list) => {
      setActivities(list);
    });
    return () => {
      unsubUser();
      unsubAct();
    };
  }, [firebaseUser]);

  const handleToggleLanguage = (nextLang: Language) => {
    setLanguage(nextLang);
    if (firebaseUser && firebaseUser.emailVerified && account) {
      void updateUserProfile(firebaseUser.uid, {
        fullName: account.fullName,
        username: account.username,
        photoDataUrl: account.photoDataUrl,
        preferredLanguage: nextLang,
      });
    }
  };

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const computeUnlockedBadges = (params: {
    existing: BadgeId[];
    completedQuizzesCount: number;
    discoveredCount: number;
    isIsmailiaChallenge: boolean;
    points: number;
  }): BadgeId[] => {
    const set = new Set<BadgeId>(params.existing);
    if (params.completedQuizzesCount >= 1) set.add('mango_beginner');
    if (params.discoveredCount >= 5) set.add('mango_explorer');
    if (params.completedQuizzesCount >= 3) set.add('mango_expert');
    if (params.isIsmailiaChallenge) set.add('ismailia_ambassador');
    if (params.points >= 500) set.add('mango_master');
    return Array.from(set);
  };

  const handleDiscoverVariety = async (varietyId: string) => {
    const currentDiscovered = account ? account.discoveredVarieties : guestProgress.discoveredVarieties;
    if (currentDiscovered.includes(varietyId)) return;

    const nextDiscovered = [...currentDiscovered, varietyId];
    const currentBadges = account ? account.unlockedBadges : guestProgress.unlockedBadges;
    const nextBadges = computeUnlockedBadges({
      existing: currentBadges,
      completedQuizzesCount: account ? account.completedQuizzesCount : guestProgress.completedQuizzesCount,
      discoveredCount: nextDiscovered.length,
      isIsmailiaChallenge: false,
      points: account ? account.points : guestProgress.points,
    });

    if (firebaseUser && firebaseUser.emailVerified && account) {
      await updateVarietyDiscovery(firebaseUser.uid, nextDiscovered, nextBadges);
    } else {
      setGuestProgress((prev) => ({
        ...prev,
        discoveredVarieties: nextDiscovered,
        unlockedBadges: nextBadges,
      }));
    }
  };

  const handleCompleteActivity = async (result: {
    activityType: ActivityType;
    difficulty: Difficulty;
    correctCount: number;
    totalQuestions: number;
    isIsmailiaChallenge: boolean;
  }): Promise<{ pointsEarned: number; bonusAwarded: boolean; passed: boolean }> => {
    const baseState = account ?? guestProgress;
    const activityKey = `${result.activityType}:${result.difficulty}`;
    const alreadyCompleted = baseState.completedActivityKeys.includes(activityKey);

    // Authoritative score calculation via server endpoint
    const scoreRes = await fetch('/api/gamification/score', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        activityType: result.activityType,
        difficulty: result.difficulty,
        correctCount: result.correctCount,
        totalQuestions: result.totalQuestions,
        alreadyCompleted,
      }),
    });

    const scored = (await scoreRes.json()) as {
      totalPointsEarned: number;
      bonusAwarded: boolean;
      passed?: boolean;
    };

    const passed =
      typeof scored.passed === 'boolean'
        ? scored.passed
        : result.correctCount >= Math.ceil(result.totalQuestions / 2);
    const pointsEarned = scored.totalPointsEarned ?? 0;
    const nextPoints = baseState.points + pointsEarned;
    const nextCorrect = baseState.correctAnswers + result.correctCount;
    const isQuiz = result.activityType === 'multiple_choice';
    const nextGamesCount = baseState.completedGamesCount + (passed && !isQuiz ? 1 : 0);
    const nextQuizzesCount = baseState.completedQuizzesCount + (passed && isQuiz ? 1 : 0);
    const nextKeys =
      alreadyCompleted || !passed
        ? baseState.completedActivityKeys
        : [...baseState.completedActivityKeys, activityKey];

    const nextBadges = computeUnlockedBadges({
      existing: baseState.unlockedBadges,
      completedQuizzesCount: nextQuizzesCount,
      discoveredCount: baseState.discoveredVarieties.length,
      isIsmailiaChallenge: result.isIsmailiaChallenge && passed,
      points: nextPoints,
    });

    const certUnlocked = baseState.certificateUnlocked || nextPoints >= 500;
    const certDate =
      baseState.certificateDate ||
      (certUnlocked ? new Date().toISOString().slice(0, 10) : '');

    if (firebaseUser && firebaseUser.emailVerified && account) {
      await saveGamificationProgress(
        firebaseUser.uid,
        {
          points: nextPoints,
          correctAnswers: nextCorrect,
          completedGamesCount: nextGamesCount,
          completedQuizzesCount: nextQuizzesCount,
          completedActivityKeys: nextKeys,
          unlockedBadges: nextBadges,
          certificateUnlocked: certUnlocked,
          certificateDate: certDate,
        },
        {
          userId: firebaseUser.uid,
          activityKey,
          activityType: result.activityType,
          difficulty: result.difficulty,
          score: result.correctCount * 10,
          pointsEarned,
          correctCount: result.correctCount,
          totalQuestions: result.totalQuestions,
        }
      );
    } else {
      setGuestProgress((prev) => ({
        ...prev,
        points: nextPoints,
        correctAnswers: nextCorrect,
        completedGamesCount: nextGamesCount,
        completedQuizzesCount: nextQuizzesCount,
        completedActivityKeys: nextKeys,
        unlockedBadges: nextBadges,
        certificateUnlocked: certUnlocked,
        certificateDate: certDate,
      }));
    }

    return { pointsEarned, bonusAwarded: Boolean(scored.bonusAwarded), passed };
  };

  const t = UI_TEXT[language];
  const activeStats = account ?? guestProgress;

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#FFF9E9] text-[#1A2B20]">
        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}
        <Navbar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          language={language}
          onToggleLanguage={handleToggleLanguage}
          userName={account?.fullName || firebaseUser?.displayName || undefined}
          userPoints={activeStats.points}
        />

        <main className="flex-1">
          {currentPage === 'home' && (
            <HomePage language={language} onNavigate={handleNavigate} />
          )}
          {currentPage === 'varieties' && (
            <VarietiesPage
              language={language}
              discoveredVarieties={activeStats.discoveredVarieties}
              onDiscoverVariety={(id) => void handleDiscoverVariety(id)}
            />
          )}
          {currentPage === 'history' && <HistoryPage language={language} />}
          {currentPage === 'ismailia' && (
            <IsmailiaPage language={language} onNavigate={handleNavigate} />
          )}
          {currentPage === 'farm' && <FarmPage language={language} />}
          {currentPage === 'economy' && <EconomyPage language={language} />}
          {currentPage === 'statistics' && <StatisticsPage language={language} />}
          {currentPage === 'benefits' && <BenefitsPage language={language} />}
          {currentPage === 'games' && (
            <GamesPage
              language={language}
              completedActivityKeys={activeStats.completedActivityKeys}
              isSignedIn={Boolean(firebaseUser)}
              onCompleteActivity={handleCompleteActivity}
            />
          )}
          {currentPage === 'rewards' && (
            <RewardsPage
              language={language}
              account={account}
              guestProgress={guestProgress}
            />
          )}
          {currentPage === 'account' && (
            <AccountPage
              language={language}
              onChangeLanguage={handleToggleLanguage}
              firebaseUser={firebaseUser}
              account={account}
              activities={activities}
              onNavigate={handleNavigate}
            />
          )}
          {currentPage === 'support' && (
            <SupportPage
              language={language}
              userEmail={firebaseUser?.email || account?.email}
              userFullName={account?.fullName || firebaseUser?.displayName || undefined}
            />
          )}
        </main>

        {/* Visible Floating Technical Support Button (compact to stay well within sticky budget) */}
        {currentPage !== 'support' && (
          <button
            type="button"
            onClick={() => handleNavigate('support')}
            aria-label={t.supportTitle}
            className="fixed bottom-4 end-4 z-30 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#28543A] text-white text-xs font-semibold shadow-md hover:bg-[#1f422d] transition-colors"
          >
            <HeadphonesIcon className="w-4 h-4 text-[#FFC928]" />
            <span>{t.supportButton}</span>
          </button>
        )}

        <footer className="border-t border-[#28543A]/12 bg-white py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#28543A]/75">
            <div>
              <strong className="text-[#28543A]">MANKAY🥭MANGO</strong>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{t.credits}</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => handleNavigate('home')}
                className="hover:text-[#28543A] font-medium"
              >
                {language === 'ar' ? 'الرئيسية' : 'Home'}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('varieties')}
                className="hover:text-[#28543A] font-medium"
              >
                {language === 'ar' ? 'الأصناف' : 'Varieties'}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('support')}
                className="hover:text-[#28543A] font-medium"
              >
                {t.supportTitle}
              </button>
            </div>
          </div>
        </footer>
      </div>
    </ErrorBoundary>
  );
}
