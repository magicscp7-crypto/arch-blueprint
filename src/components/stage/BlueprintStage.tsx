import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';
import { localizeText } from '../../data/i18n';

export type StageMode = 'isometric' | 'cad';

export interface SubBeatTab {
  id: string;
  label: string;
}

interface BlueprintStageProps {
  mode: StageMode;
  stageTag?: string;
  interactiveHint?: string;
  subBeats?: SubBeatTab[];
  activeBeatIndex?: number;
  onSelectBeat?: (index: number) => void;
  /** Render pure SVG scene inside viewBox="0 0 760 456" */
  svgContent?: ReactNode;
  /** Optional HTML/interactive overlay or custom stage body (used by rich sandboxes if needed) */
  customContent?: ReactNode;
  /** Optional interactive micro-experiment playbar rendered between stage canvas and sub-beat tabs */
  experimentSlot?: ReactNode;
}

/**
 * 持久化青金石建筑蓝图舞台（760×456 比例）：
 * - isometric 模式：30° 等轴测菱形建筑网格 + 斜线阴影滤镜
 * - cad 模式：正交工程制图网格 + UML 标准箭头定义
 * - 内置底部 Sub-beat 分镜切换胶囊，与右侧栏与键盘翻页三向同步
 */
export default function BlueprintStage({
  mode,
  stageTag,
  interactiveHint,
  subBeats,
  activeBeatIndex = 0,
  onSelectBeat,
  svgContent,
  customContent,
  experimentSlot,
}: BlueprintStageProps) {
  const { lang } = useLanguage();
  const rawTag = stageTag ?? (mode === 'isometric' ? 'ISO 30° // BLUEPRINT STAGE' : 'ORTHO CAD // UML 2.5');
  const displayTag = localizeText(rawTag, lang);
  const displayHint = interactiveHint ? localizeText(interactiveHint, lang) : undefined;

  return (
    <div className="relative overflow-hidden rounded-xl border border-bp-border bg-bp-stage shadow-inner">
      {/* 顶部微标：制图模式 + 交互提示 */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-bp-border/70 bg-bp-surface/70 px-3.5 py-2 backdrop-blur-sm">
        <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-bp-subtle">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-sky-500 dark:bg-sky-400" />
          <span>{displayTag}</span>
        </div>
        {displayHint && (
          <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-sky-700 dark:text-sky-300">
            {displayHint}
          </span>
        )}
      </div>

      {/* 主画布区 */}
      <div className="relative w-full">
        {svgContent ? (
          <svg
            viewBox="0 0 760 456"
            className="block h-auto w-full select-none"
            role="img"
            aria-label={stageTag ?? 'Architecture Blueprint Stage'}
          >
            <defs>
              {/* 等轴测菱形网格 */}
              <pattern
                id="bp-iso-grid"
                width="52"
                height="30"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 26 0 L 52 15 L 26 30 L 0 15 Z"
                  fill="none"
                  stroke="var(--bp-grid)"
                  strokeWidth="1"
                />
              </pattern>

              {/* 正交 CAD 蓝图网格 */}
              <pattern
                id="bp-cad-grid-minor"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="var(--bp-grid)"
                  strokeWidth="0.8"
                />
              </pattern>
              <pattern
                id="bp-cad-grid"
                width="100"
                height="100"
                patternUnits="userSpaceOnUse"
              >
                <rect width="100" height="100" fill="url(#bp-cad-grid-minor)" />
                <path
                  d="M 100 0 L 0 0 0 100"
                  fill="none"
                  stroke="var(--bp-grid-major)"
                  strokeWidth="1.1"
                />
              </pattern>

              {/* Algo-Lab 风格斜线阴影填充（用于等轴测侧面与重点强调块） */}
              <pattern
                id="bp-hatch-primary"
                width="7"
                height="7"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="7" height="7" fill="rgba(2,132,199,0.18)" />
                <line x1="0" y1="0" x2="0" y2="7" stroke="#0284c7" strokeWidth="2.2" strokeOpacity="0.6" />
              </pattern>
              <pattern
                id="bp-hatch-emerald"
                width="7"
                height="7"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="7" height="7" fill="rgba(5,150,105,0.18)" />
                <line x1="0" y1="0" x2="0" y2="7" stroke="#059669" strokeWidth="2.2" strokeOpacity="0.6" />
              </pattern>
              <pattern
                id="bp-hatch-amber"
                width="7"
                height="7"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="7" height="7" fill="rgba(217,119,6,0.18)" />
                <line x1="0" y1="0" x2="0" y2="7" stroke="#d97706" strokeWidth="2.2" strokeOpacity="0.6" />
              </pattern>
              <pattern
                id="bp-hatch-rose"
                width="7"
                height="7"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="7" height="7" fill="rgba(225,29,72,0.18)" />
                <line x1="0" y1="0" x2="0" y2="7" stroke="#e11d48" strokeWidth="2.2" strokeOpacity="0.6" />
              </pattern>
              <pattern
                id="bp-hatch-neutral"
                width="7"
                height="7"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="7" height="7" fill="rgba(100,116,139,0.12)" />
                <line x1="0" y1="0" x2="0" y2="7" stroke="#64748b" strokeWidth="1.8" strokeOpacity="0.4" />
              </pattern>

              {/* 柔和投影 */}
              <filter id="bp-shadow" x="-15%" y="-15%" width="130%" height="135%">
                <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#020617" floodOpacity="0.22" />
              </filter>

              {/* 径向柔和聚光晕 */}
              <radialGradient id="bp-vignette" cx="50%" cy="46%" r="58%">
                <stop offset="0%" stopColor="var(--bp-primary)" stopOpacity="0.06" />
                <stop offset="100%" stopColor="var(--bp-stage)" stopOpacity="0" />
              </radialGradient>

              {/* 标准箭头标记 */}
              <marker id="bp-arrow-primary" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M 0 1 L 8 4 L 0 7 Z" fill="#0284c7" />
              </marker>
              <marker id="bp-arrow-emerald" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M 0 1 L 8 4 L 0 7 Z" fill="#059669" />
              </marker>
              <marker id="bp-arrow-amber" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M 0 1 L 8 4 L 0 7 Z" fill="#d97706" />
              </marker>
              <marker id="bp-arrow-rose" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M 0 1 L 8 4 L 0 7 Z" fill="#e11d48" />
              </marker>
              <marker id="bp-arrow-muted" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M 0 1 L 8 4 L 0 7 Z" fill="#64748b" />
              </marker>
              {/* UML 泛化空心三角箭头 */}
              <marker id="bp-arrow-uml-open" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
                <path d="M 1 1 L 9 5 L 1 9 Z" fill="var(--bp-stage)" stroke="#0284c7" strokeWidth="1.4" />
              </marker>
            </defs>

            {/* 底图网格 + 聚光 */}
            <rect
              width="760"
              height="456"
              fill={mode === 'isometric' ? 'url(#bp-iso-grid)' : 'url(#bp-cad-grid)'}
            />
            <rect width="760" height="456" fill="url(#bp-vignette)" />

            {/* 四角制图定位十字标 */}
            <g stroke="var(--bp-border-strong)" strokeWidth="1" opacity="0.65">
              <path d="M 14 22 L 14 14 L 22 14" fill="none" />
              <path d="M 746 22 L 746 14 L 738 14" fill="none" />
              <path d="M 14 434 L 14 442 L 22 442" fill="none" />
              <path d="M 746 434 L 746 442 L 738 442" fill="none" />
            </g>

            {/* 模块场景内容 */}
            {svgContent}
          </svg>
        ) : (
          <div className="p-4 sm:p-5">{customContent}</div>
        )}
      </div>

      {/* 概念舞台可玩化微实验控制台 */}
      {experimentSlot}

      {/* 舞台底部 Sub-beat 分镜胶囊栏 */}
      {subBeats && subBeats.length > 1 && onSelectBeat && (
        <div className="flex flex-wrap items-center gap-1.5 border-t border-bp-border/70 bg-bp-surface/85 px-3.5 py-2.5">
          <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-bp-subtle">
            {lang === 'zh' ? '视角' : lang === 'bi' ? 'Lens / 视角' : 'Lens'}
          </span>
          {subBeats.map((beat, idx) => {
            const isActive = idx === activeBeatIndex;
            return (
              <button
                key={beat.id}
                type="button"
                onClick={() => onSelectBeat(idx)}
                className={[
                  'relative rounded-md px-2.5 py-1 text-xs font-semibold transition-colors',
                  isActive
                    ? 'text-white'
                    : 'text-bp-muted hover:bg-bp-surface-alt hover:text-bp-ink',
                ].join(' ')}
              >
                {isActive && (
                  <motion.span
                    layoutId="stage-subbeat-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-sky-600 shadow-sm dark:bg-sky-500"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span className="font-mono text-[10px] opacity-80">{idx + 1}</span>
                  {beat.label}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
