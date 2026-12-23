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

  // Local session progress when browsing before signing in (persisted safely in localStorage)
  const [guestProgress, setGuestProgress] = useState(() => {
    const empty = {
      points: 0,
      completedGamesCount: 0,
      completedQuizzesCount: 0,
      correctAnswers: 0,
      discoveredVarieties: [] as string[],
      completedActivityKeys: [] as string[],
      unlockedBadges: [] as BadgeId[],
      certificateUnlocked: false,
      certificateDate: '',
    };
    try {
      const raw = localStorage.getItem('mankay_mango_guest_progress_v1');
      if (!raw) return empty;
      const parsed = JSON.parse(raw) as Partial<typeof empty>;
      return {
        points: typeof parsed.points === 'number' && Number.isFinite(parsed.points) ? Math.max(0, Math.floor(parsed.points)) : 0,
        completedGamesCount: typeof parsed.completedGamesCount === 'number' ? Math.max(0, Math.floor(parsed.completedGamesCount)) : 0,
        completedQuizzesCount: typeof parsed.completedQuizzesCount === 'number' ? Math.max(0, Math.floor(parsed.completedQuizzesCount)) : 0,
        correctAnswers: typeof parsed.correctAnswers === 'number' ? Math.max(0, Math.floor(parsed.correctAnswers)) : 0,
        discoveredVarieties: Array.isArray(parsed.discoveredVarieties) ? parsed.discoveredVarieties.filter((x): x is string => typeof x === 'string') : [],
        completedActivityKeys: Array.isArray(parsed.completedActivityKeys) ? parsed.completedActivityKeys.filter((x): x is string => typeof x === 'string') : [],
        unlockedBadges: Array.isArray(parsed.unlockedBadges)
          ? parsed.unlockedBadges.filter(
              (x): x is BadgeId =>
                x === 'mango_beginner' ||
                x === 'mango_explorer' ||
                x === 'mango_expert' ||
                x === 'ismailia_ambassador' ||
                x === 'mango_master'
            )
          : [],
        certificateUnlocked: Boolean(parsed.certificateUnlocked),
        certificateDate: typeof parsed.certificateDate === 'string' ? parsed.certificateDate : '',
      };
    } catch {
      return empty;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('mankay_mango_guest_progress_v1', JSON.stringify(guestProgress));
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [guestProgress]);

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
  }): Promise<{
    pointsEarned: number;
    bonusAwarded: boolean;
    passed: boolean;
    newTotalPoints: number;
    newlyUnlockedBadges: BadgeId[];
    certificateJustUnlocked: boolean;
    saveWarning?: string;
  }> => {
    const baseState = account ?? guestProgress;
    const activityKey = `${result.activityType}:${result.difficulty}`;
    const alreadyCompleted = baseState.completedActivityKeys.includes(activityKey);

    const safeTotal = Math.max(1, Math.min(20, Math.floor(Number(result.totalQuestions) || 1)));
    const safeCorrect = Math.max(0, Math.min(safeTotal, Math.floor(Number(result.correctCount) || 0)));

    // Authoritative fallback matching server.ts formula in case API is unreachable
    const fallbackPassed = safeCorrect >= Math.ceil(safeTotal / 2);
    const fallbackBonus =
      !alreadyCompleted && fallbackPassed
        ? result.activityType === 'multiple_choice'
          ? 50
          : 20
        : 0;
    const fallbackPoints = Math.min(200, safeCorrect * 10 + fallbackBonus);

    let passed = fallbackPassed;
    let pointsEarned = fallbackPoints;
    let bonusAwarded = fallbackBonus > 0;

    try {
      const scoreRes = await fetch('/api/gamification/score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          activityType: result.activityType,
          difficulty: result.difficulty,
          correctCount: safeCorrect,
          totalQuestions: safeTotal,
          alreadyCompleted,
        }),
      });

      if (scoreRes.ok) {
        const contentType = scoreRes.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const scored = (await scoreRes.json()) as {
            totalPointsEarned?: number;
            bonusAwarded?: boolean;
            passed?: boolean;
          };
          if (typeof scored.passed === 'boolean') passed = scored.passed;
          if (typeof scored.totalPointsEarned === 'number' && Number.isFinite(scored.totalPointsEarned)) {
            pointsEarned = scored.totalPointsEarned;
          }
          if (typeof scored.bonusAwarded === 'boolean') bonusAwarded = scored.bonusAwarded;
        }
      }
    } catch {
      // Use identical local score calculation when API endpoint is unavailable
    }

    const nextPoints = baseState.points + pointsEarned;
    const nextCorrect = baseState.correctAnswers + safeCorrect;
    const isQuiz = result.activityType === 'multiple_choice';
    const nextGamesCount = baseState.completedGamesCount + (passed && !isQuiz ? 1 : 0);
    const nextQuizzesCount = baseState.completedQuizzesCount + (passed && isQuiz ? 1 : 0);
    const nextKeys =
      alreadyCompleted || !passed
        ? baseState.completedActivityKeys
        : [...baseState.completedActivityKeys, activityKey];

    const existingBadges = new Set<BadgeId>(baseState.unlockedBadges);
    const nextBadges = computeUnlockedBadges({
      existing: baseState.unlockedBadges,
      completedQuizzesCount: nextQuizzesCount,
      discoveredCount: baseState.discoveredVarieties.length,
      isIsmailiaChallenge: result.isIsmailiaChallenge && passed,
      points: nextPoints,
    });
    const newlyUnlockedBadges = nextBadges.filter((b) => !existingBadges.has(b));

    const certUnlocked = baseState.certificateUnlocked || nextPoints >= 500;
    const certificateJustUnlocked = !baseState.certificateUnlocked && certUnlocked;
    const certDate =
      baseState.certificateDate ||
      (certUnlocked ? new Date().toISOString().slice(0, 10) : '');

    let saveWarning: string | undefined;

    if (firebaseUser && firebaseUser.emailVerified && account) {
      try {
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
            score: safeCorrect * 10,
            pointsEarned,
            correctCount: safeCorrect,
            totalQuestions: safeTotal,
          }
        );
      } catch (err) {
        console.error('Could not sync game progress to cloud; saved locally instead.', err);
        saveWarning =
          language === 'ar'
            ? 'تم عرض نتيجتك وحفظها محليًا على هذا الجهاز، لكن تعذرت المزامنة مع السحابة الآن.'
            : 'Your score was calculated and saved on this device, but cloud sync failed right now.';
        setAccount((prev) =>
          prev
            ? {
                ...prev,
                points: nextPoints,
                correctAnswers: nextCorrect,
                completedGamesCount: nextGamesCount,
                completedQuizzesCount: nextQuizzesCount,
                completedActivityKeys: nextKeys,
                unlockedBadges: nextBadges,
                certificateUnlocked: certUnlocked,
                certificateDate: certDate,
              }
            : prev
        );
      }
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

    return {
      pointsEarned,
      bonusAwarded,
      passed,
      newTotalPoints: nextPoints,
      newlyUnlockedBadges,
      certificateJustUnlocked,
      saveWarning,
    };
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
              userPoints={activeStats.points}
              unlockedBadgesCount={activeStats.unlockedBadges.length}
              completedQuizzesCount={activeStats.completedQuizzesCount}
              discoveredVarietiesCount={activeStats.discoveredVarieties.length}
              isSignedIn={Boolean(firebaseUser)}
              onNavigate={handleNavigate}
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
