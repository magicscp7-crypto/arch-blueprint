import { CadArrow, CadNode } from '../CadPrimitives';
import type { StageExperimentState } from '../experiments/types';

interface Module5SceneProps {
  stepId: string;
  beatIndex: number;
  onSelectBeat: (idx: number) => void;
  quizSelectedId?: string | null;
  experiment?: StageExperimentState;
  onExperimentAction?: (action: string, payload?: number) => void;
}

/** Module 5 持久化 2D 正交 CAD / UML 与 DSM 方阵蓝图导演 */
export default function Module5Scene({
  stepId,
  beatIndex,
  onSelectBeat,
  quizSelectedId,
  experiment,
  onExperimentAction,
}: Module5SceneProps) {
  // Step 1: Static Notations (Class / Package / Comp+Deploy / DSM)
  if (stepId === 'm5-static-notations') {
    if (beatIndex === 0) {
      return (
        <g>
          <CadNode x={275} y={62} w={210} h={102} title="Vehicle" stereotype="<<abstract>>" lines={['# plate : String', '+ rentRate() : Money']} tone="amber" active />
          <CadNode x={95} y={248} w={185} h={100} title="Sedan" stereotype="<<class>>" lines={['- seats : Int', '+ rentRate()']} tone="primary" active />
          <CadNode x={480} y={248} w={185} h={100} title="Rental" stereotype="<<class>>" lines={['- startDate : Date', '+ getRental()']} tone="emerald" active />
          <CadArrow x1={187} y1={248} x2={340} y2={164} tone="primary" umlOpenArrow label="is-a" />
          <CadArrow x1={480} y1={298} x2={280} y2={298} tone="emerald" dashed label="depends-on" />
        </g>
      );
    }
    if (beatIndex === 1) {
      return (
        <g>
          <CadNode x={70} y={145} w={185} h={145} title="Client" stereotype="<<package>>" lines={['Customer', 'BookingUI']} tone="primary" active />
          <CadNode x={290} y={145} w={185} h={145} title="Transaction" stereotype="<<package>>" lines={['Rental', 'Payment']} tone="emerald" active />
          <CadNode x={510} y={145} w={185} h={145} title="Vehicle" stereotype="<<package>>" lines={['Car', 'Maintenance']} tone="amber" active />
          <CadArrow x1={255} y1={217} x2={290} y2={217} tone="emerald" dashed animated label="uses" />
          <CadArrow x1={475} y1={217} x2={510} y2={217} tone="amber" dashed animated label="uses" />
        </g>
      );
    }
    if (beatIndex === 2) {
      return (
        <g>
          <CadNode x={75} y={115} w={265} h={210} title="Component Diagram" stereotype="<<Development View>>" lines={['• OrderService.jar', '• PaymentSDK.lib', '• SharedDomain.pkg', 'Focus: Codebase build']} tone="primary" active />
          <CadNode x={425} y={115} w={265} h={210} title="Deployment Diagram" stereotype="<<Physical View>>" lines={['• Web Server Node (CPU)', '• Primary DB Server', '• allocated-to links', 'Focus: Hardware topology']} tone="rose" active />
          <CadArrow x1={340} y1={220} x2={425} y2={220} tone="amber" animated label="allocated-to" />
        </g>
      );
    }
    // DSM Matrix (Interactive visual)
    const labels = ['Client', 'Transaction', 'Vehicle', 'DB'];
    const cells = [
      [0, 1, 0, 0],
      [0, 0, 1, 1],
      [0, 0, 0, 1],
      [0, 0, 0, 0],
    ];
    return (
      <g>
        <text x={380} y={76} textAnchor="middle" fill="var(--bp-ink)" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          DEPENDENCY STRUCTURE MATRIX (DSM) — CRS MODULES
        </text>
        {labels.map((lbl, r) => (
          <g key={lbl}>
            <text x={200} y={142 + r * 58} textAnchor="end" fill="var(--bp-ink)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              {r + 1}. {lbl}
            </text>
            <text x={245 + r * 72} y={108} textAnchor="middle" fill="var(--bp-ink-muted)" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              {r + 1}
            </text>
            {cells[r].map((val, c) => {
              const isDiag = r === c;
              return (
                <g key={`${r}-${c}`}>
                  <rect
                    x={216 + c * 72}
                    y={118 + r * 58}
                    width={58}
                    height={46}
                    rx={6}
                    fill={
                      isDiag
                        ? 'var(--bp-surface-alt)'
                        : val
                          ? 'rgba(2,132,199,0.22)'
                          : 'var(--bp-surface)'
                    }
                    stroke={val ? '#0284c7' : 'var(--bp-border-strong)'}
                    strokeWidth={val ? 1.8 : 1}
                  />
                  <text
                    x={245 + c * 72}
                    y={146 + r * 58}
                    textAnchor="middle"
                    fill={isDiag ? 'var(--bp-ink-subtle)' : val ? '#0284c7' : 'var(--bp-ink-subtle)'}
                    fontSize="13"
                    fontWeight="800"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {isDiag ? '■' : val ? 'X' : '·'}
                  </text>
                </g>
              );
            })}
          </g>
        ))}
        <text x={380} y={388} textAnchor="middle" fill="#059669" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          Clean Layered Acyclic Dependency: all X marks stay cleanly above diagonal
        </text>
      </g>
    );
  }

  // Step 2: Dynamic Notations (+ Interactive UML Diagram Picker Challenge)
  if (stepId === 'm5-dynamic-notations') {
    const isChallenge = Boolean(experiment?.umlChallengeActive && !experiment?.umlChallengeDone);
    if (beatIndex === 2 && !isChallenge) {
      // State Machine
      return (
        <g>
          <CadNode x={55} y={145} w={118} h={72} title="IDLE" stereotype="<<state>>" tone="neutral" active />
          <CadNode x={215} y={145} w={130} h={72} title="PENDING" stereotype="<<state>>" tone="primary" active />
          <CadNode x={390} y={145} w={145} h={72} title="AUTHORIZED" stereotype="<<state>>" tone="amber" active />
          <CadNode x={580} y={145} w={122} h={72} title="PAID" stereotype="<<final>>" tone="emerald" active />
          <CadNode x={390} y={295} w={145} h={72} title="TIMEOUT" stereotype="<<exception>>" tone="rose" active />
          <CadNode x={580} y={295} w={122} h={72} title="FAILED" stereotype="<<final>>" tone="rose" active />
          <CadArrow x1={173} y1={181} x2={215} y2={181} tone="primary" animated />
          <CadArrow x1={345} y1={181} x2={390} y2={181} tone="amber" animated />
          <CadArrow x1={535} y1={181} x2={580} y2={181} tone="emerald" animated />
          <CadArrow x1={462} y1={217} x2={462} y2={295} tone="rose" dashed animated label="no reply" />
          <CadArrow x1={535} y1={331} x2={580} y2={331} tone="rose" animated />
        </g>
      );
    }
    const items = [
      { x: 75, y: 105, title: '1. Sequence Diagram', sub: 'Time-ordered lifelines + solid/dashed', tone: 'primary' as const },
      { x: 405, y: 105, title: '2. Communication', sub: 'Topology graph + 1:, 2:, 3: msgs', tone: 'emerald' as const },
      { x: 75, y: 255, title: '3. State Machine', sub: 'Single object states & events', tone: 'amber' as const },
      { x: 405, y: 255, title: '4. Activity & Process', sub: 'Concurrency · Control/Data Flow', tone: 'rose' as const },
    ];
    return (
      <g>
        {items.map((it, idx) => (
          <CadNode
            key={it.title}
            x={it.x}
            y={it.y}
            w={280}
            h={112}
            title={it.title}
            stereotype={isChallenge ? '<<click to pick>>' : '<<behavioral>>'}
            lines={[it.sub]}
            tone={it.tone}
            active={isChallenge || beatIndex === idx}
            dimmed={!isChallenge && beatIndex !== idx}
            onClick={() => {
              if (isChallenge) {
                onExperimentAction?.('uml-pick', idx);
              } else {
                onSelectBeat(idx);
              }
            }}
          />
        ))}
      </g>
    );
  }

  // Step 4: Design Strategies & Methods
  if (stepId === 'm5-strategies-methods') {
    if (beatIndex === 0) {
      return (
        <g>
          <CadNode x={270} y={60} w={220} h={68} title="MIS System" stereotype="<<top goal>>" tone="primary" active />
          <CadNode x={80} y={195} w={165} h={68} title="CRS Subsystem" stereotype="<<car rental>>" tone="emerald" active />
          <CadNode x={298} y={195} w={165} h={68} title="HRS Subsystem" stereotype="<<hotel>>" tone="emerald" active />
          <CadNode x={515} y={195} w={165} h={68} title="AMS Subsystem" stereotype="<<accounts>>" tone="emerald" active />
          <CadNode x={145} y={330} w={470} h={62} title="Client · Transaction · Vehicle Modules" stereotype="<<bottom components>>" tone="amber" active />
          <CadArrow x1={330} y1={128} x2={165} y2={195} tone="primary" animated label="Top-Down ↓" />
          <CadArrow x1={380} y1={128} x2={380} y2={195} tone="primary" animated />
          <CadArrow x1={430} y1={128} x2={595} y2={195} tone="primary" animated />
          <CadArrow x1={380} y1={330} x2={380} y2={263} tone="amber" dashed animated label="Bottom-Up ↑" />
        </g>
      );
    }
    return (
      <g>
        <CadNode x={75} y={125} w={270} h={195} title="Function-Oriented Design" stereotype="<<structured method>>" lines={['• Centers on functions', '• Data Flow Diagrams (DFD)', '• Refines into structure chart', '• Procedural decomposition']} tone="amber" active={beatIndex === 2} />
        <CadNode x={415} y={125} w={270} h={195} title="Object-Oriented Design" stereotype="<<course primary>>" lines={['• Extract domain nouns', '• Apply 6 Moore techniques', '• Encapsulate data + behavior', '• Document in static/dynamic UML']} tone="primary" active />
        <CadArrow x1={345} y1={222} x2={415} y2={222} tone="emerald" dashed label="vs." />
      </g>
    );
  }

  // Quiz 1: Map Notations to Views
  if (stepId === 'm5-quiz-notation-mapping') {
    const solved = quizSelectedId === 'a';
    return (
      <g>
        <CadNode x={75} y={95} w={230} h={74} title="1. Development View" stereotype="<<4+1>>" tone="primary" active />
        <CadNode x={75} y={195} w={230} h={74} title="2. Physical View" stereotype="<<4+1>>" tone="rose" active />
        <CadNode x={75} y={295} w={230} h={74} title="3. Process View" stereotype="<<4+1>>" tone="emerald" active />
        <CadNode x={440} y={95} w={245} h={74} title="Component / Package" stereotype="<<UML>>" tone={solved ? 'primary' : 'neutral'} active={solved} />
        <CadNode x={440} y={195} w={245} h={74} title="Deployment Diagram" stereotype="<<UML>>" tone={solved ? 'rose' : 'neutral'} active={solved} />
        <CadNode x={440} y={295} w={245} h={74} title="Control / Data Flow" stereotype="<<Chart>>" tone={solved ? 'emerald' : 'neutral'} active={solved} />
        <CadArrow x1={305} y1={132} x2={440} y2={132} tone={solved ? 'primary' : 'neutral'} animated={solved} />
        <CadArrow x1={305} y1={232} x2={440} y2={232} tone={solved ? 'rose' : 'neutral'} animated={solved} />
        <CadArrow x1={305} y1={332} x2={440} y2={332} tone={solved ? 'emerald' : 'neutral'} animated={solved} />
      </g>
    );
  }

  // Quiz 2: Read Sequence Diagram Timeout
  if (stepId === 'm5-quiz-sequence-reading') {
    const solved = quizSelectedId === 'b';
    return (
      <g>
        <CadNode x={115} y={70} w={175} h={56} title="Order Service" stereotype="<<caller>>" tone="primary" active />
        <CadNode x={470} y={70} w={175} h={56} title="Payment Service" stereotype="<<callee>>" tone="amber" active />
        <line x1={202} y1={126} x2={202} y2={355} stroke="var(--bp-border-strong)" strokeDasharray="5 4" strokeWidth="1.8" />
        <line x1={557} y1={126} x2={557} y2={355} stroke="var(--bp-border-strong)" strokeDasharray="5 4" strokeWidth="1.8" />
        <CadArrow x1={202} y1={185} x2={557} y2={185} tone="primary" animated label="capturePayment() [SOLID = sync]" />
        <CadArrow x1={557} y1={265} x2={202} y2={265} tone="rose" dashed animated={solved} label="Timeout! [DASHED = return]" />
        <CadNode
          x={195}
          y={330}
          w={370}
          h={68}
          title={solved ? 'AUTHORIZED → TIMEOUT → FAILED ✓' : 'Order State = ?'}
          stereotype="<<state machine>>"
          tone={solved ? 'rose' : 'neutral'}
          active={solved}
        />
      </g>
    );
  }

  return null;
}
