import { useCallback, useSyncExternalStore } from 'react';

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
}

const STORAGE_KEY = 'bsa-progress-v1';

const EMPTY_STATE: ProgressState = {
  completedSteps: {},
  quizResults: {},
  streak: 0,
  bestStreak: 0,
  lastVisited: undefined,
};

function readInitialState(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      completedSteps: parsed.completedSteps ?? {},
      quizResults: parsed.quizResults ?? {},
      streak: parsed.streak ?? 0,
      bestStreak: parsed.bestStreak ?? 0,
      lastVisited: parsed.lastVisited,
    };
  } catch {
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

/** 学习进度：已完成步骤、测验得分、连胜数与上次续学位置，全部持久化到 localStorage */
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

  /** 记录一次测验作答：更新正确性记录、尝试次数与连胜数 */
  const recordQuizAnswer = useCallback((stepId: string, correct: boolean) => {
    const existing = state.quizResults[stepId];
    const streak = correct ? state.streak + 1 : 0;
    setState({
      ...state,
      quizResults: {
        ...state.quizResults,
        [stepId]: {
          correct: (existing?.correct ?? false) || correct,
          attempts: (existing?.attempts ?? 0) + 1,
        },
      },
      streak,
      bestStreak: Math.max(state.bestStreak, streak),
    });
  }, []);

  /** 清空全部学习进度 */
  const resetProgress = useCallback(() => {
    state = EMPTY_STATE;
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
    resetProgress,
  };
}
