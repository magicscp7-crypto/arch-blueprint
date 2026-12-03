import { useCallback, useSyncExternalStore } from 'react';

export type LanguageMode = 'en' | 'bi' | 'zh';

const STORAGE_KEY = 'bsa-lang-mode';

function readInitialLang(): LanguageMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'bi' || saved === 'zh') return saved;
  } catch {
    /* fallback to default bilingual mode */
  }
  return 'bi';
}

let currentLang: LanguageMode = readInitialLang();
const listeners = new Set<() => void>();

function setSharedLang(next: LanguageMode) {
  if (currentLang === next) return;
  currentLang = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* persistence best-effort */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): LanguageMode {
  return currentLang;
}

/**
 * 三档双语助读状态：
 * - 'en': 纯英文（考前模拟）
 * - 'bi': 双语对照（默认：英文精炼正文 + 紧跟中文核心点拨）
 * - 'zh': 中文主读（中文讲解，括号保留英文专业术语）
 */
export function useLanguage() {
  const lang = useSyncExternalStore(subscribe, getSnapshot);

  const setLang = useCallback((next: LanguageMode) => {
    setSharedLang(next);
  }, []);

  return { lang, setLang };
}
