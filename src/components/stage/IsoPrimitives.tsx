import { motion } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';
import { localizeSvgLabel, translatePhrase } from '../../data/i18n';

export type BlueprintTone = 'primary' | 'emerald' | 'amber' | 'rose' | 'neutral';

export const TONE_PALETTE: Record<
  BlueprintTone,
  {
    stroke: string;
    topFill: string;
    leftFill: string;
    rightHatch: string;
    text: string;
    badgeBg: string;
  }
> = {
  primary: {
    stroke: '#0284c7',
    topFill: 'rgba(2, 132, 199, 0.16)',
    leftFill: 'rgba(2, 132, 199, 0.28)',
    rightHatch: 'url(#bp-hatch-primary)',
    text: '#0284c7',
    badgeBg: 'rgba(2, 132, 199, 0.16)',
  },
  emerald: {
    stroke: '#059669',
    topFill: 'rgba(5, 150, 105, 0.16)',
    leftFill: 'rgba(5, 150, 105, 0.28)',
    rightHatch: 'url(#bp-hatch-emerald)',
    text: '#059669',
    badgeBg: 'rgba(5, 150, 105, 0.16)',
  },
  amber: {
    stroke: '#d97706',
    topFill: 'rgba(217, 119, 6, 0.16)',
    leftFill: 'rgba(217, 119, 6, 0.28)',
    rightHatch: 'url(#bp-hatch-amber)',
    text: '#d97706',
    badgeBg: 'rgba(217, 119, 6, 0.16)',
  },
  rose: {
    stroke: '#e11d48',
    topFill: 'rgba(225, 29, 72, 0.16)',
    leftFill: 'rgba(225, 29, 72, 0.28)',
    rightHatch: 'url(#bp-hatch-rose)',
    text: '#e11d48',
    badgeBg: 'rgba(225, 29, 72, 0.16)',
  },
  neutral: {
    stroke: '#64748b',
    topFill: 'rgba(100, 116, 139, 0.1)',
    leftFill: 'rgba(100, 116, 139, 0.18)',
    rightHatch: 'url(#bp-hatch-neutral)',
    text: '#64748b',
    badgeBg: 'rgba(100, 116, 139, 0.14)',
  },
};

export interface IsoBoxProps {
  /** Center X of the top diamond */
  cx: number;
  /** Center Y of the top diamond */
  cy: number;
  /** Half-width of the isometric top diamond */
  rx: number;
  /** Half-height of the isometric top diamond */
  ry: number;
  /** Extruded vertical thickness */
  depth?: number;
  tone?: BlueprintTone;
  active?: boolean;
  dimmed?: boolean;
  label?: string;
  sublabel?: string;
  badge?: string;
  onClick?: () => void;
}

/**
 * 2.5D 等轴测建筑块 / 层板：
 * 顶面 + 左侧纯色面 + 右侧青金石斜线阴影面，支持高亮浮起与点击聚焦
 */
export function IsoBox({
  cx,
  cy,
  rx,
  ry,
  depth = 24,
  tone = 'primary',
  active = false,
  dimmed = false,
  label,
  sublabel,
  badge,
  onClick,
}: IsoBoxProps) {
  const { lang } = useLanguage();
  const labelZh = label ? translatePhrase(label) : undefined;
  const sublabelZh = sublabel ? translatePhrase(sublabel) : undefined;
  const displayBadge = localizeSvgLabel(badge, lang);

  // EN: 纯英文; ZH: 纯中文; BI: 英文主标题 + 正下方紧跟对应中文主标题 (+ 紧凑副标)
  const primaryText = lang === 'zh' ? (labelZh ?? label) : label;
  const biLabelSub = lang === 'bi' && labelZh && labelZh !== label ? labelZh : undefined;
  const secondaryText =
    lang === 'zh'
      ? (sublabelZh ?? sublabel)
      : lang === 'bi'
        ? sublabel
          ? sublabelZh && sublabelZh !== sublabel
            ? `${sublabel} · ${sublabelZh}`
            : sublabel
          : undefined
        : sublabel;

  const p = TONE_PALETTE[active ? tone : dimmed ? 'neutral' : tone];
  const top = `${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}`;
  const left = `${cx - rx},${cy} ${cx},${cy + ry} ${cx},${cy + ry + depth} ${cx - rx},${cy + depth}`;
  const right = `${cx + rx},${cy} ${cx},${cy + ry} ${cx},${cy + ry + depth} ${cx + rx},${cy + depth}`;

  const hasThreeLines = Boolean(primaryText && biLabelSub && secondaryText);
  const badgeW = displayBadge ? Math.max(56, displayBadge.length * 6.8 + 18) : 0;

  return (
    <motion.g
      initial={false}
      animate={{
        y: active ? -7 : 0,
        opacity: dimmed ? 0.34 : 1,
      }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      onClick={onClick}
      className={onClick ? 'cursor-pointer' : undefined}
      filter={active ? 'url(#bp-shadow)' : undefined}
    >
      {/* 底面基准虚影 */}
      {active && (
        <polygon
          points={`${cx},${cy - ry + depth + 12} ${cx + rx * 0.92},${cy + depth + 12} ${cx},${cy + ry + depth + 12} ${cx - rx * 0.92},${cy + depth + 12}`}
          fill={p.stroke}
          opacity="0.12"
        />
      )}

      {/* 顶面 */}
      <polygon
        points={top}
        fill="var(--bp-surface)"
        stroke={p.stroke}
        strokeWidth={active ? 2 : 1.35}
      />
      <polygon points={top} fill={p.topFill} />

      {/* 左侧面 */}
      <polygon
        points={left}
        fill="var(--bp-surface)"
        stroke={p.stroke}
        strokeWidth={active ? 1.8 : 1.2}
      />
      <polygon points={left} fill={p.leftFill} />

      {/* 右侧面（斜线阴影） */}
      <polygon
        points={right}
        fill="var(--bp-surface)"
        stroke={p.stroke}
        strokeWidth={active ? 1.8 : 1.2}
      />
      <polygon points={right} fill={p.rightHatch} />

      {/* 徽标 */}
      {displayBadge && (
        <g>
          <rect
            x={cx - badgeW / 2}
            y={cy - ry - 18}
            width={badgeW}
            height={16}
            rx={8}
            fill={p.stroke}
          />
          <text
            x={cx}
            y={cy - ry - 7}
            textAnchor="middle"
            fill="#ffffff"
            fontSize="8.8"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            {displayBadge}
          </text>
        </g>
      )}

      {/* 主标题与副标题（双语模式下：英文在上，中文正下方紧跟） */}
      {primaryText && (
        <text
          x={cx}
          y={hasThreeLines ? cy - 9 : biLabelSub || secondaryText ? cy - 2 : cy + 4}
          textAnchor="middle"
          fill="var(--bp-ink)"
          fontSize={hasThreeLines ? '11.5' : '12.5'}
          fontWeight="700"
        >
          {primaryText}
        </text>
      )}
      {biLabelSub && (
        <text
          x={cx}
          y={hasThreeLines ? cy + 4 : cy + 12}
          textAnchor="middle"
          fill={p.stroke}
          fontSize="10"
          fontWeight="600"
        >
          {biLabelSub}
        </text>
      )}
      {secondaryText && (
        <text
          x={cx}
          y={hasThreeLines ? cy + 16 : cy + 13}
          textAnchor="middle"
          fill="var(--bp-ink-muted)"
          fontSize={hasThreeLines ? '8.5' : '10'}
          fontFamily="JetBrains Mono, monospace"
        >
          {secondaryText}
        </text>
      )}
    </motion.g>
  );
}

interface IsoFlowLineProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  tone?: BlueprintTone;
  dashed?: boolean;
  animated?: boolean;
  label?: string;
}

/** 2.5D 连线 + 动态数据脉冲点 */
export function IsoFlowLine({
  x1,
  y1,
  x2,
  y2,
  tone = 'primary',
  dashed = false,
  animated = true,
  label,
}: IsoFlowLineProps) {
  const { lang } = useLanguage();
  const displayLabel = localizeSvgLabel(label, lang);
  const stroke = TONE_PALETTE[tone].stroke;
  const marker =
    tone === 'emerald'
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
        strokeWidth="2"
        strokeDasharray={dashed ? '5 4' : undefined}
        markerEnd={marker}
      />
      {animated && (
        <motion.circle
          r="3.8"
          fill={stroke}
          initial={{ cx: x1, cy: y1, opacity: 0.2 }}
          animate={{ cx: [x1, x2], cy: [y1, y2], opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
      {displayLabel && (
        <g>
          <rect
            x={mx - Math.max(30, displayLabel.length * 4.2 + 10)}
            y={my - 10}
            width={Math.max(60, displayLabel.length * 8.4 + 20)}
            height={18}
            rx={5}
            fill="var(--bp-surface)"
            stroke={stroke}
            strokeWidth="1"
          />
          <text
            x={mx}
            y={my + 2.5}
            textAnchor="middle"
            fill={stroke}
            fontSize="9.5"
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
