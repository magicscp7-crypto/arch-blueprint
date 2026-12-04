import {
  Bomb,
  CheckCircle2,
  ClipboardList,
  Flame,
  Radio,
  RotateCcw,
  Send,
  Sliders,
  Target,
  WifiOff,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../../../hooks/useLanguage';
import { useProgress } from '../../../hooks/useProgress';
import { playPop } from '../../../utils/sound';
import {
  FOUR_PLUS_ONE_TICKETS,
  UML_DYNAMIC_CHALLENGES,
  type StageExperimentState,
} from './types';

interface StageExperimentBarProps {
  stepId: string;
  beatIndex: number;
  onSelectBeat: (idx: number) => void;
  exp: StageExperimentState;
  setExp: React.Dispatch<React.SetStateAction<StageExperimentState>>;
}

/**
 * 概念舞台「可玩化微实验控制台」：
 * 嵌入 BlueprintStage 画布下方，将静态等轴测蓝图升级为可动手触发、即时反馈、可赚取 XP 的实验场。
 */
export default function StageExperimentBar({
  stepId,
  beatIndex,
  onSelectBeat,
  exp,
  setExp,
}: StageExperimentBarProps) {
  const { lang } = useLanguage();
  const { progress, completeMission } = useProgress();

  const isDone = (expKey: string) =>
    (progress.completedMissions[`exp:${expKey}`] ?? []).includes('complete');

  // 1. Module 1: Blast Radius Chaos Lab (m1-why-important)
  if (stepId === 'm1-why-important') {
    const modular = beatIndex === 1;
    const completed = isDone('m1-why-important');
    const affectedCount = exp.blastNodeIdx === null ? 0 : modular ? 1 : 6;
    const estCost = exp.blastNodeIdx === null ? '$0' : modular ? '$18k' : '$120k';

    return (
      <div className="border-t border-sky-500/25 bg-sky-500/[0.04] px-3.5 py-2.5 dark:bg-sky-500/[0.07]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              <Bomb className="h-3 w-3" />
              {lang === 'zh' ? '互动实验 · 变更爆炸模拟器' : 'LAB · BLAST RADIUS SIM'}
            </span>
            {completed && (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3 w-3" />
                +30 XP
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                playPop();
                onSelectBeat(0);
              }}
              className={`rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors ${
                !modular
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'border border-bp-border bg-bp-surface text-bp-muted hover:text-bp-ink'
              }`}
            >
              {lang === 'zh' ? '紧耦合泥球' : 'Tangled'}
            </button>
            <button
              type="button"
              onClick={() => {
                playPop();
                onSelectBeat(1);
              }}
              className={`rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors ${
                modular
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'border border-bp-border bg-bp-surface text-bp-muted hover:text-bp-ink'
              }`}
            >
              {lang === 'zh' ? '模块化边界' : 'Modular'}
            </button>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <p className="text-bp-muted">
            {lang === 'zh'
              ? '👆 直接点击上方舞台中任意一个业务模块，向它投掷「需求变更炸弹」！对比两种架构的波及范围。'
              : '👆 Click any module box on the stage above to inject a Requirement Change and compare the blast radius!'}
          </p>
          <div className="flex items-center gap-3 font-mono text-[11px] font-bold">
            <span className={affectedCount > 1 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}>
              {lang === 'zh' ? `波及: ${affectedCount}/6` : `Affected: ${affectedCount}/6`}
            </span>
            <span className="text-bp-subtle">|</span>
            <span className={affectedCount > 1 ? 'text-rose-600 dark:text-rose-400' : 'text-sky-600 dark:text-sky-400'}>
              {lang === 'zh' ? `返工成本: ${estCost}` : `Rework: ${estCost}`}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // 2. Module 1: 4+1 View Ticket Dispatch Challenge (m1-four-plus-one)
  if (stepId === 'm1-four-plus-one') {
    const completed = isDone('m1-four-plus-one');
    const ticket = FOUR_PLUS_ONE_TICKETS[exp.dispatchIndex];

    return (
      <div className="border-t border-sky-500/25 bg-sky-500/[0.04] px-3.5 py-2.5 dark:bg-sky-500/[0.07]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
              <ClipboardList className="h-3 w-3" />
              {lang === 'zh' ? '互动挑战 · 4+1 工单派发' : 'CHALLENGE · 4+1 VIEW DISPATCH'}
            </span>
            {completed && (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3 w-3" />
                +30 XP
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              playPop();
              setExp((prev) => ({
                ...prev,
                dispatchActive: !prev.dispatchActive,
                dispatchIndex: 0,
                dispatchFeedback: 'idle',
                dispatchDone: false,
              }));
            }}
            className={`rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors ${
              exp.dispatchActive
                ? 'border border-bp-border bg-bp-surface text-bp-muted hover:text-bp-ink'
                : 'bg-sky-600 text-white shadow-sm hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950'
            }`}
          >
            {exp.dispatchActive
              ? lang === 'zh'
                ? '退出派单'
                : 'Exit Challenge'
              : lang === 'zh'
                ? '开始派单挑战 (+30 XP)'
                : 'Start Dispatch (+30 XP)'}
          </button>
        </div>

        {exp.dispatchActive && !exp.dispatchDone && ticket && (
          <div className="mt-2 rounded-lg border border-sky-500/35 bg-bp-surface p-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold uppercase text-amber-600 dark:text-amber-400">
                {lang === 'zh'
                  ? `工单 ${exp.dispatchIndex + 1}/${FOUR_PLUS_ONE_TICKETS.length} · 来自：${ticket.roleZh}`
                  : `TICKET ${exp.dispatchIndex + 1}/${FOUR_PLUS_ONE_TICKETS.length} · FROM: ${ticket.roleEn}`}
              </span>
              {exp.dispatchFeedback === 'wrong' && (
                <span className="font-mono text-[10px] font-bold text-rose-600 dark:text-rose-400">
                  {lang === 'zh' ? '不对哦，再点舞台上另一个视图！' : 'Not that view — try another box!'}
                </span>
              )}
              {exp.dispatchFeedback === 'correct' && (
                <span className="font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                  {lang === 'zh' ? '派单精准 ✓' : 'Dispatched ✓'}
                </span>
              )}
            </div>
            <p className="mt-1 text-xs font-semibold text-bp-ink">
              {lang === 'zh' ? ticket.promptZh : ticket.promptEn}
            </p>
            <p className="mt-0.5 text-[11px] text-bp-subtle">
              {lang === 'zh' ? '👆 请直接点击上方蓝图中的对应等轴测视图方块' : '👆 Click the matching isometric view box on the stage above'}
            </p>
          </div>
        )}

        {exp.dispatchActive && exp.dispatchDone && (
          <div className="mt-2 flex items-center justify-between rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
            <span>
              {lang === 'zh' ? '🎉 全部 4 张干系人工单派发成功！' : '🎉 All 4 stakeholder tickets dispatched!'}
            </span>
            <button
              type="button"
              onClick={() =>
                setExp((prev) => ({
                  ...prev,
                  dispatchIndex: 0,
                  dispatchDone: false,
                  dispatchFeedback: 'idle',
                }))
              }
              className="inline-flex items-center gap-1 rounded border border-emerald-500/40 px-2 py-0.5 text-[11px] hover:bg-emerald-500/15"
            >
              <RotateCcw className="h-3 w-3" />
              {lang === 'zh' ? '重玩' : 'Replay'}
            </button>
          </div>
        )}
      </div>
    );
  }

  // 3. Module 2: Packet Launcher & Cable-Cut Fault Lab (m2-data-event-repo)
  if (stepId === 'm2-data-event-repo') {
    const completed = isDone('m2-data-event-repo');
    const styleKey: 'pipe' | 'event' | 'repo' = beatIndex === 0 ? 'pipe' : beatIndex === 1 ? 'event' : 'repo';

    const handleCutToggle = () => {
      playPop();
      const nextKilled = !exp.killedNode;
      setExp((prev) => {
        const nextTested: ('pipe' | 'event')[] =
          nextKilled && (styleKey === 'pipe' || styleKey === 'event') && !prev.m2TestedStyles.includes(styleKey)
            ? [...prev.m2TestedStyles, styleKey]
            : prev.m2TestedStyles;
        if (nextTested.includes('pipe') && nextTested.includes('event')) {
          queueMicrotask(() => {
            completeMission(
              'exp:m2-data-event-repo',
              'complete',
              30,
              lang === 'zh' ? '完成 C&C 容错对比实验' : 'C&C Fault Lab Complete',
            );
          });
        }
        return { ...prev, killedNode: nextKilled, m2TestedStyles: nextTested };
      });
    };

    return (
      <div className="border-t border-sky-500/25 bg-sky-500/[0.04] px-3.5 py-2.5 dark:bg-sky-500/[0.07]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              <Zap className="h-3 w-3" />
              {lang === 'zh' ? '互动实验 · 流量发射与断线容错' : 'LAB · PACKET & FAULT INJECTOR'}
            </span>
            {completed && (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3 w-3" />
                +30 XP
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                playPop();
                setExp((prev) => ({ ...prev, packetPulse: prev.packetPulse + 1 }));
              }}
              className="inline-flex items-center gap-1 rounded-md bg-sky-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
            >
              <Send className="h-3 w-3" />
              {lang === 'zh' ? '发射数据包' : 'Fire Packet'}
            </button>

            <button
              type="button"
              onClick={handleCutToggle}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors ${
                exp.killedNode
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'border border-rose-500/40 bg-rose-500/10 text-rose-700 hover:bg-rose-500/20 dark:text-rose-300'
              }`}
            >
              <WifiOff className="h-3 w-3" />
              {exp.killedNode
                ? lang === 'zh'
                  ? '恢复节点连接'
                  : 'Restore Node'
                : lang === 'zh'
                  ? '拔掉节点网线'
                  : 'Kill a Node'}
            </button>
          </div>
        </div>
        <p className="mt-1.5 text-[11px] text-bp-muted">
          {exp.killedNode
            ? styleKey === 'pipe'
              ? lang === 'zh'
                ? '⚠️ Pipe-and-Filter 流水线中 Filter 2 宕机，下游 Classify 彻底断流！请切换到第 2 拍「Event-Based」再拔网线对比！'
                : '⚠️ Filter 2 died in Pipe-and-Filter — downstream Classify is starved! Switch to Lens 2 (Event-Based) and compare!'
              : styleKey === 'event'
                ? lang === 'zh'
                  ? '✅ Event-Based 中 Email 订阅者宕机，但 Billing 和 Analytics 订阅者依然正常收到事件（空间/故障解耦）！'
                  : '✅ Email Sub died, yet Billing & Analytics still receive events via the Event Bus (fault decoupling)!'
                : lang === 'zh'
                  ? '⚠️ Shared-Data 中心库宕机时，所有读写客户端全部受阻（单点故障风险）！'
                  : '⚠️ Central Repository failure stalls all reading/writing clients (Single Point of Failure)!'
            : lang === 'zh'
              ? '试着在「Pipe-and-Filter」和「Event-Based」两种视角下分别点击“拔掉节点网线”，体验解耦差异 (+30 XP)。'
              : 'Try killing a node in both Pipe-and-Filter (Lens 1) and Event-Based (Lens 2) to earn +30 XP!'}
        </p>
      </div>
    );
  }

  // 4. Module 3: Distributed Chaos Lab (m3-distributed-issues)
  if (stepId === 'm3-distributed-issues') {
    const completed = isDone('m3-distributed-issues');
    const toggleChaos = (field: 'distLatency' | 'distPartition') => {
      playPop();
      if (beatIndex !== 0) onSelectBeat(0);
      setExp((prev) => {
        const next = { ...prev, [field]: !prev[field] };
        if (next.distLatency && next.distPartition) {
          queueMicrotask(() => {
            completeMission(
              'exp:m3-distributed-issues',
              'complete',
              30,
              lang === 'zh' ? '完成分布式混沌实验' : 'Distributed Chaos Lab Complete',
            );
          });
        }
        return next;
      });
    };

    return (
      <div className="border-t border-sky-500/25 bg-sky-500/[0.04] px-3.5 py-2.5 dark:bg-sky-500/[0.07]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              <Radio className="h-3 w-3" />
              {lang === 'zh' ? '互动实验 · 分布式混沌开关' : 'LAB · DISTRIBUTED CHAOS'}
            </span>
            {completed && (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3 w-3" />
                +30 XP
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => toggleChaos('distLatency')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors ${
                exp.distLatency
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'border border-bp-border bg-bp-surface text-bp-muted hover:text-bp-ink'
              }`}
            >
              <Flame className="h-3 w-3" />
              {lang === 'zh' ? '注入 300ms 延迟' : 'Inject 300ms Latency'}
            </button>
            <button
              type="button"
              onClick={() => toggleChaos('distPartition')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors ${
                exp.distPartition
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'border border-bp-border bg-bp-surface text-bp-muted hover:text-bp-ink'
              }`}
            >
              <WifiOff className="h-3 w-3" />
              {lang === 'zh' ? '触发网络分区' : 'Network Partition'}
            </button>
          </div>
        </div>
        <p className="mt-1.5 text-[11px] text-bp-muted">
          {exp.distPartition
            ? lang === 'zh'
              ? '🚨 跨城专线中断！KL 与 Johor 分支陷入脑裂风险：必须借助 ORB 重试队列或在一致性(C)与可用性(A)间权衡。'
              : '🚨 Link severed! KL & Johor branches risk split-brain — ORB must queue retries or trade off Consistency vs Availability.'
            : exp.distLatency
              ? lang === 'zh'
                ? '⏱️ 延迟飙升至 300ms+，同步 RPC 阻塞风险上升，需设置超时熔断与异步回调。'
                : '⏱️ Latency spiked >300ms — synchronous RPC calls risk cascading timeouts without circuit breakers.'
              : lang === 'zh'
                ? '同时开启「延迟」与「网络分区」观察分布式系统的真实脆弱点 (+30 XP)。'
                : 'Toggle both Latency & Network Partition to observe real distributed failure modes (+30 XP).'}
        </p>
      </div>
    );
  }

  // 5. Module 4: ATAM Sensitivity & Trade-off Lever (m4-atam)
  if (stepId === 'm4-atam') {
    const completed = isDone('m4-atam');
    const securityScore = Math.min(100, Math.round(25 + exp.atamEncryption * 0.75));
    const perfScore = Math.max(15, Math.round(95 - exp.atamEncryption * 0.52));
    const availScore = Math.min(99, 70 + exp.atamReplicas * 6);
    const modScore = Math.max(25, 92 - (exp.atamReplicas - 1) * 14);

    const handleSlider = (field: 'atamEncryption' | 'atamReplicas', val: number) => {
      if (beatIndex !== 2) onSelectBeat(2);
      setExp((prev) => {
        const next = { ...prev, [field]: val };
        if (next.atamEncryption >= 75 && next.atamReplicas >= 4) {
          queueMicrotask(() => {
            completeMission(
              'exp:m4-atam',
              'complete',
              30,
              lang === 'zh' ? '发现 ATAM 权衡临界点' : 'ATAM Trade-off Discovered',
            );
          });
        }
        return next;
      });
    };

    return (
      <div className="border-t border-sky-500/25 bg-sky-500/[0.04] px-3.5 py-2.5 dark:bg-sky-500/[0.07]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
            <Sliders className="h-3 w-3" />
            {lang === 'zh' ? '互动实验 · ATAM 权衡天平拨杆' : 'LAB · ATAM TRADE-OFF LEVERS'}
          </span>
          {completed ? (
            <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-3 w-3" />
              +30 XP
            </span>
          ) : (
            <span className="font-mono text-[10px] text-bp-subtle">
              {lang === 'zh' ? '拉高加密(≥75%)与副本(≥4)触发权衡点' : 'Push Encryption ≥75% & Replicas ≥4 (+30 XP)'}
            </span>
          )}
        </div>

        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          <label className="block rounded-lg border border-bp-border bg-bp-surface px-2.5 py-2">
            <div className="flex items-center justify-between text-[11px] font-bold text-bp-ink">
              <span>{lang === 'zh' ? '🔐 端到端加密强度' : '🔐 Encryption Level'}</span>
              <span className="font-mono text-sky-600 dark:text-sky-400">{exp.atamEncryption}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={exp.atamEncryption}
              onChange={(e) => handleSlider('atamEncryption', Number(e.target.value))}
              className="mt-1 w-full accent-sky-600"
            />
            <div className="flex justify-between font-mono text-[10px]">
              <span className="text-emerald-600 dark:text-emerald-400">Sec {securityScore}</span>
              <span className={perfScore < 55 ? 'font-bold text-rose-600 dark:text-rose-400' : 'text-bp-muted'}>
                Perf {perfScore} {perfScore < 55 ? '↓' : ''}
              </span>
            </div>
          </label>

          <label className="block rounded-lg border border-bp-border bg-bp-surface px-2.5 py-2">
            <div className="flex items-center justify-between text-[11px] font-bold text-bp-ink">
              <span>{lang === 'zh' ? '🛰️ 异地冗余副本数' : '🛰️ Replica Count'}</span>
              <span className="font-mono text-amber-600 dark:text-amber-400">{exp.atamReplicas}x</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={exp.atamReplicas}
              onChange={(e) => handleSlider('atamReplicas', Number(e.target.value))}
              className="mt-1 w-full accent-amber-500"
            />
            <div className="flex justify-between font-mono text-[10px]">
              <span className="text-emerald-600 dark:text-emerald-400">Avail {availScore}%</span>
              <span className={modScore < 55 ? 'font-bold text-rose-600 dark:text-rose-400' : 'text-bp-muted'}>
                Mod {modScore} {modScore < 55 ? '↓' : ''}
              </span>
            </div>
          </label>
        </div>
      </div>
    );
  }

  // 6. Module 5: UML Behavioral Diagram Matcher (m5-dynamic-notations)
  if (stepId === 'm5-dynamic-notations') {
    const completed = isDone('m5-dynamic-notations');
    const item = UML_DYNAMIC_CHALLENGES[exp.umlChallengeIndex];

    return (
      <div className="border-t border-sky-500/25 bg-sky-500/[0.04] px-3.5 py-2.5 dark:bg-sky-500/[0.07]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
              <Target className="h-3 w-3" />
              {lang === 'zh' ? '互动挑战 · UML 动态图选型实战' : 'CHALLENGE · UML DIAGRAM PICKER'}
            </span>
            {completed && (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3 w-3" />
                +30 XP
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              playPop();
              if (beatIndex === 2) onSelectBeat(0);
              setExp((prev) => ({
                ...prev,
                umlChallengeActive: !prev.umlChallengeActive,
                umlChallengeIndex: 0,
                umlChallengeFeedback: 'idle',
                umlChallengeDone: false,
              }));
            }}
            className={`rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors ${
              exp.umlChallengeActive
                ? 'border border-bp-border bg-bp-surface text-bp-muted hover:text-bp-ink'
                : 'bg-sky-600 text-white shadow-sm hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950'
            }`}
          >
            {exp.umlChallengeActive
              ? lang === 'zh'
                ? '退出实战'
                : 'Exit Challenge'
              : lang === 'zh'
                ? '开始选型实战 (+30 XP)'
                : 'Start Picker (+30 XP)'}
          </button>
        </div>

        {exp.umlChallengeActive && !exp.umlChallengeDone && item && (
          <div className="mt-2 rounded-lg border border-sky-500/35 bg-bp-surface p-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold uppercase text-sky-600 dark:text-sky-400">
                {lang === 'zh'
                  ? `建模需求 ${exp.umlChallengeIndex + 1}/${UML_DYNAMIC_CHALLENGES.length}`
                  : `SCENARIO ${exp.umlChallengeIndex + 1}/${UML_DYNAMIC_CHALLENGES.length}`}
              </span>
              {exp.umlChallengeFeedback === 'wrong' && (
                <span className="font-mono text-[10px] font-bold text-rose-600 dark:text-rose-400">
                  {lang === 'zh' ? '不是这张图，再试试！' : 'Not that diagram — try again!'}
                </span>
              )}
              {exp.umlChallengeFeedback === 'correct' && (
                <span className="font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                  {lang === 'zh' ? '选型正确 ✓' : 'Spot on ✓'}
                </span>
              )}
            </div>
            <p className="mt-1 text-xs font-semibold text-bp-ink">
              {lang === 'zh' ? item.promptZh : item.promptEn}
            </p>
            <p className="mt-0.5 text-[11px] text-bp-subtle">
              {lang === 'zh' ? '👆 请直接点击上方蓝图中的对应 UML 图表卡片' : '👆 Click the matching UML diagram card on the stage above'}
            </p>
          </div>
        )}

        {exp.umlChallengeActive && exp.umlChallengeDone && (
          <div className="mt-2 flex items-center justify-between rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
            <span>
              {lang === 'zh' ? '🎉 全部 4 类 UML 行为图选型满分通关！' : '🎉 All 4 behavioral UML diagrams matched!'}
            </span>
            <button
              type="button"
              onClick={() =>
                setExp((prev) => ({
                  ...prev,
                  umlChallengeIndex: 0,
                  umlChallengeDone: false,
                  umlChallengeFeedback: 'idle',
                }))
              }
              className="inline-flex items-center gap-1 rounded border border-emerald-500/40 px-2 py-0.5 text-[11px] hover:bg-emerald-500/15"
            >
              <RotateCcw className="h-3 w-3" />
              {lang === 'zh' ? '重玩' : 'Replay'}
            </button>
          </div>
        )}
      </div>
    );
  }

  return null;
}
