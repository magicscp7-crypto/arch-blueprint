import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Sparkles, TrendingUp } from 'lucide-react';
import { getBadgeById } from '../../data/gamification';
import { subscribeRewards, type RewardEvent } from '../../utils/rewardBus';
import { useLanguage } from '../../hooks/useLanguage';

const CONFETTI_COLORS = ['#0284c7', '#059669', '#d97706', '#38bdf8', '#f59e0b', '#e11d48'];

interface Particle {
  id: number;
  x: number;
  drift: number;
  rotate: number;
  color: string;
  delay: number;
  size: number;
}

function buildParticles(seed: number): Particle[] {
  return Array.from({ length: 26 }, (_, i) => {
    const pseudo = Math.sin(seed * 97 + i * 31) * 10000;
    const r = pseudo - Math.floor(pseudo);
    const pseudo2 = Math.cos(seed * 53 + i * 19) * 10000;
    const r2 = pseudo2 - Math.floor(pseudo2);
    return {
      id: i,
      x: 15 + r * 70,
      drift: (r2 - 0.5) * 140,
      rotate: (r - 0.5) * 540,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      delay: (i % 6) * 0.04,
      size: 6 + (i % 4) * 2,
    };
  });
}

/**
 * 全局即时奖励反馈层：
 * - 居中上方 XP 飘字胶囊
 * - 轻量蓝图几何纸屑庆祝（零第三方依赖）
 * - 右上角成就勋章 / 段位升级滑入 Toast
 */
export default function RewardFeedbackLayer() {
  const { lang } = useLanguage();
  const [xpPop, setXpPop] = useState<RewardEvent | null>(null);
  const [confettiId, setConfettiId] = useState<number | null>(null);
  const [toast, setToast] = useState<RewardEvent | null>(null);

  useEffect(() => {
    let popTimer: number | undefined;
    let confettiTimer: number | undefined;
    let toastTimer: number | undefined;

    const unsub = subscribeRewards((event) => {
      if (event.xp > 0) {
        setXpPop(event);
        window.clearTimeout(popTimer);
        popTimer = window.setTimeout(() => setXpPop(null), 1900);
      }
      if (event.celebrate) {
        setConfettiId(event.id);
        window.clearTimeout(confettiTimer);
        confettiTimer = window.setTimeout(() => setConfettiId(null), 1700);
      }
      if (event.leveledUpTo || (event.newBadges && event.newBadges.length > 0)) {
        setToast(event);
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => setToast(null), 4200);
      }
    });

    return () => {
      unsub();
      window.clearTimeout(popTimer);
      window.clearTimeout(confettiTimer);
      window.clearTimeout(toastTimer);
    };
  }, []);

  const particles = confettiId !== null ? buildParticles(confettiId) : [];

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-live="polite">
      {/* 几何纸屑 */}
      <AnimatePresence>
        {confettiId !== null && (
          <div key={confettiId} className="absolute inset-0">
            {particles.map((p) => (
              <motion.span
                key={p.id}
                initial={{
                  left: `${p.x}%`,
                  top: '56px',
                  opacity: 1,
                  scale: 0.6,
                  rotate: 0,
                  x: 0,
                  y: 0,
                }}
                animate={{
                  y: 320 + (p.id % 5) * 35,
                  x: p.drift,
                  opacity: [1, 1, 0],
                  scale: [0.8, 1.1, 0.7],
                  rotate: p.rotate,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.35, delay: p.delay, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  width: p.size,
                  height: p.size * 0.6,
                  backgroundColor: p.color,
                  borderRadius: 2,
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* 顶部居中 +XP 飘字胶囊 */}
      <div className="absolute inset-x-0 top-16 flex justify-center px-4">
        <AnimatePresence>
          {xpPop && (
            <motion.div
              key={xpPop.id}
              initial={{ opacity: 0, y: 12, scale: 0.88 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 380, damping: 24 }}
              className="flex items-center gap-2 rounded-full border border-sky-500/40 bg-bp-surface/95 px-4 py-1.5 shadow-lg backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span className="font-mono text-xs font-extrabold text-sky-600 dark:text-sky-400">
                +{xpPop.xp} XP
              </span>
              {xpPop.label && (
                <span className="text-xs font-semibold text-bp-ink">{xpPop.label}</span>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 右上角勋章解锁 / 段位升级 Toast */}
      <div className="absolute right-4 top-20 flex flex-col gap-2">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 360, damping: 26 }}
              className="w-72 rounded-xl border border-amber-500/45 bg-bp-surface/95 p-3.5 shadow-xl backdrop-blur-md"
            >
              {toast.leveledUpTo && (
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-600 dark:text-sky-400">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                      {lang === 'zh' ? '架构师段位晋升!' : 'RANK PROMOTED!'}
                    </p>
                    <p className="truncate text-sm font-extrabold text-bp-ink">
                      Lv.{toast.leveledUpTo.level}{' '}
                      {lang === 'zh' ? toast.leveledUpTo.titleZh : toast.leveledUpTo.titleEn}
                    </p>
                  </div>
                </div>
              )}

              {toast.newBadges && toast.newBadges.length > 0 && (
                <div className={toast.leveledUpTo ? 'mt-2.5 border-t border-bp-border pt-2.5 space-y-2' : 'space-y-2'}>
                  {toast.newBadges.map((bId) => {
                    const badge = getBadgeById(bId);
                    if (!badge) return null;
                    return (
                      <div key={bId} className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400">
                          <Award className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                            {lang === 'zh' ? '解锁成就勋章' : 'BADGE UNLOCKED'}
                          </p>
                          <p className="truncate text-xs font-bold text-bp-ink">
                            {lang === 'zh' ? badge.titleZh : badge.titleEn}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
