import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Flame, HelpCircle, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import type { LessonStep } from '../../data/schema';
import { useProgress } from '../../hooks/useProgress';
import { useLanguage } from '../../hooks/useLanguage';
import { QUIZ_ZH } from '../../data/i18n';

interface QuizCardProps {
  step: LessonStep;
  stepPos?: number;
  totalSteps?: number;
  explanationZh?: string;
  nextCtaLabel?: string;
  canGoBack?: boolean;
  onPrev?: () => void;
  onNext?: () => void;
  /** 每次作答后回调（correct = 本次是否答对, optionId = 所选选项） */
  onAnswered?: (correct: boolean, optionId?: string) => void;
}

type SelectionState = 'idle' | 'answered';

/** 测验卡片（支持嵌入双栏右侧栏或独立练习页）：选项交互、正误反馈动画与双语解析 */
export default function QuizCard({
  step,
  stepPos,
  totalSteps,
  explanationZh,
  nextCtaLabel,
  canGoBack,
  onPrev,
  onNext,
  onAnswered,
}: QuizCardProps) {
  const { quiz } = step;
  const { progress, recordQuizAnswer } = useProgress();
  const { lang } = useLanguage();

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [phase, setPhase] = useState<SelectionState>('idle');

  if (!quiz) return null;

  const quizZh = QUIZ_ZH[step.id];
  const isCorrect = selectedId === quiz.correctOptionId;
  const answered = phase === 'answered';

  const handleSelect = (optionId: string) => {
    if (answered) return;
    const correct = optionId === quiz.correctOptionId;
    setSelectedId(optionId);
    setPhase('answered');
    recordQuizAnswer(step.id, correct);
    onAnswered?.(correct, optionId);
  };

  const handleRetry = () => {
    setSelectedId(null);
    setPhase('idle');
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="bp-card rounded-xl p-4 shadow-sm sm:p-5"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-sky-600 dark:text-sky-400">
          <HelpCircle className="h-4 w-4" />
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
            {stepPos !== undefined && totalSteps !== undefined
              ? `STEP ${stepPos + 1} / ${totalSteps} · QUIZ`
              : 'Knowledge Check'}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {progress.streak >= 2 && (
            <span className="inline-flex items-center gap-0.5 rounded-md border border-amber-500/35 bg-amber-500/12 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-700 dark:text-amber-300">
              <Flame className="h-3 w-3" />
              {progress.streak}x
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-md border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
            <Sparkles className="h-3 w-3" />
            +20 XP
          </span>
        </div>
      </div>

      <h2 className="mt-2.5 text-base font-bold leading-snug text-bp-ink sm:text-lg">
        {lang === 'zh' && quizZh ? quizZh.question : quiz.question}
      </h2>
      {lang === 'bi' && quizZh && (
        <p className="mt-1.5 border-l-2 border-sky-500/50 pl-2.5 text-xs leading-relaxed text-bp-muted">
          {quizZh.question}
        </p>
      )}

      <div className="mt-4 space-y-2.5">
        {quiz.options.map((option) => {
          const isSelected = selectedId === option.id;
          const isRightOne = option.id === quiz.correctOptionId;
          const showAsCorrect = answered && isRightOne;
          const showAsWrong = answered && isSelected && !isRightOne;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => handleSelect(option.id)}
              disabled={answered}
              className={[
                'flex w-full items-center gap-3 rounded-lg border p-3 text-left text-xs font-medium transition-all sm:text-sm',
                showAsCorrect
                  ? 'border-emerald-600 bg-emerald-500/12 text-emerald-900 dark:border-emerald-400 dark:text-emerald-200'
                  : showAsWrong
                    ? 'border-rose-600 bg-rose-500/12 text-rose-900 dark:border-rose-400 dark:text-rose-200'
                    : answered
                      ? 'border-bp-border bg-bp-surface-alt/50 text-bp-subtle'
                      : 'border-bp-border bg-bp-surface text-bp-ink hover:border-sky-500/70 hover:bg-sky-500/8',
              ].join(' ')}
            >
              <span
                className={[
                  'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] font-bold',
                  showAsCorrect
                    ? 'border-emerald-600 text-emerald-700 dark:border-emerald-400 dark:text-emerald-300'
                    : showAsWrong
                      ? 'border-rose-600 text-rose-700 dark:border-rose-400 dark:text-rose-300'
                      : 'border-bp-border-strong text-bp-muted',
                ].join(' ')}
              >
                {option.id.toUpperCase()}
              </span>
              <span className="flex-1 leading-snug">
                <span className="block">
                  {lang === 'zh' && quizZh?.options[option.id]
                    ? quizZh.options[option.id]
                    : option.text}
                </span>
                {lang === 'bi' && quizZh?.options[option.id] && (
                  <span className="mt-0.5 block text-[11px] font-normal text-bp-muted">
                    {quizZh.options[option.id]}
                  </span>
                )}
              </span>
              <AnimatePresence initial={false}>
                {showAsCorrect && (
                  <motion.span
                    key="correct"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  </motion.span>
                )}
                {showAsWrong && (
                  <motion.span
                    key="wrong"
                    initial={{ x: 0 }}
                    animate={{ x: [0, -4, 4, -2, 2, 0] }}
                    transition={{ duration: 0.35 }}
                  >
                    <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {answered && (
          <motion.div
            key="feedback"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div
              className={[
                'mt-4 rounded-lg border p-3.5',
                isCorrect
                  ? 'border-emerald-500/40 bg-emerald-500/10'
                  : 'border-rose-500/40 bg-rose-500/10',
              ].join(' ')}
            >
              <p
                className={`text-xs font-bold ${
                  isCorrect
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-rose-700 dark:text-rose-300'
                }`}
              >
                {isCorrect
                  ? lang === 'zh'
                    ? '✓ 回答正确！左侧蓝图已同步高亮验证'
                    : '✓ Correct! Blueprint stage verified.'
                  : lang === 'zh'
                    ? '✗ 还差一点，看看解析再试一次'
                    : '✗ Not quite — inspect the explanation and retry.'}
              </p>

              {lang !== 'zh' && (
                <p className="mt-1.5 text-xs leading-relaxed text-bp-ink/90">{quiz.explanation}</p>
              )}
              {(quizZh?.explanation ?? explanationZh) && lang !== 'en' && (
                <p
                  className={
                    lang === 'bi'
                      ? 'mt-1.5 border-l-2 border-sky-500/50 pl-2 text-xs leading-relaxed text-bp-muted'
                      : 'mt-1.5 text-xs leading-relaxed text-bp-ink/90'
                  }
                >
                  {quizZh?.explanation ?? explanationZh}
                </p>
              )}
              {!(quizZh?.explanation ?? explanationZh) && lang === 'zh' && (
                <p className="mt-1.5 text-xs leading-relaxed text-bp-ink/90">{quiz.explanation}</p>
              )}

              {!isCorrect && (
                <button
                  type="button"
                  onClick={handleRetry}
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-md border border-rose-500/40 px-2.5 py-1 text-[11px] font-bold text-rose-700 transition-colors hover:bg-rose-500/15 dark:text-rose-300"
                >
                  <RotateCcw className="h-3 w-3" />
                  {lang === 'zh' ? '重新作答' : 'Retry question'}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {onNext && onPrev && nextCtaLabel && (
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
            className="inline-flex h-10 min-w-0 flex-1 items-center justify-between gap-2 rounded-lg bg-sky-600 px-3.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            <span className="truncate">{nextCtaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </button>
        </div>
      )}
    </motion.article>
  );
}
