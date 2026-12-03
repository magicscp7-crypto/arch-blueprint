import type { StepVisualSpec } from './types';

export const module4Visuals: Record<string, StepVisualSpec> = {
  'm4-quality-attributes': {
    stepId: 'm4-quality-attributes',
    stageMode: 'isometric',
    stageTag: 'ISO 30° // QUALITY MODELS TAXONOMY',
    interactiveHint: 'Click each quality model block to compare',
    subBeats: [
      {
        id: 'attr-vs-req',
        label: 'Attribute vs. Requirement',
        labelZh: '质量属性 vs. 质量需求',
        badge: 'FOUNDATION',
        summaryEn:
          'A Quality Attribute is a measurable/testable property showing how well stakeholder needs are met. A Quality Requirement specifies the exact acceptable values required.',
        summaryZh:
          '质量属性（Quality Attribute）是可度量、可测试的系统特性；质量需求（Quality Requirement）则把该属性落到可接受的具体数值门槛上。',
        calloutLabel: 'EXAM WARNING',
        calloutEn: 'Omitting a quality attribute from the spec implies it is NOT important!',
        calloutZh: '课件提醒：如果在需求规格书里漏写了某个质量属性，默认意味着“它不重要”！',
        inspectorTitle: 'Quality Definitions',
        specRows: [
          { label: 'Quality Attribute', value: 'Measurable/testable property (e.g. reliability)', zh: '可度量、可测试的系统特性', highlight: true },
          { label: 'Quality Requirement', value: 'Specification of acceptable target values', zh: '该属性必须达到的明确阈值' },
        ],
        telemetryTitle: '4 Course Quality Models',
        telemetry: [
          { metric: 'McCall', value: '3 PRODUCT USES', tone: 'primary' },
          { metric: 'Boehm', value: 'EXTENDED SUBSET', tone: 'neutral' },
          { metric: 'ISO/IEC 9126-1', value: '6 CHARACTERISTICS', tone: 'emerald' },
          { metric: 'Moore (Course Main)', value: '3 CATEGORIES', tone: 'rose', active: true },
        ],
      },
      {
        id: 'mccall-boehm-iso',
        label: 'McCall · Boehm · ISO 9126',
        labelZh: '三大经典质量模型对比',
        badge: 'MODELS',
        summaryEn:
          'McCall groups quality into Product Revision, Operations, and Transition; Boehm extends McCall; ISO/IEC 9126-1:2001 defines 6 pillars: Functionality, Reliability, Usability, Efficiency, Maintainability, Portability.',
        summaryZh:
          'McCall 按修订/运行/迁移三类划分；Boehm 在此基础上补充属性；ISO/IEC 9126-1 规定六大特性（功能、可靠、易用、效率、可维护、可移植）。',
        calloutLabel: 'ISO 9126-1 SIX PILLARS',
        calloutEn: 'F-R-U-E-M-P: Functionality, Reliability, Usability, Efficiency, Maintainability, Portability.',
        calloutZh: '六大特性口诀：功、可、易、效、维、移（FRUEMP）。',
        inspectorTitle: 'Classic Models Comparison',
        specRows: [
          { label: 'McCall', value: 'Product Revision · Operations · Transition', zh: '产品修订、产品运行、产品迁移' },
          { label: 'Boehm', value: 'Common subset with McCall + extra attributes', zh: '与 McCall 有交集并补充新属性' },
          { label: 'ISO/IEC 9126-1', value: 'Functionality, Reliability, Usability, Efficiency, Maintainability, Portability', zh: '国际标准六大质量特性', highlight: true },
        ],
        telemetryTitle: 'Model Focus',
        telemetry: [
          { metric: 'Course Primary', value: 'MOORE MODEL', tone: 'rose', active: true },
          { metric: 'Standard', value: 'ISO 9126-1:2001', tone: 'emerald' },
        ],
      },
    ],
  },

  'm4-moore-categories': {
    stepId: 'm4-moore-categories',
    stageMode: 'isometric',
    stageTag: 'ISO 30° // MOORE 3 QUALITY CATEGORIES (X-RENT CRS)',
    interactiveHint: 'Click any zone to scan X-Rent CRS examples',
    subBeats: [
      {
        id: 'observable',
        label: 'Observable at Runtime',
        labelZh: '运行时可观测属性',
        badge: 'MOORE 1/3',
        summaryEn:
          'Observable during execution: Functionality, Performance, Reliability, and Usability — seen directly when X-Rent CRS runs (concurrent users, instant payment charge, reservation review).',
        summaryZh:
          '运行时可观测（Observable）：功能性、性能、可靠性、易用性——系统跑起来就能直接体验到（如 CRS 并发人数、确认后立即扣款、支付前核对订单）。',
        calloutLabel: 'X-RENT CRS EXAMPLES',
        calloutEn: 'Performance = concurrent CRS users · Reliability = instant payment charge · Usability = review before paying.',
        calloutZh: 'CRS 真题举例：并发访问（性能）、即时扣款（可靠）、支付前预览（易用）。',
        inspectorTitle: 'Moore Category 1',
        specRows: [
          { label: 'Attributes', value: 'Functionality, Performance, Reliability, Usability', zh: '功能、性能、可靠、易用', highlight: true },
          { label: 'When Visible', value: 'During live execution', zh: '软件运行期间直接可见' },
        ],
        telemetryTitle: 'Moore 3-Zone Scanner',
        telemetry: [
          { metric: 'Observable', value: 'FUNC/PERF/REL/USAB', tone: 'emerald', active: true },
          { metric: 'Not Observable', value: 'MOD/REUSE/TEST', tone: 'neutral' },
          { metric: 'Intrinsic', value: 'TRACE/CONS/COMP', tone: 'neutral' },
        ],
      },
      {
        id: 'not-observable',
        label: 'Not Observable',
        labelZh: '运行时不可观测属性',
        badge: 'MOORE 2/3',
        summaryEn:
          'Not observable during execution: Modifiability, Reusability, Testability (+ Portability in CRS: running on Windows & Linux; reusing the Rental class for other products).',
        summaryZh:
          '运行时不可观测（Not Observable）：可修改性、可复用性、可测试性（CRS 例：Windows/Linux 可移植、Rental 类复用于其他商品、表单可测试）。',
        calloutLabel: 'EXAM TRAP',
        calloutEn: 'Testability is NOT observable during execution — don’t confuse it with running a test!',
        calloutZh: '高频易错：Testability（可测试性）属于“运行时不可观测”，不是第一类！',
        inspectorTitle: 'Moore Category 2',
        specRows: [
          { label: 'Attributes', value: 'Modifiability, Reusability, Testability (+ Portability)', zh: '可修改、可复用、可测试、可移植', highlight: true },
          { label: 'CRS Example', value: 'Rental class reused for non-car products', zh: 'Rental 类复用到其他租赁产品' },
        ],
        telemetryTitle: 'Moore 3-Zone Scanner',
        telemetry: [
          { metric: 'Observable', value: 'FUNC/PERF/REL/USAB', tone: 'neutral' },
          { metric: 'Not Observable', value: 'MOD/REUSE/TEST', tone: 'amber', active: true },
          { metric: 'Intrinsic', value: 'TRACE/CONS/COMP', tone: 'neutral' },
        ],
      },
      {
        id: 'intrinsic',
        label: 'Intrinsic to Architecture',
        labelZh: '架构/设计固有属性',
        badge: 'MOORE 3/3',
        summaryEn:
          'Intrinsic to the architecture/design: Traceability (tracing a Rental change to affected classes), Consistency (every CRS page keeps menus on the left), and Completeness (all reqs in UML).',
        summaryZh:
          '架构固有属性（Intrinsic）：可追溯性（Traceability）、一致性（Consistency，如全站左侧菜单统一）、完整性（Completeness，UML 覆盖全部需求）。',
        calloutLabel: 'KEY INSIGHT',
        calloutEn: 'Intrinsic qualities must be designed into the blueprint from day one — never bolted on later.',
        calloutZh: '固有属性必须在蓝图设计阶段就内建进去，事后无法修补。',
        inspectorTitle: 'Moore Category 3',
        specRows: [
          { label: 'Attributes', value: 'Traceability, Consistency, Completeness', zh: '可追溯性、一致性、完整性', highlight: true },
          { label: 'CRS Example', value: 'Left-side menus consistent across all CRS pages', zh: '所有 CRS 页面菜单统一居左' },
        ],
        telemetryTitle: 'Moore 3-Zone Scanner',
        telemetry: [
          { metric: 'Observable', value: 'FUNC/PERF/REL/USAB', tone: 'neutral' },
          { metric: 'Not Observable', value: 'MOD/REUSE/TEST', tone: 'neutral' },
          { metric: 'Intrinsic', value: 'TRACE/CONS/COMP', tone: 'rose', active: true },
        ],
      },
    ],
  },

  'm4-evaluation-techniques': {
    stepId: 'm4-evaluation-techniques',
    stageMode: 'isometric',
    stageTag: 'ISO 30° // 3 EVALUATION CATEGORIES',
    interactiveHint: 'Click each evaluation pillar to inspect static vs. dynamic methods',
    subBeats: [
      {
        id: 'reviews',
        label: 'A. Design Reviews',
        labelZh: 'A. 软件设计评审（静态）',
        badge: 'STATIC',
        summaryEn:
          'Static peer examination of design artefacts along a formality ladder: Informal Review → Walkthrough → Technical Review → Formal Inspection (checklists + metrics).',
        summaryZh:
          '静态人工评审设计产物，按正式程度递增：非正式评审 → 走查 → 技术评审 → 正式检查（清单+度量），越早发现缺陷成本越低。',
        calloutLabel: 'FORMALITY ORDER',
        calloutEn: 'Informal < Walkthrough < Technical Review < Formal Inspection.',
        calloutZh: '严谨度：非正式 < 走查 < 技术评审 < 正式检查。',
        inspectorTitle: 'Category A — Reviews',
        specRows: [
          { label: 'Type', value: 'Static (human examination of artefacts)', zh: '静态人工检查', highlight: true },
          { label: 'Ladder', value: 'Informal → Walkthrough → Tech Review → Inspection', zh: '四级正式程度递增' },
        ],
        telemetryTitle: 'Evaluation Mode',
        telemetry: [
          { metric: 'Execution Needed?', value: 'NO (STATIC)', tone: 'primary', active: true },
        ],
      },
      {
        id: 'static-analysis',
        label: 'B. Static Analysis',
        labelZh: 'B. 静态分析（故障树/交叉检查）',
        badge: 'STATIC',
        summaryEn:
          'Non-executable analysis of models and diagrams: Fault-Tree Analysis reasons backward from a top-level failure to root event combinations, plus automated model cross-checking.',
        summaryZh:
          '不运行代码的模型静态分析：典型为故障树分析（Fault-Tree Analysis，从顶层故障逆推底层组合原因）以及模型自动化交叉检查。',
        calloutLabel: 'FAULT-TREE LOGIC',
        calloutEn: 'Top Failure ← OR/AND Gates ← Leaf Causes (reason backward before building!).',
        calloutZh: '故障树：从灾难结果出发，通过 AND/OR 逻辑门逆推根因组合。',
        inspectorTitle: 'Category B — Static Analysis',
        specRows: [
          { label: 'Fault-Tree Analysis', value: 'Reasons backward from failure to cause combinations', zh: '由故障结果逆向推导根因组合', highlight: true },
          { label: 'Cross-Checking', value: 'Automated consistency checks across UML models', zh: '自动化跨模型一致性校验' },
        ],
        telemetryTitle: 'Evaluation Mode',
        telemetry: [
          { metric: 'Execution Needed?', value: 'NO (STATIC)', tone: 'amber', active: true },
        ],
      },
      {
        id: 'sim-proto',
        label: 'C. Simulation & Prototyping',
        labelZh: 'C. 仿真与原型（动态）',
        badge: 'DYNAMIC',
        summaryEn:
          'Dynamic evaluation before full build: Simulation models behavioral traits of a critical system, while Prototyping rapidly builds a working early version to validate user expectations.',
        summaryZh:
          '动态评估技术：仿真（Simulation）用模型模拟关键系统行为，原型（Prototyping）则快速搭建可运行雏形让用户提前验收。',
        calloutLabel: 'DYNAMIC DIFFERENCE',
        calloutEn: 'Unlike A & B, Simulation & Prototyping execute behavior dynamically before full construction.',
        calloutZh: '与前两类的本质区别：仿真与原型都是“动态执行”验证。',
        inspectorTitle: 'Category C — Dynamic',
        specRows: [
          { label: 'Simulation', value: 'Models behavioral traits of critical running systems', zh: '关键系统行为动态仿真', highlight: true },
          { label: 'Prototyping', value: 'Rapid early working version for user feedback', zh: '快速构建早期可运行原型' },
        ],
        telemetryTitle: 'Evaluation Mode',
        telemetry: [
          { metric: 'Execution Needed?', value: 'YES (DYNAMIC)', tone: 'emerald', active: true },
        ],
      },
    ],
  },

  'm4-atam': {
    stepId: 'm4-atam',
    stageMode: 'isometric',
    stageTag: 'ISO 30° // ATAM SCENARIO & TRADEOFF SEESAW',
    interactiveHint: 'Step through 6-Part Scenario → Utility Tree → Tradeoff Points',
    subBeats: [
      {
        id: 'six-part-scenario',
        label: '6-Part Scenario',
        labelZh: '六要素质量属性场景',
        badge: 'ATAM 1/3',
        summaryEn:
          'ATAM turns vague wishes ("make it fast") into testable 6-part Quality Attribute Scenarios: Source → Stimulus → Environment → Artifact → Response → Response Measure.',
        summaryZh:
          'ATAM 用六要素场景把模糊口号（“要快、要安全”）变成可量化指标：刺激源 → 刺激 → 环境 → 制品 → 响应 → 响应度量。',
        calloutLabel: '6 PARTS IN ORDER',
        calloutEn: 'Source · Stimulus · Environment · Artifact · Response · Response Measure.',
        calloutZh: '必背六要素顺序：来源、刺激、环境、制品、响应、响应度量。',
        inspectorTitle: '6-Part Scenario Example',
        specRows: [
          { label: 'Source / Stimulus', value: '10k shoppers / Flash Sale checkout spike', zh: '万人抢购并发冲击' },
          { label: 'Environment / Artifact', value: 'Peak load / Order Checkout Service', zh: '高峰负载 / 订单服务' },
          { label: 'Response / Measure', value: 'Process orders / 99th latency < 200ms', zh: '正常成交且 P99 < 200ms', highlight: true },
        ],
        telemetryTitle: 'ATAM Precision',
        telemetry: [
          { metric: 'Measurable?', value: 'YES (<200ms)', tone: 'emerald', active: true },
        ],
      },
      {
        id: 'utility-tree',
        label: 'Utility Tree',
        labelZh: '效用树（优先级分解）',
        badge: 'ATAM 2/3',
        summaryEn:
          'The Utility Tree decomposes top-level Quality Attributes into prioritized concrete scenarios (High/Medium/Low business value & architectural risk), focusing evaluation effort.',
        summaryZh:
          '效用树（Utility Tree）把顶层质量属性逐层拆解为按“业务价值 × 技术风险”排优的具体场景，帮团队聚焦最关键风险。',
        calloutLabel: 'PURPOSE',
        calloutEn: 'Utility Tree makes "good enough" measurable and prioritizes what ATAM evaluates first.',
        calloutZh: '效用树把“足够好”量化，并决定先评估哪些高风险场景。',
        inspectorTitle: 'Utility Tree Structure',
        specRows: [
          { label: 'Root', value: 'Utility (overall architectural fitness)', zh: '根：系统总体效用' },
          { label: 'Branches', value: 'Quality Attributes → Refinements → Scenarios (H,H)', zh: '质量属性 → 细化 → 优先级场景', highlight: true },
        ],
        telemetryTitle: 'Priority Focus',
        telemetry: [
          { metric: 'Top Priority', value: '(HIGH, HIGH)', zh: '高价值 + 高风险', tone: 'rose', active: true },
        ],
      },
      {
        id: 'sensitivity-tradeoff',
        label: 'Sensitivity vs. Tradeoff',
        labelZh: '敏感点 vs. 权衡点',
        badge: 'ATAM 3/3',
        summaryEn:
          'A Sensitivity Point is a decision that strongly affects ONE quality attribute. A Tradeoff Point affects MULTIPLE attributes in opposite directions (e.g., Security ↑ pushes Performance ↓).',
        summaryZh:
          '敏感点（Sensitivity Point）指强影响单个质量属性的决策；权衡点（Tradeoff Point）指让多个属性此消彼长的决策（如加密使安全↑但性能↓）。',
        calloutLabel: 'EXAM DISTINCTION',
        calloutEn: '1 attribute affected = Sensitivity Point · 2+ attributes in opposite directions = Tradeoff Point!',
        calloutZh: '一秒区分：影响单属性 = 敏感点；多属性一升一降 = 权衡点！',
        inspectorTitle: 'ATAM Decision Points',
        specRows: [
          { label: 'Sensitivity Point', value: 'Strongly affects ONE quality attribute', zh: '强影响单一质量属性' },
          { label: 'Tradeoff Point', value: 'Improves one attribute while degrading another', zh: '提升一个属性同时拉低另一个属性', highlight: true },
        ],
        telemetryTitle: 'Tradeoff Seesaw',
        telemetry: [
          { metric: 'Security ↑', value: 'PERF ↓ (-0.3×)', tone: 'rose', active: true },
          { metric: 'Availability ↑', value: 'MOD ↓ (-0.25×)', tone: 'amber', active: true },
        ],
      },
    ],
  },

  'm4-tradeoff-sandbox': {
    stepId: 'm4-tradeoff-sandbox',
    stageMode: 'isometric',
    stageTag: 'INTERACTIVE LAB 04 // ATAM 100-PT QUALITY BUDGET',
    interactiveHint: 'Allocate 100 points to pass all 3 stress scenarios simultaneously',
    subBeats: [
      {
        id: 'atam-lab',
        label: 'Quality Budget Stress Test',
        labelZh: 'ATAM 百点质量权衡压测',
        badge: 'SANDBOX',
        summaryEn:
          'Distribute a finite 100-point budget across Security, Performance, Availability, and Modifiability. Negative-correlation penalties mean over-investing in one erodes another!',
        summaryZh:
          '把有限的 100 点预算分配给安全、性能、可用性与可修改性，观察负相关惩罚公式如何拉低有效值，并尝试同时通过全部 3 个压测场景。',
        calloutLabel: 'NEGATIVE CORRELATIONS',
        calloutEn: 'effPerf = Perf − max(0, Sec − 30) × 0.3 · effMod = Mod − max(0, Avail − 35) × 0.25.',
        calloutZh: '负相关公式：安全超 30 扣减有效性能；可用性超 35 扣减有效可修改性。',
        inspectorTitle: 'Stress Test Thresholds',
        specRows: [
          { label: 'Flash Sale Spike', value: 'effectivePerf >= 25 AND Availability >= 20', zh: '有效性能 ≥ 25 且可用性 ≥ 20', highlight: true },
          { label: 'SQLi & DDoS', value: 'Security >= 30 AND Availability >= 20', zh: '安全 ≥ 30 且可用性 ≥ 20' },
          { label: 'Urgent Pivot', value: 'effectiveMod >= 20', zh: '有效可修改性 ≥ 20' },
        ],
        telemetryTitle: 'ATAM Lab Goal',
        telemetry: [
          { metric: 'Total Budget', value: '100 PTS MAX', tone: 'primary', active: true },
          { metric: 'Target', value: '3 / 3 PASS', tone: 'emerald' },
        ],
      },
    ],
  },

  'm4-humanising': {
    stepId: 'm4-humanising',
    stageMode: 'isometric',
    stageTag: 'ISO 30° // HUMANISING HCI & CULTURE',
    interactiveHint: 'Compare Cold Machine UI vs. Humanised High-Context UI',
    subBeats: [
      {
        id: 'social-cues',
        label: 'Social Cues & Status',
        labelZh: '社交线索与系统状态可见性',
        badge: 'HCI 1/3',
        summaryEn:
          'Humanising interfaces weave empathetic microcopy, acknowledgement, timing, and live status visibility (Nielsen #1: showing live driver/order progress removes anxiety).',
        summaryZh:
          '人性化界面通过共情文案、及时反馈与节奏感缓解焦虑，直接对应 Nielsen 启发式第一条“系统状态可见性”（如实时显示司机位置与备餐进度）。',
        calloutLabel: 'NIELSEN MAPPING',
        calloutEn: 'Visibility of system status + Match with real world ("the seller is preparing your order").',
        calloutZh: '对应原则：系统状态可见性 + 贴近真实世界语言（“商家正在为您备餐”）。',
        inspectorTitle: 'Cold vs. Humanised Microcopy',
        specRows: [
          { label: 'Cold Machine', value: 'STATUS_CODE: 202_PENDING_QUEUE', zh: '冰冷机器码，制造焦虑' },
          { label: 'Humanised UI', value: 'The seller is preparing your order · ~8 mins', zh: '自然人话+预期时间，建立信任', highlight: true },
        ],
        telemetryTitle: 'HCI Pillars',
        telemetry: [
          { metric: 'Social Cues', value: 'EMPATHY + TIMING', tone: 'emerald', active: true },
          { metric: 'User Anxiety', value: 'REDUCED ↓', tone: 'primary' },
        ],
      },
      {
        id: 'repair-paths',
        label: 'Repair Paths & Freedom',
        labelZh: '错误修复路径与用户控制权',
        badge: 'HCI 2/3',
        summaryEn:
          'When failures happen (e.g., late delivery), humanised designs offer clear repair paths, recovery options, and support access — embodying Nielsen’s User Control & Freedom.',
        summaryZh:
          '当延迟或异常发生时，提供清晰的补救选项与人工客服入口（Repair Paths），体现 Nielsen“用户控制与自由”原则。',
        calloutLabel: 'KEY INSIGHT',
        calloutEn: 'A graceful apology + 1-tap repair path turns frustration into trust.',
        calloutZh: '真诚致歉 + 一键补救路径，能把用户挫败感转化为信任。',
        inspectorTitle: 'Recovery Blueprint',
        specRows: [
          { label: 'Nielsen #3', value: 'User Control & Freedom → Clear Repair Paths', zh: '用户控制与自由 → 明确修复路径', highlight: true },
        ],
        telemetryTitle: 'Recovery Check',
        telemetry: [
          { metric: 'Repair Path', value: '1-TAP RECOVERY', tone: 'emerald', active: true },
        ],
      },
      {
        id: 'culture-care',
        label: 'High-Context Culture & Care',
        labelZh: '高语境文化与包容关怀',
        badge: 'HCI 3/3',
        summaryEn:
          'By Hall’s theory, Malaysia leans toward high-context communication (tone, indirectness, silence as cue). Hofstede highlights hierarchy respect; Care in design honors honorifics, rituals, and diverse abilities.',
        summaryZh:
          '按 Hall 理论，马来西亚偏向高语境沟通（重语气、含蓄表达与尊称）；结合 Hofstede 层级尊重与节日习俗关怀，用同理心践行易用性。',
        calloutLabel: 'CULTURAL FRAMEWORKS',
        calloutEn: 'Hall (High-Context Communication) · Hofstede (Hierarchy Respect) · Inclusive Care.',
        calloutZh: '常考理论名：Hall 高语境沟通、Hofstede 文化维度、包容性关怀设计。',
        inspectorTitle: 'Cultural Care Spec',
        specRows: [
          { label: 'Hall Theory', value: 'High-context: tone, implicit cues, respectful phrasing', zh: '高语境：重语气、礼貌与隐含线索', highlight: true },
          { label: 'Hofstede', value: 'Hierarchy respect shapes feedback & disagreement UI', zh: '层级尊重影响用户反馈交互' },
          { label: 'Care in Design', value: 'Honorifics, seasonality/rituals, accessibility', zh: '尊称、节庆仪式与无障碍包容' },
        ],
        telemetryTitle: 'Usability as Empathy',
        telemetry: [
          { metric: 'Context', value: 'HIGH-CONTEXT', tone: 'amber', active: true },
          { metric: 'Inclusivity', value: 'ALL ABILITIES', tone: 'emerald' },
        ],
      },
    ],
  },

  'm4-quiz-quality-models': {
    stepId: 'm4-quiz-quality-models',
    stageMode: 'isometric',
    stageTag: 'QUIZ VERIFY // MOORE QUALITY CATEGORIES',
    interactiveHint: 'Answer on the right to highlight Testability & Traceability zones',
    subBeats: [
      {
        id: 'quiz-moore',
        label: 'Verify Moore Categories',
        labelZh: '验证 Moore 三类质量属性',
        badge: 'QUIZ',
        summaryEn: 'Classify Testability and Traceability into their exact Moore Quality Model categories.',
        summaryZh: '判断 Testability（可测试性）与 Traceability（可追溯性）分别属于 Moore 模型的哪一类。',
        calloutLabel: 'HINT',
        calloutEn: 'Observable = Func/Perf/Rel/Usab · Not Observable = Mod/Reuse/Test · Intrinsic = Trace/Cons/Comp.',
        calloutZh: '提示：Testability 不可观测；Traceability 属架构固有属性。',
        inspectorTitle: 'Moore Category Check',
        telemetryTitle: 'Target Mapping',
        telemetry: [
          { metric: 'Testability', value: 'NOT OBSERVABLE', tone: 'amber', active: true },
          { metric: 'Traceability', value: 'INTRINSIC', tone: 'rose', active: true },
        ],
      },
    ],
  },

  'm4-quiz-atam': {
    stepId: 'm4-quiz-atam',
    stageMode: 'isometric',
    stageTag: 'QUIZ VERIFY // ATAM TRADEOFF POINT',
    interactiveHint: 'Answer on the right to tip the ATAM Security vs. Performance seesaw',
    subBeats: [
      {
        id: 'quiz-atam',
        label: 'Verify ATAM Term',
        labelZh: '识别 ATAM 权衡点',
        badge: 'QUIZ',
        summaryEn: 'Identify the ATAM term when encryption improves Security (+25) while depressing Effective Performance.',
        summaryZh: '当加密决策提升安全性的同时拉低有效性能，在 ATAM 中该决策被称为什么？',
        calloutLabel: 'HINT',
        calloutEn: 'Two attributes moving in opposite directions → Tradeoff Point.',
        calloutZh: '提示：两个质量属性反向变动 → 权衡点（Tradeoff Point）。',
        inspectorTitle: 'ATAM Check',
        telemetryTitle: 'Decision Impact',
        telemetry: [
          { metric: 'Security ↑ / Perf ↓', value: 'TRADEOFF POINT', tone: 'rose', active: true },
        ],
      },
    ],
  },
};
