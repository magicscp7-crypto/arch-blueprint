import { motion } from 'framer-motion';
import { TONE_PALETTE, type BlueprintTone } from './IsoPrimitives';
import { useLanguage } from '../../hooks/useLanguage';
import { localizeSvgLabel, translatePhrase } from '../../data/i18n';

interface CadNodeProps {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  stereotype?: string;
  lines?: string[];
  tone?: BlueprintTone;
  active?: boolean;
  dimmed?: boolean;
  onClick?: () => void;
}

/** 2D 正交 CAD / UML 工程构件框（类图、包图、组件图通用） */
export function CadNode({
  x,
  y,
  w,
  h,
  title,
  stereotype,
  lines = [],
  tone = 'primary',
  active = false,
  dimmed = false,
  onClick,
}: CadNodeProps) {
  const { lang } = useLanguage();
  const titleZh = translatePhrase(title);
  const displayTitle =
    lang === 'zh'
      ? (titleZh ?? title)
      : lang === 'bi' && titleZh && titleZh !== title
        ? `${title} · ${titleZh}`
        : title;
  const displayLines = lines.map((l) => {
    const lZh = translatePhrase(l);
    if (lang === 'zh') return lZh ?? l;
    if (lang === 'bi' && lZh && lZh !== l) return `${l} · ${lZh}`;
    return l;
  });
  const p = TONE_PALETTE[dimmed && !active ? 'neutral' : tone];
  const headerH = stereotype ? 38 : 28;

  return (
    <motion.g
      initial={false}
      animate={{
        opacity: dimmed ? 0.35 : 1,
        scale: active ? 1.02 : 1,
      }}
      style={{ transformOrigin: `${x + w / 2}px ${y + h / 2}px` }}
      transition={{ duration: 0.25 }}
      onClick={onClick}
      className={onClick ? 'cursor-pointer' : undefined}
      filter={active ? 'url(#bp-shadow)' : undefined}
    >
      {/* 主框体 */}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={7}
        fill="var(--bp-surface)"
        stroke={p.stroke}
        strokeWidth={active ? 2 : 1.3}
      />
      {/* 头部填充 */}
      <path
        d={`M ${x + 7} ${y} H ${x + w - 7} Q ${x + w} ${y} ${x + w} ${y + 7} V ${y + headerH} H ${x} V ${y + 7} Q ${x} ${y} ${x + 7} ${y} Z`}
        fill={p.topFill}
      />
      <line x1={x} y1={y + headerH} x2={x + w} y2={y + headerH} stroke={p.stroke} strokeWidth="1" opacity="0.6" />

      {stereotype && (
        <text
          x={x + w / 2}
          y={y + 14}
          textAnchor="middle"
          fill={p.stroke}
          fontSize="9"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          {stereotype}
        </text>
      )}
      <text
        x={x + w / 2}
        y={stereotype ? y + 30 : y + 18}
        textAnchor="middle"
        fill="var(--bp-ink)"
        fontSize="12"
        fontWeight="700"
      >
        {displayTitle}
      </text>

      {displayLines.map((line, i) => (
        <text
          key={i}
          x={x + 10}
          y={y + headerH + 17 + i * 16}
          fill="var(--bp-ink-muted)"
          fontSize="10.5"
          fontFamily="JetBrains Mono, monospace"
        >
          {line}
        </text>
      ))}
    </motion.g>
  );
}

interface CadArrowProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  tone?: BlueprintTone;
  dashed?: boolean;
  umlOpenArrow?: boolean;
  animated?: boolean;
  label?: string;
}

/** 2D UML / CAD 标准连线箭头 */
export function CadArrow({
  x1,
  y1,
  x2,
  y2,
  tone = 'primary',
  dashed = false,
  umlOpenArrow = false,
  animated = false,
  label,
}: CadArrowProps) {
  const { lang } = useLanguage();
  const displayLabel = localizeSvgLabel(label, lang);
  const stroke = TONE_PALETTE[tone].stroke;
  const marker = umlOpenArrow
    ? 'url(#bp-arrow-uml-open)'
    : tone === 'emerald'
      ? 'url(#bp-arrow-emerald)'
      : tone === 'amber'
        ? 'url(#bp-arrow-amber)'
        : tone === 'rose'
          ? 'url(#bp-arrow-rose)'
          : tone === 'neutral'
            ? 'url(#bp-arrow-muted)'
            : 'url(#bp-arrow-primary)';
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;

  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={stroke}
        strokeWidth="1.9"
        strokeDasharray={dashed ? '5 4' : undefined}
        markerEnd={marker}
      />
      {animated && (
        <motion.circle
          r="3.2"
          fill={stroke}
          initial={{ cx: x1, cy: y1 }}
          animate={{ cx: [x1, x2], cy: [y1, y2] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
        />
      )}
      {displayLabel && (
        <g>
          <rect
            x={mx - Math.max(28, displayLabel.length * 4 + 9)}
            y={my - 10}
            width={Math.max(56, displayLabel.length * 8 + 18)}
            height={17}
            rx={4}
            fill="var(--bp-surface)"
            stroke={stroke}
            strokeWidth="0.9"
          />
          <text
            x={mx}
            y={my + 2}
            textAnchor="middle"
            fill={stroke}
            fontSize="9"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            {displayLabel}
          </text>
        </g>
      )}
    </g>
  );
}

/** 5 大模块专属微缩等轴测/蓝图徽标（用于课程标题栏与目录抽屉） */
export function ModuleMiniBadge({ moduleId }: { moduleId: string }) {
  return (
    <svg viewBox="0 0 56 44" className="h-10 w-12 shrink-0" aria-hidden="true">
      {moduleId === 'module-1' && (
        <g stroke="#0284c7" strokeWidth="1.3">
          <polygon points="28,4 48,13 28,22 8,13" fill="rgba(2,132,199,0.22)" />
          <polygon points="28,13 48,22 28,31 8,22" fill="rgba(2,132,199,0.14)" />
          <polygon points="28,22 48,31 28,40 8,31" fill="rgba(2,132,199,0.08)" />
        </g>
      )}
      {moduleId === 'module-2' && (
        <g stroke="#059669" strokeWidth="1.4" fill="rgba(5,150,105,0.18)">
          <circle cx="12" cy="22" r="6" />
          <circle cx="28" cy="10" r="6" />
          <circle cx="28" cy="34" r="6" />
          <circle cx="44" cy="22" r="6" />
          <line x1="18" y1="18" x2="23" y2="14" />
          <line x1="18" y1="26" x2="23" y2="30" />
          <line x1="33" y1="14" x2="39" y2="18" />
          <line x1="33" y1="30" x2="39" y2="26" />
        </g>
      )}
      {moduleId === 'module-3' && (
        <g stroke="#d97706" strokeWidth="1.3" fill="rgba(217,119,6,0.16)">
          <rect x="6" y="7" width="18" height="28" rx="3" />
          <rect x="32" y="7" width="18" height="28" rx="3" />
          <line x1="6" y1="15" x2="24" y2="15" />
          <line x1="32" y1="15" x2="50" y2="15" />
          <line x1="24" y1="22" x2="32" y2="22" strokeDasharray="3 2" />
        </g>
      )}
      {moduleId === 'module-4' && (
        <g stroke="#e11d48" strokeWidth="1.3" fill="rgba(225,29,72,0.16)">
          <polygon points="28,5 48,22 28,39 8,22" />
          <line x1="28" y1="5" x2="28" y2="39" strokeDasharray="2 2" />
          <line x1="8" y1="22" x2="48" y2="22" strokeDasharray="2 2" />
          <circle cx="28" cy="22" r="4" fill="#e11d48" />
        </g>
      )}
      {moduleId === 'module-5' && (
        <g stroke="#0891b2" strokeWidth="1.3" fill="rgba(8,145,178,0.16)">
          <rect x="7" y="6" width="12" height="8" rx="2" />
          <rect x="22" y="6" width="12" height="8" rx="2" />
          <rect x="37" y="6" width="12" height="8" rx="2" />
          <line x1="13" y1="14" x2="13" y2="39" strokeDasharray="3 2" />
          <line x1="28" y1="14" x2="28" y2="39" strokeDasharray="3 2" />
          <line x1="43" y1="14" x2="43" y2="39" strokeDasharray="3 2" />
          <line x1="13" y1="22" x2="28" y2="22" strokeWidth="1.8" />
          <line x1="28" y1="30" x2="43" y2="30" strokeWidth="1.8" />
        </g>
      )}
    </svg>
  );
}
