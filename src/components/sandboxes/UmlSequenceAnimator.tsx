import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Zap,
  ZapOff,
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import SandboxMissionBar from '../gamification/SandboxMissionBar';

type OrderState = 'IDLE' | 'PENDING' | 'AUTHORIZED' | 'PAID' | 'TIMEOUT' | 'FAILED';

interface UmlMessage {
  from: number;
  to: number;
  label: string;
  /** 虚线返回消息 */
  dashed?: boolean;
  /** 异常消息（超时） */
  error?: boolean;
}

const LIFELINES = ['Client', 'API Gateway', 'Order Service', 'Payment Service'];
const LIFELINES_ZH = ['客户端', 'API 网关', '订单服务', '支付服务'];
const LIFELINE_X = [80, 240, 400, 560];
const HEADER_Y = 18;
const FIRST_MSG_Y = 64;
const STEP_GAP = 28;

const NORMAL_FLOW: UmlMessage[] = [
  { from: 0, to: 1, label: 'POST /checkout' },
  { from: 1, to: 2, label: 'createOrder()' },
  { from: 2, to: 3, label: 'authorizePayment()' },
  { from: 3, to: 2, label: 'authorization OK', dashed: true },
  { from: 2, to: 3, label: 'capturePayment()' },
  { from: 3, to: 2, label: 'payment captured', dashed: true },
  { from: 2, to: 1, label: 'OrderConfirmed', dashed: true },
  { from: 1, to: 0, label: '201 Paid', dashed: true },
];

const TIMEOUT_FLOW: UmlMessage[] = [
  { from: 0, to: 1, label: 'POST /checkout' },
  { from: 1, to: 2, label: 'createOrder()' },
  { from: 2, to: 3, label: 'authorizePayment()' },
  { from: 3, to: 2, label: 'authorization OK', dashed: true },
  { from: 2, to: 3, label: 'capturePayment()' },
  { from: 3, to: 2, label: 'Timeout! (no reply)', error: true },
  { from: 2, to: 1, label: 'PaymentFailed', dashed: true },
  { from: 1, to: 0, label: '402 Payment Failed', dashed: true },
];

const STATE_BY_STEP: Record<string, OrderState[]> = {
  normal: ['IDLE', 'PENDING', 'PENDING', 'AUTHORIZED', 'AUTHORIZED', 'PAID', 'PAID', 'PAID'],
  timeout: ['IDLE', 'PENDING', 'PENDING', 'AUTHORIZED', 'AUTHORIZED', 'TIMEOUT', 'FAILED', 'FAILED'],
};

const STATE_STYLES: Record<OrderState, string> = {
  IDLE: 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  PENDING: 'bg-amber-500 text-white dark:bg-amber-500',
  AUTHORIZED: 'bg-cyan-600 text-white dark:bg-cyan-500',
  PAID: 'bg-emerald-600 text-white dark:bg-emerald-500',
  TIMEOUT: 'bg-amber-600 text-white dark:bg-amber-500',
  FAILED: 'bg-rose-600 text-white dark:bg-rose-500',
};

function messageColor(msg: UmlMessage, isCurrent: boolean): { stroke: string; fill: string } {
  if (!isCurrent) return { stroke: '#94a3b8', fill: '#94a3b8' };
  if (msg.error) return { stroke: '#e11d48', fill: '#e11d48' };
  if (msg.dashed) return { stroke: '#0d9488', fill: '#0d9488' };
  return { stroke: '#4f46e5', fill: '#4f46e5' };
}

function ActivationBar({ x, fromY, toY }: { x: number; fromY: number; toY: number }) {
  return (
    <rect
      x={x - 5}
      y={fromY - 12}
      width={10}
      height={Math.max(12, toY - fromY + 24)}
      rx={2}
      className="fill-slate-300 stroke-slate-400 dark:fill-slate-600 dark:stroke-slate-500"
      opacity={0.9}
    />
  );
}

/** 沙盒 5：UML 时序图动画 — 4 条生命线、Play/Step/Reset、超时异常与订单状态机 */
export default function UmlSequenceAnimator() {
  const { lang } = useLanguage();
  const [timeoutMode, setTimeoutMode] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  const flow = timeoutMode ? TIMEOUT_FLOW : NORMAL_FLOW;
  const stateKey = timeoutMode ? 'timeout' : 'normal';
  const lastStep = flow.length - 1;
  const current = flow[stepIndex];
  const orderState = STATE_BY_STEP[stateKey][stepIndex];

  // 自动播放
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= lastStep) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1200);
    return () => window.clearInterval(timer);
  }, [playing, lastStep]);

  // 切换异常模式时回到起点
  const toggleTimeout = () => {
    setTimeoutMode((prev) => !prev);
    setStepIndex(0);
    setPlaying(false);
  };

  const reset = () => {
    setStepIndex(0);
    setPlaying(false);
  };

  // 每条生命线涉及的消息步骤（用于绘制激活条）
  const activationSpans = useMemo(() => {
    return LIFELINE_X.map((_, lifeline) => {
      const steps = flow
        .map((msg, i) => (msg.from === lifeline || msg.to === lifeline ? i : -1))
        .filter((i) => i >= 0 && i <= stepIndex);
      const spans: { fromY: number; toY: number }[] = [];
      let start = -1;
      let prev = -2;
      for (const s of steps) {
        if (s !== prev + 1) {
          if (start >= 0) spans.push({ fromY: FIRST_MSG_Y + start * STEP_GAP, toY: FIRST_MSG_Y + prev * STEP_GAP });
          start = s;
        }
        prev = s;
      }
      if (start >= 0) spans.push({ fromY: FIRST_MSG_Y + start * STEP_GAP, toY: FIRST_MSG_Y + prev * STEP_GAP });
      return spans;
    });
  }, [flow, stepIndex]);

  const stepTo = (index: number) => {
    const clamped = Math.max(0, Math.min(index, lastStep));
    setStepIndex(clamped);
    setPlaying(false);
  };

  return (
    <div className="space-y-4">
      <SandboxMissionBar
        sandboxId="uml-sequence-animator"
        briefEn="Run the happy checkout sequence to PAID, then inject a payment timeout to trace how the state machine fails safely."
        briefZh="先跑通正常结账时序直到订单状态抵达 PAID，再注入支付超时故障，追踪系统如何演进到 TIMEOUT → FAILED。"
        missions={[
          {
            id: 'happy-paid',
            titleEn: 'Reach PAID in normal flow',
            titleZh: '正常流程跑通至 PAID 状态',
            achieved: !timeoutMode && orderState === 'PAID',
            xp: 25,
          },
          {
            id: 'trace-timeout',
            titleEn: 'Inject timeout & reach FAILED',
            titleZh: '注入超时并追踪至 FAILED',
            achieved: timeoutMode && orderState === 'FAILED',
            xp: 35,
          },
        ]}
      />
      {/* 控制条 */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              if (stepIndex >= lastStep) {
                setStepIndex(0);
                setPlaying(true);
              } else {
                setPlaying((prev) => !prev);
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            onClick={() => stepTo(stepIndex - 1)}
            disabled={stepIndex === 0}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Step Back
          </button>
          <button
            type="button"
            onClick={() => stepTo(stepIndex + 1)}
            disabled={stepIndex >= lastStep}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Step Forward
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <button
          type="button"
          onClick={toggleTimeout}
          aria-pressed={timeoutMode}
          className={`ml-auto inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition-colors ${
            timeoutMode
              ? 'border-rose-500 bg-rose-600 text-white dark:bg-rose-500'
              : 'border-slate-200 bg-white text-slate-600 hover:border-rose-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          {timeoutMode ? <ZapOff className="h-3.5 w-3.5" /> : <Zap className="h-3.5 w-3.5" />}
          {timeoutMode ? 'Timeout armed — Reset flow' : 'Simulate Payment Timeout'}
        </button>
      </div>

      {/* SVG 时序图 */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <svg viewBox="0 0 640 320" className="h-auto w-full" role="img" aria-label="UML sequence diagram of the payment flow">
          {/* 生命线 */}
          {LIFELINES.map((name, i) => (
            <g key={name}>
              <rect
                x={LIFELINE_X[i] - 62}
                y={HEADER_Y}
                width={124}
                height={28}
                rx={4}
                className={
                  current && (current.from === i || current.to === i)
                    ? 'fill-indigo-600 stroke-indigo-700 dark:fill-indigo-500'
                    : 'fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600'
                }
              />
              <text
                x={LIFELINE_X[i]}
                y={HEADER_Y + 18}
                textAnchor="middle"
                className={`text-[12px] font-bold ${
                  current && (current.from === i || current.to === i)
                    ? 'fill-white'
                    : 'fill-slate-700 dark:fill-slate-200'
                }`}
              >
                {lang === 'zh' ? LIFELINES_ZH[i] : name}
              </text>
              <line
                x1={LIFELINE_X[i]}
                y1={HEADER_Y + 28}
                x2={LIFELINE_X[i]}
                y2={306}
                className="stroke-slate-300 dark:stroke-slate-600"
                strokeDasharray="4 4"
              />
            </g>
          ))}

          {/* 激活条 */}
          {activationSpans.map((spans, lifeline) =>
            spans.map((span, j) => (
              <ActivationBar
                key={`${lifeline}-${j}`}
                x={LIFELINE_X[lifeline]}
                fromY={span.fromY}
                toY={span.toY}
              />
            )),
          )}

          {/* 消息箭头 */}
          {flow.map((msg, i) => {
            const isPast = i < stepIndex;
            const isCurrent = i === stepIndex;
            if (!isPast && !isCurrent) return null;
            const y = FIRST_MSG_Y + i * STEP_GAP;
            const x1 = LIFELINE_X[msg.from];
            const x2 = LIFELINE_X[msg.to];
            const { stroke, fill } = messageColor(msg, isCurrent);
            const mid = (x1 + x2) / 2;
            const leftward = x2 < x1;
            return (
              <g key={`${timeoutMode ? 't' : 'n'}-${i}`} opacity={isCurrent ? 1 : 0.55}>
                <line
                  x1={x1}
                  y1={y}
                  x2={x2}
                  y2={y}
                  stroke={stroke}
                  strokeWidth={isCurrent ? 2.5 : 1.5}
                  strokeDasharray={msg.dashed || msg.error ? '6 4' : undefined}
                />
                <polygon
                  points={
                    leftward
                      ? `${x2},${y} ${x2 + 9},${y - 4} ${x2 + 9},${y + 4}`
                      : `${x2},${y} ${x2 - 9},${y - 4} ${x2 - 9},${y + 4}`
                  }
                  fill={fill}
                />
                <circle cx={x1} cy={y} r={3} fill={fill} />
                <text
                  x={mid}
                  y={y - 6}
                  textAnchor="middle"
                  className={`text-[11px] font-semibold ${
                    isCurrent
                      ? msg.error
                        ? 'fill-rose-600 dark:fill-rose-400'
                        : 'fill-indigo-700 dark:fill-indigo-300'
                      : 'fill-slate-500 dark:fill-slate-400'
                  }`}
                >
                  {msg.label}
                </text>
              </g>
            );
          })}

          {/* 当前步骤指示 */}
          <text x={16} y={302} className="fill-slate-400 text-[10px] font-medium">
            {`Step ${stepIndex + 1} / ${flow.length}${timeoutMode ? ' · timeout branch' : ''}`}
          </text>
        </svg>
      </div>

      {/* 订单状态机 */}
      <motion.div
        key={`${stateKey}-${orderState}`}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
        role="status"
      >
        <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
          Order state
        </span>
        <span className={`rounded-full px-3 py-1 text-xs font-extrabold tracking-wide ${STATE_STYLES[orderState]}`}>
          {orderState}
        </span>
        <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
          {timeoutMode ? 'IDLE → PENDING → AUTHORIZED → TIMEOUT → FAILED' : 'IDLE → PENDING → AUTHORIZED → PAID'}
        </span>
      </motion.div>
    </div>
  );
}
