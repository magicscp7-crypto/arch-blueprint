import type { CourseModule } from '../schema';

/**
 * Module 3 — Design Fundamentals, Coupling & Cohesion, Measures (Weeks 6-7, 11)
 * Source lectures: lecture 7-8 (Topic 3: Software Design Fundamentals & Issues),
 * Lecture 9 (design issues: distributed systems), Lecture 10 (quality evaluation
 * techniques & software design measures), anchored to Course Planner topics 6,
 * 7 and 10.
 */
export const module3: CourseModule = {
  id: 'module-3',
  order: 3,
  title: 'Design Fundamentals, Coupling & Cohesion',
  weeks: 'Weeks 6-7, 11',
  description:
    'Software design fundamentals and process, the six fundamental design techniques (Moore 2006), coupling and cohesion, SOLID, design measures — CBO, cohesion %, package stability — and design issues in distributed systems.',
  accentColor: 'amber',
  steps: [
    {
      id: 'm3-design-fundamentals',
      title: 'Design Fundamentals & the Design Process',
      type: 'concept',
      paragraphs: [
        'Software design is a description of the software structure to be implemented, the data models and structures used by the system, the interfaces between system components, and (sometimes) the algorithms used. Design is a problem-solving process — the concept applies to all engineering fields — and it is best approached in four steps: set the goals and constraints, identify the main problems, find alternatives, and evaluate potential solutions. New information about the design is constantly generated, so the design is revised throughout development.',
        'Within the SDLC, the design process has two main steps: architectural design (high-level) that provides the decomposition of software components — platform, programming language, database, COTS, system, sub-systems, packages/modules — and detailed design (low-level) that describes the behavior of components: classes, attributes, operations, relationships. Activities include system architectural design, software architectural design, software detailed design, and verification of design, where the correctness of the design is checked. System architectural design is deliberately done early because it secures the non-functional requirements — performance, reliability, security — of the whole system.',
      ],
      keyPoints: [
        'Design problem-solving: set goals & constraints → identify main problems → find alternatives → evaluate solutions.',
        'Architectural design (high-level, decomposition) precedes detailed design (low-level, component behavior).',
        'Early architectural design protects NFRs: performance, reliability, security.',
      ],
    },
    {
      id: 'm3-six-techniques',
      title: 'Six Fundamental Design Techniques (Moore 2006)',
      type: 'concept',
      paragraphs: [
        'The principles of a good object-oriented design methodology come as six techniques. Abstraction removes detail from a description while retaining essential properties — focus on the essentials, ignore the irrelevant — and promotes specialization and generalization hierarchies where subclasses inherit general attributes. Encapsulation & information hiding group parts of the software together and release only selected details to other parts, minimizing the effects of change. Decomposition & modularisation divide a problem into smaller parts: modules are easy to replace, each captures one feature aiding comprehension and maintenance, can be reused, and can be assigned among team members before integration.',
        'Separation of interface & implementation separates concerns across three levels — interface (user interaction events), problem domain or business logic, and database (physical data) — so changes in one level do not cause ripple effects in the others. Finally, sufficiency, completeness & primitiveness (SCP) are the criteria of a good abstraction specification: the data captured must be sufficient for the business scope and rules, complete, yet primitive — no derived attributes occupying the database unnecessarily (age is derivable from date of birth; totalPay is derivable from rentRate and rental duration).',
      ],
      keyPoints: [
        'Abstraction / Encapsulation & Information Hiding / Coupling & Cohesion / Decomposition & Modularisation / Separation of Interface & Implementation / SCP.',
        'Three-level separation: interface, business logic, database.',
        'Primitiveness: exclude derived attributes (age, totalPay).',
      ],
    },
    {
      id: 'm3-coupling-cohesion',
      title: 'Coupling & Cohesion',
      type: 'concept',
      paragraphs: [
        'Cohesion is the extent to which the modules of a component can be considered functionally related. Coupling is the extent to which different components are dependent on each other. A good design must follow the principle of low coupling and high cohesion: group functions and classes within components so their interdependencies are minimized, and group classes of the same functionalities together. In a class diagram, relationships show operation dependency — function calls and data flow — and these contribute to both coupling and cohesion.',
        'The lecture\'s classic anti-example is a DownloadAndStore class exposing downloadFromInternet(), parseData(), savetoDatabase() and a doEverything() that calls all three: each method does something totally unrelated to the others, so the class has very low cohesion. Splitting it into three focused classes raises cohesion. In the Car Rental System case study, Customer calls getRental() on Rental across the Client and Transaction packages — that function call is a coupling between modules, visible on the UML package diagram. Watch the same principle quantitatively in the sandbox below.',
      ],
      keyPoints: [
        'Cohesion = functional relatedness within a component; Coupling = dependency between components.',
        'Good design: low coupling + high cohesion.',
        'DownloadAndStore doEverything() = low-cohesion anti-pattern.',
      ],
    },
    {
      id: 'm3-metrics-sandbox',
      title: 'Sandbox: Measure Your Refactoring',
      type: 'sandbox',
      paragraphs: [
        'Design measures turn the low-coupling/high-cohesion principle into numbers you can act on. CBO (Coupling Between Objects) counts, for a class, the number of distinct external classes its methods reference — every payment method still living in OrderManager keeps CBO above zero. Cohesion % approximates how strongly a class\'s methods use its own fields: with M methods and F local fields, where S_i is the set of local fields accessed by method i, Cohesion = round( Σ|S_i| ÷ (M × max(1, F)) × 100 ).',
        'At the package level, instability I = Ce / (Ca + Ce) compares outgoing (efferent) and incoming (afferent) couplings; abstractness A = Na / Nc is the share of abstract classes; and the distance from the main sequence D = |A + I − 1| flags packages that are either too rigid (concrete and stable) or useless (abstract and unstable). Refactor the OrderManager god-class in the sandbox: move each method to the class whose fields it actually uses until both classes reach CBO = 0 and high cohesion.',
      ],
      sandboxId: 'design-metrics-lab',
    },
    {
      id: 'm3-solid-principles',
      title: 'SOLID, KISS, YAGNI & DRY',
      type: 'concept',
      paragraphs: [
        'SOLID builds on Moore\'s single responsibility and modularity principles as a broader framework for object-oriented design. Single Responsibility Principle: a class has only one job and one reason to change — SRP prevents coupling of responsibilities and improves cohesion. Open/Closed Principle: once created and tested, a class should be closed to modification but open to extension, since modifying code can introduce errors. Liskov Substitution Principle: objects of a superclass should be replaceable with objects of its subclasses without impairing the system — if B is a subclass of A, B objects can replace A objects.',
        'Interface Segregation Principle: each class should have its own isolated interface, and dependencies should be based on the smallest possible interface — a large, cumbersome interface forces methods clients do not need. Dependency Inversion Principle: high-level modules should not depend on low-level modules; both should depend on abstractions — a high-level module needing logging references an abstract logging service so the library can be switched out. Beyond SOLID: KISS (avoid complexity, keep code simple to implement and maintain), YAGNI (do not implement functionality until it is actually needed), and DRY (small pieces of code should occur only once in the entire system).',
      ],
      keyPoints: [
        'SRP — one job, one reason to change; OCP — closed to modification, open to extension.',
        'LSP — subclass objects replace superclass objects; ISP — smallest possible interfaces.',
        'DIP — depend on abstractions, not low-level modules; KISS / YAGNI / DRY.',
      ],
    },
    {
      id: 'm3-distributed-issues',
      title: 'Design Issues: Distributed Systems',
      type: 'concept',
      paragraphs: [
        'Most computer-based systems are distributed systems: a collection of independent computers that appears to the user as a single coherent system, involving several computers rather than a single application on one machine. Developing systems as distributed systems brings benefits — resource sharing, openness, concurrency, scalability, and fault tolerance — but raises specific design issues: how components communicate (an important issue as components exchange messages across networks, possibly supported by middleware such as an object request broker), how to handle faults, and how to cope with failures of software and hardware that can occur at any time.',
        'Designers must decide how errors and exceptional conditions are handled — what action or event follows each failure — and how the user interface keeps effectiveness and efficiency (defaults, validation, feedback). For example, a rental company with branches in Kuala Lumpur and Johor requires a distributed information system, with an architecture supporting distributed components across locations. Quality evaluation techniques complement these issues: design reviews range from informal walkthroughs (learning, gaining understanding) through technical reviews (discussion, decision making, checking conformity to spec) to formal inspections (finding defects against checklists, with metrics evaluating the product).',
      ],
      keyPoints: [
        'Distributed system = independent computers appearing as one coherent system.',
        'Design issues: communication & middleware, fault handling, failures, UI effectiveness.',
        'Review formality ladder: walkthrough → technical review → inspection.',
      ],
    },
    {
      id: 'm3-quiz-cohesion',
      title: 'Quiz: Compute Cohesion',
      type: 'quiz',
      paragraphs: [],
      quiz: {
        question:
          'A class has 2 local fields and 4 methods. The methods access these local-field sets: {items}, {}, {}, {orderId, items}. Using Cohesion = round( Σ|S_i| ÷ (M × max(1, F)) × 100 ), what is the cohesion, and what does it tell you?',
        options: [
          { id: 'a', text: '75% — acceptably cohesive; no refactoring needed.' },
          { id: 'b', text: '38% — low cohesion: two methods use no local fields at all.' },
          { id: 'c', text: '50% — moderate; the class should be merged into one larger class.' },
          { id: 'd', text: '100% — every field is used by every method.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Σ|S_i| = 1 + 0 + 0 + 2 = 3; M × max(1, F) = 4 × 2 = 8; 3/8 × 100 = 37.5 → round = 38%. Two methods access no local fields — the signature of a god-class where methods do not belong with the fields (the initial OrderManager state in the sandbox). Moving them to the class owning the fields they use raises cohesion and drops CBO to 0.',
      },
    },
    {
      id: 'm3-quiz-solid',
      title: 'Quiz: Principles in Action',
      type: 'quiz',
      paragraphs: [],
      quiz: {
        question:
          'A Reporting module directly references a concrete logging library. The architect replaces the direct reference with an abstract LoggingService interface so the library can be swapped later. Which design principle does this apply?',
        options: [
          { id: 'a', text: 'Open/Closed Principle' },
          { id: 'b', text: 'Interface Segregation Principle' },
          { id: 'c', text: 'Dependency Inversion Principle' },
          { id: 'd', text: 'Liskov Substitution Principle' },
        ],
        correctOptionId: 'c',
        explanation:
          'DIP: high-level modules should not depend on low-level modules; both should depend on abstractions. The Reporting module now references an abstract logging service, making it possible to switch out the logging library — exactly the lecture\'s logging example. OCP is about extension without modification; ISP about minimal interfaces; LSP about substitutability.',
      },
    },
  ],
  flashcards: [
    {
      front: 'Define cohesion and coupling (lecture definitions).',
      back: 'Cohesion — the extent to which the modules of a component can be considered functionally related. Coupling — the extent to which different components are dependent on each other. Good design = low coupling + high cohesion.',
      tag: 'M3: Coupling & Cohesion',
    },
    {
      front: 'The 6 fundamental design techniques (Moore 2006)?',
      back: 'Abstraction; Encapsulation & Information Hiding; Coupling & Cohesion; Decomposition & Modularisation; Separation of Interface & Implementation; Sufficiency, Completeness & Primitiveness (SCP).',
      tag: 'M3: Design Techniques',
    },
    {
      front: 'Cohesion % formula?',
      back: 'With M methods, F local fields, S_i = set of local fields accessed by method i: Cohesion = round( (Σ|S_i|) / (M × max(1, F)) × 100 ).',
      tag: 'M3: Metrics',
    },
    {
      front: 'CBO (Coupling Between Objects) definition?',
      back: 'For a class: the number of distinct external classes whose fields or methods are referenced by the class\'s methods. Lower CBO = lower coupling.',
      tag: 'M3: Metrics',
    },
    {
      front: 'Package-level stability metrics I, A, D?',
      back: 'Instability I = Ce/(Ca+Ce) (Ce = efferent/outgoing, Ca = afferent/incoming; 0 if denominator 0). Abstractness A = Na/Nc. Distance from main sequence D = |A + I − 1| (0 = balanced).',
      tag: 'M3: Metrics',
    },
    {
      front: 'List the SOLID principles with one-line meanings.',
      back: 'S: one class, one job, one reason to change. O: closed to modification, open to extension. L: superclass objects replaceable by subclass objects. I: depend on the smallest possible interface. D: high- and low-level modules both depend on abstractions.',
      tag: 'M3: SOLID',
    },
    {
      front: 'KISS / YAGNI / DRY?',
      back: 'KISS — avoid complexity; keep code easy to implement and maintain. YAGNI — You Ain\'t Gonna Need It: don\'t implement functionality until actually needed. DRY — Don\'t Repeat Yourself: small pieces of code occur only once in the system.',
      tag: 'M3: Principles',
    },
    {
      front: 'What is a distributed system + key design issues?',
      back: 'A collection of independent computers that appears to the user as a single coherent system. Issues: component communication (middleware/object request broker), fault handling, software/hardware failures, and effective efficient UI design.',
      tag: 'M3: Design Issues',
    },
  ],
};
