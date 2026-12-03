import type { CourseModule } from '../data/schema';

export interface AccentClasses {
  text: string;
  border: string;
  badge: string;
  progressFill: string;
  softBg: string;
  /** SVG stroke/fill hex for light & dark blueprint stages */
  hexLight: string;
  hexDark: string;
}

const accentMap: Record<CourseModule['accentColor'], AccentClasses> = {
  indigo: {
    text: 'text-sky-700 dark:text-sky-400',
    border: 'border-sky-600 dark:border-sky-400',
    badge: 'bg-sky-100 text-sky-800 dark:bg-sky-950/80 dark:text-sky-300',
    progressFill: 'bg-sky-600 dark:bg-sky-400',
    softBg: 'bg-sky-50 dark:bg-sky-950/40',
    hexLight: '#0284c7',
    hexDark: '#38bdf8',
  },
  emerald: {
    text: 'text-emerald-700 dark:text-emerald-400',
    border: 'border-emerald-600 dark:border-emerald-400',
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300',
    progressFill: 'bg-emerald-600 dark:bg-emerald-400',
    softBg: 'bg-emerald-50 dark:bg-emerald-950/40',
    hexLight: '#059669',
    hexDark: '#34d399',
  },
  amber: {
    text: 'text-amber-700 dark:text-amber-400',
    border: 'border-amber-600 dark:border-amber-400',
    badge: 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300',
    progressFill: 'bg-amber-600 dark:bg-amber-400',
    softBg: 'bg-amber-50 dark:bg-amber-950/40',
    hexLight: '#d97706',
    hexDark: '#fbbf24',
  },
  rose: {
    text: 'text-rose-700 dark:text-rose-400',
    border: 'border-rose-600 dark:border-rose-400',
    badge: 'bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300',
    progressFill: 'bg-rose-600 dark:bg-rose-400',
    softBg: 'bg-rose-50 dark:bg-rose-950/40',
    hexLight: '#e11d48',
    hexDark: '#fb7185',
  },
  cyan: {
    text: 'text-cyan-700 dark:text-cyan-400',
    border: 'border-cyan-600 dark:border-cyan-400',
    badge: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-950/80 dark:text-cyan-300',
    progressFill: 'bg-cyan-600 dark:bg-cyan-400',
    softBg: 'bg-cyan-50 dark:bg-cyan-950/40',
    hexLight: '#0891b2',
    hexDark: '#22d3ee',
  },
};

export function getAccent(color: CourseModule['accentColor']): AccentClasses {
  return accentMap[color];
}
