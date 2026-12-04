import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Flame,
  FlaskConical,
  HelpCircle,
  Layers,
  ListChecks,
  Lock,
  RotateCcw,
  Shuffle,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import { modules } from '../data/courses';
import type { CourseModule } from '../data/schema';
import { BADGES, getRankStatus } from '../data/gamification';
import { useProgress } from '../hooks/useProgress';
import { useLanguage } from '../hooks/useLanguage';
import { getAccent } from '../utils/accent';
import { getModuleTitle, getStepTitle, MODULE_ZH } from '../data/i18n';
import AppShell from '../components/layout/AppShell';
import ProgressBar from '../components/layout/ProgressBar';
import AnkiExportModal from '../components/lesson/AnkiExportModal';
import { ModuleMiniBadge } from '../components/stage/CadPrimitives';
import MentorBubble from '../components/gamification/MentorBubble';
import { EXPERIMENT_STEPS } from '../components/stage/experiments/types';

function ModuleQuestStation({ module }: { module: CourseModule }) {
  const { progress } = useProgress();
  const { lang } = useLanguage();
  const accent = getAccent(module.accentColor);
  const completedIds = progress.completedSteps[module.id] ?? [];
  const total = module.steps.length;
  const done = Math.min(completedIds.length, total);
  const zhInfo = MODULE_ZH[module.id];

  // 计算该模块的沙盒通关数
  const sandboxStep = module.steps.find((s) => s.type === 'sandbox' && s.sandboxId);
  const sandboxCleared =
    sandboxStep?.sandboxId &&
    (progress.completedMissions[`sandbox:${sandboxStep.sandboxId}`] ?? []).length > 0;

  // 3 星评价：1星=已起步，2星=过半或完成沙盒任务，3星=全部步骤+沙盒任务通关
  const stars =
    done >= total && sandboxCleared
      ? 3
      : done >= Math.ceil(total / 2) || sandboxCleared
        ? 2
        : done > 0
          ? 1
          : 0;

  // 找到本模块下一个未完成的步骤作为快捷入口
  const nextStepIdx = module.steps.findIndex((s) => !completedIds.includes(s.id));
  const targetStepIdx = nextStepIdx >= 0 ? nextStepIdx : 0;

  return (
    <div className="bp-card rounded-xl p-5 shadow-sm transition-all hover:border-sky-500/50">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <ModuleMiniBadge moduleId={module.id} />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className={`font-mono text-[10px] font-bold uppercase tracking-wider ${accent.text}`}>
                UNIT 0{module.order} · {lang === 'zh' && zhInfo ? zhInfo.weeks : module.weeks}
              </p>
              <div className="flex items-center gap-0.5" aria-label={`${stars} of 3 stars`}>
                {[1, 2, 3].map((s) => (
                  <Star
                    key={s}
                    className={`h-3.5 w-3.5 ${
                      s <= stars
                        ? 'fill-amber-400 text-amber-500'
                        : 'text-bp-border-strong'
                    }`}
                  />
                ))}
              </div>
            </div>
            <h3 className="text-base font-extrabold text-bp-ink">
              {getModuleTitle(module.id, module.title, lang)}
            </h3>
          </div>
        </div>

        <Link
          to={`/module/${module.id}/step/${targetStepIdx}`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
        >
          {done === 0
            ? lang === 'zh'
              ? '开启关卡'
              : 'Start Unit'
            : done >= total
              ? lang === 'zh'
                ? '复盘复习'
                : 'Review'
              : lang === 'zh'
                ? '继续闯关'
                : 'Continue'}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {lang !== 'zh' && (
        <p className="mt-2.5 text-xs leading-relaxed text-bp-muted">{module.description}</p>
      )}
      {zhInfo && lang !== 'en' && (
        <p className="mt-1 text-xs leading-relaxed text-bp-ink/85">{zhInfo.description}</p>
      )}

      {/* 蓝图电路式可点击关卡节点轨道 */}
      <div className="mt-4 overflow-x-auto pb-1">
        <div className="flex min-w-max items-center gap-1.5">
          {module.steps.map((step, idx) => {
            const isDone = completedIds.includes(step.id);
            const isNext = idx === targetStepIdx && done < total;
            const hasExp = EXPERIMENT_STEPS.has(step.id);
            const title = getStepTitle(step.id, step.title, lang);

            return (
              <div key={step.id} className="flex items-center">
                <Link
                  to={`/module/${module.id}/step/${idx}`}
                  title={title}
                  className={[
                    'group relative flex h-9 items-center gap-1.5 rounded-lg border px-2.5 font-mono text-[11px] font-bold transition-all',
                    isDone
                      ? 'border-emerald-500/45 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300'
                      : isNext
                        ? 'border-sky-500 bg-sky-500/15 text-sky-700 ring-2 ring-sky-500/25 dark:text-sky-300'
                        : 'border-dashed border-bp-border-strong bg-bp-surface-alt/50 text-bp-subtle hover:border-sky-500/50 hover:text-bp-ink',
                  ].join(' ')}
                >
                  {isDone ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  ) : step.type === 'sandbox' ? (
                    <FlaskConical className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                  ) : step.type === 'quiz' ? (
                    <HelpCircle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                  ) : hasExp ? (
                    <Zap className="h-3.5 w-3.5 text-rose-500" />
                  ) : (
                    <span>{idx + 1}</span>
                  )}
                  <span className="max-w-[100px] truncate font-sans text-[11px] font-semibold">
                    {step.type === 'sandbox'
                      ? lang === 'zh'
                        ? '沙盒闯关'
                        : 'Lab'
                      : step.type === 'quiz'
                        ? lang === 'zh'
                          ? '测验'
                          : 'Quiz'
                        : hasExp
                          ? lang === 'zh'
                            ? '互动实验'
                            : 'Play Lab'
                          : `${lang === 'zh' ? '第' : 'S'}${idx + 1}${lang === 'zh' ? '课' : ''}`}
                  </span>
                </Link>
                {idx < module.steps.length - 1 && (
                  <span
                    className={`mx-1 h-0.5 w-3 rounded-full ${
                      isDone ? 'bg-emerald-500/60' : 'bg-bp-border'
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <ProgressBar total={total} completed={done} fillColor={accent.progressFill} />
        <span className="shrink-0 font-mono text-xs font-bold text-bp-subtle">
          {done}/{total}
        </span>
      </div>
    </div>
  );
}

/** 蓝图闯关冒险地图与成就档案页（/progress 路由） */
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
  const completedSteps = sorted.reduce(
    (sum, m) => sum + Math.min((progress.completedSteps[m.id] ?? []).length, m.steps.length),
    0,
  );
  const overallPct = totalSteps === 0 ? 0 : Math.round((completedSteps / totalSteps) * 100);
  const quizzesPassed = Object.values(progress.quizResults).filter((r) => r.correct).length;
  const missionsCleared = Object.values(progress.completedMissions).reduce(
    (sum, list) => sum + list.length,
    0,
  );
  const rank = getRankStatus(progress.xp);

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
      {/* 顶部：段位档案 HUD + Archie 导师引导 */}
      <section className="bp-card rounded-xl p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-sky-700 dark:text-sky-400">
              <Layers className="h-4 w-4" />
              <span>CKS221 / CSE341 · BLUEPRINT QUEST MAP</span>
            </div>
            <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-bp-ink sm:text-3xl">
              {lang === 'zh' ? '软件架构闯关蓝图地图' : 'Software Architecture Quest Map'}
            </h1>
          </div>

          {/* 架构师段位卡 */}
          <div className="w-full rounded-xl border border-sky-500/35 bg-bp-surface-alt/75 px-4 py-3 sm:w-72">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                LV.{rank.current.level} · {lang === 'zh' ? rank.current.titleZh : rank.current.titleEn}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs font-extrabold text-amber-600 dark:text-amber-400">
                <Sparkles className="h-3.5 w-3.5" />
                {progress.xp} XP
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-bp-border">
              <div
                className="h-full rounded-full bg-sky-500 transition-all duration-500"
                style={{ width: `${rank.progressPct}%` }}
              />
            </div>
            <p className="mt-1.5 font-mono text-[10px] text-bp-subtle">
              {rank.next
                ? lang === 'zh'
                  ? `距 Lv.${rank.next.level} ${rank.next.titleZh} 还差 ${rank.xpNeededForNext} XP`
                  : `${rank.xpNeededForNext} XP to Lv.${rank.next.level} ${rank.next.titleEn}`
                : lang === 'zh'
                  ? '已达成最高架构师段位！'
                  : 'Maximum Architect Rank reached!'}
            </p>
          </div>
        </div>

        <div className="mt-4">
          <MentorBubble
            mood={progress.xp >= 150 ? 'happy' : 'idle'}
            tag="ARCHIE · STUDIO GUIDE"
            messageEn={
              progress.xp === 0
                ? 'Welcome to ArchBlueprint! Try the Blast Radius Chaos Lab in Unit 01, clear sandbox missions, or jump into the 60s Speed Match drill to earn XP.'
                : `Great momentum! You have ${progress.xp} XP and ${missionsCleared} engineering missions cleared. Click any circuit node below to jump straight in.`
            }
            messageZh={
              progress.xp === 0
                ? '欢迎来到 ArchBlueprint！试试 Unit 01 的「变更爆炸模拟器」、通关工程沙盒任务，或去练习页挑战 60 秒架构速配冲刺赚取 XP！'
                : `状态火热！你已累计 ${progress.xp} XP 并完成 ${missionsCleared} 项互动实验/沙盒任务。点击下方任意电路节点即可直达对应关卡！`
            }
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <Link
            to={resumeTo}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            {lang === 'zh' ? '继续互动闯关' : 'Resume Quest'}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/review"
            className="inline-flex items-center gap-2 rounded-lg border border-sky-500/40 bg-sky-500/10 px-4 py-2.5 text-xs font-bold text-sky-700 transition-colors hover:bg-sky-500/20 dark:text-sky-300"
          >
            <Zap className="h-4 w-4 text-amber-500" />
            {lang === 'zh' ? '60秒速配 / 刷题' : 'Speed Match & Drills'}
          </Link>
          <button
            type="button"
            onClick={() => setAnkiOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-bp-border px-4 py-2.5 text-xs font-bold text-bp-ink transition-colors hover:bg-bp-surface-alt"
          >
            <Shuffle className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            Export Anki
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
            {confirmingReset ? 'Click again to reset' : 'Reset'}
          </button>
        </div>
      </section>

      {/* 核心指标仪表盘 */}
      <section className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="bp-card rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-bp-subtle">
            <ListChecks className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            {lang === 'zh' ? '课程进度' : 'Progress'}
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-bp-ink">{overallPct}%</p>
          <ProgressBar total={totalSteps} completed={completedSteps} className="mt-2" />
          <p className="mt-1.5 text-[11px] text-bp-subtle">
            {completedSteps}/{totalSteps} {lang === 'zh' ? '步已完成' : 'steps'}
          </p>
        </div>

        <div className="bp-card rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-bp-subtle">
            <FlaskConical className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            {lang === 'zh' ? '实验/沙盒任务' : 'Missions'}
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-bp-ink">{missionsCleared}</p>
          <p className="mt-1.5 text-[11px] text-bp-subtle">
            {lang === 'zh' ? '互动实验与沙盒达标' : 'labs & experiments cleared'}
          </p>
        </div>

        <div className="bp-card rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-bp-subtle">
            <BookOpen className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            {lang === 'zh' ? '随堂测验' : 'Quizzes'}
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-bp-ink">
            {quizzesPassed}
            <span className="text-sm font-semibold text-bp-subtle"> / {totalQuizSteps}</span>
          </p>
          <p className="mt-1.5 text-[11px] text-bp-subtle">
            {lang === 'zh' ? '考点测验通过' : 'checks passed'}
          </p>
        </div>

        <div className="bp-card rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-bp-subtle">
            <Flame className="h-3.5 w-3.5 text-amber-500" />
            {lang === 'zh' ? '连胜 / 速配' : 'Streak / Match'}
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-bp-ink">
            {progress.streak}
            <span className="text-sm font-semibold text-bp-subtle"> · {progress.speedMatchBest} pts</span>
          </p>
          <p className="mt-1.5 text-[11px] text-bp-subtle">
            {lang === 'zh' ? `历史最佳连胜 ${progress.bestStreak}` : `best streak ${progress.bestStreak}`}
          </p>
        </div>
      </section>

      {/* 成就勋章展示墙 */}
      <section className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-widest text-bp-subtle">
            <Award className="h-4 w-4 text-amber-500" />
            {lang === 'zh'
              ? `成就勋章墙 (${progress.unlockedBadges.length}/${BADGES.length})`
              : `Achievement Badges (${progress.unlockedBadges.length}/${BADGES.length})`}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {BADGES.map((badge) => {
            const unlocked = progress.unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={[
                  'rounded-xl border p-3 transition-all',
                  unlocked
                    ? 'border-amber-500/45 bg-amber-500/[0.07] shadow-sm dark:bg-amber-500/[0.1]'
                    : 'border-bp-border bg-bp-surface-alt/40 opacity-65',
                ].join(' ')}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                      unlocked
                        ? 'bg-amber-500/20 text-amber-600 dark:text-amber-400'
                        : 'bg-bp-surface text-bp-subtle'
                    }`}
                  >
                    {unlocked ? <Award className="h-4 w-4" /> : <Lock className="h-3.5 w-3.5" />}
                  </span>
                  {unlocked && (
                    <span className="font-mono text-[9px] font-bold uppercase text-emerald-600 dark:text-emerald-400">
                      UNLOCKED
                    </span>
                  )}
                </div>
                <p className="mt-2 text-xs font-bold text-bp-ink">
                  {lang === 'zh' ? badge.titleZh : badge.titleEn}
                </p>
                <p className="mt-0.5 text-[10px] leading-snug text-bp-muted">
                  {lang === 'zh' ? badge.descZh : badge.descEn}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5 模块蓝图闯关路线 */}
      <section className="mt-7 space-y-3.5">
        <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-bp-subtle">
          {lang === 'zh' ? '5 大模块蓝图闯关路径' : '5-Unit Blueprint Quest Path'}
        </h2>
        {sorted.map((module) => (
          <ModuleQuestStation key={module.id} module={module} />
        ))}
      </section>

      <AnkiExportModal open={ankiOpen} onClose={() => setAnkiOpen(false)} />
    </AppShell>
  );
}
