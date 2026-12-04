import { CadArrow, CadNode } from '../CadPrimitives';
import type { StageExperimentState } from '../experiments/types';

interface Module3SceneProps {
  stepId: string;
  beatIndex: number;
  onSelectBeat: (idx: number) => void;
  quizSelectedId?: string | null;
  experiment?: StageExperimentState;
  onExperimentAction?: (action: string, payload?: number) => void;
}

/** Module 3 持久化 2D 正交 CAD / UML 工程蓝图导演（严格保留考试规范符号） */
export default function Module3Scene({
  stepId,
  beatIndex,
  onSelectBeat,
  quizSelectedId,
  experiment,
}: Module3SceneProps) {
  // Step 1: Design Fundamentals & Process
  if (stepId === 'm3-design-fundamentals') {
    if (beatIndex === 0) {
      return (
        <g>
          <CadNode x={85} y={100} w={230} h={82} title="1. Set Goals & Constraints" stereotype="<<step 1>>" lines={['Business & NFR limits']} tone="primary" active onClick={() => onSelectBeat(0)} />
          <CadNode x={445} y={100} w={230} h={82} title="2. Identify Problems" stereotype="<<step 2>>" lines={['Core architectural risks']} tone="amber" active />
          <CadNode x={445} y={270} w={230} h={82} title="3. Find Alternatives" stereotype="<<step 3>>" lines={['Styles, patterns, COTS']} tone="emerald" active />
          <CadNode x={85} y={270} w={230} h={82} title="4. Evaluate & Revise" stereotype="<<step 4>>" lines={['Iterative refinement loop']} tone="primary" active onClick={() => onSelectBeat(1)} />
          <CadArrow x1={315} y1={141} x2={445} y2={141} tone="primary" animated />
          <CadArrow x1={560} y1={182} x2={560} y2={270} tone="amber" animated />
          <CadArrow x1={445} y1={311} x2={315} y2={311} tone="emerald" animated />
          <CadArrow x1={200} y1={270} x2={200} y2={182} tone="primary" dashed animated label="new info" />
        </g>
      );
    }
    return (
      <g>
        <CadNode x={70} y={95} w={270} h={245} title="Architectural Design (High)" stereotype="<<early SDLC>>" lines={['• Subsystems & Packages', '• Platform & Database', '• COTS selection', '• Protects NFRs:', '  Perf / Rel / Security']} tone="primary" active />
        <CadNode x={430} y={95} w={260} h={245} title="Detailed Design (Low)" stereotype="<<component level>>" lines={['• Concrete Classes', '• Attributes & Types', '• Method Signatures', '• Internal Algorithms', '• Unit Verification']} tone="emerald" active />
        <CadArrow x1={340} y1={215} x2={430} y2={215} tone="amber" animated label="refines" />
      </g>
    );
  }

  // Step 2: Six Fundamental Design Techniques (Moore 2006)
  if (stepId === 'm3-six-techniques') {
    if (beatIndex === 5) {
      // SCP Primitiveness filter visual
      return (
        <g>
          <CadNode x={70} y={100} w={265} h={245} title="Raw Rental Table" stereotype="<<before SCP>>" lines={['+ rentalId : UUID', '+ dateOfBirth : Date', '+ rentRate : Decimal', '+ durationDays : Int', '✗ age : Int (DERIVED!)', '✗ totalPay : Dec (DERIVED!)']} tone="rose" active />
          <CadNode x={445} y={120} w={245} h={200} title="Primitive Rental" stereotype="<<after SCP ✓>>" lines={['+ rentalId : UUID', '+ dateOfBirth : Date', '+ rentRate : Decimal', '+ durationDays : Int']} tone="emerald" active />
          <CadArrow x1={335} y1={220} x2={445} y2={220} tone="emerald" animated label="Prune Derived" />
        </g>
      );
    }
    if (beatIndex === 4) {
      // 3-Level Separation
      return (
        <g>
          <CadNode x={180} y={65} w={400} h={82} title="1. Interface Level" stereotype="<<UI / Events>>" lines={['User interaction events & views']} tone="primary" active />
          <CadNode x={180} y={185} w={400} h={82} title="2. Problem Domain / Business Logic" stereotype="<<Core Rules>>" lines={['Rental rules, pricing, domain invariants']} tone="emerald" active />
          <CadNode x={180} y={305} w={400} h={82} title="3. Database Level" stereotype="<<Physical Data>>" lines={['Tables, indexes, persistence drivers']} tone="amber" active />
          <CadArrow x1={380} y1={147} x2={380} y2={185} tone="primary" animated />
          <CadArrow x1={380} y1={267} x2={380} y2={305} tone="emerald" animated />
        </g>
      );
    }
    const items = [
      { x: 70, y: 95, title: '1. Abstraction', sub: 'Essentials only' },
      { x: 280, y: 95, title: '2. Encapsulation', sub: 'Info hiding shield' },
      { x: 490, y: 95, title: '3. Coupling & Cohesion', sub: 'Low / High target' },
      { x: 70, y: 245, title: '4. Decomposition', sub: 'Focused modules' },
      { x: 280, y: 245, title: '5. 3-Level Separation', sub: 'UI · Domain · DB' },
      { x: 490, y: 245, title: '6. SCP Primitiveness', sub: 'No derived fields' },
    ];
    return (
      <g>
        {items.map((it, i) => (
          <CadNode
            key={it.title}
            x={it.x}
            y={it.y}
            w={195}
            h={110}
            title={it.title}
            stereotype={`<<Moore #${i + 1}>>`}
            lines={[it.sub]}
            tone={i === beatIndex ? 'primary' : 'neutral'}
            active={i === beatIndex}
            dimmed={i !== beatIndex}
            onClick={() => onSelectBeat(i)}
          />
        ))}
      </g>
    );
  }

  // Step 3: Coupling & Cohesion
  if (stepId === 'm3-coupling-cohesion') {
    if (beatIndex === 0) {
      return (
        <g>
          <CadNode
            x={60}
            y={105}
            w={240}
            h={220}
            title="DownloadAndStore"
            stereotype="<<anti-pattern: LOW COHESION>>"
            lines={['+ downloadFromInternet()', '+ parseData()', '+ saveToDatabase()', '+ doEverything()']}
            tone="rose"
            active
          />
          <CadArrow x1={300} y1={215} x2={415} y2={115} tone="emerald" animated />
          <CadArrow x1={300} y1={215} x2={415} y2={215} tone="emerald" animated label="Split" />
          <CadArrow x1={300} y1={215} x2={415} y2={315} tone="emerald" animated />
          <CadNode x={425} y={70} w={265} h={80} title="NetworkDownloader" stereotype="<<cohesive>>" lines={['+ downloadFromInternet()']} tone="emerald" active />
          <CadNode x={425} y={175} w={265} h={80} title="PayloadParser" stereotype="<<cohesive>>" lines={['+ parseData()']} tone="emerald" active />
          <CadNode x={425} y={280} w={265} h={80} title="DatabaseStore" stereotype="<<cohesive>>" lines={['+ saveToDatabase()']} tone="emerald" active />
        </g>
      );
    }
    return (
      <g>
        <CadNode x={85} y={125} w={235} h={175} title="Client Package" stereotype="<<package>>" lines={['Customer', '  + viewHistory()', '  calls getRental()']} tone="primary" active />
        <CadNode x={445} y={125} w={235} h={175} title="Transaction Package" stereotype="<<package>>" lines={['Rental', '  + getRental()', '  + calcFee()']} tone="amber" active />
        <CadArrow x1={320} y1={212} x2={445} y2={212} tone="amber" dashed animated label="<<depends-on>>" />
      </g>
    );
  }

  // Step 5 & Quiz 2: SOLID + DIP
  if (stepId === 'm3-solid-principles' || stepId === 'm3-quiz-solid') {
    const isDip = stepId === 'm3-quiz-solid' || beatIndex === 4;
    if (isDip) {
      const verified = stepId !== 'm3-quiz-solid' || quizSelectedId === 'c';
      return (
        <g>
          <CadNode x={70} y={150} w={190} h={125} title="ReportingModule" stereotype="<<high-level>>" lines={['- logger: LoggingService', '+ exportPdf()']} tone="primary" active />
          <CadNode x={305} y={150} w={175} h={125} title="LoggingService" stereotype="<<interface>>" lines={['+ log(msg): void']} tone={verified ? 'emerald' : 'neutral'} active={verified} />
          <CadNode x={525} y={150} w={175} h={125} title="FileLogger" stereotype="<<low-level>>" lines={['+ log(msg): void']} tone="amber" active />
          <CadArrow x1={260} y1={212} x2={305} y2={212} tone="emerald" animated={verified} label="uses" />
          <CadArrow x1={525} y1={212} x2={480} y2={212} tone="primary" dashed umlOpenArrow label="implements" />
        </g>
      );
    }
    const cards = [
      { id: 0, title: 'S — SRP', sub: '1 Class = 1 Job', tone: 'primary' as const },
      { id: 1, title: 'O — OCP', sub: 'Open Ext / Closed Mod', tone: 'emerald' as const },
      { id: 2, title: 'L — LSP', sub: 'Subclass Substitutable', tone: 'amber' as const },
      { id: 3, title: 'I — ISP', sub: 'Smallest Interfaces', tone: 'primary' as const },
      { id: 4, title: 'D — DIP', sub: 'Depend on Abstractions', tone: 'emerald' as const },
      { id: 5, title: 'KISS / YAGNI / DRY', sub: 'Simple · Needed · Once', tone: 'amber' as const },
    ];
    return (
      <g>
        {cards.map((c, idx) => {
          const col = idx % 3;
          const row = Math.floor(idx / 3);
          return (
            <CadNode
              key={c.title}
              x={68 + col * 214}
              y={95 + row * 155}
              w={195}
              h={115}
              title={c.title}
              stereotype="<<principle>>"
              lines={[c.sub]}
              tone={c.tone}
              active={beatIndex === idx}
              dimmed={beatIndex !== idx}
              onClick={() => onSelectBeat(idx)}
            />
          );
        })}
      </g>
    );
  }

  // Step 6: Distributed Issues & Reviews (+ Interactive Chaos Lab)
  if (stepId === 'm3-distributed-issues') {
    if (beatIndex === 0) {
      const latency = Boolean(experiment?.distLatency);
      const partition = Boolean(experiment?.distPartition);
      return (
        <g>
          <CadNode
            x={70}
            y={150}
            w={180}
            h={135}
            title="KL Branch CRS"
            stereotype={partition ? '<<PARTITION A>>' : '<<node 1>>'}
            lines={partition ? ['Local Writes Only', 'Sync Queue: 14 pending'] : ['Local Clients', 'Branch Inventory']}
            tone={partition ? 'amber' : 'primary'}
            active
          />
          <CadNode
            x={295}
            y={150}
            w={170}
            h={135}
            title="ORB Middleware"
            stereotype={partition ? '<<LINK SEVERED>>' : latency ? '<<RTT 320ms!>>' : '<<network>>'}
            lines={
              partition
                ? ['✗ Cross-city Drop', 'Retry Backoff Active']
                : latency
                  ? ['High Latency Warning', 'Circuit Breaker Armed']
                  : ['Message Routing', 'Fault Retry & Sync']
            }
            tone={partition ? 'rose' : latency ? 'amber' : 'amber'}
            active
          />
          <CadNode
            x={510}
            y={150}
            w={180}
            h={135}
            title="Johor Branch CRS"
            stereotype={partition ? '<<PARTITION B>>' : '<<node 2>>'}
            lines={partition ? ['Stale Inventory Risk', 'CAP Trade-off Active'] : ['Local Clients', 'Branch Inventory']}
            tone={partition ? 'rose' : 'emerald'}
            active
          />
          <CadArrow x1={250} y1={198} x2={295} y2={198} tone={partition ? 'rose' : latency ? 'amber' : 'primary'} dashed={partition} animated={!partition} />
          <CadArrow x1={465} y1={198} x2={510} y2={198} tone={partition ? 'rose' : latency ? 'amber' : 'emerald'} dashed={partition} animated={!partition} />
          <CadArrow
            x1={510}
            y1={242}
            x2={250}
            y2={242}
            tone={partition ? 'rose' : 'amber'}
            dashed
            animated={!partition}
            label={partition ? '✗ Split-Brain Timeout' : latency ? 'Slow Reply (320ms)' : 'Fault-Tolerant Reply'}
          />
        </g>
      );
    }
    return (
      <g>
        <CadNode x={80} y={270} w={180} h={105} title="1. Walkthrough" stereotype="<<informal>>" lines={['Author-led learning']} tone="neutral" active />
        <CadNode x={290} y={185} w={185} h={105} title="2. Tech Review" stereotype="<<peer spec check>>" lines={['Moderator + decisions']} tone="amber" active />
        <CadNode x={505} y={95} w={185} h={105} title="3. Inspection" stereotype="<<formal highest>>" lines={['Checklists + metrics']} tone="emerald" active />
        <CadArrow x1={260} y1={300} x2={290} y2={245} tone="amber" animated />
        <CadArrow x1={475} y1={215} x2={505} y2={155} tone="emerald" animated />
      </g>
    );
  }

  // Quiz 1: Compute Cohesion (3/8 = 38%)
  if (stepId === 'm3-quiz-cohesion') {
    const solved = quizSelectedId === 'b';
    return (
      <g>
        <CadNode
          x={90}
          y={90}
          w={260}
          h={255}
          title="OrderManager (M=4, F=2)"
          stereotype="<<fields: orderId, items>>"
          lines={[
            'm1: calcTotal() → {items} (1)',
            'm2: chargeCard() → {} (0)',
            'm3: refundCard() → {} (0)',
            'm4: printReceipt() → {id,items} (2)',
          ]}
          tone="amber"
          active
        />
        <CadArrow x1={350} y1={215} x2={440} y2={215} tone={solved ? 'emerald' : 'primary'} animated label="Σ|S_i| = 3" />
        <CadNode
          x={445}
          y={135}
          w={235}
          h={165}
          title={solved ? 'Cohesion = 38% ✓' : 'Cohesion = ? %'}
          stereotype="<<round(3 / (4×2) × 100)>>"
          lines={solved ? ['3 / 8 = 37.5% → 38%', '2 methods use 0 fields!', 'Refactor → split class'] : ['M = 4 methods', 'F = 2 local fields', 'Compute round(3/8 × 100)']}
          tone={solved ? 'emerald' : 'primary'}
          active
        />
      </g>
    );
  }

  return null;
}
