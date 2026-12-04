import { useCallback, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Layers,
  RotateCw,
  Shuffle,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import { modules } from '../data/courses';
import type { LessonStep } from '../data/schema';
import { useProgress } from '../hooks/useProgress';
import { useLanguage } from '../hooks/useLanguage';
import AppShell from '../components/layout/AppShell';
import QuizCard from '../components/lesson/QuizCard';
import AnkiExportModal from '../components/lesson/AnkiExportModal';
import SpeedMatchGame from '../components/gamification/SpeedMatchGame';

const QUESTION_COUNT = 5;

type PracticeMode = 'quiz' | 'flashcards' | 'speed-match';

interface PooledQuestion {
  step: LessonStep;
  moduleId: string;
  moduleTitle: string;
}

interface AnswerRecord {
  correct: boolean;
  firstAttempt: boolean;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickQuestions(): PooledQuestion[] {
  const pool: PooledQuestion[] = modules.flatMap((m) =>
    m.steps
      .filter((s) => s.type === 'quiz' && s.quiz)
      .map((step) => ({ step, moduleId: m.id, moduleTitle: m.title })),
  );
  return shuffle(pool).slice(0, Math.min(QUESTION_COUNT, pool.length));
}

/** 独立练习页（Practice 标签）：随机 5 题测验冲刺 + 3D 翻转闪卡抽认 + Anki 导出 */
export default function QuickReview() {
  const { progress } = useProgress();
  const { lang } = useLanguage();
  const [mode, setMode] = useState<PracticeMode>('quiz');
  const [ankiOpen, setAnkiOpen] = useState(false);

  // Quiz sprint state
  const [questions, setQuestions] = useState<PooledQuestion[]>(pickQuestions);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, AnswerRecord>>({});
  const [finished, setFinished] = useState(false);

  // Flashcard deck state
  const [cardFilter, setCardFilter] = useState<string>('all');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(() => {
    const sorted = [...modules].sort((a, b) => a.order - b.order);
    return sorted
      .filter((m) => cardFilter === 'all' || m.id === cardFilter)
      .flatMap((m) =>
        m.flashcards.map((fc) => ({ ...fc, moduleTitle: m.title, moduleOrder: m.order })),
      );
  }, [cardFilter]);

  const safeCardIdx = Math.min(cardIndex, Math.max(0, deck.length - 1));
  const currentCard = deck[safeCardIdx];

  const answeredCurrent = answers[currentIndex] !== undefined;
  const firstAttemptScore = useMemo(
    () => Object.values(answers).filter((a) => a.firstAttempt).length,
    [answers],
  );

  const restartQuiz = useCallback(() => {
    setQuestions(pickQuestions());
    setCurrentIndex(0);
    setAnswers({});
    setFinished(false);
  }, []);

  const handleAnswered = (correct: boolean) => {
    setAnswers((prev) => {
      if (prev[currentIndex] !== undefined) return prev;
      return { ...prev, [currentIndex]: { correct, firstAttempt: correct } };
    });
  };

  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setFinished(true);
    }
  };

  return (
    <AppShell>
      {/* 顶部模式切换器 + Anki 导出 */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex rounded-xl border border-bp-border bg-bp-surface p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setMode('quiz')}
            className={[
              'inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors',
              mode === 'quiz'
                ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                : 'text-bp-muted hover:text-bp-ink',
            ].join(' ')}
          >
            <Shuffle className="h-3.5 w-3.5" />
            {lang === 'zh' ? '随机 5 题测验' : '5-Question Sprint'}
          </button>
          <button
            type="button"
            onClick={() => setMode('flashcards')}
            className={[
              'inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors',
              mode === 'flashcards'
                ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                : 'text-bp-muted hover:text-bp-ink',
            ].join(' ')}
          >
            <Layers className="h-3.5 w-3.5" />
            {lang === 'zh' ? `闪卡翻转抽认 (${deck.length})` : `3D Flashcards (${deck.length})`}
          </button>
          <button
            type="button"
            onClick={() => setMode('speed-match')}
            className={[
              'inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors',
              mode === 'speed-match'
                ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                : 'text-bp-muted hover:text-bp-ink',
            ].join(' ')}
          >
            <Zap className="h-3.5 w-3.5 text-amber-500" />
            {lang === 'zh' ? '60秒速配冲刺' : 'Speed Match (60s)'}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setAnkiOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-bp-border bg-bp-surface px-3.5 py-2 text-xs font-bold text-bp-ink transition-colors hover:border-sky-500/50 hover:bg-bp-surface-alt"
        >
          <Download className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
          Export Anki
        </button>
      </div>

      {/* 模式 C：60 秒架构速配冲刺 */}
      {mode === 'speed-match' && <SpeedMatchGame />}

      {/* 模式 A：5 题测验冲刺 */}
      {mode === 'quiz' && (
        <>
          {finished ? (
            <div className="bp-card rounded-xl p-6 text-center shadow-sm sm:p-8">
              <Trophy
                className={`mx-auto h-12 w-12 ${
                  Math.round((firstAttemptScore / questions.length) * 100) >= 80
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-500'
                }`}
              />
              <h2 className="mt-3 text-2xl font-extrabold text-bp-ink">
                {lang === 'zh' ? '本轮速测完成！' : 'Review Sprint Complete'}
              </h2>
              <p className="mt-1 text-sm text-bp-muted">
                First-attempt score:{' '}
                <span className="font-mono font-bold text-bp-ink">
                  {firstAttemptScore} / {questions.length} (
                  {Math.round((firstAttemptScore / questions.length) * 100)}%)
                </span>{' '}
                · Streak: <span className="font-mono font-bold">{progress.streak}</span>
              </p>

              <ul className="mx-auto mt-6 max-w-2xl space-y-2 text-left">
                {questions.map((q, idx) => {
                  const ok = answers[idx]?.firstAttempt;
                  return (
                    <li
                      key={q.step.id}
                      className="flex items-start gap-2.5 rounded-lg border border-bp-border bg-bp-surface-alt/60 p-3 text-xs"
                    >
                      {ok ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                      )}
                      <div>
                        <p className="font-semibold text-bp-ink">{q.step.quiz?.question}</p>
                        <p className="mt-0.5 text-bp-subtle">{q.moduleTitle}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={restartQuiz}
                  className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
                >
                  <Shuffle className="h-4 w-4" />
                  {lang === 'zh' ? '再来一轮 5 题' : 'Play another 5'}
                </button>
                <Link
                  to="/progress"
                  className="inline-flex items-center gap-2 rounded-lg border border-bp-border px-4 py-2.5 text-xs font-bold text-bp-ink hover:bg-bp-surface-alt"
                >
                  {lang === 'zh' ? '返回课程地图' : 'View Progress Map'}
                </Link>
              </div>
            </div>
          ) : (
            questions[currentIndex] && (
              <div className="mx-auto max-w-3xl space-y-4">
                <div className="flex items-center justify-between text-xs font-semibold text-bp-muted">
                  <span className="font-mono text-sky-700 dark:text-sky-400">
                    Question {currentIndex + 1} / {questions.length}
                  </span>
                  <span>{questions[currentIndex].moduleTitle}</span>
                </div>
                <QuizCard
                  key={`${questions[currentIndex].step.id}-${currentIndex}`}
                  step={questions[currentIndex].step}
                  onAnswered={handleAnswered}
                />
                {answeredCurrent && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
                    >
                      {currentIndex < questions.length - 1 ? 'Next Question' : 'See Results'}
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            )
          )}
        </>
      )}

      {/* 模式 B：独立 3D 翻转闪卡抽认 */}
      {mode === 'flashcards' && currentCard && (
        <div className="mx-auto max-w-2xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setCardFilter('all');
                  setCardIndex(0);
                  setFlipped(false);
                }}
                className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-bold ${
                  cardFilter === 'all'
                    ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                    : 'border border-bp-border bg-bp-surface text-bp-muted'
                }`}
              >
                All
              </button>
              {[...modules]
                .sort((a, b) => a.order - b.order)
                .map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setCardFilter(m.id);
                      setCardIndex(0);
                      setFlipped(false);
                    }}
                    className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-bold ${
                      cardFilter === m.id
                        ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                        : 'border border-bp-border bg-bp-surface text-bp-muted'
                    }`}
                  >
                    M{m.order}
                  </button>
                ))}
            </div>
            <span className="font-mono text-xs font-bold text-bp-subtle">
              {safeCardIdx + 1} / {deck.length}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="perspective-1000 block w-full text-left"
            aria-label="Flip flashcard"
          >
            <div
              className={`preserve-3d relative min-h-[260px] w-full transition-transform duration-500 ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* 正面 */}
              <div className="backface-hidden bp-card absolute inset-0 flex flex-col justify-between rounded-2xl p-6 shadow-md">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-700 dark:text-sky-300">
                    {currentCard.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-bp-subtle">
                    <RotateCw className="h-3 w-3" /> Click to flip
                  </span>
                </div>
                <p className="my-auto py-4 text-center text-lg font-extrabold text-bp-ink sm:text-xl">
                  {currentCard.front}
                </p>
                <p className="text-center font-mono text-[10px] uppercase tracking-widest text-bp-subtle">
                  QUESTION · M{currentCard.moduleOrder}
                </p>
              </div>

              {/* 背面 */}
              <div className="backface-hidden rotate-y-180 bp-card absolute inset-0 flex flex-col justify-between rounded-2xl border-sky-500/50 bg-sky-500/5 p-6 shadow-md">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                    ANSWER
                  </span>
                  <span className="font-mono text-[10px] text-bp-subtle">{currentCard.tag}</span>
                </div>
                <p className="my-auto py-4 text-sm leading-relaxed text-bp-ink sm:text-base">
                  {currentCard.back}
                </p>
                <p className="text-center font-mono text-[10px] uppercase tracking-widest text-bp-subtle">
                  Click to flip back
                </p>
              </div>
            </div>
          </button>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIndex((i) => (i > 0 ? i - 1 : deck.length - 1));
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-bp-border bg-bp-surface px-4 py-2 text-xs font-bold text-bp-ink hover:bg-bp-surface-alt"
            >
              <ChevronLeft className="h-4 w-4" /> Prev
            </button>
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIndex((i) => (i + 1) % deck.length);
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
            >
              Next <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <AnkiExportModal open={ankiOpen} onClose={() => setAnkiOpen(false)} />
    </AppShell>
  );
}
