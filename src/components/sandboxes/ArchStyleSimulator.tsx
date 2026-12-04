import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import SandboxMissionBar from '../gamification/SandboxMissionBar';

type ArchStyle = 'layered-monolith' | 'microkernel' | 'event-driven' | 'microservices';

interface StyleOption {
  id: ArchStyle;
  label: string;
  labelZh: string;
}

const STYLE_OPTIONS: StyleOption[] = [
  { id: 'layered-monolith', label: 'Layered Monolith', labelZh: '分层单体' },
  { id: 'microkernel', label: 'Microkernel', labelZh: '微内核' },
  { id: 'event-driven', label: 'Event-Driven', labelZh: '事件驱动' },
  { id: 'microservices', label: 'Microservices', labelZh: '微服务' },
];

interface SliderSpec {
  key: 'trafficLoad' | 'teamSize' | 'changeFrequency';
  label: string;
  labelZh: string;
  min: number;
  max: number;
}

const SLIDERS: SliderSpec[] = [
  { key: 'trafficLoad', label: 'Traffic Load', labelZh: '流量负载', min: 1, max: 10 },
  { key: 'teamSize', label: 'Team Size', labelZh: '团队规模', min: 1, max: 50 },
  { key: 'changeFrequency', label: 'Change Frequency', labelZh: '变更频率', min: 1, max: 10 },
];

type Metric = 'scalability' | 'deployability' | 'simplicity' | 'performance' | 'faultTolerance' | 'costEfficiency';

const METRIC_LABELS: Record<Metric, string> = {
  scalability: 'Scalability',
  deployability: 'Deployability',
  simplicity: 'Simplicity',
  performance: 'Performance',
  faultTolerance: 'Fault Tolerance',
  costEfficiency: 'Cost Efficiency',
};

const METRIC_LABELS_ZH: Record<Metric, string> = {
  scalability: '可扩展性',
  deployability: '可部署性',
  simplicity: '简洁性',
  performance: '性能',
  faultTolerance: '容错性',
  costEfficiency: '成本效率',
};

/** Base capability profile of each architecture before context modifiers. */
const BASE: Record<ArchStyle, Record<Metric, number>> = {
  'layered-monolith': { scalability: 25, deployability: 45, simplicity: 90, performance: 70, faultTolerance: 30, costEfficiency: 85 },
  microkernel: { scalability: 40, deployability: 55, simplicity: 65, performance: 65, faultTolerance: 40, costEfficiency: 70 },
  'event-driven': { scalability: 75, deployability: 60, simplicity: 40, performance: 75, faultTolerance: 70, costEfficiency: 55 },
  microservices: { scalability: 95, deployability: 90, simplicity: 30, performance: 60, faultTolerance: 85, costEfficiency: 35 },
};

interface Context {
  trafficLoad: number;
  teamSize: number;
  changeFrequency: number;
}

function computeScores(style: ArchStyle, ctx: Context): Record<Metric, number> {
  const scores = { ...BASE[style] };
  const clamp = (v: number) => Math.max(0, Math.min(100, Math.round(v)));
  const loadBias = ctx.trafficLoad - 5;
  const changeBias = ctx.changeFrequency - 5;

  // Traffic load: monoliths degrade under heavy load; elastic styles thrive.
  scores.scalability += style === 'microservices' || style === 'event-driven' ? loadBias * 3 : -loadBias * 4;
  scores.performance += style === 'layered-monolith' || style === 'microkernel' ? -loadBias * 2 : loadBias;

  // Team size: Conway's law — a monolith fights large organisations, microservices need them.
  scores.simplicity += style === 'layered-monolith' ? -Math.max(0, ctx.teamSize - 8) * 1.2 : 0;
  scores.costEfficiency += style === 'microservices' ? -Math.max(0, 8 - ctx.teamSize) * 4 : 0;
  scores.faultTolerance += style === 'microservices' ? -Math.max(0, 8 - ctx.teamSize) * 2.5 : 0;

  // Change frequency: monolith redeploys everything; fine-grained styles isolate change.
  scores.deployability += style === 'layered-monolith' ? changeBias * -4 : changeBias * 2;
  scores.simplicity += style === 'event-driven' ? changeBias : 0;

  return {
    scalability: clamp(scores.scalability),
    deployability: clamp(scores.deployability),
    simplicity: clamp(scores.simplicity),
    performance: clamp(scores.performance),
    faultTolerance: clamp(scores.faultTolerance),
    costEfficiency: clamp(scores.costEfficiency),
  };
}

interface Diagnosis {
  tone: 'rose' | 'amber' | 'emerald' | 'indigo';
  title: string;
  message: string;
}

function diagnose(style: ArchStyle, ctx: Context): Diagnosis {
  if (ctx.teamSize < 8 && style === 'microservices') {
    return {
      tone: 'rose',
      title: 'Over-engineering Warning',
      message: `A team of ${ctx.teamSize} cannot operate a microservices estate. Distributed systems demand autonomous teams per service plus heavy DevOps tooling — a modular monolith would deliver the modifiability at a fraction of the operational cost.`,
    };
  }
  if (ctx.trafficLoad >= 8 && (style === 'layered-monolith' || style === 'microkernel')) {
    return {
      tone: 'rose',
      title: 'Scalability Bottleneck Ahead',
      message: `At traffic load ${ctx.trafficLoad}/10 a single deployable unit saturates quickly: no horizontal scaling of hot components. Splitting the request path (event-driven or services) is justified at this load.`,
    };
  }
  if (ctx.changeFrequency >= 8 && style === 'layered-monolith') {
    return {
      tone: 'amber',
      title: 'Modifiability Risk',
      message: `Change frequency ${ctx.changeFrequency}/10 means every release redeploys and re-tests the whole unit. Compile-time coupling in layers slows delivery; consider opening seams or extracting volatile modules.`,
    };
  }
  if (ctx.trafficLoad <= 3 && style === 'microservices') {
    return {
      tone: 'amber',
      title: 'Premature Distribution',
      message: `Traffic load ${ctx.trafficLoad}/10 does not pay for the network hops, eventual consistency, and operational surface of microservices. You are buying scale you will not use.`,
    };
  }
  if (ctx.changeFrequency <= 3 && style === 'event-driven') {
    return {
      tone: 'amber',
      title: 'Complexity Without Payoff',
      message: `Event-driven topologies trade simplicity for evolution and elasticity. With change frequency only ${ctx.changeFrequency}/10, the asynchronous choreography is cost without benefit.`,
    };
  }
  if (ctx.teamSize >= 20 && style === 'microservices') {
    return {
      tone: 'emerald',
      title: 'Strong Fit',
      message: `${ctx.teamSize} people can own services autonomously, and microservices align team boundaries (Conway's law) with deployable boundaries. Scale-out under load ${ctx.trafficLoad}/10 is straightforward.`,
    };
  }
  if (ctx.teamSize <= 8 && style === 'layered-monolith') {
    return {
      tone: 'emerald',
      title: 'Pragmatic Choice',
      message: `A small team of ${ctx.teamSize} ships fastest with one well-layered unit: highest simplicity and cost efficiency, and load ${ctx.trafficLoad}/10 is within a monolith's comfort zone. Invest the saved ops effort in modular boundaries.`,
    };
  }
  return {
    tone: 'indigo',
    title: 'Balanced Trade-off',
    message: 'This combination sits in a defensible middle ground: no hard mismatch between the style and your context, but watch the weakest capability bar for the risk that grows first.',
  };
}

const toneClasses: Record<Diagnosis['tone'], string> = {
  rose: 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200',
  amber: 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200',
  emerald: 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200',
  indigo: 'border-indigo-300 bg-indigo-50 text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200',
};

function barColor(value: number): string {
  if (value >= 70) return 'bg-emerald-500 dark:bg-emerald-400';
  if (value >= 45) return 'bg-amber-500 dark:bg-amber-400';
  return 'bg-rose-500 dark:bg-rose-400';
}

function DiagnosisIcon({ tone }: { tone: Diagnosis['tone'] }) {
  if (tone === 'rose' || tone === 'amber') return <AlertTriangle className="h-4 w-4 shrink-0" />;
  if (tone === 'emerald') return <CheckCircle2 className="h-4 w-4 shrink-0" />;
  return <Info className="h-4 w-4 shrink-0" />;
}

/** 沙盒 2：架构风格模拟器 — 4 种架构 × 3 参数滑块 × 6 维动态能力条 + 架构师诊断 */
export default function ArchStyleSimulator() {
  const { lang } = useLanguage();
  const [style, setStyle] = useState<ArchStyle>('layered-monolith');
  const [trafficLoad, setTrafficLoad] = useState(5);
  const [teamSize, setTeamSize] = useState(6);
  const [changeFrequency, setChangeFrequency] = useState(5);

  const ctx = { trafficLoad, teamSize, changeFrequency };
  const scores = useMemo(() => computeScores(style, ctx), [style, trafficLoad, teamSize, changeFrequency]);
  const diagnosis = useMemo(() => diagnose(style, ctx), [style, trafficLoad, teamSize, changeFrequency]);

  const sliderValue: Record<SliderSpec['key'], number> = { trafficLoad, teamSize, changeFrequency };
  const sliderSetter: Record<SliderSpec['key'], (v: number) => void> = {
    trafficLoad: setTrafficLoad,
    teamSize: setTeamSize,
    changeFrequency: setChangeFrequency,
  };

  const isStartupFit = teamSize <= 8 && trafficLoad <= 6 && style === 'layered-monolith';
  const isScaleFit = teamSize >= 20 && trafficLoad >= 8 && style === 'microservices';
  const isOverEngineered = diagnosis.title === 'Over-engineering Warning';

  return (
    <div className="space-y-4">
      <SandboxMissionBar
        sandboxId="arch-style-simulator"
        briefEn="Match architecture styles to real team & traffic constraints—and witness Conway’s Law when a small team over-engineers."
        briefZh="根据不同团队规模和流量负载匹配最优架构，并亲自踩一次“小团队强上微服务”的过度设计警报！"
        missions={[
          {
            id: 'startup-fit',
            titleEn: 'Pragmatic fit for ≤8 devs',
            titleZh: '为 ≤8 人小团队选出务实架构',
            achieved: isStartupFit,
            xp: 25,
          },
          {
            id: 'scale-fit',
            titleEn: 'Scale ≥20 devs & load ≥8',
            titleZh: '为 ≥20 人高并发选出扩容架构',
            achieved: isScaleFit,
            xp: 30,
          },
          {
            id: 'over-engineer',
            titleEn: 'Trigger Over-engineering alert',
            titleZh: '触发一次过度设计红灯警报',
            achieved: isOverEngineered,
            xp: 25,
          },
        ]}
      />
      {/* 架构切换 */}
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {STYLE_OPTIONS.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => setStyle(option.id)}
            aria-pressed={style === option.id}
            className={`rounded-lg border px-3 py-2 text-xs font-bold transition-all sm:text-sm ${
              style === option.id
                ? 'border-indigo-600 bg-indigo-600 text-white shadow dark:border-indigo-500 dark:bg-indigo-500'
                : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500'
            }`}
          >
            {lang === 'zh'
              ? option.labelZh
              : lang === 'bi'
                ? `${option.label} · ${option.labelZh}`
                : option.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* 滑块区 */}
        <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          {SLIDERS.map((slider) => (
            <label key={slider.key} className="block">
              <span className="flex items-center justify-between text-sm font-semibold text-slate-700 dark:text-slate-200">
                {lang === 'zh'
                  ? slider.labelZh
                  : lang === 'bi'
                    ? `${slider.label} · ${slider.labelZh}`
                    : slider.label}
                <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
                  {sliderValue[slider.key]}
                </span>
              </span>
              <input
                type="range"
                min={slider.min}
                max={slider.max}
                value={sliderValue[slider.key]}
                onChange={(e) => sliderSetter[slider.key](Number(e.target.value))}
                className="mt-2 w-full accent-indigo-600 dark:accent-indigo-400"
                aria-label={slider.label}
              />
            </label>
          ))}
        </div>

        {/* 6 维能力条 */}
        <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          {(Object.keys(METRIC_LABELS) as Metric[]).map((metric) => (
            <div key={metric}>
              <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
                <span>
                  {lang === 'zh'
                    ? METRIC_LABELS_ZH[metric]
                    : lang === 'bi'
                      ? `${METRIC_LABELS[metric]} · ${METRIC_LABELS_ZH[metric]}`
                      : METRIC_LABELS[metric]}
                </span>
                <span className="font-mono">{scores[metric]}</span>
              </div>
              <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                <motion.div
                  className={`h-full rounded-full ${barColor(scores[metric])}`}
                  animate={{ width: `${scores[metric]}%` }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 架构师诊断 */}
      <motion.div
        key={diagnosis.title}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className={`rounded-lg border p-4 ${toneClasses[diagnosis.tone]}`}
        role="status"
      >
        <div className="flex items-center gap-2 text-sm font-bold">
          <DiagnosisIcon tone={diagnosis.tone} />
          Architect's Diagnosis: {diagnosis.title}
        </div>
        <p className="mt-1.5 text-xs leading-relaxed sm:text-sm">{diagnosis.message}</p>
      </motion.div>
    </div>
  );
}
