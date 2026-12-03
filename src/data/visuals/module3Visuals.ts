import type { StepVisualSpec } from './types';

export const module3Visuals: Record<string, StepVisualSpec> = {
  'm3-design-fundamentals': {
    stepId: 'm3-design-fundamentals',
    stageMode: 'cad',
    stageTag: 'ORTHO CAD // DESIGN PROCESS & SDLC',
    interactiveHint: 'Click boxes to toggle Engineering Loop vs. High/Low-Level Design',
    subBeats: [
      {
        id: 'engineering-loop',
        label: '4-Step Design Loop',
        labelZh: '工程设计四步闭环',
        badge: 'PROCESS',
        summaryEn:
          'Design is an iterative problem-solving process: (1) set goals & constraints, (2) identify main problems, (3) find alternatives, and (4) evaluate solutions as new info arrives.',
        summaryZh:
          '软件设计是一个持续迭代的工程解题循环：设定目标与约束 → 识别核心问题 → 寻找备选方案 → 评估决策并随新信息修正。',
        calloutLabel: 'KEY INSIGHT',
        calloutEn: 'Design activities are interleaved and interdependent — never a rigid one-pass waterfall.',
        calloutZh: '核心观念：设计活动相互交织，随着新信息不断产生而持续修订。',
        inspectorTitle: 'Design Activities (Lecture 7-8)',
        specRows: [
          { label: 'Step 1', value: 'Set goals & constraints', zh: '确立目标与约束条件', highlight: true },
          { label: 'Step 2', value: 'Identify main problems', zh: '识别核心难点' },
          { label: 'Step 3', value: 'Find alternatives', zh: '提出多种可行替代方案' },
          { label: 'Step 4', value: 'Evaluate potential solutions', zh: '对照指标评估权衡' },
        ],
        telemetryTitle: 'Design Output Artifacts',
        telemetry: [
          { metric: 'Software Structure', value: 'MODULES', tone: 'primary', active: true },
          { metric: 'Data Models', value: 'ENTITIES', tone: 'emerald' },
          { metric: 'Interfaces', value: 'CONTRACTS', tone: 'amber' },
        ],
      },
      {
        id: 'high-vs-low',
        label: 'Arch vs. Detailed Design',
        labelZh: '高层架构 vs. 底层详细设计',
        badge: 'SDLC ZOOM',
        summaryEn:
          'Architectural design (high-level) decomposes subsystems, platforms, and packages early to secure NFRs. Detailed design (low-level) specifies classes, attributes, and operations.',
        summaryZh:
          '高层架构设计决定子系统、技术栈与包划分，提前锁定性能/安全/可靠性等 NFR；底层详细设计才落到具体类的属性、方法与算法。',
        calloutLabel: 'WHY EARLY?',
        calloutEn: 'System architectural design is done early specifically to protect NFRs (performance, reliability, security).',
        calloutZh: '必考原因：架构设计前置正是为了尽早锁定非功能需求（性能、可靠性、安全性）。',
        inspectorTitle: 'High-Level vs. Low-Level',
        specRows: [
          { label: 'Architectural (High)', value: 'Subsystems, packages, DB, platform, NFRs', zh: '高层：子系统、平台、非功能需求', highlight: true },
          { label: 'Detailed (Low)', value: 'Classes, attributes, operations, algorithms', zh: '底层：类、属性、方法与内部算法' },
        ],
        telemetryTitle: 'NFR Protection',
        telemetry: [
          { metric: 'NFRs Secured Early', value: 'PERF / REL / SEC', tone: 'emerald', active: true },
          { metric: 'Verification', value: 'DESIGN REVIEW', tone: 'primary' },
        ],
      },
    ],
  },

  'm3-six-techniques': {
    stepId: 'm3-six-techniques',
    stageMode: 'cad',
    stageTag: 'ORTHO CAD // MOORE (2006) 6 DESIGN TECHNIQUES',
    interactiveHint: 'Step through all 6 techniques including the SCP derived-field filter',
    subBeats: [
      {
        id: 'abstraction',
        label: 'Abstraction',
        labelZh: '抽象',
        badge: 'TECHNIQUE 1/6',
        summaryEn:
          'Abstraction strips away irrelevant detail while keeping essential properties, enabling clean generalization/specialization hierarchies.',
        summaryZh:
          '抽象（Abstraction）：去芜存菁，只保留本质特征，促成清晰的泛化/特化类层次。',
        calloutLabel: 'RULE',
        calloutEn: 'Focus on the essentials; suppress implementation noise.',
        calloutZh: '抓住核心本质，忽略无关实现噪声。',
        inspectorTitle: 'Moore Technique 1',
        specRows: [
          { label: 'Focus', value: 'Essential properties only', zh: '只保留核心属性', highlight: true },
          { label: 'Enables', value: 'Generalization / specialization hierarchies', zh: '支撑继承层次结构' },
        ],
        telemetryTitle: 'Moore (2006) Checklist',
        telemetry: [
          { metric: '1. Abstraction', value: 'ACTIVE', tone: 'primary', active: true },
          { metric: '2–6. Others', value: 'NEXT BEATS', tone: 'neutral' },
        ],
      },
      {
        id: 'encapsulation',
        label: 'Encapsulation',
        labelZh: '封装与信息隐藏',
        badge: 'TECHNIQUE 2/6',
        summaryEn:
          'Encapsulation & information hiding bundle state with behavior and expose only selected interfaces — minimizing ripple effects when internals change.',
        summaryZh:
          '封装与信息隐藏（Encapsulation & Information Hiding）：只暴露必要接口、隐藏内部实现，将变更波及面降到最低。',
        calloutLabel: 'KEY BENEFIT',
        calloutEn: 'Internal representation can be rewritten without breaking external callers.',
        calloutZh: '内部数据结构重写时，外部调用方零感知。',
        inspectorTitle: 'Information Hiding in Code',
        codeBlock: {
          filename: 'RentalAccount.ts',
          language: 'TypeScript',
          lines: [
            'class RentalAccount {',
            '  private balanceCents: number = 0; // HIDDEN',
            '',
            '  public charge(amount: number): void {',
            '    this.balanceCents += Math.round(amount * 100);',
            '  }',
            '}',
          ],
          focusLines: [2, 4],
        },
        telemetryTitle: 'Change Containment',
        telemetry: [
          { metric: 'Private State', value: 'SHIELDED', tone: 'emerald', active: true },
          { metric: 'Ripple Risk', value: 'MINIMIZED', tone: 'primary' },
        ],
      },
      {
        id: 'coupling-cohesion-tech',
        label: 'Coupling & Cohesion',
        labelZh: '低耦合与高内聚',
        badge: 'TECHNIQUE 3/6',
        summaryEn:
          'Group functionally related responsibilities inside one module (high cohesion) while keeping dependencies across modules minimal (low coupling).',
        summaryZh:
          '将功能紧密相关的元素聚在一起（高内聚），同时尽量减少模块之间的相互依赖（低耦合）。',
        calloutLabel: 'GOLDEN PAIR',
        calloutEn: 'High Cohesion inside · Low Coupling between.',
        calloutZh: '模块内部高内聚，模块之间低耦合。',
        inspectorTitle: 'Design Goal',
        specRows: [
          { label: 'Cohesion', value: 'MAXIMIZE functional relatedness', zh: '最大化内部功能相关性', highlight: true },
          { label: 'Coupling', value: 'MINIMIZE inter-module dependencies', zh: '最小化跨模块依赖' },
        ],
        telemetryTitle: 'Target Quadrant',
        telemetry: [
          { metric: 'Cohesion', value: 'HIGH ↑', tone: 'emerald', active: true },
          { metric: 'Coupling', value: 'LOW ↓', tone: 'emerald', active: true },
        ],
      },
      {
        id: 'decomposition-mod',
        label: 'Decomposition',
        labelZh: '分解与模块化',
        badge: 'TECHNIQUE 4/6',
        summaryEn:
          'Divide a complex problem into focused modules that are easy to understand, replace, reuse, and assign across team members in parallel.',
        summaryZh:
          '分解与模块化：化整为零，每个模块聚焦单一职责，易于理解、替换、复用与团队并行开发。',
        calloutLabel: 'TEAM BENEFIT',
        calloutEn: 'Clean module boundaries let multiple developers work simultaneously before integration.',
        calloutZh: '清晰边界支持多人并行开发再集成。',
        inspectorTitle: 'Modularity Benefits',
        specRows: [
          { label: 'Comprehension', value: 'One feature per module', zh: '单模块单职责，易读易维护', highlight: true },
          { label: 'Parallelism', value: 'Assign modules across team members', zh: '便于团队并行分工' },
        ],
        telemetryTitle: 'Modularity Check',
        telemetry: [
          { metric: 'Replaceability', value: 'HIGH', tone: 'primary', active: true },
        ],
      },
      {
        id: 'three-level-sep',
        label: '3-Level Separation',
        labelZh: '接口与实现三层分离',
        badge: 'TECHNIQUE 5/6',
        summaryEn:
          'Separate Interface (UI events), Problem Domain / Business Logic, and Database (physical storage) so changes in one tier never ripple into the others.',
        summaryZh:
          '接口与实现分离（三层关注点分离）：用户界面、业务逻辑域、物理数据库严格解耦，互不连锁影响。',
        calloutLabel: '3 LEVELS',
        calloutEn: 'Interface (UI) · Business Logic (Domain) · Database (Physical Data).',
        calloutZh: '三层：界面层、业务逻辑层、数据库层。',
        inspectorTitle: 'Separation of Concerns',
        specRows: [
          { label: 'Level 1', value: 'Interface — user interaction events', zh: '界面层：用户交互事件' },
          { label: 'Level 2', value: 'Problem Domain — core business rules', zh: '领域层：核心业务规则', highlight: true },
          { label: 'Level 3', value: 'Database — physical storage & queries', zh: '数据库层：物理持久化' },
        ],
        telemetryTitle: 'Ripple Guard',
        telemetry: [
          { metric: 'UI Swap Impact', value: '0% ON DB', tone: 'emerald', active: true },
        ],
      },
      {
        id: 'scp',
        label: 'SCP Primitiveness',
        labelZh: 'SCP 与原始性剪枝',
        badge: 'TECHNIQUE 6/6',
        summaryEn:
          'Sufficiency, Completeness & Primitiveness (SCP): capture all business data needed, but EXCLUDE derived attributes like age (from DOB) or totalPay (from rentRate × days).',
        summaryZh:
          '充分性、完整性与原始性（SCP）：字段既要满足业务完整需求，又必须“原始”——严禁在数据库中冗余存储可推导字段（如 age、totalPay）。',
        calloutLabel: 'EXAM CLASSIC',
        calloutEn: 'age = today − dateOfBirth; totalPay = rentRate × duration → NEVER store derived fields!',
        calloutZh: '课件原题级案例：age 可由出生日期推算，totalPay 可由单价×天数算出，必须从表结构中剔除！',
        inspectorTitle: 'CRS Rental Schema (SCP Pruned)',
        codeBlock: {
          filename: 'RentalEntity.sql',
          language: 'Schema',
          lines: [
            'CREATE TABLE Rental (',
            '  rentalId   PK,   -- Primitive ✓',
            '  dateOfBirth,     -- Primitive ✓',
            '  rentRate,        -- Primitive ✓',
            '  durationDays,    -- Primitive ✓',
            '  -- age           PRUNED (derived from DOB)',
            '  -- totalPay      PRUNED (rate * durationDays)',
            ');',
          ],
          focusLines: [6, 7],
        },
        telemetryTitle: 'SCP Audit',
        telemetry: [
          { metric: 'Derived Fields', value: 'PRUNED (0)', zh: 'age / totalPay 已剔除', tone: 'emerald', active: true },
          { metric: 'Data Redundancy', value: 'ELIMINATED', tone: 'primary' },
        ],
      },
    ],
  },

  'm3-coupling-cohesion': {
    stepId: 'm3-coupling-cohesion',
    stageMode: 'cad',
    stageTag: 'ORTHO CAD // GOD-CLASS SPLIT & CRS COUPLING',
    interactiveHint: 'Toggle between DownloadAndStore split and CRS package coupling',
    subBeats: [
      {
        id: 'download-and-store',
        label: 'Split DownloadAndStore',
        labelZh: '拆分全能上帝类',
        badge: 'ANTI-PATTERN',
        summaryEn:
          'Lecture anti-example: DownloadAndStore puts downloadFromInternet(), parseData(), and saveToDatabase() in one doEverything() class — very low cohesion. Split into 3 focused classes!',
        summaryZh:
          '课件经典反例：DownloadAndStore 把下载、解析、入库硬塞进一个类，内聚度极低；拆成 3 个单一职责类后内聚度飙升。',
        calloutLabel: 'REFACTORING GAIN',
        calloutEn: '3 unrelated jobs in 1 class = Low Cohesion → 3 dedicated classes = High Cohesion.',
        calloutZh: '三件毫不相干的事塞一处 = 低内聚；拆为三个专注类 = 高内聚。',
        inspectorTitle: 'God-Class Refactoring',
        codeBlock: {
          filename: 'DownloadAndStore.ts',
          language: 'TypeScript',
          lines: [
            '// BEFORE: Low-cohesion God Class',
            'class DownloadAndStore {',
            '  downloadFromInternet() {}',
            '  parseData() {}',
            '  saveToDatabase() {}',
            '}',
            '// AFTER: 3 High-Cohesion Classes',
            'class Downloader {} class Parser {} class Store {}',
          ],
          focusLines: [7, 8],
        },
        telemetryTitle: 'Cohesion Comparison',
        telemetry: [
          { metric: 'Before (1 God Class)', value: 'LOW COHESION', tone: 'rose' },
          { metric: 'After (3 Focused Classes)', value: 'HIGH COHESION', tone: 'emerald', active: true },
        ],
      },
      {
        id: 'crs-coupling',
        label: 'CRS Package Coupling',
        labelZh: 'CRS 跨包耦合示例',
        badge: 'COUPLING',
        summaryEn:
          'In the Car Rental System (CRS), Customer in the Client package calls getRental() on Rental in the Transaction package — creating an explicit inter-package coupling arrow.',
        summaryZh:
          '在租车系统（CRS）中，Client 包里的 Customer 调用 Transaction 包里 Rental 的 getRental()，这就是 UML 包图上清晰的跨模块耦合。',
        calloutLabel: 'EXAM CONNECTION',
        calloutEn: 'Operation dependencies (method calls + data flow) in UML diagrams drive both coupling and cohesion.',
        calloutZh: '类图/包图中的方法调用与数据流直接决定系统的耦合度与内聚度。',
        inspectorTitle: 'CRS Cross-Package Call',
        codeBlock: {
          filename: 'ClientPackage.ts',
          language: 'TypeScript',
          lines: [
            'import { Rental } from "../Transaction/Rental";',
            '',
            'class Customer {',
            '  viewHistory(r: Rental) {',
            '    return r.getRental(); // Cross-package coupling!',
            '  }',
            '}',
          ],
          focusLines: [1, 5],
        },
        telemetryTitle: 'CRS Package Metrics',
        telemetry: [
          { metric: 'Client → Transaction', value: '1 COUPLING', zh: 'Customer 依赖 Rental', tone: 'amber', active: true },
        ],
      },
    ],
  },

  'm3-metrics-sandbox': {
    stepId: 'm3-metrics-sandbox',
    stageMode: 'cad',
    stageTag: 'INTERACTIVE LAB 03 // CBO & COHESION METRICS',
    interactiveHint: 'Move methods between OrderManager and PaymentProcessor',
    subBeats: [
      {
        id: 'metrics-lab',
        label: 'Design Metrics Lab',
        labelZh: '耦合与内聚实时重构实验',
        badge: 'SANDBOX',
        summaryEn:
          'Move each method to the class that owns the fields it accesses. Watch CBO drop to 0 and Cohesion % climb to 100% using the exact course formulas.',
        summaryZh:
          '点击 Move 按钮将方法迁移到真正拥有其操作字段的类中，实时观察 CBO 降至 0、内聚度飙升并触发 Optimal Refactoring 徽章。',
        calloutLabel: 'EXAM FORMULAS',
        calloutEn: 'Cohesion = round( Σ|S_i| ÷ (M × max(1, F)) × 100 ) · I = Ce/(Ca+Ce) · A = Na/Nc · D = |A + I − 1|.',
        calloutZh: '必背公式：内聚度 = round(Σ|S_i| / (M × max(1,F)) × 100)；包稳定性 I、抽象度 A、主序列距离 D。',
        inspectorTitle: 'Exact Math Engine (metrics.ts)',
        codeBlock: {
          filename: 'src/engine/metrics.ts',
          language: 'TypeScript',
          lines: [
            'CBO      = count(distinct external classes referenced)',
            'Cohesion = round( sum(|S_i|) / (M * max(1, F)) * 100 )',
            'I        = Ce / (Ca + Ce)   // Instability [0..1]',
            'A        = Na / Nc          // Abstractness [0..1]',
            'D        = |A + I - 1|      // Distance from Main Seq',
          ],
          focusLines: [1, 2, 5],
        },
        telemetryTitle: 'Optimal Target State',
        telemetry: [
          { metric: 'Target CBO', value: '0 (BOTH)', tone: 'emerald', active: true },
          { metric: 'Target Cohesion', value: '>= 75%', tone: 'emerald', active: true },
          { metric: 'Main Sequence D', value: '→ 0.0', zh: '越接近 0 越平衡', tone: 'primary' },
        ],
      },
    ],
  },

  'm3-solid-principles': {
    stepId: 'm3-solid-principles',
    stageMode: 'cad',
    stageTag: 'ORTHO CAD // SOLID + KISS · YAGNI · DRY',
    interactiveHint: 'Step through S-O-L-I-D to inspect before/after UML & code',
    subBeats: [
      {
        id: 'srp',
        label: 'SRP',
        labelZh: '单一职责原则',
        badge: 'SOLID · S',
        summaryEn:
          'Single Responsibility Principle: a class should have only ONE job and ONE reason to change — preventing tangled responsibilities and boosting cohesion.',
        summaryZh:
          '单一职责（SRP）：一个类只做一件事、只有一个引起它变化的原因，从源头防止低内聚。',
        calloutLabel: 'CHECK',
        calloutEn: 'If your class description uses "and" (InvoiceCalculatorAndEmailer), split it!',
        calloutZh: '自检口诀：类名里带“And”（既算账又发邮件），就该拆了！',
        inspectorTitle: 'SRP Spotlight',
        codeBlock: {
          filename: 'SRP.ts',
          language: 'TypeScript',
          lines: [
            '// One class, one reason to change',
            'class InvoiceCalculator { computeTotal() {} }',
            'class InvoiceMailer     { sendEmail() {} }',
          ],
          focusLines: [2, 3],
        },
        telemetryTitle: 'SOLID Progress',
        telemetry: [
          { metric: 'SRP', value: '1 REASON TO CHANGE', tone: 'primary', active: true },
        ],
      },
      {
        id: 'ocp',
        label: 'OCP',
        labelZh: '开闭原则',
        badge: 'SOLID · O',
        summaryEn:
          'Open/Closed Principle: software entities should be open for extension, but closed for modification — add new payment/discount types via subclasses, not editing tested if/else chains.',
        summaryZh:
          '开闭原则（OCP）：对扩展开放，对修改关闭——新增业务类型靠扩展新类，而非修改已经测通的老代码。',
        calloutLabel: 'WHY',
        calloutEn: 'Modifying already-tested code risks introducing regressions.',
        calloutZh: '修改已测试通过的旧代码极易引入回归缺陷。',
        inspectorTitle: 'OCP Spotlight',
        codeBlock: {
          filename: 'OCP.ts',
          language: 'TypeScript',
          lines: [
            'interface DiscountPolicy { apply(p: number): number; }',
            'class HolidayDiscount implements DiscountPolicy { ... }',
            'class VipDiscount     implements DiscountPolicy { ... }',
          ],
          focusLines: [1, 3],
        },
        telemetryTitle: 'SOLID Progress',
        telemetry: [
          { metric: 'OCP', value: 'EXTEND, DO NOT EDIT', tone: 'emerald', active: true },
        ],
      },
      {
        id: 'lsp',
        label: 'LSP',
        labelZh: '里氏替换原则',
        badge: 'SOLID · L',
        summaryEn:
          'Liskov Substitution Principle: objects of a subclass B must be safely replaceable wherever superclass A is expected without breaking system invariants.',
        summaryZh:
          '里氏替换（LSP）：任何父类出现的地方，都可以无缝替换为子类对象而不破坏系统行为。',
        calloutLabel: 'TEST',
        calloutEn: 'If subclass B throws UnsupportedOperationException on A’s method, LSP is violated!',
        calloutZh: '判据：如果子类把父类方法实现成“抛出不支持异常”，就违反了 LSP！',
        inspectorTitle: 'LSP Spotlight',
        codeBlock: {
          filename: 'LSP.ts',
          language: 'TypeScript',
          lines: [
            'function reserve(v: Vehicle) { return v.rentRate(); }',
            'reserve(new Sedan()); // Valid ✓',
            'reserve(new SUV());   // Valid ✓ — seamless substitute',
          ],
          focusLines: [2, 3],
        },
        telemetryTitle: 'SOLID Progress',
        telemetry: [
          { metric: 'LSP', value: 'SAFE SUBSTITUTION', tone: 'amber', active: true },
        ],
      },
      {
        id: 'isp',
        label: 'ISP',
        labelZh: '接口隔离原则',
        badge: 'SOLID · I',
        summaryEn:
          'Interface Segregation Principle: split fat interfaces into small, client-specific interfaces so classes are never forced to depend on methods they do not use.',
        summaryZh:
          '接口隔离（ISP）：把臃肿的大接口拆成最小专一接口，绝不强迫实现类依赖它用不到的方法。',
        calloutLabel: 'KEY INSIGHT',
        calloutEn: 'Many small, focused interfaces beat one giant fat interface.',
        calloutZh: '多个小而精的接口，胜过一个大而全的胖接口。',
        inspectorTitle: 'ISP Spotlight',
        codeBlock: {
          filename: 'ISP.ts',
          language: 'TypeScript',
          lines: [
            'interface Printable { print(): void; }',
            'interface Scannable { scan(): void; }',
            'class BasicPrinter implements Printable { print() {} }',
          ],
          focusLines: [1, 3],
        },
        telemetryTitle: 'SOLID Progress',
        telemetry: [
          { metric: 'ISP', value: 'MINIMAL INTERFACES', tone: 'primary', active: true },
        ],
      },
      {
        id: 'dip',
        label: 'DIP (Logging)',
        labelZh: '依赖倒置原则',
        badge: 'SOLID · D',
        summaryEn:
          'Dependency Inversion Principle: high-level modules must NOT depend on low-level modules; both depend on abstractions (e.g. Reporting → LoggingService ← FileLogger).',
        summaryZh:
          '依赖倒置（DIP）：高层模块不应依赖底层具体实现，双方都应依赖抽象接口（如课件经典例：Reporting → LoggingService ← 具体日志库）。',
        calloutLabel: 'LECTURE EXAMPLE',
        calloutEn: 'Swap FileLogger for CloudLogger with ZERO changes to ReportingModule!',
        calloutZh: '课件原例：依赖抽象 LoggingService 接口后，可零改动替换底层日志库！',
        inspectorTitle: 'DIP Spotlight',
        codeBlock: {
          filename: 'DIP.ts',
          language: 'TypeScript',
          lines: [
            'interface LoggingService { log(msg: string): void; }',
            'class ReportingModule {',
            '  constructor(private logger: LoggingService) {}',
            '}',
            'class FileLogger implements LoggingService { ... }',
          ],
          focusLines: [1, 3, 5],
        },
        telemetryTitle: 'SOLID Progress',
        telemetry: [
          { metric: 'DIP', value: 'DEPEND ON ABSTRACTIONS', tone: 'emerald', active: true },
        ],
      },
      {
        id: 'kiss-yagni-dry',
        label: 'KISS / YAGNI / DRY',
        labelZh: '三大实用工程原则',
        badge: 'PRAGMATICS',
        summaryEn:
          'Beyond SOLID: KISS (Keep It Simple — avoid unnecessary complexity), YAGNI (You Aren’t Gonna Need It — don’t build speculative features), DRY (Don’t Repeat Yourself).',
        summaryZh:
          '除 SOLID 外的三大工程准则：KISS（保持简单）、YAGNI（不要过度提前开发用不到的功能）、DRY（不要重复写同一逻辑）。',
        calloutLabel: 'MNEMONIC',
        calloutEn: 'Simple (KISS) · Needed now (YAGNI) · Single source of truth (DRY).',
        calloutZh: '三词速记：极简（KISS）、按需（YAGNI）、去重（DRY）。',
        inspectorTitle: 'Pragmatic Rules',
        specRows: [
          { label: 'KISS', value: 'Avoid complexity; easy to maintain', zh: '拒绝花哨复杂，保持可维护' },
          { label: 'YAGNI', value: 'Do not implement until actually needed', zh: '当下不需要就先别写' },
          { label: 'DRY', value: 'Every piece of logic occurs once only', zh: '逻辑只保留一份权威实现', highlight: true },
        ],
        telemetryTitle: 'Pragmatic Triad',
        telemetry: [
          { metric: 'KISS · YAGNI · DRY', value: 'ACTIVE', tone: 'amber', active: true },
        ],
      },
    ],
  },

  'm3-distributed-issues': {
    stepId: 'm3-distributed-issues',
    stageMode: 'cad',
    stageTag: 'ORTHO CAD // DISTRIBUTED CRS & REVIEWS',
    interactiveHint: 'Toggle KL↔Johor Distributed Middleware vs. Review Formality Ladder',
    subBeats: [
      {
        id: 'kl-johor-dist',
        label: 'KL ↔ Johor Distributed CRS',
        labelZh: '吉隆坡↔柔佛分布式租车系统',
        badge: 'DISTRIBUTED',
        summaryEn:
          'A distributed system is a collection of independent computers appearing as one coherent system (e.g., CRS branches in KL and Johor linked via ORB middleware). Key design issues: communication, faults, and failures.',
        summaryZh:
          '分布式系统由多台独立机器组成，却对用户呈现为统一整体（如课件中吉隆坡与柔佛分店通过 ORB 中间件互联）。核心难点：网络通信、容错与局部故障处理。',
        calloutLabel: '4 CORE ISSUES',
        calloutEn: 'Communication/Middleware · Fault handling · Hardware/SW failures · Effective UI feedback.',
        calloutZh: '四大设计问题：网络通信与中间件、异常处理、软硬件故障容错、高可用 UI 反馈。',
        inspectorTitle: 'Distributed Design Spec',
        specRows: [
          { label: 'Benefits', value: 'Resource sharing, openness, concurrency, scalability, fault tolerance', zh: '资源共享、开放性、并发、扩展与容错' },
          { label: 'Middleware', value: 'Object Request Broker (ORB) / RPC messaging', zh: '对象请求代理（ORB）等中间件', highlight: true },
          { label: 'Fault Strategy', value: 'Explicit error handling, retries, defaults & validation', zh: '显式容错路径、默认值与校验反馈' },
        ],
        telemetryTitle: 'Distributed CRS Status',
        telemetry: [
          { metric: 'Branches', value: 'KL ↔ JOHOR', tone: 'primary', active: true },
          { metric: 'Link Layer', value: 'ORB MIDDLEWARE', tone: 'amber' },
        ],
      },
      {
        id: 'review-ladder',
        label: 'Review Formality Ladder',
        labelZh: '设计评审严谨度阶梯',
        badge: 'EVALUATION',
        summaryEn:
          'Design reviews climb in formality: Walkthroughs (author-led learning), Technical Reviews (moderator-led peer decisions vs. spec), and Inspections (formal checklist defect hunting with metrics).',
        summaryZh:
          '设计评审由松到严分为三阶：走查（Walkthrough，作者主讲学习）→ 技术评审（Technical Review，对照规范决策）→ 正式检查（Inspection，清单查错+度量统计）。',
        calloutLabel: 'FORMALITY ORDER',
        calloutEn: 'Walkthrough (lowest) → Technical Review (medium) → Formal Inspection (highest).',
        calloutZh: '严谨度排序：走查 < 技术评审 < 正式检查（Inspection）。',
        inspectorTitle: 'Review Formality Ladder',
        specRows: [
          { label: '1. Walkthrough', value: 'Author presents step-by-step for learning', zh: '作者逐步讲解，侧重理解与学习' },
          { label: '2. Technical Review', value: 'Moderator + peers verify conformity to spec', zh: '主持人带队核对规范与拍板决策' },
          { label: '3. Inspection', value: 'Checklist-based defect detection + product metrics', zh: '最正式：按检查清单系统捉虫与度量', highlight: true },
        ],
        telemetryTitle: 'Formality Scale',
        telemetry: [
          { metric: 'Walkthrough', value: 'LOW', tone: 'neutral' },
          { metric: 'Tech Review', value: 'MEDIUM', tone: 'amber' },
          { metric: 'Inspection', value: 'HIGHEST', tone: 'emerald', active: true },
        ],
      },
    ],
  },

  'm3-quiz-cohesion': {
    stepId: 'm3-quiz-cohesion',
    stageMode: 'cad',
    stageTag: 'QUIZ VERIFY // COHESION % CALCULATION',
    interactiveHint: 'Answer on the right to highlight the 3/8 = 38% field matrix',
    subBeats: [
      {
        id: 'quiz-coh',
        label: 'Compute Cohesion',
        labelZh: '内聚度公式验算',
        badge: 'QUIZ',
        summaryEn: 'Apply Cohesion = round( Σ|S_i| ÷ (M × max(1, F)) × 100 ) for M=4 methods and F=2 fields.',
        summaryZh: '代入课程公式计算 M=4 个方法、F=2 个字段的内聚度百分比，并判断其重构信号。',
        calloutLabel: 'FORMULA',
        calloutEn: 'Σ|S_i| = 1 + 0 + 0 + 2 = 3; denominator = 4 × 2 = 8.',
        calloutZh: '分子 = 1+0+0+2 = 3；分母 = 4×2 = 8。',
        inspectorTitle: 'Field Access Matrix',
        telemetryTitle: 'Calculation Check',
        telemetry: [
          { metric: 'M × max(1, F)', value: '4 × 2 = 8', tone: 'primary' },
          { metric: 'Σ|S_i|', value: '3', tone: 'amber' },
          { metric: 'round(3/8 × 100)', value: '38%', tone: 'rose', active: true },
        ],
      },
    ],
  },

  'm3-quiz-solid': {
    stepId: 'm3-quiz-solid',
    stageMode: 'cad',
    stageTag: 'QUIZ VERIFY // SOLID DIP REFACTORING',
    interactiveHint: 'Answer on the right to invert the Reporting → Logger dependency',
    subBeats: [
      {
        id: 'quiz-dip',
        label: 'Verify SOLID Principle',
        labelZh: '识别 SOLID 依赖倒置',
        badge: 'QUIZ',
        summaryEn: 'Identify which SOLID principle replaces a direct concrete logger dependency with an abstract LoggingService interface.',
        summaryZh: '判断“把高层模块对具体日志库的直接依赖改为依赖抽象 LoggingService 接口”属于哪条 SOLID 原则。',
        calloutLabel: 'HINT',
        calloutEn: 'High-level and low-level modules both depend on abstractions.',
        calloutZh: '提示：高层与底层共同依赖抽象接口。',
        inspectorTitle: 'SOLID Check',
        telemetryTitle: 'Principle Match',
        telemetry: [
          { metric: 'Reporting → <<LoggingService>>', value: 'DIP', tone: 'emerald', active: true },
        ],
      },
    ],
  },
};
