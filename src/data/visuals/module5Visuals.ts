import type { StepVisualSpec } from './types';

export const module5Visuals: Record<string, StepVisualSpec> = {
  'm5-static-notations': {
    stepId: 'm5-static-notations',
    stageMode: 'cad',
    stageTag: 'ORTHO CAD // STATIC UML & DSM ROSETTA STONE',
    interactiveHint: 'Switch views to see the same CRS system in UML vs. DSM',
    subBeats: [
      {
        id: 'class-diagram',
        label: 'Class Diagram',
        labelZh: 'UML 类图',
        badge: 'STATIC 1/4',
        summaryEn:
          'Class diagrams capture problem-domain vocabulary — classes, attributes, operations, and is-a (generalization), is-part-of (aggregation), and depends-on relations.',
        summaryZh:
          '类图（Class Diagram）刻画问题域静态结构：类名、属性、方法，以及继承（is-a）、聚合（is-part-of）与依赖（depends-on）关系。',
        calloutLabel: '4+1 LINK',
        calloutEn: 'Class diagrams belong to the Logical View.',
        calloutZh: '对应 4+1 视图：逻辑视图（Logical View）。',
        inspectorTitle: 'Class Diagram Notation',
        specRows: [
          { label: 'Elements', value: 'Classes (Name · Attributes · Operations)', zh: '三格类框：名称、属性、操作', highlight: true },
          { label: 'Relations', value: 'is-a · is-part-of · depends-on', zh: '泛化、聚合、依赖' },
        ],
        telemetryTitle: 'Static View Map',
        telemetry: [
          { metric: 'Class Diagram', value: 'LOGICAL VIEW', tone: 'primary', active: true },
          { metric: 'Package/Comp', value: 'DEV VIEW', tone: 'neutral' },
          { metric: 'Deployment', value: 'PHYSICAL VIEW', tone: 'neutral' },
          { metric: 'DSM Matrix', value: 'NON-UML MATRIX', tone: 'neutral' },
        ],
      },
      {
        id: 'package-diagram',
        label: 'Package Diagram',
        labelZh: 'UML 包图',
        badge: 'STATIC 2/4',
        summaryEn:
          'Package diagrams aggregate related classes into implementation modules (e.g., CRS Client, Transaction, Vehicle) and expose inter-package dependency arrows.',
        summaryZh:
          '包图（Package Diagram）把相关类归组为模块包（如 CRS 的 Client、Transaction、Vehicle），直观展示跨包依赖关系。',
        calloutLabel: '4+1 LINK',
        calloutEn: 'Package & Component diagrams document the Development View.',
        calloutZh: '对应 4+1 视图：开发视图（Development View）。',
        inspectorTitle: 'Package Diagram Spec',
        specRows: [
          { label: 'CRS Packages', value: 'Client → Transaction → Vehicle', zh: '租车系统三大核心包依赖链', highlight: true },
          { label: 'Primary Quality', value: 'Modifiability & impact analysis', zh: '支撑可修改性与影响分析' },
        ],
        telemetryTitle: 'Static View Map',
        telemetry: [
          { metric: 'Class Diagram', value: 'LOGICAL VIEW', tone: 'neutral' },
          { metric: 'Package/Comp', value: 'DEV VIEW', tone: 'emerald', active: true },
          { metric: 'Deployment', value: 'PHYSICAL VIEW', tone: 'neutral' },
          { metric: 'DSM Matrix', value: 'NON-UML MATRIX', tone: 'neutral' },
        ],
      },
      {
        id: 'comp-deploy',
        label: 'Component & Deployment',
        labelZh: '组件图与部署图',
        badge: 'STATIC 3/4',
        summaryEn:
          'Component diagrams show code libraries/subsystems (Development View), while Deployment diagrams map software onto physical processors & servers (Physical View).',
        summaryZh:
          '组件图展示代码库与子系统组织（对应开发视图），部署图展示软件如何分布到物理服务器与硬件节点（对应物理视图）。',
        calloutLabel: 'EXAM PAIR',
        calloutEn: 'Component ↔ Development View · Deployment ↔ Physical View (allocated-to).',
        calloutZh: '必考配对：组件图 ↔ 开发视图；部署图 ↔ 物理视图（allocated-to）。',
        inspectorTitle: 'Dev vs. Physical Notation',
        specRows: [
          { label: 'Component Diagram', value: 'Code libraries & subsystems (Development View)', zh: '代码库与子系统（开发视图）' },
          { label: 'Deployment Diagram', value: 'Software allocated-to hardware nodes (Physical View)', zh: '软件部署到硬件节点（物理视图）', highlight: true },
        ],
        telemetryTitle: 'Static View Map',
        telemetry: [
          { metric: 'Component', value: 'DEV VIEW', tone: 'primary' },
          { metric: 'Deployment', value: 'PHYSICAL VIEW', tone: 'rose', active: true },
        ],
      },
      {
        id: 'dsm-matrix',
        label: 'DSM Matrix',
        labelZh: '依赖结构矩阵（DSM）',
        badge: 'STATIC 4/4',
        summaryEn:
          'A Dependency Structure Matrix (DSM) is a compact non-UML square matrix marking dependencies between modules — making cycles and dense clusters pop out instantly.',
        summaryZh:
          '依赖结构矩阵（DSM）是非 UML 的紧凑方阵表示法：行列均为模块，用标记展示依赖，能一眼揪出循环依赖与过度耦合。',
        calloutLabel: 'WHY USE DSM?',
        calloutEn: 'When box-and-arrow diagrams turn into spaghetti (>50 modules), DSM stays readable!',
        calloutZh: '当模块超多、连线图变成“意大利面”时，DSM 方阵依然清晰可读！',
        inspectorTitle: 'DSM Matrix Reading',
        specRows: [
          { label: 'Type', value: 'Non-UML compact square dependency matrix', zh: '非图形化紧凑方阵', highlight: true },
          { label: 'Cell (Row, Col)', value: 'Marks that Row module depends on Col module', zh: '单元格标记行模块依赖列模块' },
        ],
        telemetryTitle: 'DSM Detection',
        telemetry: [
          { metric: 'Notation', value: 'NON-UML MATRIX', tone: 'amber', active: true },
          { metric: 'Acyclic Layout', value: 'ABOVE DIAGONAL ✓', zh: '下三角出现 X 即循环依赖', tone: 'emerald' },
        ],
      },
    ],
  },

  'm5-dynamic-notations': {
    stepId: 'm5-dynamic-notations',
    stageMode: 'cad',
    stageTag: 'ORTHO CAD // BEHAVIORAL UML NOTATIONS',
    interactiveHint: 'Step through Sequence, Communication, State & Activity views',
    subBeats: [
      {
        id: 'sequence',
        label: 'Sequence Diagram',
        labelZh: '时序图（时间轴优先）',
        badge: 'DYNAMIC 1/4',
        summaryEn:
          'Sequence diagrams show runtime interactions ordered strictly by time: vertical dashed Lifelines, Activation Bars, solid synchronous calls, and dashed return messages.',
        summaryZh:
          '时序图按时间自上而下展示交互：虚线生命线、激活条、实线同步调用箭头（移交控制权）与虚线返回箭头。',
        calloutLabel: 'ARROW RULES',
        calloutEn: 'Solid arrow = synchronous call (control transfers) · Dashed arrow = return message.',
        calloutZh: '必考箭头规则：实线 = 同步调用（移交控制权）；虚线 = 返回消息。',
        inspectorTitle: 'Sequence Diagram Elements',
        specRows: [
          { label: 'Lifeline & Bar', value: 'Dashed vertical line + Activation execution bar', zh: '虚线生命线 + 执行激活条' },
          { label: 'Solid Arrow', value: 'Synchronous call transferring control', zh: '实线：同步调用', highlight: true },
          { label: 'Dashed Arrow', value: 'Return message back to caller', zh: '虚线：返回消息', highlight: true },
        ],
        telemetryTitle: 'Dynamic Notation Focus',
        telemetry: [
          { metric: 'Strength', value: 'EXACT TIME ORDER', tone: 'primary', active: true },
        ],
      },
      {
        id: 'communication',
        label: 'Communication Diagram',
        labelZh: '通信图（拓扑优先）',
        badge: 'DYNAMIC 2/4',
        summaryEn:
          'Communication diagrams express the same runtime interaction as a graph of object links with numbered messages (1:, 2:, 3:) — emphasizing structural topology over timeline.',
        summaryZh:
          '通信图用节点连线与编号消息（1:、2:、3:）表达同样的交互，相比时序图更突出对象间的连接拓扑而非精确时间轴。',
        calloutLabel: 'CONTRAST',
        calloutEn: 'Sequence = time-first · Communication = topology-first (numbered messages).',
        calloutZh: '一句话对比：时序图重“时间先后”，通信图重“连接拓扑+消息编号”。',
        inspectorTitle: 'Communication Diagram Spec',
        specRows: [
          { label: 'Emphasis', value: 'Object link topology + numbered message order', zh: '连接拓扑 + 数字序号消息', highlight: true },
          { label: '4+1 View', value: 'Logical View', zh: '归属 4+1 逻辑视图' },
        ],
        telemetryTitle: 'Dynamic Notation Focus',
        telemetry: [
          { metric: 'Strength', value: 'TOPOLOGY GRAPH', tone: 'emerald', active: true },
        ],
      },
      {
        id: 'state-machine',
        label: 'State Machine',
        labelZh: '状态机图',
        badge: 'DYNAMIC 3/4',
        summaryEn:
          'State diagrams model the lifecycle states of ONE object and event-driven transitions — e.g. Order: IDLE → PENDING → AUTHORIZED → PAID (or TIMEOUT → FAILED).',
        summaryZh:
          '状态图刻画单个对象的状态变迁与触发事件，例如订单状态机：IDLE → PENDING → AUTHORIZED → PAID，或超时分支 TIMEOUT → FAILED。',
        calloutLabel: 'SANDBOX PREVIEW',
        calloutEn: 'Next step animates this exact Order State Machine synchronized with the Checkout Sequence!',
        calloutZh: '下一步沙盒将实时联动演示这个订单状态机与时序图！',
        inspectorTitle: 'Order State Transitions',
        specRows: [
          { label: 'Happy Path', value: 'IDLE → PENDING → AUTHORIZED → PAID', zh: '正常成交路径', highlight: true },
          { label: 'Exception Path', value: 'AUTHORIZED → TIMEOUT → FAILED (compensate)', zh: '超时失败补偿路径' },
        ],
        telemetryTitle: 'Dynamic Notation Focus',
        telemetry: [
          { metric: 'Scope', value: 'SINGLE ELEMENT', tone: 'amber', active: true },
        ],
      },
      {
        id: 'activity-process',
        label: 'Activity & Process Charts',
        labelZh: '活动图与进程流图',
        badge: 'DYNAMIC 4/4',
        summaryEn:
          'Activity diagrams model workflow control & data flow; in the 4+1 Process View, Control Flow and Data Flow Charts capture concurrent runtime processes and synchronization.',
        summaryZh:
          '活动图刻画工作流控制/数据流；在 4+1 进程视图中，控制流图与数据流图专门描述并发进程与同步机制。',
        calloutLabel: '4+1 LINK',
        calloutEn: 'Process View ↔ Control Flow Charts & Data Flow Charts (concurrency & sync).',
        calloutZh: '对应 4+1 视图：进程视图 ↔ 控制流图/数据流图（并发与同步）。',
        inspectorTitle: 'Process View Notations',
        specRows: [
          { label: 'Activity Diagram', value: 'Control & data flow across activities', zh: '活动间控制流与数据流' },
          { label: 'Process View', value: 'Control/Data Flow Charts for concurrency & sync', zh: '进程视图：并发与同步流图', highlight: true },
        ],
        telemetryTitle: 'Dynamic Notation Focus',
        telemetry: [
          { metric: '4+1 Process View', value: 'CONCURRENCY', tone: 'rose', active: true },
        ],
      },
    ],
  },

  'm5-sequence-sandbox': {
    stepId: 'm5-sequence-sandbox',
    stageMode: 'cad',
    stageTag: 'INTERACTIVE LAB 05 // UML SEQUENCE & STATE ANIMATOR',
    interactiveHint: 'Play / Step / Toggle Payment Timeout to trace both happy & exception flows',
    subBeats: [
      {
        id: 'seq-lab',
        label: 'UML Sequence Animator',
        labelZh: '支付时序图与状态机联动动画器',
        badge: 'SANDBOX',
        summaryEn:
          'Step through the 4-lifeline checkout conversation (Client → API Gateway → Order Service → Payment Service), then arm "Simulate Payment Timeout" to watch the exception branch derail the order state.',
        summaryZh:
          '单步或自动播放 4 条生命线的结账时序交互，并打开“Simulate Payment Timeout”开关，观察异常分支如何将订单状态从 PAID 转向 TIMEOUT → FAILED。',
        calloutLabel: 'LAB MISSION',
        calloutEn: 'Watch solid sync arrows transfer control, dashed arrows return, and activation bars stack!',
        calloutZh: '观察要点：实线同步调用、虚线返回消息、激活条叠加以及底部状态机同步变色。',
        inspectorTitle: 'Checkout Protocol Trace',
        codeBlock: {
          filename: 'CheckoutFlow.seq',
          language: 'Sequence',
          lines: [
            '1. Client      -> Gateway : POST /checkout',
            '2. Gateway     -> Order   : createOrder() [PENDING]',
            '3. Order       -> Payment : authorize()   [AUTHORIZED]',
            '4. Order       -> Payment : capture()     [PAID | TIMEOUT]',
            '5. Payment   --> Order    : OK / Timeout! [FAILED]',
          ],
          focusLines: [3, 4, 5],
        },
        telemetryTitle: 'UML Legend Check',
        telemetry: [
          { metric: 'Solid Arrow', value: 'SYNC CALL', tone: 'primary', active: true },
          { metric: 'Dashed Arrow', value: 'RETURN / ERR', tone: 'amber', active: true },
          { metric: 'Timeout Branch', value: 'TIMEOUT → FAILED', tone: 'rose' },
        ],
      },
    ],
  },

  'm5-strategies-methods': {
    stepId: 'm5-strategies-methods',
    stageMode: 'cad',
    stageTag: 'ORTHO CAD // DESIGN STRATEGIES & METHODS',
    interactiveHint: 'Compare Top-Down vs. Bottom-Up and Structured vs. OO Methods',
    subBeats: [
      {
        id: 'top-down-bottom-up',
        label: 'Top-Down vs. Bottom-Up',
        labelZh: '自顶向下 vs. 自底向上策略',
        badge: 'STRATEGY 1/3',
        summaryEn:
          'Top-Down starts from the overall goal and decomposes (MIS → CRS/HRS/AMS → Modules). Bottom-Up composes existing, well-understood components upward until the full system emerges.',
        summaryZh:
          '自顶向下（Top-Down）从系统总目标逐层拆解（MIS → CRS/HRS/AMS → 模块）；自底向上（Bottom-Up）则由已有成熟构件向上组装出系统。',
        calloutLabel: 'DIRECTION',
        calloutEn: 'Strategy = general direction · Method = systematic procedure · Notation = documentation.',
        calloutZh: '三词区分：策略定方向（Strategy）、方法定步骤（Method）、表示法画文档（Notation）。',
        inspectorTitle: 'Strategy Comparison',
        specRows: [
          { label: 'Top-Down', value: 'Overall goal → subsystems → modules → classes', zh: '总目标逐层分解（如 MIS → CRS）', highlight: true },
          { label: 'Bottom-Up', value: 'Compose reusable components upward into system', zh: '底层构件向上组装复用' },
        ],
        telemetryTitle: 'Triad Check',
        telemetry: [
          { metric: 'Strategy', value: 'DIRECTION', tone: 'primary', active: true },
          { metric: 'Method', value: 'PROCEDURE', tone: 'emerald' },
          { metric: 'Notation', value: 'UML / DSM', tone: 'amber' },
        ],
      },
      {
        id: 'divide-refine',
        label: 'Divide & Stepwise Refine',
        labelZh: '分治与逐步求精',
        badge: 'STRATEGY 2/3',
        summaryEn:
          'Divide-and-conquer breaks hard problems into manageable subproblems; stepwise refinement iteratively revises the design as new information emerges — interleaved, not waterfall.',
        summaryZh:
          '分治法将复杂问题切分为可掌控的子问题，再借助“逐步求精（Stepwise Refinement）”随新信息迭代修订设计。',
        calloutLabel: 'KEY INSIGHT',
        calloutEn: 'Real design is interleaved and interdependent — refine iteratively as constraints clarify.',
        calloutZh: '真实工程设计是交错迭代的，而非一次性瀑布式定型。',
        inspectorTitle: 'Iterative Refinement',
        specRows: [
          { label: 'Divide & Conquer', value: 'Split complexity into isolated subproblems', zh: '拆分复杂性为独立子问题' },
          { label: 'Stepwise Refinement', value: 'Revise design progressively as info arrives', zh: '随新信息逐步细化修订', highlight: true },
        ],
        telemetryTitle: 'Refinement Loop',
        telemetry: [
          { metric: 'Process', value: 'INTERLEAVED', tone: 'emerald', active: true },
        ],
      },
      {
        id: 'structured-vs-oo',
        label: 'Function-Oriented vs. OO',
        labelZh: '面向功能 vs. 面向对象方法',
        badge: 'METHOD 3/3',
        summaryEn:
          'Function-oriented (structured) design refines Data Flow Diagrams (DFD) into module structures. Object-oriented design extracts domain nouns as objects, applies Moore’s 6 techniques, and documents in UML.',
        summaryZh:
          '面向功能（结构化）方法以函数与数据流（DFD）为中心；面向对象（OO）方法从问题域提取名词对象、应用六大设计技术并用 UML 表达。',
        calloutLabel: 'COURSE EMPHASIS',
        calloutEn: 'OO Design: identify domain nouns → apply 6 techniques → document static & behavioral UML.',
        calloutZh: '课程重点 OO 流程：提取领域名词 → 应用六大原则 → 静态/动态 UML 文档化。',
        inspectorTitle: 'Design Methods Spec',
        specRows: [
          { label: 'Function-Oriented', value: 'Functions + Data Flow (DFD → structure chart)', zh: '函数与数据流（DFD 细化）' },
          { label: 'Object-Oriented', value: 'Domain nouns + 6 techniques + UML static/dynamic', zh: '领域对象 + 六大技术 + UML', highlight: true },
        ],
        telemetryTitle: 'Method Focus',
        telemetry: [
          { metric: 'Primary Course Method', value: 'OBJECT-ORIENTED', tone: 'primary', active: true },
        ],
      },
    ],
  },

  'm5-quiz-notation-mapping': {
    stepId: 'm5-quiz-notation-mapping',
    stageMode: 'cad',
    stageTag: 'QUIZ VERIFY // 4+1 VIEW-TO-NOTATION MAP',
    interactiveHint: 'Answer on the right to verify Development, Physical & Process notations',
    subBeats: [
      {
        id: 'quiz-map',
        label: 'Verify Notation Mapping',
        labelZh: '验证 4+1 视图与 UML 映射',
        badge: 'QUIZ',
        summaryEn: 'Match Development View, Physical View, and Process View to their exact design notations.',
        summaryZh: '准确匹配开发视图、物理视图与进程视图各自对应的标准设计图示。',
        calloutLabel: 'HINT',
        calloutEn: 'Dev = Component/Package · Physical = Deployment · Process = Control/Data Flow Charts.',
        calloutZh: '提示：开发=组件/包图，物理=部署图，进程=控制/数据流图。',
        inspectorTitle: '4+1 Notation Check',
        telemetryTitle: 'Exact Mapping',
        telemetry: [
          { metric: '1. Development', value: 'COMP / PACKAGE', tone: 'primary', active: true },
          { metric: '2. Physical', value: 'DEPLOYMENT', tone: 'rose', active: true },
          { metric: '3. Process', value: 'CTRL/DATA FLOW', tone: 'emerald', active: true },
        ],
      },
    ],
  },

  'm5-quiz-sequence-reading': {
    stepId: 'm5-quiz-sequence-reading',
    stageMode: 'cad',
    stageTag: 'QUIZ VERIFY // READ SEQUENCE ARROWS & TIMEOUT',
    interactiveHint: 'Answer on the right to verify solid/dashed arrows & state transition',
    subBeats: [
      {
        id: 'quiz-seq',
        label: 'Read Sequence Diagram',
        labelZh: '判读时序箭头与超时状态机',
        badge: 'QUIZ',
        summaryEn: 'Decode solid vs. dashed sequence arrows and trace the Order state when capturePayment() times out.',
        summaryZh: '判断时序图实线/虚线箭头的含义，并追踪 capturePayment() 超时后订单状态的流转路径。',
        calloutLabel: 'HINT',
        calloutEn: 'Solid = sync call · Dashed = return · No reply → TIMEOUT → FAILED.',
        calloutZh: '提示：实线=同步调用，虚线=返回消息；超时 → TIMEOUT → FAILED。',
        inspectorTitle: 'Sequence Verification',
        telemetryTitle: 'Decoded Flow',
        telemetry: [
          { metric: 'Solid / Dashed', value: 'SYNC / RETURN', tone: 'primary', active: true },
          { metric: 'Timeout State', value: 'TIMEOUT → FAILED', tone: 'rose', active: true },
        ],
      },
    ],
  },
};
