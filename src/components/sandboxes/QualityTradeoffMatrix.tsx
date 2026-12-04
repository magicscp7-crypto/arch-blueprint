import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import SandboxMissionBar from '../gamification/SandboxMissionBar';

type Attribute = 'security' | 'performance' | 'availability' | 'modifiability';

const TOTAL_BUDGET = 100;

const ATTRIBUTES: { key: Attribute; label: string; labelZh: string }[] = [
  { key: 'security', label: 'Security', labelZh: '安全性' },
  { key: 'performance', label: 'Performance', labelZh: '性能' },
  { key: 'availability', label: 'Availability', labelZh: '可用性' },
  { key: 'modifiability', label: 'Modifiability', labelZh: '可修改性' },
];

interface Allocations extends Record<Attribute, number> {}

interface Scenario {
  name: string;
  description: string;
  requirement: string;
  pass: boolean;
}

/** 沙盒 4：质量属性权衡矩阵 — 100 点 ATAM 预算、负相关权衡、3 个实时压力测试 */
export default function QualityTradeoffMatrix() {
  const { lang } = useLanguage();
  const [alloc, setAlloc] = useState<Allocations>({
    security: 20,
    performance: 30,
    availability: 20,
    modifiability: 30,
  });

  const spent = alloc.security + alloc.performance + alloc.availability + alloc.modifiability;
  const remaining = TOTAL_BUDGET - spent;

  // SPEC §4.4 负相关公式
  const effectivePerf = alloc.performance - Math.max(0, alloc.security - 30) * 0.3;
  const effectiveMod = alloc.modifiability - Math.max(0, alloc.availability - 35) * 0.25;

  const scenarios = useMemo<Scenario[]>(
    () => [
      {
        name: 'Flash Sale Spike',
        description: 'A marketing campaign multiplies traffic 20x for two hours. The system must stay fast and alive.',
        requirement: 'effectivePerf >= 25 && Availability >= 20',
        pass: effectivePerf >= 25 && alloc.availability >= 20,
      },
      {
        name: 'SQLi & DDoS Attack',
        description: 'Attackers probe the login form with SQL injection while flooding the edge with junk requests.',
        requirement: 'Security >= 30 && Availability >= 20',
        pass: alloc.security >= 30 && alloc.availability >= 20,
      },
      {
        name: 'Urgent Feature Pivot',
        description: 'Regulation changes force a new billing model to ship within one sprint.',
        requirement: 'effectiveMod >= 20',
        pass: effectiveMod >= 20,
      },
    ],
    [effectivePerf, effectiveMod, alloc.availability, alloc.security],
  );

  const handleAlloc = (key: Attribute, value: number) => {
    setAlloc((prev) => {
      const others = TOTAL_BUDGET - prev[key];
      const clamped = Math.max(0, Math.min(value, others));
      return { ...prev, [key]: clamped };
    });
  };

  const reset = () =>
    setAlloc({ security: 20, performance: 30, availability: 20, modifiability: 30 });

  const passedCount = scenarios.filter((s) => s.pass).length;

  return (
    <div className="space-y-4">
      <SandboxMissionBar
        sandboxId="quality-tradeoff-matrix"
        briefEn="Balance your 100-point ATAM budget under real negative trade-offs until all 3 stress-test scenarios turn green!"
        briefZh="在 100 点 ATAM 预算与负相关惩罚下反复微调滑块，挑战同时扛住全部 3 项极端压力测试！"
        missions={[
          {
            id: 'pass-two',
            titleEn: 'Survive any 2 stress tests',
            titleZh: '同时通过任意 2 项压力测试',
            achieved: passedCount >= 2,
            xp: 25,
          },
          {
            id: 'pass-all-three',
            titleEn: 'Survive ALL 3 scenarios!',
            titleZh: '终极挑战：3 项压测全绿通关！',
            achieved: passedCount === 3,
            xp: 45,
          },
        ]}
      />
      {/* 预算面板 */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {lang === 'zh' ? (
            <>
              你拥有 <strong>{TOTAL_BUDGET} 点</strong> ATAM 质量预算：强化安全会拉低有效性能，追求高可用会增加修改难度。
            </>
          ) : (
            <>
              You have <strong>{TOTAL_BUDGET} points</strong> to allocate across four quality
              attributes (ATAM-style budget). Trade-offs are real: hardening security slows the
              system down; chasing availability makes code harder to change.
            </>
          )}
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {lang === 'zh' ? '重置预算' : 'Reset'}
        </button>
      </div>

      <div
        className={`rounded-lg border p-3 text-sm font-bold ${
          remaining === 0
            ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300'
            : 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
        }`}
        role="status"
      >
        Remaining budget: {remaining} / {TOTAL_BUDGET} points
        {remaining === 0 && ' — budget exhausted, sliders are capped.'}
      </div>

      {/* 4 个滑块 */}
      <div className="grid gap-3 sm:grid-cols-2">
        {ATTRIBUTES.map(({ key, label, labelZh }) => (
          <label key={key} className="block rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
            <span className="flex items-center justify-between text-sm font-semibold text-slate-700 dark:text-slate-200">
              {lang === 'zh' ? labelZh : lang === 'bi' ? `${label} · ${labelZh}` : label}
              <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
                {alloc[key]}
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={alloc[key]}
              onChange={(e) => handleAlloc(key, Number(e.target.value))}
              className="mt-2 w-full accent-indigo-600 dark:accent-indigo-400"
              aria-label={label}
            />
          </label>
        ))}
      </div>

      {/* 有效值 */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Effective Performance
          </p>
          <p className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100">
            {effectivePerf.toFixed(1)}
            <span className="ml-2 text-[11px] font-normal text-slate-400">
              = {alloc.performance} − max(0, {alloc.security} − 30) × 0.3
            </span>
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Effective Modifiability
          </p>
          <p className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100">
            {effectiveMod.toFixed(1)}
            <span className="ml-2 text-[11px] font-normal text-slate-400">
              = {alloc.modifiability} − max(0, {alloc.availability} − 35) × 0.25
            </span>
          </p>
        </div>
      </div>

      {/* 3 个压力测试场景 */}
      <div className="grid gap-3 md:grid-cols-3">
        {scenarios.map((scenario) => (
          <div
            key={scenario.name}
            className={`rounded-xl border p-4 ${
              scenario.pass
                ? 'border-emerald-300 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-950/30'
                : 'border-rose-300 bg-rose-50/60 dark:border-rose-800 dark:bg-rose-950/30'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {scenario.name}
              </h4>
              <span
                className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-extrabold ${
                  scenario.pass
                    ? 'bg-emerald-600 text-white dark:bg-emerald-500'
                    : 'bg-rose-600 text-white dark:bg-rose-500'
                }`}
              >
                {scenario.pass ? (
                  <CheckCircle2 className="h-3 w-3" />
                ) : (
                  <XCircle className="h-3 w-3" />
                )}
                {scenario.pass ? 'PASS' : 'FAIL'}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {scenario.description}
            </p>
            <p className="mt-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
              {scenario.requirement}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
