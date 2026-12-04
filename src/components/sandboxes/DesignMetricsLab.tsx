import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, RotateCcw } from 'lucide-react';
import {
  calculateCbo,
  calculateCohesion,
  type ClassDesign,
} from '../../engine/metrics';
import SandboxMissionBar from '../gamification/SandboxMissionBar';
import { playPop } from '../../utils/sound';

type ClassHost = 'om' | 'pp';

interface MethodBlueprint {
  name: string;
  /** 逻辑上使用的字段（内聚度按宿主类实际拥有的字段折算） */
  usesFields: string[];
  /** 该能力天然归属的类；宿主不是它时即产生对外引用 */
  provider: string;
  hint: string;
}

const ORDER_MANAGER = 'OrderManager';
const PAYMENT_PROCESSOR = 'PaymentProcessor';

const FIELDS: Record<ClassHost, string[]> = {
  om: ['orderId', 'items'],
  pp: ['cardNumber', 'gatewayKey'],
};

const METHODS: MethodBlueprint[] = [
  { name: 'calculateTotal()', usesFields: ['items'], provider: ORDER_MANAGER, hint: 'sums item prices' },
  { name: 'chargeCard()', usesFields: ['cardNumber', 'gatewayKey'], provider: PAYMENT_PROCESSOR, hint: 'charges the card via gateway' },
  { name: 'refundCard()', usesFields: ['cardNumber', 'gatewayKey'], provider: PAYMENT_PROCESSOR, hint: 'reverses a charge via gateway' },
  { name: 'printReceipt()', usesFields: ['orderId', 'items'], provider: ORDER_MANAGER, hint: 'prints the order receipt' },
];

const INITIAL: Record<string, ClassHost> = {
  'calculateTotal()': 'om',
  'chargeCard()': 'om',
  'refundCard()': 'om',
  'printReceipt()': 'om',
};

function buildClassDesign(host: ClassHost, locations: Record<string, ClassHost>): ClassDesign {
  const name = host === 'om' ? ORDER_MANAGER : PAYMENT_PROCESSOR;
  const methods = METHODS.filter((m) => locations[m.name] === host).map((m) => ({
    name: m.name,
    accessedFields: m.usesFields,
    externalRefs: m.provider !== name ? [m.provider] : [],
  }));
  return { name, fields: FIELDS[host], methods };
}

function metricTone(value: number, highIsGood: boolean): string {
  const good = highIsGood ? value >= 70 : value === 0;
  const bad = highIsGood ? value < 45 : value > 0;
  if (good) return 'text-emerald-600 dark:text-emerald-400';
  if (bad) return 'text-rose-600 dark:text-rose-400';
  return 'text-amber-600 dark:text-amber-400';
}

/** 沙盒 3：设计度量实验室 — 在两个类之间迁移方法，实时观察 CBO 与 Cohesion 变化 */
export default function DesignMetricsLab() {
  const [locations, setLocations] = useState<Record<string, ClassHost>>(INITIAL);

  const om = useMemo(() => buildClassDesign('om', locations), [locations]);
  const pp = useMemo(() => buildClassDesign('pp', locations), [locations]);

  const omCbo = calculateCbo(om);
  const ppCbo = calculateCbo(pp);
  const omCohesion = calculateCohesion(om);
  const ppCohesion = calculateCohesion(pp);

  const optimal = omCbo === 0 && ppCbo === 0 && omCohesion >= 70 && ppCohesion >= 70;

  const moveMethod = (methodName: string) => {
    playPop();
    setLocations((prev) => ({
      ...prev,
      [methodName]: prev[methodName] === 'om' ? 'pp' : 'om',
    }));
  };

  const reset = () => setLocations(INITIAL);

  const renderClassCard = (host: ClassHost) => {
    const design = host === 'om' ? om : pp;
    const cbo = host === 'om' ? omCbo : ppCbo;
    const cohesion = host === 'om' ? omCohesion : ppCohesion;
    const methods = METHODS.filter((m) => locations[m.name] === host);

    return (
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h4 className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
          {design.name}
        </h4>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {design.fields.map((field) => (
            <span
              key={field}
              className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            >
              {field}
            </span>
          ))}
        </div>

        <div className="mt-3 space-y-2">
          {methods.length === 0 && (
            <p className="rounded-lg border border-dashed border-slate-300 p-3 text-center text-xs text-slate-400 dark:border-slate-700 dark:text-slate-500">
              Empty class — no methods assigned.
            </p>
          )}
          {methods.map((method) => (
            <div
              key={method.name}
              className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/60"
            >
              <div className="min-w-0">
                <p className="truncate font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {method.name}
                </p>
                <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                  {method.hint}
                </p>
              </div>
              <button
                type="button"
                onClick={() => moveMethod(method.name)}
                className="shrink-0 rounded-md bg-indigo-600 px-2.5 py-1 text-[11px] font-bold text-white transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                aria-label={`Move ${method.name} to the other class`}
              >
                {host === 'om' ? 'Move ->' : '<- Move'}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-200 pt-3 dark:border-slate-700">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              CBO
            </p>
            <p className={`text-xl font-extrabold ${metricTone(cbo, false)}`}>{cbo}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Cohesion
            </p>
            <p className={`text-xl font-extrabold ${metricTone(cohesion, true)}`}>{cohesion}%</p>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <motion.div
                className="h-full rounded-full bg-indigo-600 dark:bg-indigo-400"
                animate={{ width: `${cohesion}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <SandboxMissionBar
        sandboxId="design-metrics-lab"
        briefEn="Move misplaced payment methods out of OrderManager so every method lives beside the fields it actually uses!"
        briefZh="把放错位置的支付方法迁移到 PaymentProcessor，让每个方法都和它操作的字段住在一起，达成高内聚低耦合！"
        missions={[
          {
            id: 'zero-cbo',
            titleEn: 'Eliminate external coupling (CBO = 0)',
            titleZh: '消除全部类间耦合（双类 CBO = 0）',
            achieved: omCbo === 0 && ppCbo === 0,
            xp: 25,
          },
          {
            id: 'optimal-refactor',
            titleEn: 'Both classes Cohesion ≥ 70%',
            titleZh: '双类内聚度均 ≥ 70% 完美重构',
            achieved: optimal,
            xp: 35,
          },
        ]}
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          Goal: reach <strong>CBO = 0</strong> on both classes and cohesion ≥ 70% — methods should
          live with the fields they use (high cohesion, low coupling).
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      <AnimatePresence>
        {optimal && (
          <motion.div
            key="optimal-badge"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="flex items-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-sm font-bold text-emerald-700 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
            role="status"
          >
            <Award className="h-5 w-5" />
            Optimal Refactoring Achieved!
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-4 md:grid-cols-2">{renderClassCard('om')}{renderClassCard('pp')}</div>
    </div>
  );
}
