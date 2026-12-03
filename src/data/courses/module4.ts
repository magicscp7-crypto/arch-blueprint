import type { CourseModule } from '../schema';

/**
 * Module 4 — Quality Attributes & Evaluation / ATAM (Weeks 9-10)
 * Source lectures: Lecture 10 (Topic 4 Part 1: quality attributes, quality
 * models, evaluation techniques) and the Humanising HCI session (social cues,
 * culture, care in design via Nielsen principles). ATAM content follows the
 * course's main reference (Bass, Clements & Kazman, Software Architecture in
 * Practice), matching the Course Planner topics 8-9.
 */
export const module4: CourseModule = {
  id: 'module-4',
  order: 4,
  title: 'Quality Attributes & Evaluation (ATAM)',
  weeks: 'Weeks 9-10',
  description:
    'Quality attributes and quality models (McCall, Boehm, ISO 9126, Moore), the three categories of evaluation techniques, ATAM-style trade-off analysis with a live quality-budget sandbox, and humanising interfaces in design.',
  accentColor: 'rose',
  steps: [
    {
      id: 'm4-quality-attributes',
      title: 'Quality Attributes & Quality Requirements',
      type: 'concept',
      paragraphs: [
        'A quality attribute is a measurable or testable property of a system that is used to indicate how well the system satisfies the needs of its stakeholders — examples are maintainability, portability, reliability, and usability. Quality attributes should be objective and stated in sufficient detail. A quality requirement is a specification of the acceptable values of a quality attribute that must be present in the system. Leaving an attribute out of the requirements specification implies it is not important — yet attributes are usually omitted due to lack of understanding of the quality or of how to specify it.',
        'Several quality models organize these attributes. The McCall Quality Model organizes quality around three uses of software: product revision, product operations, and product transition. The Boehm Quality Model shares a common subset with McCall and identifies additional attributes. The ISO/IEC 9126-1:2001 standard identifies six quality characteristics: functionality, reliability, usability, efficiency, maintainability, and portability. Moore\'s Quality Model — the one this course uses — comprises three main categories of quality attributes, which the next step details.',
      ],
      keyPoints: [
        'Quality attribute = measurable/testable property showing how well stakeholder needs are satisfied.',
        'Quality requirement = specification of acceptable values of a quality attribute.',
        'Models: McCall (revision/operations/transition), Boehm, ISO/IEC 9126-1 (6 characteristics), Moore (3 categories).',
      ],
    },
    {
      id: 'm4-moore-categories',
      title: "Moore's Three Categories of Quality Attributes",
      type: 'concept',
      paragraphs: [
        'Observable during execution: these qualities can be seen once the software runs — functionality, performance, reliability, and usability. In the X-Rent Car Rental System: performance asks how many users can access the online CRS at one time; reliability means the online rental payment is charged immediately after confirmation; usability shows when users review reservation details before confirming payment.',
        'Not observable during execution: modifiability, reusability, and testability — you cannot view them while the system runs. CRS examples: portability means CRS can be browsed on both Windows and Linux; reusability means the Rental class can be reused for other product types; testability means data can be input via forms and tested for an online reservation. Intrinsic to the architecture or design: traceability (a change in the Rental class can be traced through other affected classes), consistency (all menus on the left side of every CRS web page), and completeness (all functional requirements captured in the related UML diagrams).',
      ],
      keyPoints: [
        'Observable during execution: functionality, performance, reliability, usability.',
        'Not observable: modifiability, reusability, testability (+ portability in CRS examples).',
        'Intrinsic to architecture/design: traceability, consistency, completeness.',
      ],
    },
    {
      id: 'm4-evaluation-techniques',
      title: 'Three Categories of Evaluation Techniques',
      type: 'concept',
      paragraphs: [
        'A. Software design reviews are static techniques to verify the quality of design artefacts — technical reviews, inspections, walkthroughs — where a review evaluates a software product to ascertain discrepancies from planned results and recommend improvements. Reviews apply at any stage of the SDLC, find errors that can be removed much earlier, and vary from informal to very formal. The formality ladder: informal reviews (no formal process, few guidelines — inexpensive way to gain benefits and understanding), walkthroughs (step-by-step presentation by the author for learning and defect finding), technical reviews (peer examination led by a moderator, for decisions and checking conformity to specification), and inspections (formal defect-finding against checklists, with metrics evaluating the product).',
        'B. Static analysis is non-executable analysis of design artefacts — for example fault-tree analysis, which reasons backward from a failure to the combinations of events that could cause it, and automated cross checking of models. C. Simulation and prototyping are dynamic techniques: simulation represents selected behavioral characteristics of one system through another — critical systems require simulation of the actual running system — while prototyping produces an early, rapidly constructed working version to show users the basic features and functionalities before full construction.',
      ],
      keyPoints: [
        'Reviews: informal → walkthrough → technical review → inspection (increasing formality).',
        'Static analysis: fault-tree analysis, automated cross checking.',
        'Simulation & prototyping: dynamic evaluation of behavior before construction.',
      ],
    },
    {
      id: 'm4-atam',
      title: 'ATAM: Evaluating Quality Trade-offs',
      type: 'concept',
      paragraphs: [
        'The Architecture Tradeoff Analysis Method (ATAM) from Bass, Clements & Kazman\'s Software Architecture in Practice uncovers the risks ASSOCIATED with satisfying a quality attribute by trading it against others. Its core instruments are quality attribute scenarios (a six-part form: stimulus source, stimulus, environment, artifact, response, response measure) and the utility tree, which decomposes quality attributes into concrete, prioritized scenarios that make "good enough" measurable. ATAM then maps scenarios to architectural decisions to find sensitivity points — decisions that strongly affect a quality attribute — and tradeoff points — decisions that affect several attributes in opposite directions.',
        'Trade-offs are unavoidable because attribute budgets are finite: hardening security (input validation, encryption, rate limiting) consumes resources and adds latency to every request, depressing performance; chasing availability through replication and failover makes components distributed and state-synced, which complicates modification. In the sandbox below you allocate a 100-point budget across Security, Performance, Availability, and Modifiability, watch the negative-correlation formulas penalize Effective Performance and Effective Modifiability, and see three stress-test scenarios flip between PASS and FAIL in real time — a miniature ATAM you can play.',
      ],
      keyPoints: [
        'ATAM finds sensitivity points (one attribute affected) and tradeoff points (opposite effects).',
        'Six-part quality scenario: source, stimulus, environment, artifact, response, response measure.',
        'Utility tree turns vague qualities ("fast", "secure") into prioritized, measurable scenarios.',
      ],
    },
    {
      id: 'm4-tradeoff-sandbox',
      title: 'Sandbox: The Quality Budget Stress Test',
      type: 'sandbox',
      paragraphs: [
        'Try to pass all three scenarios at once — then notice why you cannot simply max everything: the budget is 100 points, and the negative-correlation formulas mean over-investing in one attribute actively erodes another. Flash Sale Spike punishes security-heavy builds through degraded effective performance; SQLi & DDoS Attack fails any allocation below 30 security points; Urgent Feature Pivot collapses when availability-first architectures have eaten the modifiability budget.',
      ],
      sandboxId: 'quality-tradeoff-matrix',
    },
    {
      id: 'm4-humanising',
      title: 'Humanising Interfaces: Social Cues, Culture & Care',
      type: 'concept',
      paragraphs: [
        'Quality is not only technical — humanising interfaces in design is part of Topic 4. Interfaces that feel human use social cues: empathetic feedback and acknowledgement, tone of voice in microcopy, timing and pacing, and repair paths. These micro-behaviours map directly onto Nielsen\'s heuristics: visibility of system status (live driver location in a ride-hailing app reduces uncertainty), match between system and the real world (human-like order updates: "the seller is preparing your order"), and user control and freedom (repair paths and recovery options after a late delivery, plus the option to contact support).',
        'Culture in interaction shapes expectations: by Hall\'s theory of communication, Malaysia leans towards high-context communication, where meaning is conveyed through tone, relationships, and implicit messages — indirect requests, silence as a social cue, implicit emotional expression, respectful disagreement. Hofstede\'s cultural dimensions remind designers that respect for hierarchy influences whether users will question authority or disagree openly. Care in design means language and honorifics done right, rituals and seasonality respected, and designs that serve people of different abilities and cultures — usability practised as empathy.',
      ],
      keyPoints: [
        'Social cues: empathetic feedback, microcopy tone, timing & pacing, repair paths, acknowledgement.',
        'Nielsen mapping: visibility of system status, match with real world, user control & freedom.',
        'Culture: Hall high-context communication, Hofstede hierarchy respect, honorifics, rituals.',
      ],
    },
    {
      id: 'm4-quiz-quality-models',
      title: 'Quiz: Quality Attributes & Categories',
      type: 'quiz',
      paragraphs: [],
      quiz: {
        question:
          'In Moore\'s quality model, "testability" and "traceability" belong to which categories, and why does it matter where they belong?',
        options: [
          { id: 'a', text: 'Both observable during execution — testers can watch them run.' },
          { id: 'b', text: 'Testability is not observable during execution; traceability is intrinsic to the architecture or design.' },
          { id: 'c', text: 'Both intrinsic to the architecture — they are compile-time properties only.' },
          { id: 'd', text: 'Testability is intrinsic; traceability is observable during execution.' },
        ],
        correctOptionId: 'b',
        explanation:
          "Moore's categories: observable during execution (functionality, performance, reliability, usability), NOT observable during execution (modifiability, reusability, testability), and intrinsic to the architecture or design (traceability, consistency, completeness). Knowing the category tells you when and how the attribute can be evaluated — intrinsic ones must be designed in, not bolted on.",
      },
    },
    {
      id: 'm4-quiz-atam',
      title: 'Quiz: Trade-off Reasoning',
      type: 'quiz',
      paragraphs: [],
      quiz: {
        question:
          'An ATAM analysis finds that adding end-to-end encryption (Security +25 points) drops Effective Performance below the Flash Sale Spike threshold. In ATAM terms, this architectural decision is best described as…',
        options: [
          { id: 'a', text: 'A sensitivity point, because it only affects the performance attribute.' },
          { id: 'b', text: 'A tradeoff point, because it improves Security while degrading Performance.' },
          { id: 'c', text: 'A fault-tree root, because the failure propagates through the tree.' },
          { id: 'd', text: 'An exploratory prototype, because it demonstrates feasibility.' },
        ],
        correctOptionId: 'b',
        explanation:
          'A decision that affects several quality attributes in opposite directions is a tradeoff point — here Security rises while Performance falls (Effective Performance = Performance − max(0, Security − 30) × 0.3). A sensitivity point affects one attribute strongly; fault-tree analysis is a static technique; prototyping is a dynamic evaluation method — none of them describe this decision.',
      },
    },
  ],
  flashcards: [
    {
      front: 'Define quality attribute and quality requirement.',
      back: 'Quality attribute: a measurable or testable property of a system used to indicate how well it satisfies stakeholder needs (should be objective, in sufficient detail). Quality requirement: a specification of the acceptable values of a quality attribute that must be present in the system.',
      tag: 'M4: Quality Basics',
    },
    {
      front: 'Four quality models covered in the lecture?',
      back: 'McCall (product revision / operations / transition), Boehm (common subset + extra attributes), ISO/IEC 9126-1:2001 (functionality, reliability, usability, efficiency, maintainability, portability), Moore (3 categories of attributes).',
      tag: 'M4: Quality Models',
    },
    {
      front: "Moore's 3 categories + the attributes in each?",
      back: 'Observable during execution: functionality, performance, reliability, usability. Not observable during execution: modifiability, reusability, testability. Intrinsic to architecture/design: traceability, consistency, completeness.',
      tag: 'M4: Quality Models',
    },
    {
      front: 'Three categories of design-quality evaluation techniques?',
      back: 'A. Software design reviews (walkthrough, technical review, inspection). B. Static analysis (fault-tree analysis, automated cross checking). C. Simulation and prototyping (dynamic evaluation, exploratory prototypes).',
      tag: 'M4: Evaluation',
    },
    {
      front: 'SDR formality ladder (low → high)?',
      back: 'Informal review (no formal process) → Walkthrough (author presents step-by-step; learning + defect finding) → Technical review (moderator-led peer examination; decisions, conformity to spec) → Inspection (checklist-driven defect finding + product metrics).',
      tag: 'M4: Evaluation',
    },
    {
      front: 'Key ATAM instruments?',
      back: 'Quality attribute scenarios in six parts (source, stimulus, environment, artifact, response, response measure); the utility tree of prioritized scenarios; sensitivity points (decision strongly affecting one attribute); tradeoff points (decision affecting several attributes in opposite directions).',
      tag: 'M4: ATAM',
    },
    {
      front: 'Classic security–performance and availability–modifiability trade-offs?',
      back: 'Hardening security (validation, encryption, rate limiting) adds latency → lowers effective performance. Availability mechanisms (replication, failover, sync) distribute and couple components → lowers modifiability.',
      tag: 'M4: ATAM',
    },
    {
      front: 'Three pillars of humanising interfaces?',
      back: 'Social cues (empathetic feedback, microcopy tone, timing & pacing, repair paths — mapped to Nielsen heuristics like visibility of system status, user control & freedom); Culture in interaction (Hall high-context communication, Hofstede hierarchy, honorifics); Care in design (different abilities & cultures).',
      tag: 'M4: Humanising',
    },
  ],
};
