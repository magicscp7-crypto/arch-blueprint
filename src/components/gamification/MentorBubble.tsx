import { motion } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';

export type MentorMood = 'idle' | 'happy' | 'alert' | 'celebrate';

interface MentorBubbleProps {
  mood?: MentorMood;
  tag?: string;
  messageEn: string;
  messageZh: string;
  compact?: boolean;
}

const MOOD_STYLES: Record<
  MentorMood,
  { border: string; bg: string; accent: string; ring: string }
> = {
  idle: {
    border: 'border-sky-500/35',
    bg: 'bg-sky-500/[0.06] dark:bg-sky-500/[0.09]',
    accent: '#0284c7',
    ring: 'text-sky-700 dark:text-sky-300',
  },
  happy: {
    border: 'border-emerald-500/40',
    bg: 'bg-emerald-500/[0.07] dark:bg-emerald-500/[0.11]',
    accent: '#059669',
    ring: 'text-emerald-700 dark:text-emerald-300',
  },
  alert: {
    border: 'border-amber-500/45',
    bg: 'bg-amber-500/[0.08] dark:bg-amber-500/[0.12]',
    accent: '#d97706',
    ring: 'text-amber-700 dark:text-amber-300',
  },
  celebrate: {
    border: 'border-emerald-500/50',
    bg: 'bg-gradient-to-r from-sky-500/10 via-emerald-500/10 to-amber-500/10',
    accent: '#059669',
    ring: 'text-emerald-700 dark:text-emerald-300',
  },
};

/**
 * 原创等轴测蓝图导师头像「Archie」：
 * 以等轴测立方体 + 制图圆规天线为视觉母题，贴合 ArchBlueprint 青金石蓝图风格。
 */
export function ArchieAvatar({ mood = 'idle', size = 40 }: { mood?: MentorMood; size?: number }) {
  const s = MOOD_STYLES[mood];
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      aria-hidden="true"
      className="shrink-0"
      animate={
        mood === 'celebrate'
          ? { y: [0, -3, 0], rotate: [0, -4, 4, 0] }
          : mood === 'alert'
            ? { x: [0, -2, 2, 0] }
            : { y: 0 }
      }
      transition={{ duration: 0.45 }}
    >
      {/* 外框六边形蓝图基座 */}
      <polygon
        points="22,3 39,12.5 39,31.5 22,41 5,31.5 5,12.5"
        fill="var(--bp-surface)"
        stroke={s.accent}
        strokeWidth="1.8"
      />
      {/* 顶面等轴测菱形（微光） */}
      <polygon points="22,6 35,13.5 22,20 9,13.5" fill={s.accent} opacity="0.16" />
      {/* 内部屏幕面 */}
      <rect
        x="11"
        y="17"
        width="22"
        height="14"
        rx="4"
        fill="var(--bp-code-bg)"
        stroke={s.accent}
        strokeWidth="1.2"
      />
      {/* 表情眼睛 */}
      {mood === 'happy' || mood === 'celebrate' ? (
        <g stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" fill="none">
          <path d="M 15.5 24.5 Q 17.5 21.5 19.5 24.5" />
          <path d="M 24.5 24.5 Q 26.5 21.5 28.5 24.5" />
        </g>
      ) : mood === 'alert' ? (
        <g fill="#f59e0b">
          <circle cx="17.5" cy="24" r="2.2" />
          <circle cx="26.5" cy="24" r="2.2" />
          <path d="M 15 20.5 L 19.5 21.5 M 29 20.5 L 24.5 21.5" stroke="#f59e0b" strokeWidth="1.4" />
        </g>
      ) : (
        <g fill="#38bdf8">
          <circle cx="17.5" cy="24" r="2" />
          <circle cx="26.5" cy="24" r="2" />
        </g>
      )}
      {/* 顶部蓝图校准光标点 */}
      <circle cx="22" cy="11" r="2" fill={s.accent} />
    </motion.svg>
  );
}

/** 蓝图导师情境对话气泡（支持 EN / 双语 / 中文，延续 ArchBlueprint 工程卡片美学） */
export default function MentorBubble({
  mood = 'idle',
  tag = 'ARCHIE · BRIEFING',
  messageEn,
  messageZh,
  compact = false,
}: MentorBubbleProps) {
  const { lang } = useLanguage();
  const s = MOOD_STYLES[mood];

  return (
    <div
      className={`flex items-start gap-2.5 rounded-xl border ${s.border} ${s.bg} ${
        compact ? 'px-3 py-2.5' : 'px-3.5 py-3'
      }`}
    >
      <ArchieAvatar mood={mood} size={compact ? 36 : 42} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className={`font-mono text-[10px] font-bold uppercase tracking-wider ${s.ring}`}>
            {tag}
          </span>
        </div>
        {lang === 'zh' ? (
          <p className="mt-0.5 text-xs font-medium leading-relaxed text-bp-ink">{messageZh}</p>
        ) : lang === 'bi' ? (
          <>
            <p className="mt-0.5 text-xs font-medium leading-relaxed text-bp-ink">{messageEn}</p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-bp-muted">{messageZh}</p>
          </>
        ) : (
          <p className="mt-0.5 text-xs font-medium leading-relaxed text-bp-ink">{messageEn}</p>
        )}
      </div>
    </div>
  );
}
