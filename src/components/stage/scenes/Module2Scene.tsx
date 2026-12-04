import { motion } from 'framer-motion';
import { IsoBox, IsoFlowLine } from '../IsoPrimitives';
import type { StageExperimentState } from '../experiments/types';

interface Module2SceneProps {
  stepId: string;
  beatIndex: number;
  onSelectBeat: (idx: number) => void;
  quizSelectedId?: string | null;
  experiment?: StageExperimentState;
  onExperimentAction?: (action: string, payload?: number) => void;
}

/** Module 2 持久化 2.5D 运行时拓扑导演（覆盖 C&C、4 大分类、风格切换与分配风格） */
export default function Module2Scene({
  stepId,
  beatIndex,
  onSelectBeat,
  quizSelectedId,
  experiment,
}: Module2SceneProps) {
  // Step 1 & Quiz 1: C&C Attachment (Ports <-> Roles)
  if (stepId === 'm2-cc-views' || stepId === 'm2-quiz-attachment') {
    const attached = stepId === 'm2-cc-views' ? beatIndex === 1 : quizSelectedId === 'b';
    return (
      <g>
        <IsoBox
          cx={175}
          cy={225}
          rx={95}
          ry={40}
          depth={26}
          tone="primary"
          active
          badge="COMPONENT"
          label="ATM Client"
          sublabel="Port: reqPort"
          onClick={() => stepId === 'm2-cc-views' && onSelectBeat(0)}
        />
        <IsoBox
          cx={380}
          cy={225}
          rx={84}
          ry={34}
          depth={18}
          tone={attached ? 'emerald' : 'amber'}
          active={attached}
          badge="CONNECTOR"
          label="HTTP / RPC"
          sublabel="Roles: caller / callee"
          onClick={() => stepId === 'm2-cc-views' && onSelectBeat(1)}
        />
        <IsoBox
          cx={585}
          cy={225}
          rx={95}
          ry={40}
          depth={26}
          tone="primary"
          active
          badge="COMPONENT"
          label="Bank Server"
          sublabel="Port: srvPort"
          onClick={() => stepId === 'm2-cc-views' && onSelectBeat(0)}
        />
        <IsoFlowLine
          x1={270}
          y1={225}
          x2={296}
          y2={225}
          tone={attached ? 'emerald' : 'neutral'}
          dashed={!attached}
          animated={attached}
          label={attached ? 'attach' : '?'}
        />
        <IsoFlowLine
          x1={464}
          y1={225}
          x2={490}
          y2={225}
          tone={attached ? 'emerald' : 'neutral'}
          dashed={!attached}
          animated={attached}
          label={attached ? 'attach' : '?'}
        />
      </g>
    );
  }

  // Step 2: 4 Categories of C&C Styles
  if (stepId === 'm2-cc-categories') {
    return (
      <g>
        <IsoBox
          cx={210}
          cy={140}
          rx={115}
          ry={42}
          depth={22}
          tone="primary"
          active={beatIndex === 0}
          dimmed={beatIndex !== 0}
          badge="SYNC"
          label="1. Call-Return"
          sublabel="Client-Server · P2P · SOA"
          onClick={() => onSelectBeat(0)}
        />
        <IsoBox
          cx={550}
          cy={140}
          rx={115}
          ry={42}
          depth={22}
          tone="emerald"
          active={beatIndex === 1}
          dimmed={beatIndex !== 1}
          badge="STREAM"
          label="2. Data Flow"
          sublabel="Pipe-and-Filter · Batch"
          onClick={() => onSelectBeat(1)}
        />
        <IsoBox
          cx={210}
          cy={310}
          rx={115}
          ry={42}
          depth={22}
          tone="amber"
          active={beatIndex === 2}
          dimmed={beatIndex !== 2}
          badge="ASYNC"
          label="3. Event-Based"
          sublabel="Publish-Subscribe · SOA"
          onClick={() => onSelectBeat(2)}
        />
        <IsoBox
          cx={550}
          cy={310}
          rx={115}
          ry={42}
          depth={22}
          tone="rose"
          active={beatIndex === 3}
          dimmed={beatIndex !== 3}
          badge="STORE"
          label="4. Repository"
          sublabel="Shared-Data · Blackboard"
          onClick={() => onSelectBeat(3)}
        />
      </g>
    );
  }

  // Step 3: Call-Return (Client-Server vs SOA)
  if (stepId === 'm2-call-return') {
    if (beatIndex === 0) {
      return (
        <g>
          <IsoBox cx={165} cy={135} rx={82} ry={30} depth={18} tone="primary" active label="ATM #1" sublabel="Client" />
          <IsoBox cx={165} cy={295} rx={82} ry={30} depth={18} tone="primary" active label="ATM #2" sublabel="Client" />
          <IsoBox cx={565} cy={155} rx={95} ry={36} depth={22} tone="emerald" active badge="REPLICA A" label="Bank Server" sublabel="Reply Port" />
          <IsoBox cx={565} cy={295} rx={95} ry={36} depth={22} tone="emerald" active badge="REPLICA B" label="Bank Server" sublabel="Failover" />
          <IsoFlowLine x1={248} y1={142} x2={468} y2={155} tone="primary" label="Request / Reply" />
          <IsoFlowLine x1={248} y1={295} x2={468} y2={295} tone="emerald" label="Encrypted RPC" />
        </g>
      );
    }
    return (
      <g>
        <IsoBox cx={155} cy={145} rx={82} ry={30} depth={18} tone="primary" active label="Web Consumer" />
        <IsoBox cx={155} cy={305} rx={82} ry={30} depth={18} tone="primary" active label="Mobile App" />
        <IsoBox cx={380} cy={225} rx={96} ry={42} depth={28} tone="amber" active badge="INFRA" label="ESB / Registry" sublabel="Orchestrator" />
        <IsoBox cx={605} cy={145} rx={86} ry={30} depth={18} tone="emerald" active label="Payment Svc" sublabel="REST / SOAP" />
        <IsoBox cx={605} cy={305} rx={86} ry={30} depth={18} tone="emerald" active label="Notify Svc" sublabel="Async Msg" />
        <IsoFlowLine x1={235} y1={162} x2={296} y2={205} tone="primary" />
        <IsoFlowLine x1={235} y1={288} x2={296} y2={245} tone="primary" />
        <IsoFlowLine x1={465} y1={205} x2={520} y2={162} tone="emerald" />
        <IsoFlowLine x1={465} y1={245} x2={520} y2={288} tone="amber" dashed />
      </g>
    );
  }

  // Step 4 & Quiz 2: Pipe-and-Filter / Pub-Sub / Shared-Data (+ Interactive Packet & Fault Injector)
  if (stepId === 'm2-data-event-repo' || stepId === 'm2-quiz-style-ids') {
    const isQuiz = stepId === 'm2-quiz-style-ids';
    const mode = isQuiz ? 0 : beatIndex;
    const killed = !isQuiz && Boolean(experiment?.killedNode);
    const pulse = experiment?.packetPulse ?? 0;

    if (mode === 0) {
      const highlight = !isQuiz || quizSelectedId === 'c';
      return (
        <g>
          <IsoBox cx={150} cy={225} rx={78} ry={34} depth={22} tone="emerald" active={highlight} badge="FILTER 1" label="Parse" sublabel="Raw → JSON" />
          <IsoBox
            cx={380}
            cy={225}
            rx={78}
            ry={34}
            depth={22}
            tone={killed ? 'rose' : 'primary'}
            active={highlight}
            badge={killed ? '⚡ OFFLINE' : 'FILTER 2'}
            label="Enrich"
            sublabel={killed ? 'Node Crashed!' : 'Add Geo/Meta'}
          />
          <IsoBox
            cx={610}
            cy={225}
            rx={78}
            ry={34}
            depth={22}
            tone={killed ? 'neutral' : 'amber'}
            active={highlight && !killed}
            dimmed={killed}
            badge={killed ? 'STARVED' : 'FILTER 3'}
            label="Classify"
            sublabel={killed ? 'No Input Stream' : 'Score Output'}
          />
          <IsoFlowLine x1={228} y1={225} x2={302} y2={225} tone={killed ? 'amber' : 'emerald'} animated={highlight} label={killed ? 'Blocked!' : 'Pipe (FIFO)'} />
          <IsoFlowLine x1={458} y1={225} x2={532} y2={225} tone={killed ? 'rose' : 'primary'} dashed={killed} animated={highlight && !killed} label={killed ? '✗ Broken' : 'Pipe (FIFO)'} />
          {pulse > 0 && (
            <motion.circle
              key={`pipe-pulse-${pulse}`}
              r="7"
              fill={killed ? '#e11d48' : '#38bdf8'}
              stroke="#ffffff"
              strokeWidth="2"
              initial={{ cx: 150, cy: 225, opacity: 1 }}
              animate={killed ? { cx: [150, 310], opacity: [1, 1, 0] } : { cx: [150, 380, 610], opacity: [1, 1, 0.2] }}
              transition={{ duration: 0.9, ease: 'easeInOut' }}
            />
          )}
        </g>
      );
    }
    if (mode === 1) {
      return (
        <g>
          <IsoBox cx={155} cy={225} rx={82} ry={34} depth={22} tone="primary" active badge="PUBLISHER" label="Order Service" sublabel="announce()" />
          <IsoBox cx={380} cy={225} rx={92} ry={38} depth={24} tone="amber" active badge="EVENT BUS" label="Distributor" sublabel="announce / listen" />
          <IsoBox
            cx={605}
            cy={125}
            rx={82}
            ry={28}
            depth={18}
            tone={killed ? 'rose' : 'emerald'}
            active={!killed}
            dimmed={killed}
            badge={killed ? '⚡ OFFLINE' : undefined}
            label="Email Sub"
            sublabel={killed ? 'Down (Isolated)' : 'listen()'}
          />
          <IsoBox cx={605} cy={225} rx={82} ry={28} depth={18} tone="emerald" active badge={killed ? 'LIVE ✓' : undefined} label="Billing Sub" sublabel="listen()" />
          <IsoBox cx={605} cy={325} rx={82} ry={28} depth={18} tone="emerald" active badge={killed ? 'LIVE ✓' : undefined} label="Analytics Sub" sublabel="listen()" />
          <IsoFlowLine x1={237} y1={225} x2={288} y2={225} tone="amber" label="Event" />
          <IsoFlowLine x1={465} y1={205} x2={525} y2={135} tone={killed ? 'rose' : 'emerald'} dashed animated={!killed} />
          <IsoFlowLine x1={472} y1={225} x2={523} y2={225} tone="emerald" dashed />
          <IsoFlowLine x1={465} y1={245} x2={525} y2={315} tone="emerald" dashed />
          {pulse > 0 && (
            <g key={`ev-pulse-${pulse}`}>
              <motion.circle r="6" fill="#f59e0b" stroke="#fff" strokeWidth="1.5" initial={{ cx: 155, cy: 225, opacity: 1 }} animate={{ cx: 380, cy: 225, opacity: [1, 1, 0] }} transition={{ duration: 0.45 }} />
              <motion.circle r="6" fill="#059669" stroke="#fff" strokeWidth="1.5" initial={{ cx: 380, cy: 225, opacity: 0 }} animate={{ cx: 605, cy: 225, opacity: [0, 1, 0] }} transition={{ duration: 0.55, delay: 0.35 }} />
              <motion.circle r="6" fill="#059669" stroke="#fff" strokeWidth="1.5" initial={{ cx: 380, cy: 225, opacity: 0 }} animate={{ cx: 605, cy: 325, opacity: [0, 1, 0] }} transition={{ duration: 0.55, delay: 0.35 }} />
              {!killed && (
                <motion.circle r="6" fill="#059669" stroke="#fff" strokeWidth="1.5" initial={{ cx: 380, cy: 225, opacity: 0 }} animate={{ cx: 605, cy: 125, opacity: [0, 1, 0] }} transition={{ duration: 0.55, delay: 0.35 }} />
              )}
            </g>
          )}
        </g>
      );
    }
    return (
      <g>
        <IsoBox
          cx={380}
          cy={225}
          rx={110}
          ry={44}
          depth={30}
          tone="rose"
          active
          badge={killed ? '⚡ SPOF DOWN' : 'REPOSITORY'}
          label="Central Data Store"
          sublabel={killed ? 'All Clients Blocked!' : 'Persistent Shared State'}
        />
        <IsoBox cx={165} cy={125} rx={78} ry={28} depth={16} tone={killed ? 'neutral' : 'primary'} active={!killed} dimmed={killed} label="Ingest Svc" sublabel="Write" />
        <IsoBox cx={595} cy={125} rx={78} ry={28} depth={16} tone={killed ? 'neutral' : 'emerald'} active={!killed} dimmed={killed} label="Query API" sublabel="Read" />
        <IsoBox cx={380} cy={355} rx={88} ry={28} depth={16} tone={killed ? 'neutral' : 'amber'} active={!killed} dimmed={killed} label="Audit Worker" sublabel="Read / Write" />
        <IsoFlowLine x1={235} y1={148} x2={315} y2={192} tone={killed ? 'rose' : 'primary'} animated={!killed} label="write" />
        <IsoFlowLine x1={445} y1={192} x2={525} y2={148} tone={killed ? 'rose' : 'emerald'} animated={!killed} label="read" />
        <IsoFlowLine x1={380} y1={325} x2={380} y2={278} tone={killed ? 'rose' : 'amber'} dashed animated={!killed} label="r/w" />
      </g>
    );
  }

  // Step 6: Allocation Styles
  if (stepId === 'm2-allocation-styles') {
    if (beatIndex === 0) {
      return (
        <g>
          <IsoBox cx={220} cy={255} rx={118} ry={46} depth={26} tone="rose" active badge="NODE A (CPU)" label="App Server 01" sublabel="allocated-to: OrderProc" />
          <IsoBox cx={540} cy={255} rx={118} ry={46} depth={26} tone="emerald" active badge="NODE B (CPU)" label="App Server 02" sublabel="Standby / Scale Target" />
          <IsoFlowLine x1={320} y1={210} x2={440} y2={210} tone="amber" label="migrates-to" />
          <IsoFlowLine x1={320} y1={275} x2={440} y2={275} tone="primary" dashed label="copy-migrates-to" />
        </g>
      );
    }
    if (beatIndex === 1) {
      return (
        <g>
          <IsoBox cx={380} cy={110} rx={115} ry={34} depth={20} tone="primary" active badge="ROOT" label="/opt/crs-app/" sublabel="Containment Tree" />
          <IsoBox cx={180} cy={275} rx={82} ry={30} depth={18} tone="emerald" active label="/bin" sublabel="Executables" />
          <IsoBox cx={380} cy={275} rx={82} ry={30} depth={18} tone="amber" active label="/config" sublabel="env & TLS" />
          <IsoBox cx={580} cy={275} rx={82} ry={30} depth={18} tone="rose" active label="/var/log" sublabel="Audit Logs" />
          <IsoFlowLine x1={315} y1={145} x2={195} y2={242} tone="emerald" />
          <IsoFlowLine x1={380} y1={148} x2={380} y2={242} tone="amber" />
          <IsoFlowLine x1={445} y1={145} x2={565} y2={242} tone="rose" />
        </g>
      );
    }
    return (
      <g>
        <IsoBox cx={195} cy={145} rx={90} ry={32} depth={18} tone="primary" active label="Client Module" />
        <IsoBox cx={195} cy={295} rx={90} ry={32} depth={18} tone="primary" active label="Billing Module" />
        <IsoBox cx={555} cy={145} rx={98} ry={34} depth={22} tone="amber" active badge="TEAM A" label="Frontend Squad" sublabel="WBS & Schedule" />
        <IsoBox cx={555} cy={295} rx={98} ry={34} depth={22} tone="emerald" active badge="TEAM B" label="Core API Squad" sublabel="Budget & SLA" />
        <IsoFlowLine x1={286} y1={145} x2={455} y2={145} tone="amber" label="assigned-to" />
        <IsoFlowLine x1={286} y1={295} x2={455} y2={295} tone="emerald" label="assigned-to" />
      </g>
    );
  }

  return null;
}
