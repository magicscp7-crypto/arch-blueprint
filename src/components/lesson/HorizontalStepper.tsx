import { useEffect, useRef } from 'react';
import { Check, ChevronLeft, ChevronRight, FlaskConical, HelpCircle } from 'lucide-react';
import type { LessonStep } from '../../data/schema';
import { useLanguage } from '../../hooks/useLanguage';
import { getStepTitle } from '../../data/i18n';

interface HorizontalStepperProps {
  steps: LessonStep[];
  currentPos: number;
  completedIds: string[];
  onSelectStep: (pos: number) => void;
}

/**
 * 左侧舞台底部水平进度轨道（复刻 Algo Lab IN THIS LESSON 体验）：
 * - 数字圆点 + 渐变青金石进度线 + 步名短标
 * - 当前步骤自动居中滚动，支持点击任意主节点直达
 */
export default function HorizontalStepper({
  steps,
  currentPos,
  completedIds,
  onSelectStep,
}: HorizontalStepperProps) {
  const { lang } = useLanguage();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [currentPos]);

  const scrollBy = (delta: number) => {
    scrollerRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <div className="bp-card rounded-xl px-3.5 py-3 shadow-sm">
      <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-bp-subtle">
        <span className="font-mono">
          {lang === 'zh' ? '本章学习路径' : lang === 'bi' ? 'IN THIS MODULE · 本章路径' : 'IN THIS MODULE'}
        </span>
        <span className="font-mono">
          {lang === 'zh' ? `第 ${currentPos + 1} / ${steps.length} 步` : `Step ${currentPos + 1} of ${steps.length}`}
        </span>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => scrollBy(-200)}
          aria-label="Scroll earlier steps"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-bp-border text-bp-muted transition-colors hover:bg-bp-surface-alt hover:text-bp-ink"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>

        <div
          ref={scrollerRef}
          className="bp-scrollbar flex flex-1 items-start gap-1 overflow-x-auto pb-1"
        >
          {steps.map((s, idx) => {
            const isCurrent = idx === currentPos;
            const isDone = completedIds.includes(s.id);
            const isPast = idx < currentPos;
            const rawTitle = getStepTitle(s.id, s.title, lang);
            const shortTitle = rawTitle
              .replace(/^Sandbox:\s*/i, '')
              .replace(/^Quiz:\s*/i, '')
              .replace(/^沙盒：/, '')
              .replace(/^测验：/, '');

            return (
              <div key={s.id} className="flex shrink-0 items-start">
                <button
                  ref={isCurrent ? activeRef : undefined}
                  type="button"
                  onClick={() => onSelectStep(idx)}
                  className="group flex w-24 flex-col items-center text-center sm:w-28"
                >
                  <span
                    className={[
                      'flex h-7 w-7 items-center justify-center rounded-full border font-mono text-xs font-bold transition-all',
                      isCurrent
                        ? 'scale-110 border-sky-600 bg-sky-600 text-white shadow-sm dark:border-sky-400 dark:bg-sky-400 dark:text-slate-950'
                        : isDone
                          ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'border-bp-border bg-bp-surface-alt text-bp-muted group-hover:border-sky-500/60 group-hover:text-bp-ink',
                    ].join(' ')}
                  >
                    {isDone && !isCurrent ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : s.type === 'sandbox' ? (
                      <FlaskConical className="h-3.5 w-3.5" />
                    ) : s.type === 'quiz' ? (
                      <HelpCircle className="h-3.5 w-3.5" />
                    ) : (
                      idx + 1
                    )}
                  </span>
                  <span
                    className={[
                      'mt-1.5 line-clamp-1 w-full px-1 text-[11px] leading-tight transition-colors',
                      isCurrent
                        ? 'font-bold text-bp-ink'
                        : 'font-medium text-bp-muted group-hover:text-bp-ink',
                    ].join(' ')}
                    title={s.title}
                  >
                    {shortTitle}
                  </span>
                </button>

                {idx < steps.length - 1 && (
                  <div
                    className={[
                      'mt-3.5 h-0.5 w-5 shrink-0 rounded-full transition-colors',
                      isPast ? 'bg-sky-600 dark:bg-sky-400' : 'bg-bp-border',
                    ].join(' ')}
                  />
                )}
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollBy(200)}
          aria-label="Scroll later steps"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-bp-border text-bp-muted transition-colors hover:bg-bp-surface-alt hover:text-bp-ink"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
