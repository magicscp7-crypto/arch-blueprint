import { useCallback, useSyncExternalStore } from 'react';
import { getRankStatus, type BadgeId } from '../data/gamification';
import { emitReward } from '../utils/rewardBus';
import { playError, playLevelUp, playSuccess, setSoundEnabled } from '../utils/sound';

export interface QuizRecord {
  correct: boolean;
  attempts: number;
}

export interface LastVisited {
  moduleId: string;
  stepIndex: number;
}

export interface ProgressState {
  /** moduleId -> 已完成步骤 id 列表 */
  completedSteps: Record<string, string[]>;
  /** quiz stepId -> 最佳作答记录与尝试次数 */
  quizResults: Record<string, QuizRecord>;
  /** 当前连续答对连胜数 */
  streak: number;
  /** 历史最佳连胜数 */
  bestStreak: number;
  /** 上次停留的模块与步骤（供首页 #/ 自动续学） */
  lastVisited?: LastVisited;
  /** 累计架构师经验值 XP */
  xp: number;
  /** 幂等去重 XP 事件键，避免重复刷分 */
  xpEvents: string[];
  /** scopeId（沙盒或实验 ID） -> 已完成的任务 ID 列表 */
  completedMissions: Record<string, string[]>;
  /** 已解锁成就勋章 */
  unlockedBadges: BadgeId[];
  /** 60 秒架构速配最高分 */
  speedMatchBest: number;
  /** 轻量合成音效开关 */
  soundEnabled: boolean;
}

const STORAGE_KEY = 'bsa-progress-v1';

const EMPTY_STATE: ProgressState = {
  completedSteps: {},
  quizResults: {},
  streak: 0,
  bestStreak: 0,
  lastVisited: undefined,
  xp: 0,
  xpEvents: [],
  completedMissions: {},
  unlockedBadges: [],
  speedMatchBest: 0,
  soundEnabled: true,
};

function readInitialState(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      setSoundEnabled(true);
      return EMPTY_STATE;
    }
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const sound = parsed.soundEnabled ?? true;
    setSoundEnabled(sound);
    return {
      completedSteps: parsed.completedSteps ?? {},
      quizResults: parsed.quizResults ?? {},
      streak: parsed.streak ?? 0,
      bestStreak: parsed.bestStreak ?? 0,
      lastVisited: parsed.lastVisited,
      xp: parsed.xp ?? 0,
      xpEvents: parsed.xpEvents ?? [],
      completedMissions: parsed.completedMissions ?? {},
      unlockedBadges: (parsed.unlockedBadges ?? []) as BadgeId[],
      speedMatchBest: parsed.speedMatchBest ?? 0,
      soundEnabled: sound,
    };
  } catch {
    setSoundEnabled(true);
    return EMPTY_STATE;
  }
}

let state: ProgressState = readInitialState();
const listeners = new Set<() => void>();

function setState(next: ProgressState) {
  state = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* persistence is best-effort */
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): ProgressState {
  return state;
}

function evaluateNewBadges(
  next: ProgressState,
  extraBadges: BadgeId[] = [],
): BadgeId[] {
  const existing = new Set<BadgeId>(next.unlockedBadges);
  const candidates: BadgeId[] = [...extraBadges];

  if (next.xp > 0) candidates.push('first-spark');
  if (next.bestStreak >= 3) candidates.push('streak-3');
  if (next.xp >= 500) candidates.push('grand-architect');

  // 统计不同沙盒的通关数
  const sandboxScopes = Object.entries(next.completedMissions).filter(
    ([scope, list]) => scope.startsWith('sandbox:') && list.length > 0,
  );
  if (sandboxScopes.length >= 3) candidates.push('sandbox-ace');

  // 统计任意概念舞台实验通关
  const hasExperiment = Object.entries(next.completedMissions).some(
    ([scope, list]) => scope.startsWith('exp:') && list.length > 0,
  );
  if (hasExperiment) candidates.push('chaos-tester');

  return candidates.filter((b, idx, arr) => !existing.has(b) && arr.indexOf(b) === idx);
}

/** 学习进度：已完成步骤、测验得分、连胜数、XP段位、任务通关与成就勋章，全部持久化到 localStorage */
export function useProgress() {
  const progress = useSyncExternalStore(subscribe, getSnapshot);

  const markStepComplete = useCallback((moduleId: string, stepId: string) => {
    const done = state.completedSteps[moduleId] ?? [];
    if (done.includes(stepId)) return;
    setState({
      ...state,
      completedSteps: { ...state.completedSteps, [moduleId]: [...done, stepId] },
    });
  }, []);

  const setLastVisited = useCallback((moduleId: string, stepIndex: number) => {
    if (
      state.lastVisited?.moduleId === moduleId &&
      state.lastVisited?.stepIndex === stepIndex
    ) {
      return;
    }
    setState({
      ...state,
      lastVisited: { moduleId, stepIndex },
    });
  }, []);

  /** 幂等发放 XP，并自动检测段位升级、成就勋章与声画反馈 */
  const awardXp = useCallback(
    (
      eventKey: string,
      amount: number,
      label?: string,
      options?: { celebrate?: boolean; extraBadges?: BadgeId[]; repeatable?: boolean },
    ) => {
      if (!options?.repeatable && state.xpEvents.includes(eventKey)) {
        return false;
      }
      const prevRank = getRankStatus(state.xp).current;
      const nextXp = state.xp + amount;
      const nextRank = getRankStatus(nextXp).current;
      const leveledUp = nextRank.level > prevRank.level;

      const draft: ProgressState = {
        ...state,
        xp: nextXp,
        xpEvents: options?.repeatable ? state.xpEvents : [...state.xpEvents, eventKey],
      };
      const newBadges = evaluateNewBadges(draft, options?.extraBadges);
      const finalState: ProgressState = {
        ...draft,
        unlockedBadges: newBadges.length > 0 ? [...draft.unlockedBadges, ...newBadges] : draft.unlockedBadges,
      };
      setState(finalState);

      if (leveledUp || newBadges.length > 0) {
        playLevelUp();
      } else {
        playSuccess();
      }

      emitReward({
        xp: amount,
        label,
        celebrate: options?.celebrate || leveledUp || newBadges.length > 0,
        newBadges: newBadges.length > 0 ? newBadges : undefined,
        leveledUpTo: leveledUp
          ? { level: nextRank.level, titleEn: nextRank.titleEn, titleZh: nextRank.titleZh }
          : undefined,
      });
      return true;
    },
    [],
  );

  /** 记录沙盒或概念实验的任务通关 */
  const completeMission = useCallback(
    (scopeId: string, missionId: string, xpReward: number, label?: string) => {
      const done = state.completedMissions[scopeId] ?? [];
      if (done.includes(missionId)) return false;

      const prevRank = getRankStatus(state.xp).current;
      const nextXp = state.xp + xpReward;
      const nextRank = getRankStatus(nextXp).current;
      const leveledUp = nextRank.level > prevRank.level;

      const draft: ProgressState = {
        ...state,
        xp: nextXp,
        xpEvents: [...state.xpEvents, `mission:${scopeId}:${missionId}`],
        completedMissions: {
          ...state.completedMissions,
          [scopeId]: [...done, missionId],
        },
      };
      const newBadges = evaluateNewBadges(draft);
      setState({
        ...draft,
        unlockedBadges: newBadges.length > 0 ? [...draft.unlockedBadges, ...newBadges] : draft.unlockedBadges,
      });

      if (leveledUp || newBadges.length > 0) {
        playLevelUp();
      } else {
        playSuccess();
      }

      emitReward({
        xp: xpReward,
        label,
        celebrate: true,
        newBadges: newBadges.length > 0 ? newBadges : undefined,
        leveledUpTo: leveledUp
          ? { level: nextRank.level, titleEn: nextRank.titleEn, titleZh: nextRank.titleZh }
          : undefined,
      });
      return true;
    },
    [],
  );

  /** 记录一次测验作答：更新正确性记录、尝试次数、连胜数与 XP 奖励 */
  const recordQuizAnswer = useCallback((stepId: string, correct: boolean) => {
    const existing = state.quizResults[stepId];
    const streak = correct ? state.streak + 1 : 0;
    const bestStreak = Math.max(state.bestStreak, streak);

    if (!correct) {
      playError();
      setState({
        ...state,
        quizResults: {
          ...state.quizResults,
          [stepId]: {
            correct: existing?.correct ?? false,
            attempts: (existing?.attempts ?? 0) + 1,
          },
        },
        streak: 0,
        bestStreak,
      });
      return;
    }

    const firstTimeCorrect = !existing?.correct;
    const bonusXp = firstTimeCorrect ? 20 + (streak >= 2 ? 5 : 0) : 5;
    const prevRank = getRankStatus(state.xp).current;
    const nextXp = state.xp + bonusXp;
    const nextRank = getRankStatus(nextXp).current;
    const leveledUp = nextRank.level > prevRank.level;

    const draft: ProgressState = {
      ...state,
      quizResults: {
        ...state.quizResults,
        [stepId]: {
          correct: true,
          attempts: (existing?.attempts ?? 0) + 1,
        },
      },
      streak,
      bestStreak,
      xp: nextXp,
    };
    const newBadges = evaluateNewBadges(draft);
    setState({
      ...draft,
      unlockedBadges: newBadges.length > 0 ? [...draft.unlockedBadges, ...newBadges] : draft.unlockedBadges,
    });

    if (leveledUp || newBadges.length > 0) {
      playLevelUp();
    } else {
      playSuccess();
    }

    emitReward({
      xp: bonusXp,
      label: streak >= 2 ? `${streak}x Combo!` : 'Quiz Verified',
      celebrate: firstTimeCorrect || streak >= 3 || leveledUp,
      newBadges: newBadges.length > 0 ? newBadges : undefined,
      leveledUpTo: leveledUp
        ? { level: nextRank.level, titleEn: nextRank.titleEn, titleZh: nextRank.titleZh }
        : undefined,
    });
  }, []);

  /** 记录 60 秒速配冲刺成绩 */
  const recordSpeedMatchRun = useCallback((score: number, matchedPairs: number) => {
    const earnedXp = Math.min(45, Math.max(10, matchedPairs * 4));
    const prevRank = getRankStatus(state.xp).current;
    const nextXp = state.xp + earnedXp;
    const nextRank = getRankStatus(nextXp).current;
    const leveledUp = nextRank.level > prevRank.level;

    const draft: ProgressState = {
      ...state,
      xp: nextXp,
      speedMatchBest: Math.max(state.speedMatchBest, score),
    };
    const extraBadges: BadgeId[] = matchedPairs >= 6 ? ['speed-matcher'] : [];
    const newBadges = evaluateNewBadges(draft, extraBadges);
    setState({
      ...draft,
      unlockedBadges: newBadges.length > 0 ? [...draft.unlockedBadges, ...newBadges] : draft.unlockedBadges,
    });

    if (leveledUp || newBadges.length > 0) {
      playLevelUp();
    } else {
      playSuccess();
    }

    emitReward({
      xp: earnedXp,
      label: `Speed Match · ${matchedPairs} pairs`,
      celebrate: matchedPairs >= 4 || leveledUp || newBadges.length > 0,
      newBadges: newBadges.length > 0 ? newBadges : undefined,
      leveledUpTo: leveledUp
        ? { level: nextRank.level, titleEn: nextRank.titleEn, titleZh: nextRank.titleZh }
        : undefined,
    });
  }, []);

  const toggleSound = useCallback(() => {
    const nextSound = !state.soundEnabled;
    setSoundEnabled(nextSound);
    setState({ ...state, soundEnabled: nextSound });
  }, []);

  /** 清空全部学习进度 */
  const resetProgress = useCallback(() => {
    state = { ...EMPTY_STATE, soundEnabled: state.soundEnabled };
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* persistence is best-effort */
    }
    listeners.forEach((listener) => listener());
  }, []);

  return {
    progress,
    markStepComplete,
    setLastVisited,
    recordQuizAnswer,
    awardXp,
    completeMission,
    recordSpeedMatchRun,
    toggleSound,
    resetProgress,
  };
}
