import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Circle, FlaskConical, HelpCircle, X } from 'lucide-react';
import { modules } from '../../data/courses';
import { useProgress } from '../../hooks/useProgress';
import { useLanguage } from '../../hooks/useLanguage';
import { getAccent } from '../../utils/accent';
import { getModuleTitle, getStepTitle, MODULE_ZH } from '../../data/i18n';
import { ModuleMiniBadge } from '../stage/CadPrimitives';

interface CourseDrawerProps {
  open: boolean;
  onClose: () => void;
}

/** 左侧课程目录抽屉：5 大模块 × 38 步完整树状导航与进度状态 */
export default function CourseDrawer({ open, onClose }: CourseDrawerProps) {
  const { moduleId, stepIndex } = useParams();
  const { progress } = useProgress();
  const { lang } = useLanguage();
  const currentStepIdx = Number.parseInt(stepIndex ?? '0', 10) || 0;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const sorted = [...modules].sort((a, b) => a.order - b.order);
  const totalSteps = sorted.reduce((s, m) => s + m.steps.length, 0);
  const completedSteps = sorted.reduce(
    (s, m) => s + Math.min((progress.completedSteps[m.id] ?? []).length, m.steps.length),
    0,
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-[2px]"
          />
          <motion.aside
            key="drawer-panel"
            initial={{ x: -340 }}
            animate={{ x: 0 }}
            exit={{ x: -340 }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="fixed inset-y-0 left-0 z-50 flex w-[310px] max-w-[88vw] flex-col border-r border-bp-border bg-bp-surface shadow-2xl"
            aria-label="Course contents"
          >
            <div className="flex h-14 items-center justify-between border-b border-bp-border px-4">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                  CKS221 / CSE341
                </p>
                <p className="text-sm font-bold text-bp-ink">
                  {lang === 'zh' ? '课程蓝图目录' : 'Course Contents'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close course contents"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-bp-muted transition-colors hover:bg-bp-surface-alt hover:text-bp-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="border-b border-bp-border bg-bp-surface-alt/60 px-4 py-2.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-bp-muted">
                  {lang === 'zh' ? '总学习进度' : 'Overall Progress'}
                </span>
                <span className="font-mono text-sky-700 dark:text-sky-400">
                  {completedSteps} / {totalSteps}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-bp-border">
                <div
                  className="h-full rounded-full bg-sky-600 transition-all duration-300 dark:bg-sky-400"
                  style={{ width: `${totalSteps ? Math.round((completedSteps / totalSteps) * 100) : 0}%` }}
                />
              </div>
            </div>

            <nav className="bp-scrollbar flex-1 space-y-5 overflow-y-auto px-3 py-4">
              {sorted.map((mod) => {
                const doneIds = progress.completedSteps[mod.id] ?? [];
                const accent = getAccent(mod.accentColor);
                return (
                  <div key={mod.id}>
                    <div className="mb-1.5 flex items-center gap-2 px-2">
                      <ModuleMiniBadge moduleId={mod.id} />
                      <div className="min-w-0 flex-1">
                        <p className={`font-mono text-[10px] font-bold uppercase tracking-wider ${accent.text}`}>
                          0{mod.order} · {lang === 'zh' ? (MODULE_ZH[mod.id]?.weeks ?? mod.weeks) : mod.weeks}
                        </p>
                        <p className="truncate text-xs font-bold text-bp-ink">
                          {getModuleTitle(mod.id, mod.title, lang)}
                        </p>
                      </div>
                      <span className="font-mono text-[10px] font-semibold text-bp-subtle">
                        {doneIds.length}/{mod.steps.length}
                      </span>
                    </div>

                    <ul className="space-y-0.5">
                      {mod.steps.map((step, idx) => {
                        const isActive = moduleId === mod.id && currentStepIdx === idx;
                        const isDone = doneIds.includes(step.id);
                        return (
                          <li key={step.id}>
                            <Link
                              to={`/module/${mod.id}/step/${idx}`}
                              onClick={onClose}
                              className={[
                                'flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors',
                                isActive
                                  ? 'bg-sky-600/12 font-semibold text-sky-700 dark:bg-sky-400/15 dark:text-sky-300'
                                  : 'text-bp-muted hover:bg-bp-surface-alt hover:text-bp-ink',
                              ].join(' ')}
                            >
                              {isDone ? (
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                              ) : step.type === 'sandbox' ? (
                                <FlaskConical className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                              ) : step.type === 'quiz' ? (
                                <HelpCircle className="h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
                              ) : (
                                <Circle className="h-3.5 w-3.5 shrink-0 opacity-40" />
                              )}
                              <span className="min-w-0 flex-1 truncate">
                                {getStepTitle(step.id, step.title, lang)}
                              </span>
                              {step.type !== 'concept' && (
                                <span className="shrink-0 rounded bg-bp-surface-alt px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-bp-subtle">
                                  {step.type === 'sandbox' ? 'Lab' : 'Quiz'}
                                </span>
                              )}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </nav>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
