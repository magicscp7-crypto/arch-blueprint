import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, ArrowDown, Check, RotateCcw, X } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import SandboxMissionBar from '../gamification/SandboxMissionBar';
import { playError, playPop } from '../../utils/sound';

type LayerMode = 'closed' | 'open';

interface Layer {
  index: number;
  name: string;
  nameZh: string;
  hint: string;
  hintZh: string;
}

const LAYERS: Layer[] = [
  { index: 0, name: 'Presentation', nameZh: '表示层', hint: 'UI / controllers', hintZh: '界面 / 控制器' },
  { index: 1, name: 'Business Logic', nameZh: '业务逻辑层', hint: 'domain rules', hintZh: '领域规则' },
  { index: 2, name: 'Persistence', nameZh: '持久层', hint: 'repositories / DAO', hintZh: '仓储 / 数据访问' },
  { index: 3, name: 'Database', nameZh: '数据库层', hint: 'DBMS / files', hintZh: '数据库 / 存储' },
];

type Verdict = 'ok' | 'skip' | 'violation' | 'duplicate';

interface Connection {
  from: number;
  to: number;
  verdict: Verdict;
}

interface Judgement {
  verdict: Verdict;
  title: string;
  message: string;
  tone: 'emerald' | 'amber' | 'rose';
}

function judge(from: number, to: number, mode: LayerMode, existing: Connection[]): Judgement {
  if (existing.some((c) => c.from === from && c.to === to)) {
    return {
      verdict: 'duplicate',
      title: 'Already connected',
      message: `${LAYERS[from].name} already depends on ${LAYERS[to].name}. Pick another pair.`,
      tone: 'amber',
    };
  }
  if (to === from + 1) {
    return {
      verdict: 'ok',
      title: 'Legal dependency',
      message: `${LAYERS[from].name} → ${LAYERS[to].name} is an adjacent downward call. This is exactly how a layered architecture is meant to flow.`,
      tone: 'emerald',
    };
  }
  if (to > from + 1) {
    if (mode === 'open') {
      return {
        verdict: 'skip',
        title: 'Allowed in Open Layers',
        message: `${LAYERS[from].name} skips ${to - from > 1 ? 'several intermediate layers' : `the ${LAYERS[from + 1].name} layer`}. Open layers permit this, but the skipped layers lose their isolation guarantee.`,
        tone: 'amber',
      };
    }
    return {
      verdict: 'violation',
      title: 'Closed Layers violation',
      message: `${LAYERS[from].name} → ${LAYERS[to].name} skips intermediate layers. In Closed Layers every request must go through each intervening layer — strict isolation is the whole point.`,
      tone: 'rose',
    };
  }
  return {
    verdict: 'violation',
    title: 'Upward call / cyclic dependency',
    message: `${LAYERS[from].name} → ${LAYERS[to].name} points upward (or onto itself). Lower layers must never know about higher ones. If a lower layer truly needs to notify upward, invert the dependency with an interface (Dependency Inversion Principle).`,
    tone: 'rose',
  };
}

const toneStyles: Record<Judgement['tone'], string> = {
  emerald:
    'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200',
  amber:
    'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200',
  rose: 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200',
};

const verdictIcon: Record<Verdict, 'ok' | 'warn' | 'error'> = {
  ok: 'ok',
  skip: 'warn',
  violation: 'error',
  duplicate: 'warn',
};

/** 沙盒 1：分层依赖实验室 — 4 层架构、Open/Closed 模式、点击连线与违规报警 */
export default function LayeredDependencyLab() {
  const { lang } = useLanguage();
  const [mode, setMode] = useState<LayerMode>('closed');
  const [source, setSource] = useState<number | null>(null);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [judgement, setJudgement] = useState<Judgement | null>(null);

  const violations = connections.filter((c) => c.verdict === 'violation').length;

  const handleLayerClick = (index: number) => {
    if (source === null) {
      setSource(index);
      setJudgement(null);
      return;
    }
    if (source === index) {
      setSource(null);
      return;
    }
    const result = judge(source, index, mode, connections);
    if (result.verdict === 'violation') {
      playError();
    } else {
      playPop();
    }
    setJudgement(result);
    setConnections((prev) => [...prev, { from: source, to: index, verdict: result.verdict }]);
    setSource(null);
  };

  const reset = () => {
    setConnections([]);
    setSource(null);
    setJudgement(null);
  };

  const hasCleanChain =
    connections.some((c) => c.from === 0 && c.to === 1 && c.verdict === 'ok') &&
    connections.some((c) => c.from === 1 && c.to === 2 && c.verdict === 'ok') &&
    connections.some((c) => c.from === 2 && c.to === 3 && c.verdict === 'ok');
  const hasTriggeredViolation = connections.some((c) => c.verdict === 'violation');
  const hasOpenSkip = connections.some((c) => c.verdict === 'skip');

  return (
    <div className="space-y-4">
      <SandboxMissionBar
        sandboxId="layered-dependency"
        briefEn="Build a clean 4-layer downward chain, test a forbidden jump in Closed mode, then unlock a shortcut in Open mode."
        briefZh="先在封闭模式下搭建完整的 4 层合法向下调用链，再故意触发一次违规拦截，最后切到开放模式体验跨层快捷通道！"
        missions={[
          {
            id: 'clean-chain',
            titleEn: 'Wire 0→1→2→3 legal chain',
            titleZh: '搭建 0→1→2→3 完整合法链',
            achieved: hasCleanChain,
            xp: 30,
          },
          {
            id: 'catch-violation',
            titleEn: 'Trigger a Closed violation',
            titleZh: '触发 1 次违规依赖拦截',
            achieved: hasTriggeredViolation,
            xp: 25,
          },
          {
            id: 'open-skip',
            titleEn: 'Allow skip-layer in Open mode',
            titleZh: '在 Open 模式建立跨层调用',
            achieved: hasOpenSkip,
            xp: 25,
          },
        ]}
      />
      {/* 模式切换 + 重置 */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex rounded-lg border border-slate-200 p-1 dark:border-slate-700">
          {(
            [
              ['closed', 'Closed Layers (Strict)'],
              ['open', 'Open Layers'],
            ] as [LayerMode, string][]
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setMode(value)}
              aria-pressed={mode === value}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === value
                  ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Clear
        </button>
        <span className="ml-auto text-xs font-medium text-slate-500 dark:text-slate-400">
          {connections.length} edge(s) · {violations} violation(s)
        </span>
      </div>

      {/* 操作提示 */}
      <p className="rounded-lg bg-slate-100 p-3 text-xs leading-relaxed text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
        {source === null
          ? lang === 'zh'
            ? '① 点击任意一层作为依赖的起点（源层）。'
            : '① Click a layer to select it as the dependency SOURCE.'
          : lang === 'zh'
            ? `② 已选源层 = ${LAYERS[source].nameZh}。再点击目标层建立依赖连线。`
            : `② Source = ${LAYERS[source].name}. Now click a TARGET layer to draw the dependency.`}
      </p>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* 4 层垂直堆叠 */}
        <div className="space-y-2">
          {LAYERS.map((layer) => {
            const isSource = source === layer.index;
            const outgoing = connections.filter((c) => c.from === layer.index);
            const hasViolation = outgoing.some((c) => c.verdict === 'violation');
            return (
              <button
                key={layer.index}
                type="button"
                onClick={() => handleLayerClick(layer.index)}
                aria-pressed={isSource}
                className={[
                  'w-full rounded-lg border-2 p-3 text-left transition-all',
                  isSource
                    ? 'border-indigo-600 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-950/60'
                    : hasViolation
                      ? 'border-rose-300 bg-rose-50/50 dark:border-rose-800 dark:bg-rose-950/30'
                      : 'border-slate-200 bg-white hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-indigo-500',
                ].join(' ')}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {layer.index}:
                    </span>
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {lang === 'zh'
                        ? layer.nameZh
                        : lang === 'bi'
                          ? `${layer.name} · ${layer.nameZh}`
                          : layer.name}
                    </span>
                  </div>
                  {isSource && (
                    <span className="rounded bg-indigo-600 px-1.5 py-0.5 text-[10px] font-bold uppercase text-white dark:bg-indigo-500">
                      {lang === 'zh' ? '源层' : 'Source'}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'zh' ? layer.hintZh : lang === 'bi' ? `${layer.hint} · ${layer.hintZh}` : layer.hint}
                </p>
              </button>
            );
          })}
        </div>

        {/* 判定结果 + 依赖清单 */}
        <div className="space-y-3">
          <AnimatePresence mode="wait">
            {judgement && (
              <motion.div
                key={`${judgement.title}-${connections.length}`}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className={`rounded-lg border p-3 ${toneStyles[judgement.tone]}`}
                role="alert"
              >
                <div className="flex items-center gap-2 text-sm font-bold">
                  {verdictIcon[judgement.verdict] === 'ok' ? (
                    <Check className="h-4 w-4" />
                  ) : verdictIcon[judgement.verdict] === 'warn' ? (
                    <AlertTriangle className="h-4 w-4" />
                  ) : (
                    <X className="h-4 w-4" />
                  )}
                  {judgement.title}
                </div>
                <p className="mt-1 text-xs leading-relaxed">{judgement.message}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Dependency Log
            </h4>
            {connections.length === 0 ? (
              <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
                No dependencies drawn yet.
              </p>
            ) : (
              <ul className="mt-2 space-y-1.5">
                {connections.map((c, i) => (
                  <li
                    key={i}
                    className={`flex items-center gap-2 rounded px-2 py-1 font-mono text-xs ${
                      c.verdict === 'ok'
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : c.verdict === 'skip'
                          ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                          : 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
                    }`}
                  >
                    <ArrowDown className="h-3 w-3 shrink-0" />
                    {LAYERS[c.from].name} → {LAYERS[c.to].name}
                    <span className="ml-auto font-sans font-semibold">
                      {c.verdict === 'ok' ? 'legal' : c.verdict === 'skip' ? 'skip-layer' : 'violation'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
