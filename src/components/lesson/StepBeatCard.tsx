import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, BookText, ChevronDown, Lightbulb } from 'lucide-react';
import type { LessonStep } from '../../data/schema';
import type { SubBeatSpec } from '../../data/visuals/types';
import { useLanguage } from '../../hooks/useLanguage';
import { getStepTitle, localizeText } from '../../data/i18n';

interface StepBeatCardProps {
  step: LessonStep;
  stepPos: number;
  totalSteps: number;
  beat: SubBeatSpec;
  beatIndex: number;
  totalBeats: number;
  nextCtaLabel: string;
  canGoBack: boolean;
  onPrev: () => void;
  onNext: () => void;
}

/**
 * 右侧栏卡片 1：微课分镜叙事卡（StepBeatCard）
 * - 精炼 2~3 句核心概念（支持 EN / 双语对照 / 中文主读三档切换）
 * - 暖琥珀/青金石提炼框（KEY INSIGHT / EXAM TRAP）
 * - 可折叠“完整课件原稿”抽屉，确保考点细节零丢失
 * - Algo-Lab 同款预告式主按钮：Next: <下一拍/下一步标题> →
 */
export default function StepBeatCard({
  step,
  stepPos,
  totalSteps,
  beat,
  beatIndex,
  totalBeats,
  nextCtaLabel,
  canGoBack,
  onPrev,
  onNext,
}: StepBeatCardProps) {
  const { lang } = useLanguage();
  const [notesOpen, setNotesOpen] = useState(false);

  const hasNotes = step.paragraphs.length > 0 || (step.keyPoints && step.keyPoints.length > 0);
  const heading =
    totalBeats > 1
      ? lang === 'zh'
        ? beat.labelZh
        : lang === 'bi'
          ? `${beat.label} · ${beat.labelZh}`
          : beat.label
      : lang === 'bi'
        ? `${step.title} · ${getStepTitle(step.id, step.title, 'zh')}`
        : getStepTitle(step.id, step.title, lang);

  return (
    <section className="bp-card rounded-xl p-4 shadow-sm sm:p-5">
      {/* 顶部步骤序号 + 分镜徽章 */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-bp-subtle">
          {lang === 'zh'
            ? `第 ${stepPos + 1} / ${totalSteps} 步${totalBeats > 1 ? ` · 第 ${beatIndex + 1}/${totalBeats} 拍` : ''}`
            : `STEP ${stepPos + 1} / ${totalSteps}${totalBeats > 1 ? ` · BEAT ${beatIndex + 1}/${totalBeats}` : ''}`}
        </span>
        <span className="rounded-md border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
          {localizeText(beat.badge, lang)}
        </span>
      </div>

      {/* 标题与精炼微课正文 */}
      <motion.div
        key={`${step.id}-${beat.id}`}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="mt-2.5"
      >
        <h2 className="text-lg font-extrabold tracking-tight text-bp-ink">{heading}</h2>

        {lang !== 'zh' && (
          <p className="mt-2 text-sm leading-relaxed text-bp-muted">{beat.summaryEn}</p>
        )}

        {lang === 'bi' && (
          <p className="mt-2 border-l-2 border-sky-500/50 pl-2.5 text-xs leading-relaxed text-bp-ink/90">
            {beat.summaryZh}
          </p>
        )}

        {lang === 'zh' && (
          <p className="mt-2 text-sm leading-relaxed text-bp-ink/90">{beat.summaryZh}</p>
        )}

        {/* 重点提炼框 */}
        <div className="mt-3.5 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3">
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
            <Lightbulb className="h-3.5 w-3.5 shrink-0" />
            <span>{localizeText(beat.calloutLabel, lang)}</span>
          </div>
          {lang !== 'zh' && (
            <p className="mt-1 text-xs font-medium leading-relaxed text-bp-ink">
              {beat.calloutEn}
            </p>
          )}
          {lang === 'bi' && (
            <p className="mt-1 text-[11px] leading-relaxed text-bp-muted">{beat.calloutZh}</p>
          )}
          {lang === 'zh' && (
            <p className="mt-1 text-xs font-medium leading-relaxed text-bp-ink">
              {beat.calloutZh}
            </p>
          )}
        </div>
      </motion.div>

      {/* 可折叠：完整原版课件笔记 */}
      {hasNotes && (
        <div className="mt-3">
          <button
            type="button"
            onClick={() => setNotesOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-bp-subtle transition-colors hover:text-sky-600 dark:hover:text-sky-400"
          >
            <BookText className="h-3.5 w-3.5" />
            <span>
              {lang === 'zh' ? '展开完整英文原版课件笔记' : 'Read full lecture notes'}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${notesOpen ? 'rotate-180' : ''}`}
            />
          </button>

          <AnimatePresence initial={false}>
            {notesOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="mt-2 space-y-2 rounded-lg border border-bp-border bg-bp-surface-alt/70 p-3 text-xs leading-relaxed text-bp-muted">
                  {step.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                  {step.keyPoints && step.keyPoints.length > 0 && (
                    <ul className="mt-2 space-y-1 border-t border-bp-border pt-2">
                      {step.keyPoints.map((kp, i) => (
                        <li key={i} className="flex gap-1.5 text-bp-ink/90">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-500" />
                          <span>{kp}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* 底部翻页操作条（Back + 预告式主 CTA） */}
      <div className="mt-4 flex items-center gap-2 pt-1">
        <button
          type="button"
          onClick={onPrev}
          disabled={!canGoBack}
          className="inline-flex h-10 items-center justify-center gap-1 rounded-lg border border-bp-border px-3 text-xs font-bold text-bp-muted transition-colors hover:bg-bp-surface-alt hover:text-bp-ink disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === 'zh' ? '上一步' : 'Back'}</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex h-10 min-w-0 flex-1 items-center justify-between gap-2 rounded-lg bg-sky-600 px-3.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950"
        >
          <span className="truncate">{nextCtaLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" />
        </button>
      </div>
    </section>
  );
}
