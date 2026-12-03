import type { StepVisualSpec } from './types';

export const module1Visuals: Record<string, StepVisualSpec> = {
  'm1-what-is-architecture': {
    stepId: 'm1-what-is-architecture',
    stageMode: 'isometric',
    stageTag: 'ISO 30° // ABSTRACTION STACK',
    interactiveHint: 'Click any tier to inspect',
    subBeats: [
      {
        id: 'building-analogy',
        label: 'Building Analogy',
        labelZh: '建筑类比四层演进',
        badge: 'CONCEPT',
        summaryEn:
          'Just like constructing a skyscraper, software flows from Requirements to High-Level Architecture, then detailed blueprints (algorithms/code), and finally runtime occupancy.',
        summaryZh:
          '软件架构如同盖大楼：从需求出发，先定高层架构（Architecture），再细化为施工蓝图与代码，最后部署运维。',
        calloutLabel: 'KEY INSIGHT',
        calloutEn: 'Architecture is a set of software structures — elements held together by a relation.',
        calloutZh: '核心定义：架构是“软件结构的集合”，结构就是由某种关系连结在一起的一组元素。',
        inspectorTitle: 'Architecture Definition',
        specRows: [
          { label: 'Tier 1', value: 'Requirements → Problem & constraints', zh: '需求：明确要建什么' },
          { label: 'Tier 2', value: 'Architecture → Structures & interfaces', zh: '架构：高层骨架与关系', highlight: true },
          { label: 'Tier 3', value: 'Detailed Design → Algorithms & code', zh: '详细设计：类、算法与代码' },
          { label: 'Tier 4', value: 'Deployment → Runtime & maintenance', zh: '部署运维：真实运行环境' },
        ],
        telemetryTitle: 'Four Core Facts (Lecture 1)',
        telemetry: [
          { metric: 'Every system has SA?', value: 'YES', zh: '哪怕没刻意设计也存在', tone: 'primary', active: true },
          { metric: 'Always good quality?', value: 'NO', zh: '定义本身不保证质量', tone: 'amber' },
          { metric: 'Detail level', value: 'ABSTRACTION', zh: '只保留关键结构与公共接口', tone: 'emerald' },
        ],
      },
      {
        id: 'public-abstraction',
        label: 'Public Interface Filter',
        labelZh: '抽象与公共接口过滤',
        badge: 'ABSTRACTION',
        summaryEn:
          'Architecture intentionally suppresses private implementation details. Only the public side of interfaces — how elements interact externally — belongs in the architecture.',
        summaryZh:
          '架构本质上是“抽象”：刻意隐藏组件内部私有代码，只暴露对外交互的公共接口（Public Interface）。',
        calloutLabel: 'EXAM TRAP',
        calloutEn: 'Private helper methods & local variables are detailed design, NOT software architecture.',
        calloutZh: '常考陷阱：内部私有函数与局部变量属于详细设计，不属于软件架构视图。',
        inspectorTitle: 'Public vs. Private Boundary',
        codeBlock: {
          filename: 'OrderGateway.ts',
          language: 'TypeScript',
          lines: [
            '// ARCHITECTURAL: public contract',
            'export interface OrderPort {',
            '  placeOrder(id: string): Receipt;',
            '}',
            '// NON-ARCHITECTURAL: hidden detail',
            'function formatInternalCsv(row: any) {',
            '  return row.join(",");',
            '}',
          ],
          focusLines: [1, 2, 3, 4],
        },
        telemetryTitle: 'Abstraction X-Ray',
        telemetry: [
          { metric: 'Public Interfaces', value: 'VISIBLE', zh: '架构级关注点', tone: 'emerald', active: true },
          { metric: 'Private Internals', value: 'SUPPRESSED', zh: '在架构层被抽象隐藏', tone: 'neutral' },
          { metric: 'Focus', value: 'RELATIONS', zh: '元素间如何协作', tone: 'primary' },
        ],
      },
      {
        id: 'every-system-has-sa',
        label: 'Accidental vs. Intentional',
        labelZh: '刻意设计与无意识架构',
        badge: 'PRINCIPLE',
        summaryEn:
          'Every software system has an architecture whether or not it was planned. Without deliberate design, it decays into a tangled structure that is costly to change.',
        summaryZh:
          '每个系统天生都有架构——要么是刻意设计出的清晰结构，要么是放任演化出的“大泥球”架构。',
        calloutLabel: 'RULE OF THUMB',
        calloutEn: 'The definition of architecture is indifferent to quality — good architecture must be designed.',
        calloutZh: '架构定义本身对质量中立；好架构需要刻意权衡与文档化。',
        inspectorTitle: 'Quality Comparison',
        specRows: [
          { label: 'Accidental SA', value: 'Implicit, tangled dependencies, hard to reason', zh: '无意识形成：隐式耦合，牵一发动全身' },
          { label: 'Intentional SA', value: 'Documented structures, predictable qualities', zh: '刻意架构：结构清晰，可提前预测质量属性', highlight: true },
        ],
        telemetryTitle: 'Architecture Health',
        telemetry: [
          { metric: 'Predictability', value: 'HIGH', zh: '开发前即可评估性能/修改性', tone: 'emerald', active: true },
          { metric: 'Hidden Coupling', value: 'MINIMIZED', zh: '通过显式边界隔离变化', tone: 'primary' },
        ],
      },
    ],
  },

  'm1-structures-and-views': {
    stepId: 'm1-structures-and-views',
    stageMode: 'isometric',
    stageTag: 'ISO 30° // 3 STRUCTURE CATEGORIES',
    interactiveHint: 'Click platforms to switch architectural lens',
    subBeats: [
      {
        id: 'module-structure',
        label: 'Module (Static)',
        labelZh: '模块结构（静态）',
        badge: 'STRUCTURE 1/3',
        summaryEn:
          'Module structures partition the system into static implementation units (modules/packages/classes) assigned computational responsibilities — your main tool for modifiability.',
        summaryZh:
          '模块结构把系统划分为静态实现单元（模块、包、类），用来分配代码职责，是推理“可修改性（Modifiability）”的首要工具。',
        calloutLabel: 'KEY INSIGHT',
        calloutEn: 'Static code organization → answers: "Where do I change code if a rule changes?"',
        calloutZh: '静态代码视角 → 回答“业务规则变了该改哪个文件/包？”',
        inspectorTitle: 'Module Structure Spec',
        specRows: [
          { label: 'Elements', value: 'Modules, packages, classes, layers', zh: '静态实现单元' },
          { label: 'Relations', value: 'is-part-of, depends-on, is-a', zh: '聚合、依赖、继承', highlight: true },
          { label: 'Time Domain', value: 'Static (Design / Compile-time)', zh: '静态（设计/编译期）' },
          { label: 'Primary Quality', value: 'Modifiability & Portability', zh: '可修改性与可移植性', highlight: true },
        ],
        telemetryTitle: 'Three Categories Readout',
        telemetry: [
          { metric: 'Module', value: 'STATIC', zh: '代码组织 / 可修改性', tone: 'primary', active: true },
          { metric: 'C&C', value: 'RUNTIME', zh: '运行交互 / 性能并发', tone: 'neutral' },
          { metric: 'Allocation', value: 'NON-SW MAP', zh: '硬件部署 / 团队分工', tone: 'neutral' },
        ],
      },
      {
        id: 'cc-structure',
        label: 'C&C (Runtime)',
        labelZh: '组件与连接器（运行时）',
        badge: 'STRUCTURE 2/3',
        summaryEn:
          'Component-and-Connector (C&C) structures show elements with runtime behavior (processes, servers, data stores) and interaction pathways (connectors).',
        summaryZh:
          'C&C（组件与连接器）结构刻画系统运行时的动态行为：谁在执行、数据如何流动、哪些服务可并行或有共享存储。',
        calloutLabel: 'EXAM FAVORITE',
        calloutEn: 'Runtime questions (parallelism, shared stores, throughput, security) → always C&C structures!',
        calloutZh: '高频考点：凡是问并行执行、数据流转、共享存储、运行时性能与安全，必选 C&C 结构！',
        inspectorTitle: 'C&C Structure Spec',
        specRows: [
          { label: 'Elements', value: 'Components (ports) & Connectors (roles)', zh: '运行时组件与交互连接器' },
          { label: 'Relation', value: 'Attachment (ports ↔ roles)', zh: '唯一关系：附着（Attachment）', highlight: true },
          { label: 'Time Domain', value: 'Dynamic (Runtime)', zh: '动态（运行时）' },
          { label: 'Primary Quality', value: 'Performance, Security, Availability', zh: '性能、安全性、可用性', highlight: true },
        ],
        telemetryTitle: 'Three Categories Readout',
        telemetry: [
          { metric: 'Module', value: 'STATIC', zh: '代码组织', tone: 'neutral' },
          { metric: 'C&C', value: 'RUNTIME', zh: '并发 / 性能 / 安全', tone: 'emerald', active: true },
          { metric: 'Allocation', value: 'NON-SW MAP', zh: '硬件 / 文件 / 团队', tone: 'neutral' },
        ],
      },
      {
        id: 'allocation-structure',
        label: 'Allocation',
        labelZh: '分配结构（软硬/团队映射）',
        badge: 'STRUCTURE 3/3',
        summaryEn:
          'Allocation structures map software elements onto non-software environments: hardware processors (Deployment), file trees (Implementation/Install), and teams (Work Assignment).',
        summaryZh:
          '分配结构将软件映射到非软件世界：部署到哪些服务器（Deployment）、存放在哪些目录（Install）、由哪个团队开发（Work Assignment）。',
        calloutLabel: 'THREE SUB-TYPES',
        calloutEn: 'Deployment (SW↔HW) · Implementation (SW↔Files) · Work Assignment (SW↔Teams).',
        calloutZh: '三大子结构：部署（硬件）、实现/安装（文件系统）、工作分配（开发团队）。',
        inspectorTitle: 'Allocation Structure Spec',
        specRows: [
          { label: 'Deployment', value: 'Processes → CPUs, memory, network', zh: '进程映射到物理/云节点', highlight: true },
          { label: 'Implementation', value: 'Modules → File & directory tree', zh: '模块映射到代码/生产文件目录' },
          { label: 'Work Assignment', value: 'Modules → Engineering teams (WBS)', zh: '模块映射到团队与预算排期' },
        ],
        telemetryTitle: 'Three Categories Readout',
        telemetry: [
          { metric: 'Module', value: 'STATIC', zh: '代码组织', tone: 'neutral' },
          { metric: 'C&C', value: 'RUNTIME', zh: '运行交互', tone: 'neutral' },
          { metric: 'Allocation', value: 'HW / TEAM', zh: '部署与分工', tone: 'amber', active: true },
        ],
      },
      {
        id: 'structure-vs-view',
        label: 'Structure vs. View',
        labelZh: '结构与视图的区别',
        badge: 'DISTINCTION',
        summaryEn:
          'A structure is the actual set of elements existing in software or hardware. A view is a documented representation of a structure — like X-ray vs. skeletal views of the same body.',
        summaryZh:
          '结构（Structure）是软件/硬件中客观存在的实体；视图（View）是画给利益相关者看的文档表达——就像人体的骨骼图与血管图。',
        calloutLabel: 'ONE-LINE FORMULA',
        calloutEn: 'Architects design STRUCTURES, and document VIEWS of those structures.',
        calloutZh: '一句话秒记：架构师设计“结构（Structure）”，并用文档画出它的“视图（View）”。',
        inspectorTitle: 'Structure vs. View',
        specRows: [
          { label: 'Structure', value: 'The real elements & relations in the system', zh: '系统中真实存在的元素集合' },
          { label: 'View', value: 'A representation written/read by stakeholders', zh: '供利益相关者阅读的表达形式', highlight: true },
        ],
        telemetryTitle: 'Human Body Analogy',
        telemetry: [
          { metric: 'Body Systems', value: 'STRUCTURES', zh: '骨骼/血管真实存在', tone: 'primary' },
          { metric: 'X-Ray / Diagram', value: 'VIEWS', zh: '不同角度的投影视图', tone: 'emerald', active: true },
        ],
      },
    ],
  },

  'm1-why-important': {
    stepId: 'm1-why-important',
    stageMode: 'isometric',
    stageTag: 'ISO 30° // CHANGE BLAST RADIUS',
    interactiveHint: 'Compare Big Ball of Mud vs. Modular SA',
    subBeats: [
      {
        id: 'blast-radius-chaos',
        label: 'Without Architecture',
        labelZh: '无架构约束：变更雪崩',
        badge: 'ANTI-PATTERN',
        summaryEn:
          'Without clear architectural constraints, every module reaches into every other module. A single requirement change cascades across the entire codebase, exploding cost and schedule.',
        summaryZh:
          '缺少清晰架构约束时，模块间网状纠缠；改一个小小需求就会引发连锁反应，导致工期与缺陷失控。',
        calloutLabel: 'WHY IT HURTS',
        calloutEn: 'High coupling turns a 1-hour feature tweak into a multi-week regression nightmare.',
        calloutZh: '高耦合会让原本 1 小时的需求改动变成数周的回归测试噩梦。',
        inspectorTitle: '7 Reasons SA Matters (Lecture 2)',
        specRows: [
          { label: '1. Evolution', value: 'Reason about & manage system changes', zh: '支撑系统演进与变更管理', highlight: true },
          { label: '2. Early Prediction', value: 'Predict quality attributes before coding', zh: '编码前提前预测质量属性' },
          { label: '3. Communication', value: 'Shared language across all stakeholders', zh: '促进利益相关者沟通' },
          { label: '4–7. Control', value: 'Constraints · Assembly · Cost/Schedule · Reuse', zh: '实现约束、组件装配、成本排期、产品线复用' },
        ],
        telemetryTitle: 'Change Impact Simulation',
        telemetry: [
          { metric: 'Nodes Impacted', value: '6 / 6 (100%)', zh: '全链路红警扩散', tone: 'rose', active: true },
          { metric: 'Quality Predictability', value: 'LOW', zh: '上线后才暴露瓶颈', tone: 'rose' },
        ],
      },
      {
        id: 'blast-radius-modular',
        label: 'With Explicit SA',
        labelZh: '显式架构：隔离变化与保障质量',
        badge: 'QUALITY DRIVER',
        summaryEn:
          'Deliberate architecture isolates change inside one module and determines core quality attributes early: performance, modifiability, security, and scalability.',
        summaryZh:
          '刻意设计的架构把变更半径锁死在单个模块内，并在编码前就决定性能、可修改性、安全性与可扩展性。',
        calloutLabel: 'KEY INSIGHT',
        calloutEn: 'Quality attributes are substantially determined by the architecture — not bolted on later.',
        calloutZh: '质量属性主要由架构决定，无法等写完代码后再“打补丁”补救。',
        inspectorTitle: 'Quality Attributes Driven by SA',
        specRows: [
          { label: 'Modifiability', value: 'Limit coupling so changes stay local', zh: '控制耦合，变更局限于单模块', highlight: true },
          { label: 'Performance', value: 'Time-based behavior & shared resources', zh: '时间响应与共享资源调度' },
          { label: 'Security', value: 'Built-in authorization & safeguards', zh: '内建鉴权与安全护栏' },
          { label: 'Scalability', value: 'No hard-coded resource ceilings', zh: '避免写死资源上限' },
        ],
        telemetryTitle: 'Change Impact Simulation',
        telemetry: [
          { metric: 'Nodes Impacted', value: '1 / 6 (17%)', zh: '变化被严格隔离', tone: 'emerald', active: true },
          { metric: 'Quality Predictability', value: 'HIGH', zh: '可分析、可验证', tone: 'emerald' },
        ],
      },
    ],
  },

  'm1-four-plus-one': {
    stepId: 'm1-four-plus-one',
    stageMode: 'isometric',
    stageTag: 'ISO 30° // KRUCHTEN 4+1 VIEW MODEL',
    interactiveHint: 'Click any floating view plane or center +1 core',
    subBeats: [
      {
        id: 'logical-view',
        label: 'Logical View',
        labelZh: '逻辑视图',
        badge: 'VIEW 1/5',
        summaryEn:
          'The Logical View captures the vocabulary of the problem domain as classes and objects — focusing on functionality delivered to end-users.',
        summaryZh:
          '逻辑视图（Logical View）用类与对象刻画问题域词汇，关注系统向最终用户提供哪些核心功能。',
        calloutLabel: 'UML NOTATIONS',
        calloutEn: 'Class, Object, State, Sequence, and Communication diagrams.',
        calloutZh: '常用图：类图、对象图、状态图、时序图、通信图。',
        inspectorTitle: '4+1 View Spec — Logical',
        specRows: [
          { label: 'Audience', value: 'End-users & Domain Analysts', zh: '最终用户、业务分析师' },
          { label: 'Focus', value: 'Functional vocabulary (classes & objects)', zh: '功能分解与领域对象', highlight: true },
          { label: 'Diagrams', value: 'Class, Object, State, Sequence, Comm.', zh: '类/对象/状态/时序/通信图', highlight: true },
        ],
        telemetryTitle: '4+1 View Coverage',
        telemetry: [
          { metric: 'Logical', value: 'FUNCTIONALITY', zh: '类与对象模型', tone: 'primary', active: true },
          { metric: 'Process', value: 'CONCURRENCY', zh: '进程与同步', tone: 'neutral' },
          { metric: 'Development', value: 'CODE MODULES', zh: '包与组件组织', tone: 'neutral' },
          { metric: 'Physical', value: 'HARDWARE', zh: '节点部署拓扑', tone: 'neutral' },
          { metric: '+1 Use Case', value: 'GLUE / SCENARIOS', zh: '串联其余四视图', tone: 'amber' },
        ],
      },
      {
        id: 'process-view',
        label: 'Process View',
        labelZh: '进程视图',
        badge: 'VIEW 2/5',
        summaryEn:
          'The Process View shows how the system is composed of interacting runtime processes — addressing concurrency, synchronization, performance, and scalability.',
        summaryZh:
          '进程视图（Process View）展示运行时进程如何并发交互与同步，聚焦性能、并发与吞吐量。',
        calloutLabel: 'KEY INSIGHT',
        calloutEn: 'Think runtime threads, message queues, locks, and process synchronization.',
        calloutZh: '记忆锚点：凡是并发、线程同步、运行时控制流/数据流图，都归进程视图。',
        inspectorTitle: '4+1 View Spec — Process',
        specRows: [
          { label: 'Audience', value: 'System Integrators & Performance Eng.', zh: '系统集成师、性能工程师' },
          { label: 'Focus', value: 'Runtime processes, concurrency & sync', zh: '运行时进程并发与同步', highlight: true },
          { label: 'Diagrams', value: 'Activity, Control/Data Flow Charts', zh: '活动图、控制流/数据流图', highlight: true },
        ],
        telemetryTitle: '4+1 View Coverage',
        telemetry: [
          { metric: 'Logical', value: 'FUNCTIONALITY', tone: 'neutral' },
          { metric: 'Process', value: 'CONCURRENCY', zh: '当前聚焦', tone: 'emerald', active: true },
          { metric: 'Development', value: 'CODE MODULES', tone: 'neutral' },
          { metric: 'Physical', value: 'HARDWARE', tone: 'neutral' },
          { metric: '+1 Use Case', value: 'GLUE / SCENARIOS', tone: 'amber' },
        ],
      },
      {
        id: 'development-view',
        label: 'Development View',
        labelZh: '开发视图',
        badge: 'VIEW 3/5',
        summaryEn:
          'The Development (Implementation) View shows how actual software modules — libraries, packages, and subsystems — are organized inside the codebase.',
        summaryZh:
          '开发视图（Development View）面向程序员，展示代码库中包、库与子系统的静态组织结构。',
        calloutLabel: 'EXAM MAPPING',
        calloutEn: 'Development View ↔ Component & Package diagrams.',
        calloutZh: '必考对应：开发视图 ↔ 组件图（Component）与包图（Package）。',
        inspectorTitle: '4+1 View Spec — Development',
        specRows: [
          { label: 'Audience', value: 'Programmers & Software Managers', zh: '程序员、研发经理' },
          { label: 'Focus', value: 'Libraries, packages, subsystems, builds', zh: '代码库模块组织与依赖管理', highlight: true },
          { label: 'Diagrams', value: 'Component & Package diagrams', zh: '组件图、包图', highlight: true },
        ],
        telemetryTitle: '4+1 View Coverage',
        telemetry: [
          { metric: 'Logical', value: 'FUNCTIONALITY', tone: 'neutral' },
          { metric: 'Process', value: 'CONCURRENCY', tone: 'neutral' },
          { metric: 'Development', value: 'CODE MODULES', zh: '当前聚焦', tone: 'primary', active: true },
          { metric: 'Physical', value: 'HARDWARE', tone: 'neutral' },
          { metric: '+1 Use Case', value: 'GLUE / SCENARIOS', tone: 'amber' },
        ],
      },
      {
        id: 'physical-view',
        label: 'Physical View',
        labelZh: '物理视图',
        badge: 'VIEW 4/5',
        summaryEn:
          'The Physical View maps software components onto system hardware — servers, processors, network links — for availability, topology, and installation planning.',
        summaryZh:
          '物理视图（Physical View）面向运维与系统工程师，描述软件如何部署到具体硬件服务器与网络节点上。',
        calloutLabel: 'EXAM MAPPING',
        calloutEn: 'Physical View ↔ UML Deployment Diagram.',
        calloutZh: '必考对应：物理视图 ↔ UML 部署图（Deployment Diagram）。',
        inspectorTitle: '4+1 View Spec — Physical',
        specRows: [
          { label: 'Audience', value: 'System / DevOps Engineers', zh: '系统工程师、运维' },
          { label: 'Focus', value: 'Hardware nodes & software distribution', zh: '硬件拓扑与进程分布', highlight: true },
          { label: 'Diagrams', value: 'UML Deployment Diagram', zh: 'UML 部署图', highlight: true },
        ],
        telemetryTitle: '4+1 View Coverage',
        telemetry: [
          { metric: 'Logical', value: 'FUNCTIONALITY', tone: 'neutral' },
          { metric: 'Process', value: 'CONCURRENCY', tone: 'neutral' },
          { metric: 'Development', value: 'CODE MODULES', tone: 'neutral' },
          { metric: 'Physical', value: 'HARDWARE', zh: '当前聚焦', tone: 'rose', active: true },
          { metric: '+1 Use Case', value: 'GLUE / SCENARIOS', tone: 'amber' },
        ],
      },
      {
        id: 'use-case-view',
        label: '+1 Use Case View',
        labelZh: '+1 用例视图（中枢）',
        badge: 'THE +1 GLUE',
        summaryEn:
          'The Use Case View is the "+1" that captures requirements as user scenarios and ties the Logical, Process, Development, and Physical views together into one consistent story.',
        summaryZh:
          '用例视图就是“4+1”中的“+1”：它以典型用户场景捕获需求，并将逻辑、进程、开发、物理四个视图紧密串联验证。',
        calloutLabel: '3 USES OF DOCUMENTATION',
        calloutEn: 'Education (onboarding) · Stakeholder communication · Basis for analysis & construction.',
        calloutZh: '架构文档三大用途：新人教育（Education）、利益相关者沟通、分析与施工依据。',
        inspectorTitle: '4+1 View Spec — +1 Scenarios',
        specRows: [
          { label: 'Role', value: 'Ties all 4 views together & validates design', zh: '串联并验证全部四大视图', highlight: true },
          { label: 'Diagrams', value: 'Use Case Diagrams & Scenario descriptions', zh: '用例图与关键场景描述' },
          { label: 'Author', value: 'Philippe Kruchten (IEEE Software, 1995)', zh: '经典出处：Kruchten 1995' },
        ],
        telemetryTitle: '4+1 View Coverage',
        telemetry: [
          { metric: 'Logical', value: 'LINKED', tone: 'primary' },
          { metric: 'Process', value: 'LINKED', tone: 'emerald' },
          { metric: 'Development', value: 'LINKED', tone: 'primary' },
          { metric: 'Physical', value: 'LINKED', tone: 'rose' },
          { metric: '+1 Use Case', value: 'CENTER CORE', zh: '全局枢纽', tone: 'amber', active: true },
        ],
      },
    ],
  },

  'm1-layered-sandbox': {
    stepId: 'm1-layered-sandbox',
    stageMode: 'isometric',
    stageTag: 'INTERACTIVE LAB 01 // LAYERED DEPENDENCY',
    interactiveHint: 'Click Source Layer → Target Layer to test dependency rules',
    subBeats: [
      {
        id: 'layered-lab',
        label: 'Layered Dependency Lab',
        labelZh: '分层依赖沙盒实验',
        badge: 'SANDBOX',
        summaryEn:
          'Test Closed vs. Open Layers hands-on: click a source layer, then a target layer. Watch how strict isolation blocks layer-skipping and how upward calls trigger a DIP alert.',
        summaryZh:
          '动手验证封闭分层（Closed）与开放分层（Open）：依次点击“源层 → 目标层”连线，观察跨层调用与向上反向依赖的实时判定。',
        calloutLabel: 'LAB MISSION',
        calloutEn: 'Try: (1) Presentation → Business (OK), (2) Presentation → Persistence in Closed vs Open, (3) Database → Business (Upward violation → DIP!).',
        calloutZh: '推荐实验：① 相邻向下调用；② 切换 Closed/Open 测试跨层调用；③ 尝试反向向上调用触发 DIP 警告。',
        inspectorTitle: 'Allowed-to-Use Rules',
        specRows: [
          { label: 'target === src + 1', value: 'LEGAL — Adjacent downward call', zh: '合法：标准相邻向下调用', highlight: true },
          { label: 'target > src + 1', value: 'OPEN: Warn · CLOSED: Violation', zh: '跨层：开放模式警告 / 封闭模式报错' },
          { label: 'target <= src', value: 'VIOLATION — Cyclic / Upward (use DIP)', zh: '严重违规：向上/循环依赖，需用依赖倒置' },
        ],
        telemetryTitle: 'Layered Style Qualities',
        telemetry: [
          { metric: 'Relation', value: 'ALLOWED-TO-USE', zh: '单向允许使用关系', tone: 'primary', active: true },
          { metric: 'Gains', value: 'PORTABILITY + MOD', zh: '提升可移植性与可修改性', tone: 'emerald' },
          { metric: 'Trade-off', value: 'LATENCY OVERHEAD', zh: '封闭层过多增加转发开销', tone: 'amber' },
        ],
      },
    ],
  },

  'm1-six-module-styles': {
    stepId: 'm1-six-module-styles',
    stageMode: 'isometric',
    stageTag: 'ISO 30° // 6 IMPORTANT MODULE STYLES',
    interactiveHint: 'Step or click tabs to morph the 6 module styles',
    subBeats: [
      {
        id: 'decomposition',
        label: 'Decomposition',
        labelZh: '分解风格',
        badge: 'STYLE 1/6',
        summaryEn:
          'Decomposition partitions the overall system into modules and submodules using the is-part-of relation, clarifying who owns each responsibility.',
        summaryZh:
          '分解风格（Decomposition）使用“is-part-of（包含/聚合）”关系将大系统拆解为子模块，明确职责归属。',
        calloutLabel: 'RELATION',
        calloutEn: 'is-part-of (aggregation) — foundation for modifiability & work assignment.',
        calloutZh: '核心关系：is-part-of（部分-整体），是模块化分工的基础。',
        inspectorTitle: 'Module Style — Decomposition',
        specRows: [
          { label: 'Elements', value: 'Modules & Submodules', zh: '模块与子模块' },
          { label: 'Relation', value: 'is-part-of (aggregation)', zh: '包含关系', highlight: true },
          { label: 'Usage', value: 'Responsibility allocation & modifiability', zh: '职责分配、隔离变更' },
        ],
        telemetryTitle: 'Module Relations Map',
        telemetry: [
          { metric: 'is-part-of', value: 'ACTIVE', zh: '分解风格主关系', tone: 'primary', active: true },
          { metric: 'depends-on', value: 'USES / LAYERED', tone: 'neutral' },
          { metric: 'is-a', value: 'GENERALIZATION', tone: 'neutral' },
        ],
      },
      {
        id: 'uses',
        label: 'Uses',
        labelZh: '使用依赖风格',
        badge: 'STYLE 2/6',
        summaryEn:
          'The Uses style shows which modules depend on others (depends-on) to function correctly — essential for incremental builds and change-impact analysis.',
        summaryZh:
          '使用风格（Uses）刻画模块间的“depends-on”依赖网，用于增量开发（确定最小可运行子集）与变更影响分析。',
        calloutLabel: 'KEY INSIGHT',
        calloutEn: 'No cycles in Uses lets you build and test minimal working subsets incrementally.',
        calloutZh: '无环的 Uses 依赖图支持“由底向上”增量交付可运行子集。',
        inspectorTitle: 'Module Style — Uses',
        specRows: [
          { label: 'Elements', value: 'Modules / Procedures', zh: '模块/过程单元' },
          { label: 'Relation', value: 'depends-on (uses)', zh: '依赖关系', highlight: true },
          { label: 'Usage', value: 'Incremental development & impact analysis', zh: '增量构建与影响评估' },
        ],
        telemetryTitle: 'Module Relations Map',
        telemetry: [
          { metric: 'is-part-of', value: 'DECOMPOSITION', tone: 'neutral' },
          { metric: 'depends-on', value: 'ACTIVE', zh: '使用风格主关系', tone: 'emerald', active: true },
          { metric: 'is-a', value: 'GENERALIZATION', tone: 'neutral' },
        ],
      },
      {
        id: 'generalization',
        label: 'Generalization',
        labelZh: '泛化/继承风格',
        badge: 'STYLE 3/6',
        summaryEn:
          'Generalization relates modules by is-a (inheritance/specialization), capturing shared abstractions in a parent so subclasses extend without duplicating logic.',
        summaryZh:
          '泛化风格（Generalization）通过“is-a（继承）”抽象共性，子类复用父类并按需特化，提升复用与扩展性。',
        calloutLabel: 'RELATION',
        calloutEn: 'is-a (generalization / specialization) — OO inheritance hierarchy.',
        calloutZh: '核心关系：is-a（泛化/特化），对应面向对象继承树。',
        inspectorTitle: 'Module Style — Generalization',
        specRows: [
          { label: 'Elements', value: 'Parent & Child modules/classes', zh: '父类与子类模块' },
          { label: 'Relation', value: 'is-a (specialization)', zh: '继承/特化关系', highlight: true },
          { label: 'Usage', value: 'Exploiting commonality & reuse', zh: '抽取共性、代码复用' },
        ],
        telemetryTitle: 'Module Relations Map',
        telemetry: [
          { metric: 'is-part-of', value: 'DECOMPOSITION', tone: 'neutral' },
          { metric: 'depends-on', value: 'USES / LAYERED', tone: 'neutral' },
          { metric: 'is-a', value: 'ACTIVE', zh: '泛化风格主关系', tone: 'amber', active: true },
        ],
      },
      {
        id: 'layered',
        label: 'Layered',
        labelZh: '分层风格',
        badge: 'STYLE 4/6',
        summaryEn:
          'The Layered style groups cohesive modules into ordered layers connected unidirectionally by allowed-to-use, maximizing portability and modifiability.',
        summaryZh:
          '分层风格（Layered）将内聚模块按层次堆叠，用单向“allowed-to-use”隔离上下层变化，大幅提升可移植性与可修改性。',
        calloutLabel: 'RELATION',
        calloutEn: 'allowed-to-use (strictly downward — never upward!).',
        calloutZh: '核心关系：allowed-to-use（仅允许向下使用，禁止反向向上）。',
        inspectorTitle: 'Module Style — Layered',
        specRows: [
          { label: 'Elements', value: 'Ordered Layers (sets of modules)', zh: '有序软件层' },
          { label: 'Relation', value: 'allowed-to-use (unidirectional)', zh: '单向允许使用', highlight: true },
          { label: 'Usage', value: 'Portability & Modifiability', zh: '可移植性与可修改性' },
        ],
        telemetryTitle: 'Module Relations Map',
        telemetry: [
          { metric: 'allowed-to-use', value: 'ACTIVE', zh: '分层核心约束', tone: 'primary', active: true },
          { metric: 'Direction', value: 'TOP → DOWN', zh: '严禁逆向调用', tone: 'emerald' },
        ],
      },
      {
        id: 'aspects',
        label: 'Aspects (AOP)',
        labelZh: '切面风格（AOP）',
        badge: 'STYLE 5/6',
        summaryEn:
          'The Aspects style isolates crosscutting concerns — logging, access control, transaction management — into aspect modules that weave across core modules cleanly.',
        summaryZh:
          '切面风格（Aspects）源自 AOP，将日志、鉴权、事务等“横切关注点（Crosscutting Concerns）”抽离出来，避免污染业务代码。',
        calloutLabel: 'CLASSIC EXAMPLES',
        calloutEn: 'Logging · Access Control / Security · Transaction Management.',
        calloutZh: '课件三大经典横切例子：日志（Logging）、访问控制、事务管理。',
        inspectorTitle: 'Module Style — Aspects',
        specRows: [
          { label: 'Elements', value: 'Aspect modules + Base modules', zh: '切面模块 + 核心业务模块' },
          { label: 'Relation', value: 'crosscuts (weaves into)', zh: '横切织入关系', highlight: true },
          { label: 'Usage', value: 'Modularize logging, auth, transactions', zh: '消除散落重复的横切代码' },
        ],
        telemetryTitle: 'Crosscutting Plane',
        telemetry: [
          { metric: 'Concerns', value: 'LOG / AUTH / TX', zh: '横切关注点', tone: 'rose', active: true },
          { metric: 'Paradigm', value: 'AOP', zh: '面向切面编程', tone: 'primary' },
        ],
      },
      {
        id: 'data-model',
        label: 'Data Model',
        labelZh: '数据模型风格',
        badge: 'STYLE 6/6',
        summaryEn:
          'The Data Model style describes persistent data entities and their 1:1, 1:N, and M:N relationships, preventing redundancy and enforcing data consistency.',
        summaryZh:
          '数据模型风格（Data Model）定义数据实体及其 1:1、1:N、M:N 基数关系，防止数据冗余与不一致。',
        calloutLabel: 'QUALITY GOAL',
        calloutEn: 'Guides DB implementation and enforces data quality by avoiding redundancy.',
        calloutZh: '核心价值：指导数据库建模、消除冗余、保障数据一致性。',
        inspectorTitle: 'Module Style — Data Model',
        specRows: [
          { label: 'Elements', value: 'Data Entities & Attributes', zh: '数据实体与属性' },
          { label: 'Relation', value: '1:1, 1:N, M:N Cardinality', zh: '一对一 / 一对多 / 多对多', highlight: true },
          { label: 'Usage', value: 'Data quality, no redundancy/inconsistency', zh: '消除冗余与不一致' },
        ],
        telemetryTitle: 'Data Integrity',
        telemetry: [
          { metric: 'Cardinality', value: '1:1 · 1:N · M:N', zh: '实体关联基数', tone: 'emerald', active: true },
          { metric: 'Redundancy', value: 'ELIMINATED', zh: '规范化约束', tone: 'primary' },
        ],
      },
    ],
  },

  'm1-quiz-structures': {
    stepId: 'm1-quiz-structures',
    stageMode: 'isometric',
    stageTag: 'QUIZ VERIFY // STRUCTURES & 4+1',
    interactiveHint: 'Answer on the right to spotlight the matching structure',
    subBeats: [
      {
        id: 'quiz-structures',
        label: 'Verify Structures',
        labelZh: '验证三大结构分类',
        badge: 'QUIZ',
        summaryEn: 'Select the structure category that answers runtime parallelism and data progression.',
        summaryZh: '选出用于分析“运行时并行性”与“数据流转”的架构结构类别，作答后左侧蓝图将高亮验证。',
        calloutLabel: 'HINT',
        calloutEn: 'Look for the keyword "at run-time" and "parallel".',
        calloutZh: '关键词提示：运行时（run-time）、并行执行（parallel）。',
        inspectorTitle: 'Quiz Verification',
        telemetryTitle: 'Structure Keyword Map',
        telemetry: [
          { metric: 'Static / Code Change', value: 'MODULE', tone: 'primary' },
          { metric: 'Parallel / Runtime Flow', value: 'C&C', tone: 'emerald', active: true },
          { metric: 'Hardware / Team Map', value: 'ALLOCATION', tone: 'amber' },
        ],
      },
    ],
  },

  'm1-quiz-views': {
    stepId: 'm1-quiz-views',
    stageMode: 'isometric',
    stageTag: 'QUIZ VERIFY // 4+1 & LAYERED',
    interactiveHint: 'Answer on the right to verify the +1 core & allowed-to-use',
    subBeats: [
      {
        id: 'quiz-views',
        label: 'Verify 4+1 & Layered',
        labelZh: '验证 4+1 枢纽与分层关系',
        badge: 'QUIZ',
        summaryEn: 'Identify the "+1" glue view in Kruchten’s model and the style using allowed-to-use.',
        summaryZh: '选出 Kruchten 4+1 模型中串联四视图的“+1”视图，以及采用 allowed-to-use 关系的模块风格。',
        calloutLabel: 'HINT',
        calloutEn: 'Which view captures requirements as scenarios and binds all four others?',
        calloutZh: '提示：哪个视图以用户场景捕获需求并把其余四视图拧成一股绳？',
        inspectorTitle: 'Quiz Verification',
        telemetryTitle: 'Quick Memory Check',
        telemetry: [
          { metric: 'The "+1" Glue', value: 'USE CASE VIEW', tone: 'amber', active: true },
          { metric: 'allowed-to-use', value: 'LAYERED STYLE', tone: 'primary', active: true },
        ],
      },
    ],
  },
};
