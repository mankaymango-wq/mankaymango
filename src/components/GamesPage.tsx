import React, { useState, useMemo, useRef } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
  Trophy,
  HelpCircle,
  Layers,
  Image as ImageIcon,
  CheckSquare,
  ListChecks,
  Lock,
  Play,
  ArrowRight,
  ArrowLeft,
  Star,
  Award,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { type Language, type PageId, type BadgeId, type ActivityType, type Difficulty } from '../types';
import { UI_TEXT } from '../data/translations';
import { MANGO_VARIETIES } from '../data/mangoes';
import {
  MCQ_QUESTIONS,
  TRUE_FALSE_QUESTIONS,
  GUESS_VARIETY_QUESTIONS,
  WHO_AM_I_QUESTIONS,
  MATCH_SETS,
} from '../data/gamesData';
import { VarietyBotanicalArt } from './MangoIllustrations';

const BADGE_LABELS: Record<BadgeId, { en: string; ar: string }> = {
  mango_beginner: { en: 'Mango Beginner', ar: 'وسام مبتدئ المانجو' },
  mango_explorer: { en: 'Mango Explorer', ar: 'وسام مستكشف المانجو' },
  mango_expert: { en: 'Mango Expert', ar: 'وسام خبير الأصناف' },
  ismailia_ambassador: { en: 'Ismailia Ambassador', ar: 'وسام سفير الإسماعيلية' },
  mango_master: { en: 'Mango Master', ar: 'وسام سيد المانجو' },
};

interface GamesPageProps {
  language: Language;
  completedActivityKeys: string[];
  userPoints: number;
  unlockedBadgesCount: number;
  completedQuizzesCount: number;
  discoveredVarietiesCount: number;
  isSignedIn: boolean;
  onNavigate: (page: PageId) => void;
  onCompleteActivity: (result: {
    activityType: ActivityType;
    difficulty: Difficulty;
    correctCount: number;
    totalQuestions: number;
    isIsmailiaChallenge: boolean;
  }) => Promise<{
    pointsEarned: number;
    bonusAwarded: boolean;
    passed: boolean;
    newTotalPoints: number;
    newlyUnlockedBadges: BadgeId[];
    certificateJustUnlocked: boolean;
    saveWarning?: string;
  }>;
}

const LEVELS: Array<{
  difficulty: Difficulty;
  levelNumber: 1 | 2 | 3;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
}> = [
  {
    difficulty: 'easy',
    levelNumber: 1,
    titleEn: 'Level 1',
    titleAr: 'المستوى 1',
    subtitleEn: 'Starter · Easy',
    subtitleAr: 'البداية · سهل',
  },
  {
    difficulty: 'medium',
    levelNumber: 2,
    titleEn: 'Level 2',
    titleAr: 'المستوى 2',
    subtitleEn: 'Challenger · Medium',
    subtitleAr: 'التحدي · متوسط',
  },
  {
    difficulty: 'hard',
    levelNumber: 3,
    titleEn: 'Level 3',
    titleAr: 'المستوى 3',
    subtitleEn: 'Master · Hard',
    subtitleAr: 'الاحتراف · صعب',
  },
];

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function GamesPage({
  language,
  completedActivityKeys,
  userPoints,
  unlockedBadgesCount,
  completedQuizzesCount,
  discoveredVarietiesCount,
  isSignedIn,
  onNavigate,
  onCompleteActivity,
}: GamesPageProps) {
  const t = UI_TEXT[language];
  const isAr = language === 'ar';
  const NextArrow = isAr ? ArrowLeft : ArrowRight;
  const stageRef = useRef<HTMLElement | null>(null);

  const [selectedGame, setSelectedGame] = useState<ActivityType>('guess_variety');
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [sessionSeed, setSessionSeed] = useState(1);

  // Per-session state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [feedback, setFeedback] = useState<{
    isCorrect: boolean;
    explanation: string;
    selectedAnswer: string | number | boolean;
  } | null>(null);
  const [revealedClues, setRevealedClues] = useState(1);
  const [finishedResult, setFinishedResult] = useState<{
    correctCount: number;
    totalQuestions: number;
    pointsEarned: number;
    bonusAwarded: boolean;
    passed: boolean;
    newTotalPoints: number;
    newlyUnlockedBadges: BadgeId[];
    certificateJustUnlocked: boolean;
    saveWarning?: string;
  } | null>(null);
  const [finishError, setFinishError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Match game state
  const [selectedMatchVariety, setSelectedMatchVariety] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchMistakes, setMatchMistakes] = useState(0);
  const [matchFeedback, setMatchFeedback] = useState<string | null>(null);

  const isLevelCompleted = (game: ActivityType, diff: Difficulty) =>
    completedActivityKeys.includes(`${game}:${diff}`);

  const isLevelUnlocked = (game: ActivityType, diff: Difficulty) => {
    if (diff === 'easy') return true;
    if (diff === 'medium') return isLevelCompleted(game, 'easy');
    return isLevelCompleted(game, 'medium');
  };

  const getRecommendedLevelForGame = (game: ActivityType): Difficulty => {
    if (!isLevelCompleted(game, 'easy')) return 'easy';
    if (!isLevelCompleted(game, 'medium')) return 'medium';
    return 'hard';
  };

  const activityKey = `${selectedGame}:${difficulty}`;
  const alreadyCompleted = completedActivityKeys.includes(activityKey);
  const currentLevelMeta = LEVELS.find((l) => l.difficulty === difficulty) ?? LEVELS[0];
  const nextLevelMeta =
    difficulty === 'easy' ? LEVELS[1] : difficulty === 'medium' ? LEVELS[2] : null;

  const gameTabs: Array<{ id: ActivityType; labelEn: string; labelAr: string; icon: React.ReactNode }> = [
    { id: 'guess_variety', labelEn: 'Guess the Variety', labelAr: 'تخمين الصنف', icon: <ImageIcon className="w-4 h-4" /> },
    { id: 'true_false', labelEn: 'True or False', labelAr: 'صح أم خطأ', icon: <CheckSquare className="w-4 h-4" /> },
    { id: 'multiple_choice', labelEn: 'Multiple Choice Quiz', labelAr: 'اختبار الاختيار المتعدد', icon: <ListChecks className="w-4 h-4" /> },
    { id: 'match_variety', labelEn: 'Match the Variety', labelAr: 'مطابقة الأصناف', icon: <Layers className="w-4 h-4" /> },
    { id: 'who_am_i', labelEn: 'Who Am I?', labelAr: 'من أنا؟', icon: <HelpCircle className="w-4 h-4" /> },
  ];

  // Overall progress across all 5 games x 3 levels = 15 levels
  const totalLevelsCount = gameTabs.length * LEVELS.length;
  const completedLevelsCount = gameTabs.reduce(
    (sum, tab) => sum + LEVELS.filter((lvl) => isLevelCompleted(tab.id, lvl.difficulty)).length,
    0
  );
  const overallProgressPct = Math.round((completedLevelsCount / totalLevelsCount) * 100);

  // Build randomized, non-repeating question deck for current game & level
  const activeQuestions = useMemo(() => {
    void sessionSeed;
    if (selectedGame === 'guess_variety') {
      const pool = GUESS_VARIETY_QUESTIONS.filter((q) => q.difficulty === difficulty);
      return shuffleArray(pool.length ? pool : GUESS_VARIETY_QUESTIONS);
    }
    if (selectedGame === 'true_false') {
      const pool = TRUE_FALSE_QUESTIONS.filter((q) => q.difficulty === difficulty);
      return shuffleArray(pool.length ? pool : TRUE_FALSE_QUESTIONS);
    }
    if (selectedGame === 'multiple_choice') {
      const pool = MCQ_QUESTIONS.filter((q) => q.difficulty === difficulty);
      return shuffleArray(pool.length ? pool : MCQ_QUESTIONS);
    }
    if (selectedGame === 'who_am_i') {
      const pool = WHO_AM_I_QUESTIONS.filter((q) => q.difficulty === difficulty);
      return shuffleArray(pool.length ? pool : WHO_AM_I_QUESTIONS);
    }
    return [];
  }, [selectedGame, difficulty, sessionSeed]);

  const activeMatchSet = useMemo(() => {
    void sessionSeed;
    const found = MATCH_SETS.find((m) => m.difficulty === difficulty) || MATCH_SETS[0];
    return {
      ...found,
      shuffledVarieties: shuffleArray(found.pairs),
      shuffledClues: shuffleArray(found.pairs),
    };
  }, [difficulty, sessionSeed]);

  const resetGame = (nextGame = selectedGame, nextDiff?: Difficulty) => {
    const targetDiff = nextDiff ?? getRecommendedLevelForGame(nextGame);
    setSelectedGame(nextGame);
    setDifficulty(targetDiff);
    setCurrentIndex(0);
    setCorrectCount(0);
    setFeedback(null);
    setRevealedClues(1);
    setFinishedResult(null);
    setFinishError(null);
    setSelectedMatchVariety(null);
    setMatchedIds([]);
    setMatchMistakes(0);
    setMatchFeedback(null);
    setSessionSeed((s) => s + 1);
  };

  const finishSession = async (finalCorrect: number, totalQuestions: number, isIsmailia: boolean) => {
    if (submitting) return;
    setSubmitting(true);
    setFinishError(null);
    try {
      const outcome = await onCompleteActivity({
        activityType: selectedGame,
        difficulty,
        correctCount: finalCorrect,
        totalQuestions,
        isIsmailiaChallenge: isIsmailia,
      });
      setFinishedResult({
        correctCount: finalCorrect,
        totalQuestions,
        pointsEarned: outcome.pointsEarned,
        bonusAwarded: outcome.bonusAwarded,
        passed: outcome.passed,
        newTotalPoints: outcome.newTotalPoints,
        newlyUnlockedBadges: outcome.newlyUnlockedBadges,
        certificateJustUnlocked: outcome.certificateJustUnlocked,
        saveWarning: outcome.saveWarning,
      });
      setTimeout(() => {
        stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    } catch (err) {
      console.error('Failed to finish game session:', err);
      const safeTotal = Math.max(1, totalQuestions);
      const safeCorrect = Math.max(0, Math.min(safeTotal, finalCorrect));
      const fallbackPassed = safeCorrect >= Math.ceil(safeTotal / 2);
      const fallbackBonus =
        !alreadyCompleted && fallbackPassed
          ? selectedGame === 'multiple_choice'
            ? 50
            : 20
          : 0;
      const fallbackPoints = Math.min(200, safeCorrect * 10 + fallbackBonus);
      setFinishError(
        isAr
          ? 'حدث خطأ أثناء حفظ النتيجة، لكن تم عرض نتيجتك أدناه.'
          : 'Could not save your score automatically, so your result is shown below.'
      );
      setFinishedResult({
        correctCount: safeCorrect,
        totalQuestions: safeTotal,
        pointsEarned: fallbackPoints,
        bonusAwarded: fallbackBonus > 0,
        passed: fallbackPassed,
        newTotalPoints: userPoints + fallbackPoints,
        newlyUnlockedBadges: [],
        certificateJustUnlocked: userPoints < 500 && userPoints + fallbackPoints >= 500,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleAnswer = (isCorrect: boolean, explanation: string, selectedAnswer: string | number | boolean) => {
    if (feedback) return;
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
    }
    setFeedback({ isCorrect, explanation, selectedAnswer });
  };

  const handleNextQuestion = () => {
    const total = activeQuestions.length;
    if (currentIndex + 1 >= total) {
      const isIsmailia = activeQuestions.some(
        (q) => 'isIsmailiaChallenge' in q && Boolean(q.isIsmailiaChallenge)
      ) || difficulty === 'medium';
      void finishSession(correctCount, total, isIsmailia);
    } else {
      setCurrentIndex((i) => i + 1);
      setFeedback(null);
      setRevealedClues(1);
    }
  };

  const handleMatchClueClick = (clueVarietyId: string) => {
    if (!selectedMatchVariety || matchedIds.includes(clueVarietyId)) return;
    if (selectedMatchVariety === clueVarietyId) {
      const nextMatched = [...matchedIds, clueVarietyId];
      setMatchedIds(nextMatched);
      setSelectedMatchVariety(null);
      setMatchFeedback(isAr ? 'تطابق صحيح! (+10 نقاط)' : 'Correct match! (+10 pts)');

      if (nextMatched.length === activeMatchSet.pairs.length) {
        const effectiveCorrect = Math.max(1, activeMatchSet.pairs.length - Math.min(2, matchMistakes));
        void finishSession(effectiveCorrect, activeMatchSet.pairs.length, true);
      }
    } else {
      setMatchMistakes((m) => m + 1);
      setSelectedMatchVariety(null);
      setMatchFeedback(isAr ? 'غير مطابق، حاول مرة أخرى.' : 'Not a match — try again.');
    }
  };

  const getVariety = (id: string) => MANGO_VARIETIES.find((v) => v.id === id);

  const certPointsPct = Math.min(100, Math.round((userPoints / 500) * 100));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-24 space-y-8">
      <header className="border-b border-[#28543A]/12 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#4F8B45] mb-1">
            {isAr
              ? '+10 نقاط لكل إجابة صحيحة · +20 مكافأة اجتياز المستوى · +50 مكافأة اجتياز مستوى الاختبار'
              : '+10 pts per correct answer · +20 level pass bonus · +50 quiz level pass bonus'}
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#28543A]">
            {t.gamesTitle}
          </h1>
          <p className="text-sm sm:text-base text-[#28543A]/75 mt-1 max-w-3xl">
            {t.gamesSubtitle}
          </p>
        </div>

        {/* Overall 15-Level Map Progress */}
        <div className="bg-white border border-[#28543A]/12 rounded-2xl px-5 py-3.5 min-w-[260px] space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-[#28543A]">
            <span className="inline-flex items-center gap-1.5">
              <Star className="w-4 h-4 text-[#FFC928] fill-[#FFC928]" />
              <span>{isAr ? 'تقدم المستويات الكلي' : 'Overall Level Progress'}</span>
            </span>
            <span className="font-mono-num">
              {completedLevelsCount} / {totalLevelsCount}
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-[#FFF9E9] border border-[#28543A]/12 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#FFC928] to-[#4F8B45] transition-all duration-500"
              style={{ width: `${overallProgressPct}%` }}
            />
          </div>
        </div>
      </header>

      {/* Clear Guide: How to Earn Points & Unlock Certificates */}
      <section className="rounded-3xl bg-gradient-to-br from-[#FFF9E9] via-white to-[#4F8B45]/8 border border-[#28543A]/15 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#FF9638]">
              <Award className="w-4 h-4" />
              <span>
                {isAr ? 'كيف تجمع النقاط وتحصل على الشهادات؟' : 'How to Earn Points & Unlock Certificates'}
              </span>
            </div>
            <h2 className="font-display font-bold text-lg sm:text-xl text-[#28543A]">
              {userPoints >= 500
                ? isAr
                  ? 'مبروك! لقد فتحت شهادة سيد المانجو الرسمية'
                  : 'Congratulations! Your Mango Master Certificate is unlocked!'
                : isAr
                  ? `متبقي لك ${500 - userPoints} نقطة للحصول على شهادة سيد المانجو`
                  : `${500 - userPoints} more points to unlock the Mango Master Certificate`}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('rewards')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#28543A] text-white text-xs sm:text-sm font-semibold hover:bg-[#1f422d] transition-colors cursor-pointer shrink-0"
          >
            <Trophy className="w-4 h-4 text-[#FFC928]" />
            <span>
              {isAr
                ? `عرض شهاداتي ومكافآتي (${unlockedBadgesCount})`
                : `View My Certificates (${unlockedBadgesCount})`}
            </span>
          </button>
        </div>

        {/* Live 500-point progress bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#28543A]">
            <span>{isAr ? 'نقاطك الحالية نحو الشهادة الكبرى' : 'Your Points Toward Mango Master Certificate'}</span>
            <span className="font-mono-num">{userPoints} / 500 pts ({certPointsPct}%)</span>
          </div>
          <div className="h-3 rounded-full bg-white border border-[#28543A]/15 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#FFC928] via-[#FF9638] to-[#4F8B45] transition-all duration-500"
              style={{ width: `${certPointsPct}%` }}
            />
          </div>
        </div>

        {/* Simple 3-step visual breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-3.5 rounded-2xl bg-white border border-[#28543A]/10 space-y-1">
            <div className="font-bold text-[#28543A]">
              {isAr ? '1. أجب على الأسئلة' : '1. Play & Answer Correctly'}
            </div>
            <p className="text-[#28543A]/75 leading-relaxed">
              {isAr
                ? 'كل إجابة صحيحة أو مطابقة صحيحة تمنحك +10 نقاط فورًا عند إنهاء المستوى.'
                : 'Every correct answer or match pair earns +10 points when you finish the level.'}
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white border border-[#28543A]/10 space-y-1">
            <div className="font-bold text-[#28543A]">
              {isAr ? '2. اجتز المستويات (50%+)' : '2. Pass Levels (50%+ Score)'}
            </div>
            <p className="text-[#28543A]/75 leading-relaxed">
              {isAr
                ? 'عند اجتياز أي مستوى للمرة الأولى تحصل على مكافأة +20 نقطة، أو +50 نقطة في اختبار الاختيار المتعدد!'
                : 'Passing a level for the first time awards +20 bonus pts, or +50 bonus pts in the Multiple Choice Quiz!'}
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white border border-[#28543A]/10 space-y-1">
            <div className="font-bold text-[#28543A]">
              {isAr ? '3. افتح شهادات الأوسمة والماستر' : '3. Unlock Badge & Master Certificates'}
            </div>
            <p className="text-[#28543A]/75 leading-relaxed">
              {isAr
                ? `اختبار 1 (${completedQuizzesCount}/1) لمبتدئ المانجو · 5 أصناف (${discoveredVarietiesCount}/5) للمستكشف · 3 اختبارات (${completedQuizzesCount}/3) للخبير · تحدي الإسماعيلية للسفير · 500 نقطة للشهادة الكبرى.`
                : `1 quiz (${completedQuizzesCount}/1) = Beginner · 5 varieties (${discoveredVarietiesCount}/5) = Explorer · 3 quizzes (${completedQuizzesCount}/3) = Expert · Ismailia challenge = Ambassador · 500 pts = Master Certificate.`}
            </p>
          </div>
        </div>
      </section>

      {!isSignedIn && (
        <div className="p-4 rounded-2xl bg-[#FFC928]/20 border border-[#FFC928]/50 text-sm text-[#28543A]">
          {isAr
            ? 'ملاحظة: يتم حفظ نقاطك ومستوياتك الآن على هذا الجهاز تلقائيًا. ولحفظها في السحابة والوصول إليها من أي جهاز يُرجى تسجيل الدخول من صفحة حسابي.'
            : 'Note: Your points and unlocked certificates are saved automatically on this device. Sign in on My Account to sync your progress to the cloud across devices.'}
        </div>
      )}

      {/* Game Selector & Progressive 3-Level Path */}
      <section className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {gameTabs.map((tab) => {
            const doneCount = LEVELS.filter((lvl) => isLevelCompleted(tab.id, lvl.difficulty)).length;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => resetGame(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                  selectedGame === tab.id
                    ? 'bg-[#28543A] text-white'
                    : 'bg-white border border-[#28543A]/15 text-[#28543A] hover:bg-[#FFC928]/20'
                }`}
              >
                {tab.icon}
                <span>{isAr ? tab.labelAr : tab.labelEn}</span>
                <span
                  className={`font-mono-num text-[11px] px-2 py-0.5 rounded-full ${
                    selectedGame === tab.id
                      ? 'bg-[#FFC928] text-[#1A2B20]'
                      : doneCount === 3
                        ? 'bg-[#4F8B45]/15 text-[#28543A]'
                        : 'bg-[#FFF9E9] text-[#28543A]/80'
                  }`}
                >
                  {doneCount}/3
                </span>
              </button>
            );
          })}
        </div>

        {/* 3-Level Progression Stepper for the Active Game */}
        <div className="bg-white border border-[#28543A]/12 rounded-3xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-base sm:text-lg text-[#28543A]">
                {isAr ? 'مراحل ومستويات اللعبة' : 'Game Levels'}
              </h2>
              <p className="text-xs text-[#28543A]/70">
                {isAr
                  ? 'اجتز كل مستوى بنسبة 50% على الأقل لفتح المستوى التالي والحصول على مكافأة المستوى.'
                  : 'Score at least 50% in each level to unlock the next level and earn its completion bonus.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => resetGame(selectedGame, difficulty)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#28543A]/20 text-xs font-semibold text-[#28543A] hover:bg-[#FFF9E9]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isAr ? 'إعادة تشغيل المستوى' : 'Restart Level'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {LEVELS.map((lvl) => {
              const unlocked = isLevelUnlocked(selectedGame, lvl.difficulty);
              const completed = isLevelCompleted(selectedGame, lvl.difficulty);
              const isActive = difficulty === lvl.difficulty;
              const bonusPts = selectedGame === 'multiple_choice' ? 50 : 20;

              return (
                <button
                  key={lvl.difficulty}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => resetGame(selectedGame, lvl.difficulty)}
                  className={`relative p-4 rounded-2xl border text-start transition-all flex items-center justify-between gap-3 ${
                    !unlocked
                      ? 'bg-stone-100 border-stone-200 text-stone-400 cursor-not-allowed'
                      : isActive
                        ? 'bg-[#FFF9E9] border-[#FF9638] ring-2 ring-[#FF9638]/30 text-[#28543A]'
                        : completed
                          ? 'bg-[#4F8B45]/8 border-[#4F8B45]/40 text-[#28543A] hover:border-[#4F8B45]'
                          : 'bg-white border-[#28543A]/15 text-[#28543A] hover:border-[#FF9638]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl font-mono-num font-bold text-sm flex items-center justify-center shrink-0 ${
                        !unlocked
                          ? 'bg-stone-200 text-stone-500'
                          : completed
                            ? 'bg-[#4F8B45] text-white'
                            : isActive
                              ? 'bg-[#FF9638] text-[#1A2B20]'
                              : 'bg-[#FFC928]/30 text-[#28543A]'
                      }`}
                    >
                      {unlocked ? lvl.levelNumber : <Lock className="w-4 h-4" />}
                    </div>
                    <div className="min-w-0">
                      <div className="font-display font-bold text-sm truncate">
                        {isAr ? lvl.titleAr : lvl.titleEn}
                      </div>
                      <div className="text-xs opacity-75 truncate">
                        {isAr ? lvl.subtitleAr : lvl.subtitleEn}
                      </div>
                      <div className="text-[11px] font-semibold mt-0.5">
                        {!unlocked
                          ? isAr
                            ? `مقفل · أكمل المستوى ${lvl.levelNumber - 1}`
                            : `Locked · Pass Level ${lvl.levelNumber - 1}`
                          : completed
                            ? isAr
                              ? 'مكتمل ✓ (وضع التدريب)'
                              : 'Completed ✓ (Practice)'
                            : isAr
                              ? `مفتوح · مكافأة +${bonusPts} نقطة`
                              : `Unlocked · +${bonusPts} pts bonus`}
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0">
                    {completed ? (
                      <CheckCircle2 className="w-5 h-5 text-[#4F8B45]" />
                    ) : unlocked ? (
                      <Play className={`w-4 h-4 ${isActive ? 'text-[#FF9638]' : 'text-[#28543A]/50'}`} />
                    ) : (
                      <Lock className="w-4 h-4 text-stone-400" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Game Stage */}
      <section ref={stageRef} className="bg-white border border-[#28543A]/12 rounded-3xl p-6 sm:p-8 scroll-mt-24">
        {finishedResult ? (
          <div className="max-w-xl mx-auto text-center space-y-5 py-6">
            <div
              className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto ${
                finishedResult.passed
                  ? 'bg-[#FFC928]/25 text-[#28543A]'
                  : 'bg-amber-50 text-amber-700'
              }`}
            >
              <Trophy className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <div className="text-xs font-semibold text-[#4F8B45]">
                {isAr
                  ? `${currentLevelMeta.titleAr} · ${currentLevelMeta.subtitleAr}`
                  : `${currentLevelMeta.titleEn} · ${currentLevelMeta.subtitleEn}`}
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#28543A]">
                {finishedResult.passed
                  ? isAr
                    ? `أحسنت! تم اجتياز ${currentLevelMeta.titleAr}`
                    : `${currentLevelMeta.titleEn} Passed!`
                  : isAr
                    ? `حاول مرة أخرى لاجتياز ${currentLevelMeta.titleAr}`
                    : `Try Again to Pass ${currentLevelMeta.titleEn}`}
              </h2>
            </div>

            {(finishError || finishedResult.saveWarning) && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center justify-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{finishError || finishedResult.saveWarning}</span>
              </div>
            )}

            <div className="grid grid-cols-3 gap-3 text-sm">
              <div className="p-4 rounded-2xl bg-[#FFF9E9]">
                <div className="text-xs text-[#28543A]/70">{isAr ? 'الإجابات الصحيحة' : 'Score'}</div>
                <div className="font-mono-num font-bold text-2xl text-[#28543A] mt-1">
                  {finishedResult.correctCount} / {finishedResult.totalQuestions}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-[#4F8B45]/10">
                <div className="text-xs text-[#28543A]/70">{isAr ? 'النقاط المكتسبة' : 'Earned'}</div>
                <div className="font-mono-num font-bold text-2xl text-[#4F8B45] mt-1">
                  +{finishedResult.pointsEarned}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-[#FFC928]/20">
                <div className="text-xs text-[#28543A]/70">{isAr ? 'إجمالي نقاطك' : 'Total Points'}</div>
                <div className="font-mono-num font-bold text-2xl text-[#28543A] mt-1">
                  {finishedResult.newTotalPoints}
                </div>
              </div>
            </div>

            {/* Certificate Progress Bar on Result Screen */}
            <div className="p-4 rounded-2xl bg-[#FFF9E9]/80 border border-[#28543A]/12 text-start space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-[#28543A]">
                <span className="inline-flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#FF9638]" />
                  <span>
                    {finishedResult.newTotalPoints >= 500
                      ? isAr
                        ? 'تم فتح شهادة سيد المانجو!'
                        : 'Mango Master Certificate Unlocked!'
                      : isAr
                        ? 'التقدم نحو شهادة سيد المانجو'
                        : 'Progress to Mango Master Certificate'}
                  </span>
                </span>
                <span className="font-mono-num">{Math.min(500, finishedResult.newTotalPoints)} / 500</span>
              </div>
              <div className="h-2.5 rounded-full bg-white border border-[#28543A]/12 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#FFC928] via-[#FF9638] to-[#4F8B45] transition-all duration-500"
                  style={{ width: `${Math.min(100, Math.round((finishedResult.newTotalPoints / 500) * 100))}%` }}
                />
              </div>
            </div>

            {/* Newly Unlocked Badge Notice */}
            {(finishedResult.newlyUnlockedBadges.length > 0 || finishedResult.certificateJustUnlocked) && (
              <div className="p-4 rounded-2xl bg-[#4F8B45]/12 border border-[#4F8B45]/35 text-sm text-[#28543A] space-y-2">
                <div className="font-bold flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#FF9638]" />
                  <span>
                    {isAr ? 'تم فتح شهادة/وسام جديد!' : 'New Badge Certificate Unlocked!'}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {finishedResult.newlyUnlockedBadges.map((bId) => (
                    <span
                      key={bId}
                      className="px-3 py-1 rounded-full bg-white border border-[#4F8B45]/30 text-xs font-bold text-[#28543A]"
                    >
                      🏅 {isAr ? BADGE_LABELS[bId].ar : BADGE_LABELS[bId].en}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <p className="text-xs text-[#28543A]/75 leading-relaxed">
              {!finishedResult.passed
                ? isAr
                  ? 'تحتاج إلى الإجابة على 50% من الأسئلة على الأقل لاجتياز هذا المستوى وفتح المستوى التالي.'
                  : 'You need at least 50% correct answers to pass this level and unlock the next one.'
                : finishedResult.bonusAwarded
                  ? nextLevelMeta
                    ? isAr
                      ? `تمت إضافة مكافأة اجتياز المستوى وفتح ${nextLevelMeta.titleAr}!`
                      : `Level pass bonus awarded and ${nextLevelMeta.titleEn} is now unlocked!`
                    : isAr
                      ? 'رائع! لقد أتممت جميع مستويات هذه اللعبة بنجاح!'
                      : 'Awesome! You mastered all 3 levels in this game!'
                  : isAr
                    ? 'تم احتساب نقاط التدريب (مكافأة اجتياز المستوى تُمنح مرة واحدة لكل مستوى).'
                    : 'Practice completed (level pass bonus is awarded once per level).'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              {finishedResult.passed && nextLevelMeta && (
                <button
                  type="button"
                  onClick={() => resetGame(selectedGame, nextLevelMeta.difficulty)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FFC928] text-[#1A2B20] font-bold text-sm hover:bg-[#f5be18] transition-colors cursor-pointer"
                >
                  <span>
                    {isAr
                      ? `الانتقال إلى ${nextLevelMeta.titleAr}`
                      : `Go to ${nextLevelMeta.titleEn}`}
                  </span>
                  <NextArrow className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigate('rewards')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#4F8B45] text-white font-semibold text-sm hover:bg-[#3f7136] transition-colors cursor-pointer"
              >
                <Award className="w-4 h-4" />
                <span>
                  {isAr ? 'عرض شهاداتي ومكافآتي' : 'View My Certificates'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => resetGame(selectedGame, difficulty)}
                className="px-6 py-3 rounded-xl bg-[#28543A] text-white font-semibold text-sm hover:bg-[#1f422d] transition-colors cursor-pointer"
              >
                {finishedResult.passed
                  ? isAr
                    ? 'إعادة هذا المستوى'
                    : 'Replay Level'
                  : isAr
                    ? 'إعادة المحاولة'
                    : 'Retry Level'}
              </button>
            </div>
          </div>
        ) : selectedGame === 'match_variety' ? (
          /* Game 4: Match the Variety */
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF9638] mb-1">
                  <span>{isAr ? currentLevelMeta.titleAr : currentLevelMeta.titleEn}</span>
                  <span>·</span>
                  <span>{isAr ? currentLevelMeta.subtitleAr : currentLevelMeta.subtitleEn}</span>
                </div>
                <h2 className="font-display font-bold text-xl text-[#28543A]">
                  {isAr ? 'طابق اسم الصنف مع خصائصه' : 'Match Each Mango Variety to Its Traits'}
                </h2>
                <p className="text-xs text-[#28543A]/70 mt-1">
                  {isAr
                    ? 'اختر صنفًا من العمود الأول ثم اختر الوصف المطابق له.'
                    : 'Select a mango variety first, then click its matching trait card.'}
                </p>
              </div>
              <span className="font-mono-num text-sm font-bold text-[#4F8B45]">
                {matchedIds.length} / {activeMatchSet.pairs.length}
              </span>
            </div>

            {matchFeedback && (
              <div className="p-3 rounded-xl bg-[#FFF9E9] border border-[#28543A]/12 text-xs font-semibold text-[#28543A]">
                {matchFeedback}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="text-xs font-semibold text-[#28543A]/70">
                  {isAr ? 'أصناف المانجو' : 'Mango Varieties'}
                </div>
                {activeMatchSet.shuffledVarieties.map((pair) => {
                  const v = getVariety(pair.varietyId);
                  const isMatched = matchedIds.includes(pair.varietyId);
                  const isSelected = selectedMatchVariety === pair.varietyId;
                  return (
                    <button
                      key={pair.varietyId}
                      type="button"
                      disabled={isMatched}
                      onClick={() => setSelectedMatchVariety(pair.varietyId)}
                      className={`w-full p-4 rounded-2xl border text-start flex items-center justify-between gap-3 transition-colors ${
                        isMatched
                          ? 'bg-[#4F8B45]/12 border-[#4F8B45] text-[#28543A] opacity-75'
                          : isSelected
                            ? 'bg-[#FFC928]/25 border-[#FF9638] text-[#28543A]'
                            : 'bg-[#FFF9E9]/60 border-[#28543A]/15 hover:border-[#FF9638]'
                      }`}
                    >
                      <span className="font-display font-bold text-base">
                        {v ? (isAr ? `${v.nameAr} – ${v.nameEn}` : `${v.nameEn} – ${v.nameAr}`) : pair.varietyId}
                      </span>
                      {isMatched && <CheckCircle2 className="w-5 h-5 text-[#4F8B45]" />}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3">
                <div className="text-xs font-semibold text-[#28543A]/70">
                  {isAr ? 'الخصائص والمميزات' : 'Characteristics'}
                </div>
                {activeMatchSet.shuffledClues.map((pair) => {
                  const isMatched = matchedIds.includes(pair.varietyId);
                  return (
                    <button
                      key={`clue-${pair.varietyId}`}
                      type="button"
                      disabled={isMatched || !selectedMatchVariety}
                      onClick={() => handleMatchClueClick(pair.varietyId)}
                      className={`w-full p-4 rounded-2xl border text-start text-sm transition-colors ${
                        isMatched
                          ? 'bg-[#4F8B45]/12 border-[#4F8B45] text-[#28543A] opacity-75'
                          : selectedMatchVariety
                            ? 'bg-white border-[#28543A]/20 hover:border-[#FF9638] cursor-pointer'
                            : 'bg-white border-[#28543A]/10 text-[#28543A]/70'
                      }`}
                    >
                      {isAr ? pair.clueAr : pair.clueEn}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* Games 1, 2, 3, 5 */
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-num text-[#28543A]/75 pb-3 border-b border-[#28543A]/10">
              <span className="font-sans font-bold text-[#FF9638]">
                {isAr
                  ? `${currentLevelMeta.titleAr} (${currentLevelMeta.subtitleAr})`
                  : `${currentLevelMeta.titleEn} (${currentLevelMeta.subtitleEn})`}
              </span>
              <span>
                {isAr
                  ? `السؤال ${currentIndex + 1} من ${activeQuestions.length}`
                  : `Question ${currentIndex + 1} of ${activeQuestions.length}`}
              </span>
              <span>
                {isAr ? `الصحيحة: ${correctCount}` : `Correct: ${correctCount}`}
              </span>
            </div>

            {/* Game 1: Guess the Mango Variety */}
            {selectedGame === 'guess_variety' && activeQuestions[currentIndex] && (() => {
              const q = activeQuestions[currentIndex] as (typeof GUESS_VARIETY_QUESTIONS)[number];
              const targetVariety = getVariety(q.varietyId);
              return (
                <div className="space-y-5">
                  {targetVariety && (
                    <div className="max-w-sm mx-auto aspect-[4/3] rounded-2xl overflow-hidden border border-[#28543A]/12 bg-[#FFFDF6]">
                      {targetVariety.imagePath ? (
                        <img
                          src={targetVariety.imagePath}
                          alt="Mystery mango"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <VarietyBotanicalArt variety={targetVariety} className="w-full h-full" />
                      )}
                    </div>
                  )}
                  <h2 className="font-display font-bold text-xl text-[#28543A] text-center">
                    {isAr ? q.promptAr : q.promptEn}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {q.options.map((optId) => {
                      const optVar = getVariety(optId);
                      const isSelected = feedback?.selectedAnswer === optId;
                      const isCorrectOpt = optId === q.varietyId;
                      return (
                        <button
                          key={optId}
                          type="button"
                          disabled={Boolean(feedback)}
                          onClick={() =>
                            handleAnswer(
                              optId === q.varietyId,
                              isAr ? q.explanationAr : q.explanationEn,
                              optId
                            )
                          }
                          className={`p-4 rounded-2xl border text-sm font-semibold text-start transition-colors ${
                            feedback
                              ? isCorrectOpt
                                ? 'bg-[#4F8B45]/15 border-[#4F8B45] text-[#28543A]'
                                : isSelected
                                  ? 'bg-red-50 border-red-400 text-red-900'
                                  : 'bg-[#FFF9E9]/50 border-[#28543A]/10 opacity-70'
                              : 'bg-[#FFF9E9]/60 border-[#28543A]/15 hover:border-[#FF9638]'
                          }`}
                        >
                          {optVar ? (isAr ? `${optVar.nameAr} – ${optVar.nameEn}` : `${optVar.nameEn} – ${optVar.nameAr}`) : optId}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {/* Game 2: True or False */}
            {selectedGame === 'true_false' && activeQuestions[currentIndex] && (() => {
              const q = activeQuestions[currentIndex] as (typeof TRUE_FALSE_QUESTIONS)[number];
              return (
                <div className="space-y-6 py-4">
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-[#28543A] text-center leading-relaxed">
                    {isAr ? q.statementAr : q.statementEn}
                  </h2>
                  <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                    {[true, false].map((val) => {
                      const isCorrectOpt = val === q.answer;
                      const isSelected = feedback?.selectedAnswer === val;
                      return (
                        <button
                          key={String(val)}
                          type="button"
                          disabled={Boolean(feedback)}
                          onClick={() =>
                            handleAnswer(
                              val === q.answer,
                              isAr ? q.explanationAr : q.explanationEn,
                              val
                            )
                          }
                          className={`py-4 px-6 rounded-2xl border font-bold text-base transition-colors ${
                            feedback
                              ? isCorrectOpt
                                ? 'bg-[#4F8B45]/15 border-[#4F8B45] text-[#28543A]'
                                : isSelected
                                  ? 'bg-red-50 border-red-400 text-red-900'
                                  : 'bg-[#FFF9E9]/50 border-[#28543A]/10 opacity-70'
                              : 'bg-[#FFF9E9] border-[#28543A]/15 hover:border-[#FF9638] text-[#28543A]'
                          }`}
                        >
                          {val ? (isAr ? 'صح' : 'True') : isAr ? 'خطأ' : 'False'}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {/* Game 3: Multiple Choice Quiz */}
            {selectedGame === 'multiple_choice' && activeQuestions[currentIndex] && (() => {
              const q = activeQuestions[currentIndex] as (typeof MCQ_QUESTIONS)[number];
              const options = isAr ? q.optionsAr : q.optionsEn;
              return (
                <div className="space-y-5">
                  <h2 className="font-display font-bold text-xl text-[#28543A]">
                    {isAr ? q.questionAr : q.questionEn}
                  </h2>
                  <div className="space-y-3">
                    {options.map((opt, idx) => {
                      const isCorrectOpt = idx === q.correctIndex;
                      const isSelected = feedback?.selectedAnswer === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={Boolean(feedback)}
                          onClick={() =>
                            handleAnswer(
                              idx === q.correctIndex,
                              isAr ? q.explanationAr : q.explanationEn,
                              idx
                            )
                          }
                          className={`w-full p-4 rounded-2xl border text-start text-sm font-semibold transition-colors ${
                            feedback
                              ? isCorrectOpt
                                ? 'bg-[#4F8B45]/15 border-[#4F8B45] text-[#28543A]'
                                : isSelected
                                  ? 'bg-red-50 border-red-400 text-red-900'
                                  : 'bg-[#FFF9E9]/50 border-[#28543A]/10 opacity-70'
                              : 'bg-[#FFF9E9]/60 border-[#28543A]/15 hover:border-[#FF9638]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {/* Game 5: Who Am I? */}
            {selectedGame === 'who_am_i' && activeQuestions[currentIndex] && (() => {
              const q = activeQuestions[currentIndex] as (typeof WHO_AM_I_QUESTIONS)[number];
              const clues = isAr ? q.cluesAr : q.cluesEn;
              return (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display font-bold text-xl text-[#28543A]">
                      {isAr ? 'من أنا؟ اقرأ التلميحات وخمّن الصنف' : 'Who Am I? Read the clues and guess the variety'}
                    </h2>
                    {revealedClues < clues.length && !feedback && (
                      <button
                        type="button"
                        onClick={() => setRevealedClues((c) => Math.min(clues.length, c + 1))}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF9638] hover:underline"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{isAr ? 'إظهار تلميح إضافي' : 'Reveal Next Clue'}</span>
                      </button>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    {clues.slice(0, revealedClues).map((clue, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-[#FFF9E9] border border-[#28543A]/12 text-sm text-[#1A2B20]"
                      >
                        <span className="font-mono-num font-bold text-[#FF9638] me-2">
                          #{idx + 1}
                        </span>
                        {clue}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {q.options.map((optId) => {
                      const optVar = getVariety(optId);
                      const isCorrectOpt = optId === q.varietyId;
                      const isSelected = feedback?.selectedAnswer === optId;
                      return (
                        <button
                          key={optId}
                          type="button"
                          disabled={Boolean(feedback)}
                          onClick={() =>
                            handleAnswer(
                              optId === q.varietyId,
                              isAr ? q.explanationAr : q.explanationEn,
                              optId
                            )
                          }
                          className={`p-4 rounded-2xl border text-sm font-semibold text-start transition-colors ${
                            feedback
                              ? isCorrectOpt
                                ? 'bg-[#4F8B45]/15 border-[#4F8B45] text-[#28543A]'
                                : isSelected
                                  ? 'bg-red-50 border-red-400 text-red-900'
                                  : 'bg-[#FFF9E9]/50 border-[#28543A]/10 opacity-70'
                              : 'bg-white border-[#28543A]/15 hover:border-[#FF9638]'
                          }`}
                        >
                          {optVar ? (isAr ? `${optVar.nameAr} – ${optVar.nameEn}` : `${optVar.nameEn} – ${optVar.nameAr}`) : optId}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {/* Immediate Feedback & Next Button */}
            {feedback && (
              <div
                className={`p-5 rounded-2xl border space-y-3 ${
                  feedback.isCorrect
                    ? 'bg-[#4F8B45]/10 border-[#4F8B45]/30 text-[#28543A]'
                    : 'bg-red-50 border-red-200 text-red-900'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-sm">
                  {feedback.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-[#4F8B45]" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600" />
                  )}
                  <span>
                    {feedback.isCorrect
                      ? isAr
                        ? 'إجابة صحيحة! (+10 نقاط)'
                        : 'Correct! (+10 points)'
                      : isAr
                        ? 'إجابة غير صحيحة'
                        : 'Incorrect'}
                  </span>
                </div>
                <p className="text-sm leading-relaxed">{feedback.explanation}</p>
                {finishError && (
                  <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                    {finishError}
                  </div>
                )}
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleNextQuestion}
                  className="relative z-10 inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-xl bg-[#28543A] text-white text-sm font-semibold hover:bg-[#1f422d] disabled:opacity-70 disabled:cursor-wait cursor-pointer transition-colors shadow-sm"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{isAr ? 'جارٍ حساب النتيجة...' : 'Calculating Score...'}</span>
                    </>
                  ) : currentIndex + 1 >= activeQuestions.length ? (
                    <>
                      <Trophy className="w-4 h-4 text-[#FFC928]" />
                      <span>{isAr ? 'عرض النتيجة النهائية' : 'Finish & See Score'}</span>
                    </>
                  ) : (
                    <span>{isAr ? 'السؤال التالي' : 'Next Question'}</span>
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
