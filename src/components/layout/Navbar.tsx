import { Link, useLocation } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  FileSpreadsheet,
  Flame,
  Menu,
  Moon,
  Search,
  Shuffle,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { useLanguage, type LanguageMode } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import { getRankStatus } from '../../data/gamification';
import { playPop } from '../../utils/sound';

interface NavbarProps {
  onOpenDrawer: () => void;
  onOpenSearch: () => void;
}

const LANG_OPTIONS: { id: LanguageMode; label: string; title: string }[] = [
  { id: 'en', label: 'EN', title: 'Pure English (Exam Mode)' },
  { id: 'bi', label: '双语', title: 'Bilingual (EN + 中文助读)' },
  { id: 'zh', label: '中', title: '中文主读（保留英文术语）' },
];

/** 顶栏 Arch Lab 导航条：目录抽屉 + 4 大模式标签 + ⌘K 搜索 + 三档双语切换 + 主题切换 */
export default function Navbar({ onOpenDrawer, onOpenSearch }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang } = useLanguage();
  const { progress, toggleSound } = useProgress();
  const location = useLocation();
  const rank = getRankStatus(progress.xp);

  const resumeTo = progress.lastVisited
    ? `/module/${progress.lastVisited.moduleId}/step/${progress.lastVisited.stepIndex}`
    : '/module/module-1/step/0';

  const isLearn = location.pathname.startsWith('/module');
  const isPractice = location.pathname.startsWith('/review');
  const isCheatsheets = location.pathname.startsWith('/cheatsheets');
  const isProgress = location.pathname.startsWith('/progress');

  const navItems = [
    {
      to: resumeTo,
      label: lang === 'zh' ? '互动学习' : 'Learn',
      icon: BookOpen,
      active: isLearn,
    },
    {
      to: '/review',
      label: lang === 'zh' ? '刷题/闪卡' : 'Practice',
      icon: Shuffle,
      active: isPractice,
    },
    {
      to: '/cheatsheets',
      label: lang === 'zh' ? '考点速查' : 'Cheatsheets',
      icon: FileSpreadsheet,
      active: isCheatsheets,
    },
    {
      to: '/progress',
      label: lang === 'zh' ? '课程地图' : 'Progress',
      icon: BarChart3,
      active: isProgress,
    },
  ];

  const nextLang: LanguageMode = lang === 'bi' ? 'en' : lang === 'en' ? 'zh' : 'bi';
  const currentLangLabel = LANG_OPTIONS.find((o) => o.id === lang)?.label ?? '双语';

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-14 border-b border-bp-border bg-bp-surface/92 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-1.5 px-2.5 sm:gap-2 sm:px-5">
        {/* 左侧：抽屉按钮 + Arch Lab 蓝图徽标 */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open course contents"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-bp-border text-bp-muted transition-colors hover:border-sky-500/50 hover:bg-bp-surface-alt hover:text-bp-ink sm:h-9 sm:w-9"
          >
            <Menu className="h-4 w-4" />
          </button>

          <Link to={resumeTo} className="flex items-center gap-1.5 pr-0.5 sm:pr-1">
            <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
              <polygon
                points="14,3 25,9 14,15 3,9"
                fill="rgba(2,132,199,0.22)"
                stroke="#0284c7"
                strokeWidth="1.6"
              />
              <polygon
                points="14,10 25,16 14,22 3,16"
                fill="rgba(2,132,199,0.12)"
                stroke="#0284c7"
                strokeWidth="1.4"
              />
            </svg>
            <span className="hidden text-sm font-extrabold tracking-tight text-bp-ink sm:inline">
              Arch
            </span>
            <span className="hidden rounded-md bg-sky-600 px-1.5 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-sky-500 sm:inline">
              Blueprint
            </span>
          </Link>
        </div>

        {/* 中央：4 大模式切换标签 */}
        <nav aria-label="Main navigation" className="flex items-center gap-0.5 sm:gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-label={item.label}
                className={[
                  'inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors sm:px-3',
                  item.active
                    ? 'bg-sky-600 text-white shadow-sm dark:bg-sky-500'
                    : 'text-bp-muted hover:bg-bp-surface-alt hover:text-bp-ink',
                ].join(' ')}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden md:inline">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* 右侧：XP段位HUD + 搜索 + 音效 + 三档双语 + 亮暗切换 */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {/* 紧凑蓝图 HUD：等级 + XP + 连胜 */}
          <Link
            to="/progress"
            title={
              lang === 'zh'
                ? `Lv.${rank.current.level} ${rank.current.titleZh} · 点击查看勋章与闯关地图`
                : `Lv.${rank.current.level} ${rank.current.titleEn} · Open Quest Map`
            }
            className="hidden items-center gap-2 rounded-lg border border-bp-border bg-bp-surface-alt/75 px-2.5 py-1 transition-colors hover:border-sky-500/50 md:flex"
          >
            <div className="flex items-center gap-1 font-mono text-[10px] font-bold text-sky-700 dark:text-sky-400">
              <Sparkles className="h-3 w-3 text-amber-500" />
              <span>LV.{rank.current.level}</span>
            </div>
            <div className="w-14">
              <div className="flex items-center justify-between font-mono text-[9px] font-bold text-bp-ink">
                <span>{progress.xp} XP</span>
              </div>
              <div className="mt-0.5 h-1 overflow-hidden rounded-full bg-bp-border">
                <div
                  className="h-full rounded-full bg-sky-500 transition-all duration-300"
                  style={{ width: `${rank.progressPct}%` }}
                />
              </div>
            </div>
            {progress.streak > 0 && (
              <span className="inline-flex items-center gap-0.5 rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-amber-600 dark:text-amber-400">
                <Flame className="h-3 w-3" />
                {progress.streak}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search topics"
            className="inline-flex h-8 items-center gap-2 rounded-lg border border-bp-border bg-bp-surface-alt/70 px-2 text-xs text-bp-muted transition-colors hover:border-sky-500/50 hover:text-bp-ink sm:h-9 sm:px-2.5 lg:w-44"
          >
            <Search className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden flex-1 truncate text-left lg:inline">
              {lang === 'zh' ? '搜索主题...' : 'Search topics...'}
            </span>
            <kbd className="hidden rounded border border-bp-border bg-bp-surface px-1 py-0.5 font-mono text-[10px] text-bp-subtle lg:inline">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => {
              toggleSound();
              if (!progress.soundEnabled) {
                window.setTimeout(() => playPop(), 30);
              }
            }}
            aria-label={progress.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            title={
              progress.soundEnabled
                ? lang === 'zh'
                  ? '音效已开启（点击静音）'
                  : 'Sound ON (click to mute)'
                : lang === 'zh'
                  ? '音效已静音（点击开启）'
                  : 'Sound OFF (click to enable)'
            }
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-bp-border text-bp-muted transition-colors hover:border-sky-500/50 hover:bg-bp-surface-alt hover:text-sky-600 dark:hover:text-sky-400 sm:h-9 sm:w-9"
          >
            {progress.soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 opacity-60" />}
          </button>

          {/* 移动端紧凑循环切换按钮 */}
          <button
            type="button"
            onClick={() => setLang(nextLang)}
            aria-label={`Language mode: ${currentLangLabel} (tap to cycle)`}
            className="inline-flex h-8 items-center justify-center rounded-lg border border-bp-border bg-sky-600 px-2 font-mono text-[10px] font-bold text-white shadow-sm dark:bg-sky-500 dark:text-slate-950 sm:hidden"
          >
            {currentLangLabel}
          </button>

          {/* 桌面端三档双语分段开关 */}
          <div
            role="group"
            aria-label="Language mode"
            className="hidden items-center rounded-lg border border-bp-border bg-bp-surface-alt/70 p-0.5 sm:flex"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  title={opt.title}
                  onClick={() => setLang(opt.id)}
                  className={[
                    'rounded-md px-2 py-1 font-mono text-[10px] font-bold transition-colors',
                    active
                      ? 'bg-sky-600 text-white shadow-sm dark:bg-sky-500'
                      : 'text-bp-muted hover:text-bp-ink',
                  ].join(' ')}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-bp-border text-bp-muted transition-colors hover:border-amber-500/50 hover:bg-bp-surface-alt hover:text-amber-600 dark:hover:text-amber-400 sm:h-9 sm:w-9"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
