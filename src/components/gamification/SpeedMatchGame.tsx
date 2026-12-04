import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Flame, Play, RotateCcw, Sparkles, Timer, Trophy, Zap } from 'lucide-react';
import { SPEED_MATCH_PAIRS, type SpeedMatchPair } from '../../data/gamification';
import { useLanguage } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import { playError, playPop, playSuccess } from '../../utils/sound';
import MentorBubble from './MentorBubble';

const GAME_DURATION = 60;
const BOARD_SIZE = 4;

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface BoardWave {
  clues: SpeedMatchPair[];
  terms: SpeedMatchPair[];
}

function createWave(excludeIds: string[] = []): BoardWave {
  const fresh = SPEED_MATCH_PAIRS.filter((p) => !excludeIds.includes(p.id));
  const pool = fresh.length >= BOARD_SIZE ? fresh : SPEED_MATCH_PAIRS;
  const picked = shuffle(pool).slice(0, BOARD_SIZE);
  return {
    clues: shuffle(picked),
    terms: shuffle(picked),
  };
}

/**
 * 60 秒「架构速配冲刺（Speed Match）」小游戏：
 * 借鉴 Duolingo Match Madness 的快节奏配对与连击机制，采用 ArchBlueprint 蓝图技术卡片视觉。
 */
export default function SpeedMatchGame() {
  const { lang } = useLanguage();
  const { progress, recordSpeedMatchRun } = useProgress();

  const [phase, setPhase] = useState<'ready' | 'playing' | 'done'>('ready');
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [matchedTotal, setMatchedTotal] = useState(0);

  const [wave, setWave] = useState<BoardWave>(() => createWave());
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [selectedClueId, setSelectedClueId] = useState<string | null>(null);
  const [selectedTermId, setSelectedTermId] = useState<string | null>(null);
  const [wrongPair, setWrongPair] = useState<{ clue: string; term: string } | null>(null);

  const finishGame = useCallback(
    (finalScore: number, finalMatched: number) => {
      setPhase('done');
      recordSpeedMatchRun(finalScore, finalMatched);
    },
    [recordSpeedMatchRun],
  );

  // 倒计时器
  useEffect(() => {
    if (phase !== 'playing') return;
    if (timeLeft <= 0) {
      finishGame(score, matchedTotal);
      return;
    }
    const timer = window.setTimeout(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [phase, timeLeft, score, matchedTotal, finishGame]);

  const startGame = () => {
    playPop();
    setPhase('playing');
    setTimeLeft(GAME_DURATION);
    setScore(0);
    setCombo(0);
    setBestCombo(0);
    setMatchedTotal(0);
    setWave(createWave());
    setMatchedIds([]);
    setSelectedClueId(null);
    setSelectedTermId(null);
    setWrongPair(null);
  };

  const evaluatePair = (clueId: string, termId: string) => {
    if (clueId === termId) {
      playSuccess();
      const nextCombo = combo + 1;
      const mult = Math.min(3, 1 + Math.floor(nextCombo / 3));
      const gained = 10 * mult;
      const nextMatched = [...matchedIds, clueId];

      setCombo(nextCombo);
      setBestCombo((b) => Math.max(b, nextCombo));
      setScore((s) => s + gained);
      setMatchedTotal((m) => m + 1);
      setMatchedIds(nextMatched);
      setSelectedClueId(null);
      setSelectedTermId(null);
      setWrongPair(null);

      // 当前 4 组全清 → 无缝刷下一波并奖励 +3 秒
      if (nextMatched.length >= BOARD_SIZE) {
        window.setTimeout(() => {
          setWave(createWave(nextMatched));
          setMatchedIds([]);
          setTimeLeft((t) => Math.min(GAME_DURATION, t + 3));
        }, 260);
      }
    } else {
      playError();
      setCombo(0);
      setWrongPair({ clue: clueId, term: termId });
      window.setTimeout(() => {
        setSelectedClueId(null);
        setSelectedTermId(null);
        setWrongPair(null);
      }, 360);
    }
  };

  const handleClueClick = (id: string) => {
    if (phase !== 'playing' || matchedIds.includes(id) || wrongPair) return;
    playPop();
    if (selectedTermId) {
      evaluatePair(id, selectedTermId);
    } else {
      setSelectedClueId((prev) => (prev === id ? null : id));
    }
  };

  const handleTermClick = (id: string) => {
    if (phase !== 'playing' || matchedIds.includes(id) || wrongPair) return;
    playPop();
    if (selectedClueId) {
      evaluatePair(selectedClueId, id);
    } else {
      setSelectedTermId((prev) => (prev === id ? null : id));
    }
  };

  const timePct = Math.round((timeLeft / GAME_DURATION) * 100);
  const multiplier = Math.min(3, 1 + Math.floor(combo / 3));

  if (phase === 'ready') {
    return (
      <div className="bp-card rounded-xl p-6 shadow-sm sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-sky-700 dark:text-sky-400">
            <Zap className="h-4 w-4 text-amber-500" />
            <span>{lang === 'zh' ? '60秒架构速配冲刺' : '60s ARCHITECTURE SPEED MATCH'}</span>
          </div>
          {progress.speedMatchBest > 0 && (
            <span className="inline-flex items-center gap-1 rounded-md border border-amber-500/35 bg-amber-500/10 px-2.5 py-1 font-mono text-xs font-bold text-amber-700 dark:text-amber-300">
              <Trophy className="h-3.5 w-3.5" />
              {lang === 'zh' ? `最高分 ${progress.speedMatchBest}` : `Best ${progress.speedMatchBest}`}
            </span>
          )}
        </div>

        <div className="mt-4">
          <MentorBubble
            mood="happy"
            tag="ARCHIE · SPEED DRILL"
            messageEn="Pair real engineering clues on the left with their architecture concepts on the right! Clear all 4 cards to earn +3s bonus time. Match 6+ pairs to unlock the Speed Matcher badge!"
            messageZh="把左侧的真实工程线索与右侧的架构概念快速配对！每清完一波 4 组自动续命 +3 秒，单局配对满 6 组即可解锁「速配高手」成就勋章！"
          />
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
          <div className="rounded-lg border border-bp-border bg-bp-surface-alt/60 p-3">
            <p className="font-mono text-lg font-extrabold text-sky-600 dark:text-sky-400">60s</p>
            <p className="text-[11px] text-bp-muted">{lang === 'zh' ? '倒计时冲刺' : 'Sprint Timer'}</p>
          </div>
          <div className="rounded-lg border border-bp-border bg-bp-surface-alt/60 p-3">
            <p className="font-mono text-lg font-extrabold text-amber-600 dark:text-amber-400">x3</p>
            <p className="text-[11px] text-bp-muted">{lang === 'zh' ? '连击最高倍率' : 'Max Combo'}</p>
          </div>
          <div className="rounded-lg border border-bp-border bg-bp-surface-alt/60 p-3">
            <p className="font-mono text-lg font-extrabold text-emerald-600 dark:text-emerald-400">+3s</p>
            <p className="text-[11px] text-bp-muted">{lang === 'zh' ? '清波续命奖励' : 'Wave Clear Bonus'}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={startGame}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
        >
          <Play className="h-4 w-4" />
          {lang === 'zh' ? '开始 60 秒架构速配冲刺' : 'Start 60s Speed Match'}
        </button>
      </div>
    );
  }

  if (phase === 'done') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bp-card rounded-xl p-6 shadow-sm sm:p-7"
      >
        <MentorBubble
          mood={matchedTotal >= 6 ? 'celebrate' : 'happy'}
          tag="ARCHIE · RUN COMPLETE"
          messageEn={
            matchedTotal >= 6
              ? `Blazing speed! You cleared ${matchedTotal} architecture pairs with a ${bestCombo}x max combo!`
              : `Solid warm-up! You matched ${matchedTotal} pairs—aim for 6+ pairs next run to claim the Speed Matcher badge.`
          }
          messageZh={
            matchedTotal >= 6
              ? `手速与架构直觉拉满！本局成功速配 ${matchedTotal} 组，最高连击 ${bestCombo}x，XP 与勋章已发放！`
              : `不错的热身！本局成功配对 ${matchedTotal} 组，下一局冲刺 6 组以上即可解锁「速配高手」勋章！`
          }
        />

        <div className="mt-5 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl border border-bp-border bg-bp-surface-alt/65 p-3.5">
            <p className="font-mono text-2xl font-extrabold text-sky-600 dark:text-sky-400">{score}</p>
            <p className="text-[11px] text-bp-muted">{lang === 'zh' ? '本局得分' : 'Score'}</p>
          </div>
          <div className="rounded-xl border border-bp-border bg-bp-surface-alt/65 p-3.5">
            <p className="font-mono text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {matchedTotal}
            </p>
            <p className="text-[11px] text-bp-muted">{lang === 'zh' ? '成功配对' : 'Pairs Matched'}</p>
          </div>
          <div className="rounded-xl border border-bp-border bg-bp-surface-alt/65 p-3.5">
            <p className="font-mono text-2xl font-extrabold text-amber-600 dark:text-amber-400">
              {bestCombo}x
            </p>
            <p className="text-[11px] text-bp-muted">{lang === 'zh' ? '最高连击' : 'Best Combo'}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={startGame}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
        >
          <RotateCcw className="h-4 w-4" />
          {lang === 'zh' ? '再来一局' : 'Play Again'}
        </button>
      </motion.div>
    );
  }

  return (
    <div className="bp-card space-y-4 rounded-xl p-4 shadow-sm sm:p-5">
      {/* 顶部 HUD：倒计时 + 得分 + 连击倍率 */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-xs font-extrabold ${
                timeLeft <= 10
                  ? 'animate-pulse bg-rose-500/15 text-rose-600 dark:text-rose-400'
                  : 'bg-sky-500/12 text-sky-700 dark:text-sky-300'
              }`}
            >
              <Timer className="h-3.5 w-3.5" />
              {timeLeft}s
            </span>
            <span className="inline-flex items-center gap-1 rounded-md border border-bp-border bg-bp-surface-alt px-2.5 py-1 font-mono text-xs font-bold text-bp-ink">
              <Sparkles className="h-3.5 w-3.5 text-sky-500" />
              {score} pts
            </span>
          </div>

          <div className="flex items-center gap-2">
            {combo > 0 && (
              <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/15 px-2.5 py-1 font-mono text-xs font-extrabold text-amber-600 dark:text-amber-400">
                <Flame className="h-3.5 w-3.5" />
                {combo}x · {multiplier}X PTS
              </span>
            )}
            <span className="font-mono text-xs font-semibold text-bp-subtle">
              {matchedTotal} {lang === 'zh' ? '组' : 'pairs'}
            </span>
          </div>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-bp-surface-alt">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              timeLeft <= 10 ? 'bg-rose-500' : 'bg-sky-500'
            }`}
            style={{ width: `${timePct}%` }}
          />
        </div>
      </div>

      {/* 左右配对卡片区 */}
      <div className="grid gap-3 sm:grid-cols-2">
        {/* 左列：工程线索 */}
        <div className="space-y-2">
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-bp-subtle">
            {lang === 'zh' ? '① 工程场景 / 线索' : '1. Engineering Clue'}
          </p>
          <AnimatePresence mode="popLayout">
            {wave.clues.map((item) => {
              const isMatched = matchedIds.includes(item.id);
              const isSelected = selectedClueId === item.id;
              const isWrong = wrongPair?.clue === item.id;
              return (
                <motion.button
                  key={item.id}
                  layout
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleClueClick(item.id)}
                  animate={isWrong ? { x: [0, -5, 5, -3, 0] } : { x: 0 }}
                  transition={{ duration: 0.25 }}
                  className={[
                    'w-full rounded-xl border p-3 text-left text-xs font-medium leading-snug transition-all',
                    isMatched
                      ? 'pointer-events-none border-emerald-500/30 bg-emerald-500/10 text-emerald-700 opacity-35 dark:text-emerald-300'
                      : isWrong
                        ? 'border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200'
                        : isSelected
                          ? 'border-sky-500 bg-sky-500/15 text-bp-ink ring-2 ring-sky-500/30'
                          : 'border-bp-border bg-bp-surface text-bp-ink hover:border-sky-500/60 hover:bg-bp-surface-alt/60',
                  ].join(' ')}
                >
                  <span className="mr-1.5 inline-block rounded bg-bp-surface-alt px-1.5 py-0.5 font-mono text-[9px] font-bold text-bp-subtle">
                    M{item.moduleOrder}
                  </span>
                  {lang === 'zh' ? item.clueZh : item.clueEn}
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>

        {/* 右列：架构术语 */}
        <div className="space-y-2">
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-bp-subtle">
            {lang === 'zh' ? '② 对应架构概念' : '2. Architecture Concept'}
          </p>
          <AnimatePresence mode="popLayout">
            {wave.terms.map((item) => {
              const isMatched = matchedIds.includes(item.id);
              const isSelected = selectedTermId === item.id;
              const isWrong = wrongPair?.term === item.id;
              return (
                <motion.button
                  key={item.id}
                  layout
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleTermClick(item.id)}
                  animate={isWrong ? { x: [0, -5, 5, -3, 0] } : { x: 0 }}
                  transition={{ duration: 0.25 }}
                  className={[
                    'flex min-h-[54px] w-full flex-col justify-center rounded-xl border p-3 text-left transition-all',
                    isMatched
                      ? 'pointer-events-none border-emerald-500/30 bg-emerald-500/10 text-emerald-700 opacity-35 dark:text-emerald-300'
                      : isWrong
                        ? 'border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200'
                        : isSelected
                          ? 'border-sky-500 bg-sky-500/15 text-bp-ink ring-2 ring-sky-500/30'
                          : 'border-bp-border bg-bp-surface text-bp-ink hover:border-sky-500/60 hover:bg-bp-surface-alt/60',
                  ].join(' ')}
                >
                  <span className="font-mono text-xs font-extrabold">
                    {lang === 'zh' ? item.termZh : item.termEn}
                  </span>
                  {lang === 'bi' && (
                    <span className="mt-0.5 text-[11px] text-bp-muted">{item.termZh}</span>
                  )}
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
