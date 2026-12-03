import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Flame,
  Layers,
  ListChecks,
  RotateCcw,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { modules } from '../data/courses';
import type { CourseModule } from '../data/schema';
import { useProgress } from '../hooks/useProgress';
import { useLanguage } from '../hooks/useLanguage';
import { getAccent } from '../utils/accent';
import { getModuleTitle, MODULE_ZH } from '../data/i18n';
import AppShell from '../components/layout/AppShell';
import ProgressBar from '../components/layout/ProgressBar';
import AnkiExportModal from '../components/lesson/AnkiExportModal';
import { ModuleMiniBadge } from '../components/stage/CadPrimitives';

function ModuleCard({ module }: { module: CourseModule }) {
  const { progress } = useProgress();
  const { lang } = useLanguage();
  const accent = getAccent(module.accentColor);
  const completed = (progress.completedSteps[module.id] ?? []).length;
  const total = module.steps.length;
  const done = Math.min(completed, total);
  const zhInfo = MODULE_ZH[module.id];

  return (
    <Link
      to={`/module/${module.id}/step/0`}
      className="bp-card group block rounded-xl p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-500/60 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <ModuleMiniBadge moduleId={module.id} />
          <div>
            <p className={`font-mono text-[10px] font-bold uppercase tracking-wider ${accent.text}`}>
              0{module.order} · {lang === 'zh' && zhInfo ? zhInfo.weeks : module.weeks}
            </p>
            <h3 className="font-bold text-bp-ink">{getModuleTitle(module.id, module.title, lang)}</h3>
          </div>
        </div>
        <ArrowRight className="mt-2 h-5 w-5 shrink-0 text-bp-subtle transition-transform group-hover:translate-x-1 group-hover:text-sky-600 dark:group-hover:text-sky-400" />
      </div>

      {lang !== 'zh' && (
        <p className="mt-3 text-xs leading-relaxed text-bp-muted sm:text-sm">{module.description}</p>
      )}
      {zhInfo && lang !== 'en' && (
        <p className="mt-1.5 text-xs leading-relaxed text-bp-ink/85 sm:text-sm">{zhInfo.description}</p>
      )}

      <div className="mt-4 flex items-center gap-3">
        <ProgressBar total={total} completed={done} fillColor={accent.progressFill} />
        <span className="shrink-0 font-mono text-xs font-bold text-bp-subtle">
          {done}/{total}
        </span>
      </div>
    </Link>
  );
}

/** 进度总览与课程蓝图地图页（/progress 路由） */
export default function Home() {
  const { progress, resetProgress } = useProgress();
  const { lang } = useLanguage();
  const [ankiOpen, setAnkiOpen] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const confirmTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(confirmTimer.current), []);

  const sorted = [...modules].sort((a, b) => a.order - b.order);
  const totalSteps = sorted.reduce((sum, m) => sum + m.steps.length, 0);
  const totalQuizSteps = sorted.reduce(
    (sum, m) => sum + m.steps.filter((s) => s.type === 'quiz').length,
    0,
  );
  const totalCards = sorted.reduce((sum, m) => sum + m.flashcards.length, 0);

  const completedSteps = sorted.reduce(
    (sum, m) => sum + Math.min((progress.completedSteps[m.id] ?? []).length, m.steps.length),
    0,
  );
  const overallPct = totalSteps === 0 ? 0 : Math.round((completedSteps / totalSteps) * 100);
  const quizzesPassed = Object.values(progress.quizResults).filter((r) => r.correct).length;
  const modulesFinished = sorted.filter(
    (m) => (progress.completedSteps[m.id] ?? []).length >= m.steps.length,
  ).length;

  const resumeTo = progress.lastVisited
    ? `/module/${progress.lastVisited.moduleId}/step/${progress.lastVisited.stepIndex}`
    : '/module/module-1/step/0';

  const handleResetClick = () => {
    if (!confirmingReset) {
      setConfirmingReset(true);
      confirmTimer.current = window.setTimeout(() => setConfirmingReset(false), 4000);
      return;
    }
    window.clearTimeout(confirmTimer.current);
    setConfirmingReset(false);
    resetProgress();
  };

  return (
    <AppShell>
      {/* Hero */}
      <section className="bp-card rounded-xl p-6 shadow-sm sm:p-7">
        <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-sky-700 dark:text-sky-400">
          <Layers className="h-4 w-4" />
          <span>CKS221 / CSE341 · ARCHBLUEPRINT PROGRESS</span>
        </div>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-bp-ink sm:text-3xl">
          {lang === 'zh' ? 'ArchBlueprint 软件架构课程地图' : 'ArchBlueprint Curriculum Map'}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-bp-muted">
          {lang === 'zh'
            ? '5 大核心模块 × 38 步交互式蓝图舞台与 5 大工程沙盒，完整覆盖期末全部考点与公式。'
            : '5 core modules · 38 interactive blueprint steps · 5 live engineering sandboxes — aligned with your CKS221/CSE341 syllabus.'}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <Link
            to={resumeTo}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            {lang === 'zh' ? '继续互动学习' : 'Resume Interactive Stage'}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/review"
            className="inline-flex items-center gap-2 rounded-lg border border-bp-border px-4 py-2.5 text-xs font-bold text-bp-ink transition-colors hover:bg-bp-surface-alt"
          >
            <Shuffle className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            Practice &amp; Flashcards
          </Link>
          <button
            type="button"
            onClick={() => setAnkiOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-bp-border px-4 py-2.5 text-xs font-bold text-bp-ink transition-colors hover:bg-bp-surface-alt"
          >
            <Sparkles className="h-4 w-4 text-amber-500" />
            Export to Anki
          </button>
          <button
            type="button"
            onClick={handleResetClick}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-bold transition-colors ${
              confirmingReset
                ? 'border-rose-600 bg-rose-600 text-white'
                : 'border-bp-border text-bp-muted hover:bg-bp-surface-alt hover:text-bp-ink'
            }`}
          >
            <RotateCcw className="h-4 w-4" />
            {confirmingReset ? 'Click again to reset' : 'Reset progress'}
          </button>
        </div>
      </section>

      {/* 总进度仪表盘 */}
      <section className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="bp-card rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-bp-subtle">
            <ListChecks className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            Overall
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-bp-ink">{overallPct}%</p>
          <ProgressBar total={totalSteps} completed={completedSteps} className="mt-2" />
          <p className="mt-1.5 text-[11px] text-bp-subtle">
            {completedSteps}/{totalSteps} steps · {modulesFinished}/{sorted.length} modules
          </p>
        </div>

        <div className="bp-card rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-bp-subtle">
            <BookOpen className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            Quizzes
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-bp-ink">
            {quizzesPassed}
            <span className="text-sm font-semibold text-bp-subtle"> / {totalQuizSteps}</span>
          </p>
          <p className="mt-1.5 text-[11px] text-bp-subtle">checks passed</p>
        </div>

        <div className="bp-card rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-bp-subtle">
            <Flame className="h-3.5 w-3.5 text-amber-500" />
            Streak
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-bp-ink">
            {progress.streak}
            <span className="text-sm font-semibold text-bp-subtle"> / best {progress.bestStreak}</span>
          </p>
          <p className="mt-1.5 text-[11px] text-bp-subtle">consecutive correct</p>
        </div>

        <div className="bp-card rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-bp-subtle">
            <Sparkles className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            Flashcards
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-bp-ink">{totalCards}</p>
          <p className="mt-1.5 text-[11px] text-bp-subtle">ready for 3D flip &amp; Anki</p>
        </div>
      </section>

      {/* 课程蓝图地图 */}
      <section className="mt-7 space-y-3.5">
        <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-bp-subtle">
          5-Module Curriculum Blueprint
        </h2>
        {sorted.map((module) => (
          <ModuleCard key={module.id} module={module} />
        ))}
      </section>

      <AnkiExportModal open={ankiOpen} onClose={() => setAnkiOpen(false)} />
    </AppShell>
  );
}
