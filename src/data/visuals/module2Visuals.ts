import type { StepVisualSpec } from './types';

export const module2Visuals: Record<string, StepVisualSpec> = {
  'm2-cc-views': {
    stepId: 'm2-cc-views',
    stageMode: 'isometric',
    stageTag: 'ISO 30° // C&C ATTACHMENT TOPOLOGY',
    interactiveHint: 'Click Components or Connectors to inspect ports & roles',
    subBeats: [
      {
        id: 'components-ports',
        label: 'Components & Ports',
        labelZh: '组件与端口（Ports）',
        badge: 'RUNTIME',
        summaryEn:
          'A Component is a unit of runtime behavior — a process, client, server, or data store. It exposes Ports to the outside world declaring what it provides and requires.',
        summaryZh:
          '组件（Component）是运行时的行为单元（如进程、客户端、服务端、数据库），通过端口（Ports）对外暴露能力与需求。',
        calloutLabel: 'KEY INSIGHT',
        calloutEn: 'Components have PORTS; Connectors have ROLES — never mix them up on exams!',
        calloutZh: '必考区分：组件拥有端口（Ports），连接器拥有角色（Roles），切勿混淆！',
        inspectorTitle: 'C&C View Spec',
        specRows: [
          { label: 'Components', value: 'Processes, clients, servers, data stores', zh: '运行时执行单元与数据存储', highlight: true },
          { label: 'Interfaces', value: 'Ports (on components) ↔ Roles (on connectors)', zh: '端口与角色配对' },
          { label: 'Properties', value: 'Performance, reliability, resource, security', zh: '支撑定性/定量运行时分析' },
        ],
        telemetryTitle: 'C&C Runtime Elements',
        telemetry: [
          { metric: 'Component Interface', value: 'PORTS', zh: '组件对外接口', tone: 'primary', active: true },
          { metric: 'Connector Interface', value: 'ROLES', zh: '连接器协议角色', tone: 'emerald' },
          { metric: 'Single Relation', value: 'ATTACHMENT', zh: '唯一连接关系', tone: 'amber' },
        ],
      },
      {
        id: 'connectors-attachment',
        label: 'Connectors & Attachment',
        labelZh: '连接器角色与附着关系',
        badge: 'ATTACHMENT',
        summaryEn:
          'A Connector mediates interaction via protocols, pipes, or shared storage and defines Roles. Attachment — the single relation in C&C views — binds Ports to Roles.',
        summaryZh:
          '连接器（Connector）承载通信协议或共享存储访问，并定义角色（Roles）。C&C 视图有且仅有一种关系：附着（Attachment），即把端口挂到角色上。',
        calloutLabel: 'EXAM FAVORITE',
        calloutEn: 'There is ONLY ONE relation in all C&C views: Attachment (ports ↔ roles).',
        calloutZh: '高频原题：所有 C&C 视图中唯一的关系名称是 Attachment（附着）。',
        inspectorTitle: 'Attachment Protocol',
        codeBlock: {
          filename: 'RuntimeTopology.adl',
          language: 'ADL',
          lines: [
            'component ATMClient { port reqPort; }',
            'component BankServer { port srvPort; }',
            'connector HttpRPC { role caller; role callee; }',
            '',
            '// Single C&C Relation: ATTACHMENT',
            'attach ATMClient.reqPort  <-> HttpRPC.caller;',
            'attach BankServer.srvPort <-> HttpRPC.callee;',
          ],
          focusLines: [5, 6, 7],
        },
        telemetryTitle: 'Attachment Check',
        telemetry: [
          { metric: 'Relation Count', value: '1 (ATTACHMENT)', zh: '唯一关系', tone: 'emerald', active: true },
          { metric: 'Topology', value: 'CONNECTED', zh: '形成完整计算拓扑', tone: 'primary' },
        ],
      },
    ],
  },

  'm2-cc-categories': {
    stepId: 'm2-cc-categories',
    stageMode: 'isometric',
    stageTag: 'ISO 30° // 4 CATEGORIES OF C&C STYLES',
    interactiveHint: 'Click any quadrant to inspect its runtime interaction pattern',
    subBeats: [
      {
        id: 'call-return',
        label: 'Call-Return',
        labelZh: '调用-返回类',
        badge: 'CATEGORY 1/4',
        summaryEn:
          'Components interact through synchronous invocation: caller passes control & data, waits while callee executes, and receives the return value (Client-Server, P2P, SOA).',
        summaryZh:
          '调用-返回（Call-Return）：同步调用模式，调用方移交控制权并等待结果返回（典型：Client-Server、P2P、SOA）。',
        calloutLabel: 'SIGNATURE',
        calloutEn: 'Synchronous request → wait → reply. Simple to trace, but caller & callee availability are coupled.',
        calloutZh: '特征：同步请求-等待-回复，逻辑直观但双方可用性耦合。',
        inspectorTitle: 'Category — Call-Return',
        specRows: [
          { label: 'Control Flow', value: 'Synchronous invocation & return', zh: '同步控制流移交', highlight: true },
          { label: 'Examples', value: 'Client-Server, Peer-to-Peer, SOA', zh: '客户端-服务器、P2P、SOA' },
          { label: 'Best For', value: 'Direct request/response transactions', zh: '直接请求/响应事务' },
        ],
        telemetryTitle: '4 C&C Categories',
        telemetry: [
          { metric: 'Call-Return', value: 'SYNC RPC', zh: '当前聚焦', tone: 'primary', active: true },
          { metric: 'Data Flow', value: 'STREAMING', tone: 'neutral' },
          { metric: 'Event-Based', value: 'ASYNC PUB-SUB', tone: 'neutral' },
          { metric: 'Repository', value: 'SHARED STORE', tone: 'neutral' },
        ],
      },
      {
        id: 'data-flow',
        label: 'Data Flow',
        labelZh: '数据流类',
        badge: 'CATEGORY 2/4',
        summaryEn:
          'Computation is driven by data streaming through functional transformations that turn inputs into outputs (Pipe-and-Filter, Batch Sequential).',
        summaryZh:
          '数据流（Data Flow）：以数据流动驱动计算，每个处理节点把输入流转换为输出流（典型：Pipe-and-Filter、批处理）。',
        calloutLabel: 'SIGNATURE',
        calloutEn: 'Independent stages transforming data serially — high reuse and streaming throughput.',
        calloutZh: '特征：各阶段独立串行变换，高复用、高吞吐。',
        inspectorTitle: 'Category — Data Flow',
        specRows: [
          { label: 'Driver', value: 'Continuous flow & transformation of data', zh: '数据流驱动计算', highlight: true },
          { label: 'Examples', value: 'Pipe-and-Filter, Batch Sequential', zh: '管道-过滤器、批处理序列' },
          { label: 'Best For', value: 'Compilers, ETL, streaming analytics', zh: '编译器、数据清洗、流式分析' },
        ],
        telemetryTitle: '4 C&C Categories',
        telemetry: [
          { metric: 'Call-Return', value: 'SYNC RPC', tone: 'neutral' },
          { metric: 'Data Flow', value: 'STREAMING', zh: '当前聚焦', tone: 'emerald', active: true },
          { metric: 'Event-Based', value: 'ASYNC PUB-SUB', tone: 'neutral' },
          { metric: 'Repository', value: 'SHARED STORE', tone: 'neutral' },
        ],
      },
      {
        id: 'event-based',
        label: 'Event-Based',
        labelZh: '事件驱动类',
        badge: 'CATEGORY 3/4',
        summaryEn:
          'Components interact via asynchronous events or messages. Control transfers when events occur — producers never know who listens (Publish-Subscribe, SOA).',
        summaryZh:
          '事件驱动（Event-Based）：组件通过异步事件通信，发布者与订阅者完全解耦（典型：Publish-Subscribe、异步 SOA）。',
        calloutLabel: 'SIGNATURE',
        calloutEn: 'Asynchronous broadcast to unknown recipients — maximum decoupling for dynamic systems.',
        calloutZh: '特征：异步广播给未知接收者，高度解耦、易于扩展。',
        inspectorTitle: 'Category — Event-Based',
        specRows: [
          { label: 'Control Flow', value: 'Asynchronous event occurrence', zh: '异步事件触发控制', highlight: true },
          { label: 'Examples', value: 'Publish-Subscribe, Event-Driven SOA', zh: '发布-订阅、事件驱动 SOA' },
          { label: 'Best For', value: 'GUIs, notifications, reactive feeds', zh: 'GUI 框架、消息推送、社交动态' },
        ],
        telemetryTitle: '4 C&C Categories',
        telemetry: [
          { metric: 'Call-Return', value: 'SYNC RPC', tone: 'neutral' },
          { metric: 'Data Flow', value: 'STREAMING', tone: 'neutral' },
          { metric: 'Event-Based', value: 'ASYNC PUB-SUB', zh: '当前聚焦', tone: 'amber', active: true },
          { metric: 'Repository', value: 'SHARED STORE', tone: 'neutral' },
        ],
      },
      {
        id: 'repository',
        label: 'Repository',
        labelZh: '共享仓库类',
        badge: 'CATEGORY 4/4',
        summaryEn:
          'Components interact indirectly by reading and writing a large centralized shared data store (Shared-Data, Blackboard), decoupling data producers from consumers.',
        summaryZh:
          '仓库类（Repository）：多个组件通过读写同一个中心化共享数据仓库协作（典型：Shared-Data、黑板架构）。',
        calloutLabel: 'SIGNATURE',
        calloutEn: 'Centralized persistence decouples producers from consumers and simplifies backup & integrity.',
        calloutZh: '特征：中心数据持久化，读写方解耦、便于一致性管理。',
        inspectorTitle: 'Category — Repository',
        specRows: [
          { label: 'Mechanism', value: 'Read/Write connectors to shared store', zh: '读写连接器访问共享库', highlight: true },
          { label: 'Examples', value: 'Shared-Data, Blackboard', zh: '共享数据、黑板架构' },
          { label: 'Best For', value: 'Centralized enterprise data & ACID state', zh: '集中式业务数据管理' },
        ],
        telemetryTitle: '4 C&C Categories',
        telemetry: [
          { metric: 'Call-Return', value: 'SYNC RPC', tone: 'neutral' },
          { metric: 'Data Flow', value: 'STREAMING', tone: 'neutral' },
          { metric: 'Event-Based', value: 'ASYNC PUB-SUB', tone: 'neutral' },
          { metric: 'Repository', value: 'SHARED STORE', zh: '当前聚焦', tone: 'rose', active: true },
        ],
      },
    ],
  },

  'm2-call-return': {
    stepId: 'm2-call-return',
    stageMode: 'isometric',
    stageTag: 'ISO 30° // CLIENT-SERVER vs. SOA',
    interactiveHint: 'Switch between Client-Server ATM and SOA Bus',
    subBeats: [
      {
        id: 'client-server',
        label: 'Client-Server',
        labelZh: '客户端-服务器（ATM 示例）',
        badge: 'STYLE',
        summaryEn:
          'Clients invoke services on servers via request/reply connectors (request role + reply role). Replicating servers improves availability and scalability — e.g. an ATM banking network.',
        summaryZh:
          '客户端通过 request/reply 连接器调用服务端。抽离公共服务提升复用与可修改性，服务端多副本部署则提升可用性与扩展性（如 ATM 银行网络）。',
        calloutLabel: 'DOCUMENTED PROPERTIES',
        calloutEn: 'Max concurrent clients · Invocation rate · Dynamic arrival · Local vs. remote & encryption.',
        calloutZh: '常考需记录属性：并发连接上限、调用速率、动态上下线、本地/远程及加密。',
        inspectorTitle: 'Client-Server Spec',
        specRows: [
          { label: 'Elements', value: 'Clients, Servers, Request/Reply Connector', zh: '客户端、服务器、请求/回复连接器' },
          { label: 'Attachment', value: 'Client req-port ↔ request role · Server ↔ reply role', zh: '端口与角色双向附着', highlight: true },
          { label: 'Qualities', value: 'Modifiability, Reuse, Scalability (via replication)', zh: '可修改、复用、副本扩展' },
        ],
        telemetryTitle: 'Client-Server Telemetry',
        telemetry: [
          { metric: 'Connector Roles', value: 'REQUEST + REPLY', zh: '请求与回复双角色', tone: 'primary', active: true },
          { metric: 'Server Replicas', value: 'ACTIVE-ACTIVE', zh: '支撑高可用', tone: 'emerald' },
        ],
      },
      {
        id: 'soa',
        label: 'Service-Oriented (SOA)',
        labelZh: '面向服务架构（SOA）',
        badge: 'HYBRID STYLE',
        summaryEn:
          'SOA spans both Call-Return (SOAP/REST) and Event-Based messaging. Consumers find Providers through an Enterprise Service Bus (ESB), Registry, or Orchestrator.',
        summaryZh:
          'SOA 横跨调用-返回（SOAP/REST）与事件异步消息两类，借助 ESB 企业服务总线、服务注册中心与编排器实现跨平台互操作。',
        calloutLabel: 'KEY INSIGHT',
        calloutEn: 'A service provider can simultaneously act as a service consumer of another service.',
        calloutZh: '重点特性：服务提供者也可同时充当另一服务的消费者，支持跨平台动态重组。',
        inspectorTitle: 'SOA Spec',
        specRows: [
          { label: 'Core Elements', value: 'Consumers, Providers, ESB / Registry / Orchestrator', zh: '消费者、提供者、ESB/注册表/编排器', highlight: true },
          { label: 'Connectors', value: 'SOAP / REST (sync) + Async Messaging', zh: '同步接口 + 异步消息' },
          { label: 'Qualities', value: 'Cross-platform interoperability & dynamic config', zh: '跨平台互操作、动态配置' },
        ],
        telemetryTitle: 'SOA Telemetry',
        telemetry: [
          { metric: 'Interoperability', value: 'CROSS-PLATFORM', zh: '异构系统互通', tone: 'emerald', active: true },
          { metric: 'Category', value: 'CALL + EVENT', zh: '双栖架构风格', tone: 'amber' },
        ],
      },
    ],
  },

  'm2-data-event-repo': {
    stepId: 'm2-data-event-repo',
    stageMode: 'isometric',
    stageTag: 'ISO 30° // PIPE · PUB-SUB · SHARED DATA',
    interactiveHint: 'Click tabs to morph live packet routing across 3 styles',
    subBeats: [
      {
        id: 'pipe-filter',
        label: 'Pipe-and-Filter',
        labelZh: '管道-过滤器',
        badge: 'DATA FLOW',
        summaryEn:
          'Independent Filters transform input ports to output ports serially along unidirectional Pipes that preserve data order and value. Adjacent filters must agree on the data type.',
        summaryZh:
          '过滤器（Filter）把输入变换为输出，单向管道（Pipe）保序保值地输送数据；相邻过滤器只需约定相同数据类型，无需知道彼此存在。',
        calloutLabel: 'EXAM CONSTRAINT',
        calloutEn: 'Pipes are unidirectional, preserve order & value, and adjacent filters must agree on data type.',
        calloutZh: '必考约束：管道单向、保持顺序与数值不变、相邻过滤器必须约定一致的数据类型。',
        inspectorTitle: 'Pipe-and-Filter Spec',
        specRows: [
          { label: 'Elements', value: 'Filters (transformers) + Pipes (unidirectional)', zh: '独立过滤器 + 单向管道', highlight: true },
          { label: 'Constraint', value: 'Adjacent filters must agree on data type', zh: '数据类型契约一致' },
          { label: 'Qualities', value: 'Reuse, functional composition, serial throughput', zh: '高复用、组合性强、串行高吞吐' },
        ],
        telemetryTitle: 'Pipeline Telemetry',
        telemetry: [
          { metric: 'Stages', value: 'PARSE → ENRICH → CLASSIFY', tone: 'emerald', active: true },
          { metric: 'Order Preserved', value: 'FIFO STRICT', tone: 'primary' },
        ],
      },
      {
        id: 'pub-sub',
        label: 'Publish-Subscribe',
        labelZh: '发布-订阅',
        badge: 'EVENT-BASED',
        summaryEn:
          'An Event Distributor (Event Bus) exposes announce and listen roles. Publishers broadcast events without knowing subscribers — ideal for GUIs, alerts, and social feeds.',
        summaryZh:
          '事件分发器（Event Bus）提供 announce 与 listen 角色：发布者无需知道订阅者是谁，彻底隔离事件生产方与消费方。',
        calloutLabel: 'ROLES TO REMEMBER',
        calloutEn: 'Publish ports → announce role · Subscribe ports → listen role. One component can be both!',
        calloutZh: '角色配对：发布端口 ↔ announce，订阅端口 ↔ listen；同一组件可身兼双职。',
        inspectorTitle: 'Publish-Subscribe Spec',
        specRows: [
          { label: 'Connector', value: 'Event Bus (announce & listen roles)', zh: '事件总线（发布/监听角色）', highlight: true },
          { label: 'Decoupling', value: 'Producers isolated from unknown consumers', zh: '生产与消费双方完全解耦' },
          { label: 'Examples', value: 'GUI frameworks, mailing lists, social networks', zh: 'GUI、邮件列表、社交推送' },
        ],
        telemetryTitle: 'Event Bus Telemetry',
        telemetry: [
          { metric: 'Delivery', value: '1 → MANY ASYNC', tone: 'amber', active: true },
          { metric: 'Coupling', value: 'ZERO DIRECT', tone: 'emerald' },
        ],
      },
      {
        id: 'shared-data',
        label: 'Shared-Data',
        labelZh: '共享数据仓库',
        badge: 'REPOSITORY',
        summaryEn:
          'Multiple Data Accessors read and write a central persistent Data Store through data-access connectors, decoupling producers from consumers for modifiability.',
        summaryZh:
          '多个数据访问者（Accessor）通过读写连接器共享同一持久化数据仓库，解耦读写组件并提升可修改性。',
        calloutLabel: 'TRADE-OFF',
        calloutEn: 'Great modifiability & centralized persistence, but the store can become a bottleneck or SPOF.',
        calloutZh: '权衡：便于集中管理与解耦，但中心库可能成为性能瓶颈或单点故障。',
        inspectorTitle: 'Shared-Data Spec',
        specRows: [
          { label: 'Elements', value: 'Central Data Store + Data Accessors', zh: '中心数据存储 + 读写访问组件', highlight: true },
          { label: 'Connectors', value: 'Data Reading & Writing connectors', zh: '数据读/写连接器' },
          { label: 'Qualities', value: 'Persistence, producer-consumer decoupling', zh: '持久化与解耦' },
        ],
        telemetryTitle: 'Repository Telemetry',
        telemetry: [
          { metric: 'State Authority', value: 'SINGLE SOURCE', tone: 'rose', active: true },
          { metric: 'Modifiability', value: 'HIGH', tone: 'emerald' },
        ],
      },
    ],
  },

  'm2-style-tradeoffs': {
    stepId: 'm2-style-tradeoffs',
    stageMode: 'isometric',
    stageTag: 'INTERACTIVE LAB 02 // ARCH STYLE SIMULATOR',
    interactiveHint: 'Switch styles & drag Traffic / Team / Change sliders',
    subBeats: [
      {
        id: 'style-sim',
        label: 'Architecture Style Simulator',
        labelZh: '架构风格权衡模拟器',
        badge: 'SANDBOX',
        summaryEn:
          'Switch between Layered Monolith, Microkernel, Event-Driven, and Microservices while adjusting Traffic Load, Team Size, and Change Frequency to see real trade-offs.',
        summaryZh:
          '在分层单体、微内核、事件驱动、微服务之间切换，拖动流量、团队规模与变更频率滑块，直观感受六维能力条变化与架构师诊断。',
        calloutLabel: 'TRY THIS TRAP',
        calloutEn: 'Pick Microservices with Team Size < 8 to trigger the classic "Over-engineering Warning"!',
        calloutZh: '经典体验：团队人数 < 8 时强上 Microservices，会立即触发“过度设计警告”！',
        inspectorTitle: 'Decision Heuristics',
        specRows: [
          { label: 'Small Team (<8)', value: 'Layered Monolith or Microkernel wins simplicity', zh: '小团队优先单体/微内核，避免运维爆炸', highlight: true },
          { label: 'High Burst Load', value: 'Event-Driven / Microservices scale elastically', zh: '高突发流量适合事件驱动或微服务' },
          { label: 'Core + Plugins', value: 'Microkernel isolates fast-changing extensions', zh: '核心稳定+插件多变首选微内核' },
        ],
        telemetryTitle: 'Golden Rule of Trade-offs',
        telemetry: [
          { metric: 'Silver Bullet?', value: 'NONE', zh: '没有全能架构风格', tone: 'rose', active: true },
          { metric: 'Context Matters', value: 'TEAM × LOAD × CHANGE', zh: '必须结合上下文权衡', tone: 'primary' },
        ],
      },
    ],
  },

  'm2-allocation-styles': {
    stepId: 'm2-allocation-styles',
    stageMode: 'isometric',
    stageTag: 'ISO 30° // ALLOCATION STYLES',
    interactiveHint: 'Click tabs to switch Deployment, Install & Work Assignment',
    subBeats: [
      {
        id: 'deployment',
        label: 'Deployment Style',
        labelZh: '部署风格（软硬映射）',
        badge: 'ALLOCATION 1/3',
        summaryEn:
          'Maps C&C processes onto hardware (CPUs, memory, networks) via allocated-to, plus dynamic relations: migrates-to, copy-migrates-to, and execution-migrates-to.',
        summaryZh:
          '部署风格将运行时进程映射到硬件节点，静态关系为 allocated-to，动态迁移关系包括 migrates-to、copy-migrates-to 与 execution-migrates-to。',
        calloutLabel: 'DYNAMIC RELATIONS',
        calloutEn: 'migrates-to (moves) · copy-migrates-to (sends copy, keeps original) · execution-migrates-to (moves execution only).',
        calloutZh: '三种动态迁移：整体迁走、复制迁出（保留原件）、仅迁移执行态。',
        inspectorTitle: 'Deployment Style Spec',
        specRows: [
          { label: 'Mapping', value: 'C&C Processes → Hardware Nodes', zh: '进程 → 处理器/服务器节点', highlight: true },
          { label: 'Relations', value: 'allocated-to · migrates-to · copy/exec-migrates-to', zh: '静态分配与动态迁移关系' },
          { label: 'Analysis', value: 'Performance, availability, deployability, security', zh: '支撑性能、可用性与集成测试' },
        ],
        telemetryTitle: 'Allocation Telemetry',
        telemetry: [
          { metric: 'Target World', value: 'HARDWARE', zh: 'CPU / 内存 / 网络', tone: 'rose', active: true },
          { metric: 'Migration', value: 'SUPPORTED', tone: 'emerald' },
        ],
      },
      {
        id: 'install',
        label: 'Install Style',
        labelZh: '安装风格（文件系统树）',
        badge: 'ALLOCATION 2/3',
        summaryEn:
          'Maps components onto production filesystem configuration items — executables, configs, logs, scripts — organized as a containment tree.',
        summaryZh:
          '安装风格把组件映射到生产环境文件系统树（可执行文件、配置、日志、脚本），核心关系为 allocated-to 与 containment（包含）。',
        calloutLabel: 'USAGE',
        calloutEn: 'Underpins build-and-deploy scripts and helps engineers locate production files fast.',
        calloutZh: '用途：支撑构建发布流程，并帮助运维快速定位故障配置文件。',
        inspectorTitle: 'Install Style Spec',
        specRows: [
          { label: 'Mapping', value: 'Components → Files, Folders, Config Items', zh: '组件 → 文件与配置项树', highlight: true },
          { label: 'Relations', value: 'allocated-to & containment', zh: '分配与目录包含关系' },
        ],
        telemetryTitle: 'Allocation Telemetry',
        telemetry: [
          { metric: 'Target World', value: 'FILESYSTEM TREE', zh: '生产环境目录结构', tone: 'primary', active: true },
        ],
      },
      {
        id: 'work-assignment',
        label: 'Work Assignment',
        labelZh: '工作分配风格（团队分工）',
        badge: 'ALLOCATION 3/3',
        summaryEn:
          'Maps modules onto people, teams, and organizations — forming the basis for Work Breakdown Structures (WBS), budgets, schedules, and onboarding.',
        summaryZh:
          '工作分配风格把代码模块映射到具体开发团队与组织单元，是 WBS 任务分解、预算排期与新人入职指引的依据。',
        calloutLabel: 'CONWAY CONNECTION',
        calloutEn: 'Basis for WBS, budget & schedule estimation, and inter-team communication paths.',
        calloutZh: '核心价值：WBS 分解、成本排期估算与跨团队沟通路径规划。',
        inspectorTitle: 'Work Assignment Spec',
        specRows: [
          { label: 'Mapping', value: 'Modules → Teams / Organizational Units', zh: '模块 → 研发团队/组织', highlight: true },
          { label: 'Outputs', value: 'WBS, budget estimates, schedules, onboarding', zh: 'WBS、预算、排期、新人引导' },
        ],
        telemetryTitle: 'Allocation Telemetry',
        telemetry: [
          { metric: 'Target World', value: 'TEAMS & WBS', zh: '人/团队/组织', tone: 'amber', active: true },
        ],
      },
    ],
  },

  'm2-quiz-attachment': {
    stepId: 'm2-quiz-attachment',
    stageMode: 'isometric',
    stageTag: 'QUIZ VERIFY // C&C ATTACHMENT',
    interactiveHint: 'Answer on the right to animate port-to-role attachment',
    subBeats: [
      {
        id: 'quiz-att',
        label: 'Verify Attachment',
        labelZh: '验证 C&C 唯一关系',
        badge: 'QUIZ',
        summaryEn: 'Identify how components and connectors connect in a C&C view and the exact relation name.',
        summaryZh: '选出 C&C 视图中组件与连接器的对接方式及唯一关系名称。',
        calloutLabel: 'HINT',
        calloutEn: 'Components expose ports; connectors expose roles.',
        calloutZh: '提示：组件暴露 Ports，连接器暴露 Roles。',
        inspectorTitle: 'C&C Relation Check',
        telemetryTitle: 'Relation Contrast',
        telemetry: [
          { metric: 'C&C Relation', value: 'ATTACHMENT', tone: 'emerald', active: true },
          { metric: 'Module Relations', value: 'depends-on / is-a', tone: 'neutral' },
        ],
      },
    ],
  },

  'm2-quiz-style-ids': {
    stepId: 'm2-quiz-style-ids',
    stageMode: 'isometric',
    stageTag: 'QUIZ VERIFY // IDENTIFY THE C&C STYLE',
    interactiveHint: 'Answer on the right to trigger the streaming pipeline',
    subBeats: [
      {
        id: 'quiz-style',
        label: 'Identify Style',
        labelZh: '识别流式架构风格',
        badge: 'QUIZ',
        summaryEn: 'Match the serial Parse → Enrich → Classify streaming scenario to its C&C architectural style.',
        summaryZh: '根据“独立阶段串行转换数据 + 仅约定数据类型”的特征，识别对应的 C&C 架构风格。',
        calloutLabel: 'HINT',
        calloutEn: 'Serial data transformation + unidirectional conduits + agreed data type.',
        calloutZh: '提示：串行数据转换 + 单向管道 + 数据类型一致。',
        inspectorTitle: 'Style Fingerprints',
        telemetryTitle: 'Clue Match',
        telemetry: [
          { metric: 'Pattern', value: 'PARSE → ENRICH → CLASSIFY', tone: 'emerald', active: true },
          { metric: 'Category', value: 'DATA FLOW', tone: 'primary' },
        ],
      },
    ],
  },
};
