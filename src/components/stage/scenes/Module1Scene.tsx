import { motion } from 'framer-motion';
import { IsoBox, IsoFlowLine } from '../IsoPrimitives';
import type { StageExperimentState } from '../experiments/types';

interface Module1SceneProps {
  stepId: string;
  beatIndex: number;
  onSelectBeat: (idx: number) => void;
  quizSelectedId?: string | null;
  experiment?: StageExperimentState;
  onExperimentAction?: (action: string, payload?: number) => void;
}

/** Module 1 持久化 2.5D 等轴测蓝图导演（覆盖全部 8 步，含可点击等轴测建筑块与互动微实验） */
export default function Module1Scene({
  stepId,
  beatIndex,
  onSelectBeat,
  quizSelectedId,
  experiment,
  onExperimentAction,
}: Module1SceneProps) {
  // Step 1: What Is Software Architecture?
  if (stepId === 'm1-what-is-architecture') {
    const isInterfaceXray = beatIndex === 1;
    const isIntentional = beatIndex === 2;
    return (
      <g>
        <IsoBox
          cx={360}
          cy={76}
          rx={155}
          ry={32}
          depth={16}
          tone="amber"
          active={beatIndex === 0}
          dimmed={isInterfaceXray}
          label="1. Requirements"
          sublabel="Goals & Constraints"
          onClick={() => onSelectBeat(0)}
        />
        <IsoBox
          cx={360}
          cy={178}
          rx={185}
          ry={38}
          depth={22}
          tone="primary"
          active={beatIndex === 0 || isInterfaceXray || isIntentional}
          badge={isInterfaceXray ? 'PUBLIC API' : 'CORE SA'}
          label="2. Software Architecture"
          sublabel={isInterfaceXray ? 'Public Interfaces Only' : 'Structures · Relations'}
          onClick={() => onSelectBeat(1)}
        />
        <IsoBox
          cx={360}
          cy={274}
          rx={165}
          ry={34}
          depth={16}
          tone={isInterfaceXray ? 'neutral' : 'emerald'}
          dimmed={isInterfaceXray}
          active={isIntentional}
          label="3. Detailed Blueprints"
          sublabel={isInterfaceXray ? 'Hidden Implementation' : 'Algorithms · Classes'}
          onClick={() => onSelectBeat(2)}
        />
        <IsoBox
          cx={360}
          cy={364}
          rx={155}
          ry={32}
          depth={16}
          tone="neutral"
          dimmed={isInterfaceXray}
          label="4. Runtime Deployment"
          sublabel="Occupancy · Evolution"
          onClick={() => onSelectBeat(2)}
        />
        <IsoFlowLine x1={585} y1={85} x2={585} y2={358} tone="primary" label="Refinement" />
      </g>
    );
  }

  // Step 2: Three Categories of Structures & Views (+ Quiz 1 verification)
  if (stepId === 'm1-structures-and-views' || stepId === 'm1-quiz-structures') {
    const isQuiz = stepId === 'm1-quiz-structures';
    const activeIdx = isQuiz
      ? quizSelectedId === 'a'
        ? 0
        : quizSelectedId === 'b'
          ? 1
          : quizSelectedId === 'c' || quizSelectedId === 'd'
            ? 2
            : -1
      : beatIndex;

    return (
      <g>
        <IsoBox
          cx={175}
          cy={245}
          rx={100}
          ry={46}
          depth={28}
          tone="primary"
          active={activeIdx === 0 || activeIdx === 3}
          dimmed={activeIdx >= 0 && activeIdx !== 0 && activeIdx !== 3}
          badge="STATIC"
          label="Module"
          sublabel="Packages · Classes"
          onClick={() => !isQuiz && onSelectBeat(0)}
        />
        <IsoBox
          cx={380}
          cy={185}
          rx={110}
          ry={50}
          depth={30}
          tone="emerald"
          active={activeIdx === 1 || activeIdx === 3}
          dimmed={activeIdx >= 0 && activeIdx !== 1 && activeIdx !== 3}
          badge="RUNTIME"
          label="Component & Connector"
          sublabel="Parallel · Data Flow"
          onClick={() => !isQuiz && onSelectBeat(1)}
        />
        <IsoBox
          cx={585}
          cy={245}
          rx={100}
          ry={46}
          depth={28}
          tone="amber"
          active={activeIdx === 2 || activeIdx === 3}
          dimmed={activeIdx >= 0 && activeIdx !== 2 && activeIdx !== 3}
          badge="NON-SW"
          label="Allocation"
          sublabel="HW · Files · Teams"
          onClick={() => !isQuiz && onSelectBeat(2)}
        />

        {beatIndex === 3 && !isQuiz && (
          <g>
            <IsoBox
              cx={380}
              cy={345}
              rx={160}
              ry={34}
              depth={16}
              tone="primary"
              active
              badge="VIEW = LENS"
              label="Stakeholder Views"
              sublabel="Documented representations of real structures"
              onClick={() => onSelectBeat(3)}
            />
            <IsoFlowLine x1={270} y1={325} x2={205} y2={285} tone="primary" dashed />
            <IsoFlowLine x1={380} y1={308} x2={380} y2={245} tone="emerald" dashed />
            <IsoFlowLine x1={490} y1={325} x2={555} y2={285} tone="amber" dashed />
          </g>
        )}

        {isQuiz && quizSelectedId === 'b' && (
          <IsoFlowLine x1={290} y1={175} x2={470} y2={175} tone="emerald" label="Runtime Parallel Flow ✓" />
        )}
      </g>
    );
  }

  // Step 3: Why Is Architecture Important? (Interactive Blast Radius Chaos Lab)
  if (stepId === 'm1-why-important') {
    const modular = beatIndex === 1;
    const nodes = [
      { cx: 230, cy: 145, label: 'Auth' },
      { cx: 380, cy: 115, label: 'Billing' },
      { cx: 530, cy: 145, label: 'Orders' },
      { cx: 230, cy: 295, label: 'UI Web' },
      { cx: 380, cy: 330, label: 'Notify' },
      { cx: 530, cy: 295, label: 'DB Core' },
    ];
    const targetIdx = experiment?.blastNodeIdx ?? 1;
    const targetNode = nodes[targetIdx] ?? nodes[1];
    const hasDetonated = experiment?.blastNodeIdx !== null && experiment?.blastNodeIdx !== undefined;

    return (
      <g>
        {!modular ? (
          <g>
            {/* Tangled web of red ripple lines */}
            <IsoFlowLine x1={230} y1={145} x2={380} y2={115} tone="rose" />
            <IsoFlowLine x1={380} y1={115} x2={530} y2={145} tone="rose" />
            <IsoFlowLine x1={230} y1={145} x2={530} y2={295} tone="rose" dashed />
            <IsoFlowLine x1={530} y1={145} x2={230} y2={295} tone="rose" dashed />
            <IsoFlowLine x1={230} y1={295} x2={380} y2={330} tone="rose" />
            <IsoFlowLine x1={380} y1={330} x2={530} y2={295} tone="rose" />
            {/* Shockwave expanding ring on detonation */}
            {hasDetonated && (
              <motion.circle
                key={`shock-${targetIdx}`}
                cx={targetNode.cx}
                cy={targetNode.cy}
                fill="rgba(225,29,72,0.12)"
                stroke="#e11d48"
                strokeWidth="2.5"
                initial={{ r: 22, opacity: 0.95 }}
                animate={{ r: 215, opacity: 0 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
              />
            )}
          </g>
        ) : (
          <g>
            {/* Clean boundary shield around clicked target */}
            <motion.ellipse
              key={`shield-${targetIdx}`}
              cx={targetNode.cx}
              cy={targetNode.cy + 10}
              rx={95}
              ry={46}
              fill="rgba(5,150,105,0.10)"
              stroke="#059669"
              strokeWidth="2"
              strokeDasharray="6 4"
              initial={{ scale: 0.82, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            />
            <IsoFlowLine x1={380} y1={160} x2={380} y2={295} tone="primary" dashed label="Clean Interface" />
          </g>
        )}

        {nodes.map((n, i) => {
          const isChanged = i === targetIdx;
          return (
            <IsoBox
              key={n.label}
              cx={n.cx}
              cy={n.cy}
              rx={66}
              ry={26}
              depth={16}
              tone={!modular ? 'rose' : isChanged ? 'amber' : 'emerald'}
              active={!modular || isChanged}
              dimmed={modular && !isChanged}
              badge={
                isChanged
                  ? hasDetonated
                    ? '💣 CHANGED'
                    : 'CHANGE'
                  : !modular
                    ? 'RIPPLE!'
                    : hasDetonated
                      ? 'SAFE ✓'
                      : undefined
              }
              label={n.label}
              onClick={() => onExperimentAction?.('blast-node', i)}
            />
          );
        })}
      </g>
    );
  }

  // Step 4: 4+1 View Model (+ Quiz 2 verification + Dispatch Challenge)
  if (stepId === 'm1-four-plus-one' || stepId === 'm1-quiz-views') {
    const isQuiz = stepId === 'm1-quiz-views';
    const isDispatch = !isQuiz && Boolean(experiment?.dispatchActive && !experiment?.dispatchDone);
    const focus = isQuiz
      ? quizSelectedId === 'b'
        ? 4
        : -1
      : isDispatch
        ? -1
        : beatIndex;
    const handleBoxClick = (idx: number) => {
      if (isQuiz) return;
      if (isDispatch) {
        onExperimentAction?.('dispatch-pick', idx);
      } else {
        onSelectBeat(idx);
      }
    };
    return (
      <g>
        {/* Connectors from +1 center to all 4 views */}
        <IsoFlowLine x1={380} y1={225} x2={195} y2={135} tone={focus === 0 || focus === 4 ? 'primary' : 'neutral'} dashed />
        <IsoFlowLine x1={380} y1={225} x2={565} y2={135} tone={focus === 1 || focus === 4 ? 'emerald' : 'neutral'} dashed />
        <IsoFlowLine x1={380} y1={225} x2={195} y2={325} tone={focus === 2 || focus === 4 ? 'primary' : 'neutral'} dashed />
        <IsoFlowLine x1={380} y1={225} x2={565} y2={325} tone={focus === 3 || focus === 4 ? 'rose' : 'neutral'} dashed />

        <IsoBox
          cx={185}
          cy={125}
          rx={105}
          ry={38}
          depth={20}
          tone="primary"
          active={focus === 0 || isDispatch}
          dimmed={focus >= 0 && focus !== 0 && focus !== 4}
          badge="LOGICAL"
          label="Logical View"
          sublabel="Classes · Objects"
          onClick={() => handleBoxClick(0)}
        />
        <IsoBox
          cx={575}
          cy={125}
          rx={105}
          ry={38}
          depth={20}
          tone="emerald"
          active={focus === 1 || isDispatch}
          dimmed={focus >= 0 && focus !== 1 && focus !== 4}
          badge="PROCESS"
          label="Process View"
          sublabel="Concurrency · Sync"
          onClick={() => handleBoxClick(1)}
        />
        <IsoBox
          cx={185}
          cy={330}
          rx={105}
          ry={38}
          depth={20}
          tone="primary"
          active={focus === 2 || isDispatch}
          dimmed={focus >= 0 && focus !== 2 && focus !== 4}
          badge="DEV"
          label="Development View"
          sublabel="Packages · Libs"
          onClick={() => handleBoxClick(2)}
        />
        <IsoBox
          cx={575}
          cy={330}
          rx={105}
          ry={38}
          depth={20}
          tone="rose"
          active={focus === 3 || isDispatch}
          dimmed={focus >= 0 && focus !== 3 && focus !== 4}
          badge="PHYSICAL"
          label="Physical View"
          sublabel="Hardware · Nodes"
          onClick={() => handleBoxClick(3)}
        />
        <IsoBox
          cx={380}
          cy={225}
          rx={108}
          ry={42}
          depth={28}
          tone="amber"
          active={focus === 4 || isDispatch}
          dimmed={focus >= 0 && focus !== 4}
          badge="+1 GLUE"
          label="Use Case View"
          sublabel="Scenarios tie all 4"
          onClick={() => handleBoxClick(4)}
        />
      </g>
    );
  }

  // Step 6: The Six Important Module Styles
  if (stepId === 'm1-six-module-styles') {
    if (beatIndex === 0) {
      // Decomposition
      return (
        <g>
          <IsoBox cx={380} cy={105} rx={125} ry={34} depth={20} tone="primary" active badge="SYSTEM" label="MIS System" sublabel="is-part-of root" />
          <IsoFlowLine x1={315} y1={142} x2={185} y2={235} tone="primary" label="is-part-of" />
          <IsoFlowLine x1={380} y1={145} x2={380} y2={235} tone="primary" />
          <IsoFlowLine x1={445} y1={142} x2={575} y2={235} tone="primary" />
          <IsoBox cx={185} cy={275} rx={82} ry={30} depth={18} tone="emerald" active label="CRS" sublabel="Car Rental" />
          <IsoBox cx={380} cy={275} rx={82} ry={30} depth={18} tone="emerald" active label="HRS" sublabel="Hotel Rental" />
          <IsoBox cx={575} cy={275} rx={82} ry={30} depth={18} tone="emerald" active label="AMS" sublabel="Account Mgmt" />
        </g>
      );
    }
    if (beatIndex === 1) {
      // Uses
      return (
        <g>
          <IsoBox cx={200} cy={145} rx={88} ry={32} depth={20} tone="primary" active label="CheckoutUI" />
          <IsoBox cx={430} cy={145} rx={88} ry={32} depth={20} tone="emerald" active label="PricingEngine" />
          <IsoBox cx={565} cy={295} rx={88} ry={32} depth={20} tone="amber" active label="TaxRules" />
          <IsoBox cx={260} cy={295} rx={88} ry={32} depth={20} tone="primary" active label="InventoryRepo" />
          <IsoFlowLine x1={288} y1={145} x2={342} y2={145} tone="emerald" label="depends-on" />
          <IsoFlowLine x1={460} y1={182} x2={535} y2={260} tone="amber" label="depends-on" />
          <IsoFlowLine x1={220} y1={182} x2={250} y2={260} tone="primary" label="depends-on" />
        </g>
      );
    }
    if (beatIndex === 2) {
      // Generalization
      return (
        <g>
          <IsoBox cx={380} cy={110} rx={115} ry={34} depth={22} tone="amber" active badge="SUPERCLASS" label="Vehicle" sublabel="plate, rate()" />
          <IsoFlowLine x1={210} y1={265} x2={335} y2={152} tone="amber" label="is-a" />
          <IsoFlowLine x1={380} y1={265} x2={380} y2={155} tone="amber" label="is-a" />
          <IsoFlowLine x1={550} y1={265} x2={425} y2={152} tone="amber" label="is-a" />
          <IsoBox cx={185} cy={305} rx={82} ry={30} depth={18} tone="primary" active label="Sedan" sublabel="4 seats" />
          <IsoBox cx={380} cy={305} rx={82} ry={30} depth={18} tone="primary" active label="SUV" sublabel="AWD" />
          <IsoBox cx={575} cy={305} rx={82} ry={30} depth={18} tone="primary" active label="Van" sublabel="Cargo" />
        </g>
      );
    }
    if (beatIndex === 3) {
      // Layered
      return (
        <g>
          <IsoBox cx={380} cy={100} rx={140} ry={32} depth={18} tone="primary" active label="Presentation Layer" />
          <IsoBox cx={380} cy={195} rx={140} ry={32} depth={18} tone="primary" active label="Business Logic Layer" />
          <IsoBox cx={380} cy={290} rx={140} ry={32} depth={18} tone="emerald" active label="Data / Persistence Layer" />
          <IsoFlowLine x1={545} y1={115} x2={545} y2={285} tone="emerald" label="allowed-to-use ↓" />
        </g>
      );
    }
    if (beatIndex === 4) {
      // Aspects (AOP)
      return (
        <g>
          <IsoBox cx={200} cy={260} rx={82} ry={30} depth={20} tone="primary" label="OrderSvc" />
          <IsoBox cx={380} cy={260} rx={82} ry={30} depth={20} tone="primary" label="PaymentSvc" />
          <IsoBox cx={560} cy={260} rx={82} ry={30} depth={20} tone="primary" label="RentalSvc" />
          {/* Crosscutting Aspect Laser Sheet */}
          <motion.polygon
            points="100,150 660,150 610,196 150,196"
            fill="url(#bp-hatch-rose)"
            stroke="#e11d48"
            strokeWidth="2"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 0.92, y: 0 }}
          />
          <text x={380} y={177} textAnchor="middle" fill="#e11d48" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            CROSSCUTTING ASPECTS: Logging · Access Control · Transactions
          </text>
          <IsoFlowLine x1={200} y1={196} x2={200} y2={230} tone="rose" dashed />
          <IsoFlowLine x1={380} y1={196} x2={380} y2={230} tone="rose" dashed />
          <IsoFlowLine x1={560} y1={196} x2={560} y2={230} tone="rose" dashed />
        </g>
      );
    }
    // Data Model
    return (
      <g>
        <IsoBox cx={175} cy={225} rx={88} ry={34} depth={22} tone="emerald" active badge="ENTITY" label="Customer" sublabel="PK: custId" />
        <IsoBox cx={380} cy={225} rx={88} ry={34} depth={22} tone="primary" active badge="ENTITY" label="Rental" sublabel="FK: custId, carId" />
        <IsoBox cx={585} cy={225} rx={88} ry={34} depth={22} tone="amber" active badge="ENTITY" label="Car" sublabel="PK: carId" />
        <IsoFlowLine x1={263} y1={225} x2={292} y2={225} tone="emerald" label="1 : N" />
        <IsoFlowLine x1={497} y1={225} x2={468} y2={225} tone="amber" label="1 : N" />
      </g>
    );
  }

  return null;
}
