import { IsoBox, IsoFlowLine } from '../IsoPrimitives';
import type { StageExperimentState } from '../experiments/types';

interface Module4SceneProps {
  stepId: string;
  beatIndex: number;
  onSelectBeat: (idx: number) => void;
  quizSelectedId?: string | null;
  experiment?: StageExperimentState;
  onExperimentAction?: (action: string, payload?: number) => void;
}

/** Module 4 持久化 2.5D 质量属性、ATAM 效用树与人性化 HCI 对比舞台 */
export default function Module4Scene({
  stepId,
  beatIndex,
  onSelectBeat,
  quizSelectedId,
  experiment,
}: Module4SceneProps) {
  // Step 1: Quality Models
  if (stepId === 'm4-quality-attributes') {
    return (
      <g>
        <IsoBox cx={175} cy={145} rx={92} ry={34} depth={18} tone="primary" active={beatIndex === 1} label="McCall" sublabel="Rev · Ops · Trans" onClick={() => onSelectBeat(1)} />
        <IsoBox cx={585} cy={145} rx={92} ry={34} depth={18} tone="amber" active={beatIndex === 1} label="Boehm" sublabel="Extended Subset" onClick={() => onSelectBeat(1)} />
        <IsoBox cx={175} cy={305} rx={102} ry={36} depth={20} tone="emerald" active={beatIndex === 1} badge="STD" label="ISO/IEC 9126-1" sublabel="6 Characteristics" onClick={() => onSelectBeat(1)} />
        <IsoBox cx={585} cy={305} rx={102} ry={36} depth={22} tone="rose" active badge="COURSE" label="Moore Model" sublabel="3 Core Categories" onClick={() => onSelectBeat(0)} />
        <IsoBox cx={380} cy={225} rx={96} ry={38} depth={24} tone="primary" active={beatIndex === 0} badge="GOAL" label="Quality Spec" sublabel="Attribute → Req" onClick={() => onSelectBeat(0)} />
        <IsoFlowLine x1={265} y1={170} x2={315} y2={200} tone="primary" dashed />
        <IsoFlowLine x1={495} y1={170} x2={445} y2={200} tone="amber" dashed />
        <IsoFlowLine x1={270} y1={285} x2={320} y2={252} tone="emerald" dashed />
        <IsoFlowLine x1={490} y1={285} x2={440} y2={252} tone="rose" />
      </g>
    );
  }

  // Step 2 & Quiz 1: Moore's 3 Categories
  if (stepId === 'm4-moore-categories' || stepId === 'm4-quiz-quality-models') {
    const isQuiz = stepId === 'm4-quiz-quality-models';
    const solved = isQuiz && quizSelectedId === 'b';
    return (
      <g>
        <IsoBox
          cx={175}
          cy={235}
          rx={98}
          ry={44}
          depth={26}
          tone="emerald"
          active={!isQuiz && beatIndex === 0}
          dimmed={isQuiz ? true : beatIndex !== 0}
          badge="RUNTIME"
          label="Observable"
          sublabel="Func · Perf · Rel · Usab"
          onClick={() => !isQuiz && onSelectBeat(0)}
        />
        <IsoBox
          cx={380}
          cy={175}
          rx={106}
          ry={46}
          depth={28}
          tone="amber"
          active={isQuiz ? solved : beatIndex === 1}
          dimmed={isQuiz ? !solved : beatIndex !== 1}
          badge={solved ? 'TESTABILITY ✓' : 'STATIC / DEV'}
          label="Not Observable"
          sublabel="Mod · Reuse · Testability"
          onClick={() => !isQuiz && onSelectBeat(1)}
        />
        <IsoBox
          cx={585}
          cy={235}
          rx={102}
          ry={44}
          depth={26}
          tone="rose"
          active={isQuiz ? solved : beatIndex === 2}
          dimmed={isQuiz ? !solved : beatIndex !== 2}
          badge={solved ? 'TRACEABILITY ✓' : 'BUILT-IN'}
          label="Intrinsic to SA"
          sublabel="Trace · Consist · Complete"
          onClick={() => !isQuiz && onSelectBeat(2)}
        />
      </g>
    );
  }

  // Step 3: Three Categories of Evaluation Techniques
  if (stepId === 'm4-evaluation-techniques') {
    if (beatIndex === 1) {
      // Static Fault-Tree visual
      return (
        <g>
          <IsoBox cx={380} cy={100} rx={125} ry={34} depth={20} tone="rose" active badge="TOP FAILURE" label="Checkout Crash" sublabel="OR Gate Root" />
          <IsoBox cx={225} cy={270} rx={98} ry={34} depth={18} tone="amber" active label="DB Pool Exhausted" sublabel="Leaf Event A" />
          <IsoBox cx={535} cy={270} rx={98} ry={34} depth={18} tone="amber" active label="Payment Timeout" sublabel="Leaf Event B" />
          <IsoFlowLine x1={255} y1={238} x2={345} y2={138} tone="rose" label="OR" />
          <IsoFlowLine x1={505} y1={238} x2={415} y2={138} tone="rose" label="OR" />
        </g>
      );
    }
    return (
      <g>
        <IsoBox cx={175} cy={235} rx={98} ry={42} depth={24} tone="primary" active={beatIndex === 0} dimmed={beatIndex !== 0} badge="STATIC A" label="Design Reviews" sublabel="Walk → Tech → Inspect" onClick={() => onSelectBeat(0)} />
        <IsoBox cx={380} cy={175} rx={98} ry={42} depth={24} tone="amber" active={beatIndex === 1} dimmed={beatIndex !== 1} badge="STATIC B" label="Static Analysis" sublabel="Fault-Tree · Cross-Check" onClick={() => onSelectBeat(1)} />
        <IsoBox cx={585} cy={235} rx={102} ry={42} depth={24} tone="emerald" active={beatIndex === 2} dimmed={beatIndex !== 2} badge="DYNAMIC C" label="Sim & Prototype" sublabel="Run Behavior Early" onClick={() => onSelectBeat(2)} />
      </g>
    );
  }

  // Step 4 & Quiz 2: ATAM (+ Live Sensitivity & Trade-off Levers)
  if (stepId === 'm4-atam' || stepId === 'm4-quiz-atam') {
    const isTradeoff = stepId === 'm4-quiz-atam' || beatIndex === 2;
    if (isTradeoff) {
      const verified = stepId !== 'm4-quiz-atam' || quizSelectedId === 'b';
      const enc = experiment?.atamEncryption ?? 35;
      const rep = experiment?.atamReplicas ?? 2;
      const secGain = Math.round(enc * 0.75);
      const perfDrop = Math.round(enc * 0.52);
      const isHotTradeoff = stepId === 'm4-atam' && (enc >= 75 || rep >= 4);
      return (
        <g>
          <IsoBox
            cx={200}
            cy={165 - Math.round((enc - 35) * 0.35)}
            rx={98}
            ry={38}
            depth={22}
            tone="emerald"
            active={verified}
            badge={`SECURITY +${secGain}`}
            label="E2E Encryption"
            sublabel={`Level ${enc}% · ${rep}x Replicas`}
          />
          <IsoBox
            cx={560}
            cy={275 + Math.round((enc - 35) * 0.35)}
            rx={104}
            ry={38}
            depth={22}
            tone={perfDrop >= 35 ? 'rose' : 'amber'}
            active={verified}
            badge={`PERF −${perfDrop}`}
            label="Effective Perf"
            sublabel={perfDrop >= 35 ? 'High Latency Penalty ↓' : 'Moderate Overhead'}
          />
          <IsoBox
            cx={380}
            cy={225}
            rx={92}
            ry={36}
            depth={20}
            tone={isHotTradeoff ? 'rose' : 'amber'}
            active={verified}
            badge={isHotTradeoff ? '🔥 TRADE-OFF!' : 'ATAM'}
            label="Tradeoff Point"
            sublabel={isHotTradeoff ? 'Critical Opposing Force' : 'Opposite Effects'}
          />
          <IsoFlowLine x1={295} y1={190} x2={315} y2={205} tone="emerald" />
          <IsoFlowLine x1={445} y1={245} x2={475} y2={260} tone="rose" />
        </g>
      );
    }
    if (beatIndex === 0) {
      // 6-part scenario pipeline
      const parts = [
        { cx: 145, cy: 145, l: '1. Source', s: '10k Users' },
        { cx: 380, cy: 145, l: '2. Stimulus', s: 'Flash Spike' },
        { cx: 615, cy: 145, l: '3. Environment', s: 'Peak Load' },
        { cx: 145, cy: 300, l: '4. Artifact', s: 'Order Svc' },
        { cx: 380, cy: 300, l: '5. Response', s: 'Process OK' },
        { cx: 615, cy: 300, l: '6. Measure', s: 'P99 < 200ms' },
      ];
      return (
        <g>
          <IsoFlowLine x1={230} y1={145} x2={295} y2={145} tone="primary" />
          <IsoFlowLine x1={465} y1={145} x2={530} y2={145} tone="primary" />
          <IsoFlowLine x1={615} y1={182} x2={145} y2={265} tone="amber" dashed />
          <IsoFlowLine x1={230} y1={300} x2={295} y2={300} tone="emerald" />
          <IsoFlowLine x1={465} y1={300} x2={530} y2={300} tone="emerald" />
          {parts.map((p, idx) => (
            <IsoBox key={p.l} cx={p.cx} cy={p.cy} rx={82} ry={30} depth={16} tone={idx >= 4 ? 'emerald' : 'primary'} active label={p.l} sublabel={p.s} />
          ))}
        </g>
      );
    }
    // Utility Tree
    return (
      <g>
        <IsoBox cx={380} cy={100} rx={110} ry={34} depth={20} tone="primary" active badge="ROOT" label="Utility Tree" sublabel="System Fitness" />
        <IsoBox cx={200} cy={235} rx={88} ry={32} depth={18} tone="emerald" active label="Performance" sublabel="(H, H) Latency" />
        <IsoBox cx={560} cy={235} rx={88} ry={32} depth={18} tone="rose" active label="Security" sublabel="(H, M) AuthZ" />
        <IsoBox cx={380} cy={340} rx={92} ry={32} depth={18} tone="amber" active label="Modifiability" sublabel="(M, H) Plug-in" />
        <IsoFlowLine x1={315} y1={134} x2={225} y2={204} tone="emerald" />
        <IsoFlowLine x1={445} y1={134} x2={535} y2={204} tone="rose" />
        <IsoFlowLine x1={380} y1={138} x2={380} y2={308} tone="amber" />
      </g>
    );
  }

  // Step 6: Humanising Interfaces
  if (stepId === 'm4-humanising') {
    return (
      <g>
        <IsoBox
          cx={210}
          cy={225}
          rx={118}
          ry={52}
          depth={22}
          tone="rose"
          dimmed
          badge="COLD UI"
          label="ERR_504_TIMEOUT"
          sublabel="No status · No repair"
        />
        <IsoBox
          cx={545}
          cy={225}
          rx={128}
          ry={56}
          depth={26}
          tone="emerald"
          active
          badge={beatIndex === 0 ? 'NIELSEN #1' : beatIndex === 1 ? 'REPAIR PATH' : 'CULTURE & CARE'}
          label={
            beatIndex === 0
              ? 'Seller Preparing Order'
              : beatIndex === 1
                ? 'Sorry! Tap to Recover'
                : 'Respectful & Inclusive'
          }
          sublabel={
            beatIndex === 0
              ? 'Live ETA · Empathetic Tone'
              : beatIndex === 1
                ? 'Refund / Contact Support'
                : 'Hall High-Context · Honorifics'
          }
        />
        <IsoFlowLine x1={330} y1={225} x2={415} y2={225} tone="emerald" label="Humanise →" />
      </g>
    );
  }

  return null;
}
