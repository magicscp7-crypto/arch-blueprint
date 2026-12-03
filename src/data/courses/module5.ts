import type { CourseModule } from '../schema';

/**
 * Module 5 — UML Design Notations & Design Strategies (Weeks 12-15)
 * Anchored to Course Planner topics 11-14 (Software Design Notations I:
 * structural/static views; Notations II: behavioral/dynamic views; Design
 * Strategies and Methods I-II). No local lecture PDFs exist for these weeks
 * (see reference_materials/_extracted/INDEX.md), so content follows the
 * planner outline plus the official main references, reusing terminology
 * established in Lectures 1-10 (4+1 view model, module views, C&C views).
 */
export const module5: CourseModule = {
  id: 'module-5',
  order: 5,
  title: 'UML Notations & Design Strategies',
  weeks: 'Weeks 12-15',
  description:
    'Structural (static) and behavioral (dynamic) design notations in UML — class, package, deployment, sequence, and state diagrams — design strategies and methods, and a live sequence-diagram animator of a payment flow.',
  accentColor: 'cyan',
  steps: [
    {
      id: 'm5-static-notations',
      title: 'Design Notations I: Structural Descriptions',
      type: 'concept',
      paragraphs: [
        'Structural descriptions capture the static views of a system — the software\'s structure to be implemented, as Design Fundamentals put it. UML provides a variety of constructs to represent modules: class diagrams show the classes of the problem-domain vocabulary with their attributes, operations, and the is-a (generalization/specialization), is-part-of (aggregation), and depends-on relations from module views. Package diagrams aggregate related classes into modules and show dependency between packages — the CRS Client, Transaction, and Vehicle packages from the coupling example.',
        'Component diagrams show the organisation of the actual software modules — libraries, subsystems — matching the Development View of the 4+1 model. Deployment diagrams show the system hardware and how software components are distributed across the processors, matching the Physical View and the deployment style\'s allocated-to relation. Beyond UML, a Dependency Structure Matrix (DSM) is a square matrix showing dependency between modules — a compact, non-graphical notation for the same module-view information. Choose the notation that answers the stakeholders\' questions: module views primarily support reasoning about modifiability.',
      ],
      keyPoints: [
        'Class diagram: classes + is-a / is-part-of / depends-on relations.',
        'Package diagram: module aggregation & dependencies (Client, Transaction, Vehicle).',
        'Component diagram ↔ Development View; Deployment diagram ↔ Physical View.',
        'DSM: square matrix of module dependencies — informal alternative notation.',
      ],
    },
    {
      id: 'm5-dynamic-notations',
      title: 'Design Notations II: Behavioral Descriptions',
      type: 'concept',
      paragraphs: [
        'Behavioral descriptions capture the dynamic views — how the system behaves at runtime. Sequence diagrams show interaction over time between runtime components: each participant has a lifeline (dashed vertical line), executions occupy activation bars, and messages are horizontal arrows — solid for synchronous calls that transfer control, dashed for returns. Communication diagrams show the same interactions as a graph of links with numbered messages, making topology clearer and timing less explicit.',
        'State diagrams (state machines) model the states of one element and the events that transition between them — exactly the order state machine IDLE → PENDING → AUTHORIZED → PAID with the exception branch TIMEOUT → FAILED. Activity diagrams model control and data flow between activities, and in the Process View, control flow charts and data flow charts show how, at run-time, the system is composed of interacting processes with concurrency and synchronization. The 4+1 model reminds us which views these notations serve: the Logical View uses class, object, state, sequence, and communication diagrams; the Use Case View ties everything together through use cases.',
      ],
      keyPoints: [
        'Sequence diagram: lifelines, activation bars, solid sync calls, dashed returns.',
        'Communication diagram: topology-first, numbered messages.',
        'State diagram: states + event-driven transitions (order checkout state machine).',
        'Logical View notations: class, object, state, sequence, communication diagrams.',
      ],
    },
    {
      id: 'm5-sequence-sandbox',
      title: 'Sandbox: Animate the Checkout Sequence',
      type: 'sandbox',
      paragraphs: [
        'Watch the notations come alive. The animator draws four lifelines — Client, API Gateway, Order Service, Payment Service — and walks through a complete checkout conversation: synchronous calls (POST /checkout, createOrder(), authorizePayment(), capturePayment()) followed by dashed return messages. Play, pause, step forward and back, and reset; every step highlights the active message arrow, the participating lifelines, and the activation bars accumulating below each participant.',
        'Arm the Simulate Payment Timeout switch to switch the timeline to the exception branch: capturePayment() never returns, a timeout error message flows back instead, and the order state machine derails from PAID to TIMEOUT → FAILED. This is behavioral documentation doing its job — before a single line of production code exists, you can already reason about the failure mode and the compensation path the Order Service must take.',
      ],
      sandboxId: 'uml-sequence-animator',
    },
    {
      id: 'm5-strategies-methods',
      title: 'Design Strategies & Methods',
      type: 'concept',
      paragraphs: [
        'A design strategy is the general direction you take to conquer a problem. General strategies include top-down design — start from the overall system goal and progressively decompose into subsystems, modules, and classes (the MIS decomposed into CRS, HRS, and AMS subsystems, each into Client/Transaction/Vehicle modules); bottom-up design — compose existing, well-understood components upward until the system emerges; and divide-and-conquer with stepwise refinement, revising the design as new information is generated — design is interleaved and interdependent, not a waterfall.',
        'A design method is a systematic, repeatable procedure for producing a design. Function-oriented (structured) design centers on functions and data flow — refining data flow diagrams into module structures. Object-oriented design — the approach this course emphasizes — identifies objects (concrete and abstract nouns of the problem domain, like the CRS Car types), applies the six fundamental techniques (abstraction, encapsulation & information hiding, coupling & cohesion, decomposition & modularisation, separation of interface & implementation, SCP), and expresses the result in UML: static notations for the structure, behavioral notations for the dynamics. The strategy chooses the direction; the method standardizes the steps; the notations document the result.',
      ],
      keyPoints: [
        'Strategies: top-down decomposition, bottom-up composition, divide-and-conquer, stepwise refinement.',
        'Function-oriented design: functions + data flow (DFD → structure).',
        'OO design: identify objects from problem-domain nouns + apply the 6 techniques.',
        'Strategy = direction; method = systematic procedure; notation = documentation.',
      ],
    },
    {
      id: 'm5-quiz-notation-mapping',
      title: 'Quiz: Map Notations to Views',
      type: 'quiz',
      paragraphs: [],
      quiz: {
        question:
          'In the 4+1 View Model, which notation documents each view: (1) the Development View, (2) the Physical View, and (3) the Process View?',
        options: [
          { id: 'a', text: '(1) Component/package diagrams, (2) deployment diagrams, (3) control/data flow charts.' },
          { id: 'b', text: '(1) Deployment diagrams, (2) component diagrams, (3) sequence diagrams.' },
          { id: 'c', text: '(1) Class diagrams, (2) state diagrams, (3) package diagrams.' },
          { id: 'd', text: '(1) Use case diagrams, (2) communication diagrams, (3) deployment diagrams.' },
        ],
        correctOptionId: 'a',
        explanation:
          'The Development View shows the physical code base organisation — component/package diagrams. The Physical View shows hardware and distribution of software across processors — deployment diagrams. The Process View shows interacting processes at run-time with concurrency — control flow charts and data flow charts. Class/state diagrams belong to the Logical View; use case diagrams to the +1 Use Case View.',
      },
    },
    {
      id: 'm5-quiz-sequence-reading',
      title: 'Quiz: Read the Sequence Diagram',
      type: 'quiz',
      paragraphs: [],
      quiz: {
        question:
          'In the checkout sequence, capturePayment() is a solid arrow from Order Service to Payment Service, and a dashed arrow returns labelled "Timeout! (no reply)". What do the solid/dashed arrows mean, and what happens to the order state?',
        options: [
          { id: 'a', text: 'Solid = asynchronous message; dashed = synchronous call. State becomes PAID.' },
          { id: 'b', text: 'Solid = synchronous call transferring control; dashed = return message. State moves to TIMEOUT, then FAILED.' },
          { id: 'c', text: 'Solid = data flow; dashed = control flow. State stays AUTHORIZED forever.' },
          { id: 'd', text: 'Solid = return message; dashed = exception. State becomes PENDING again.' },
        ],
        correctOptionId: 'b',
        explanation:
          'In UML sequence diagrams, solid arrows are synchronous messages — the caller transfers control and waits; dashed arrows are return messages. When capturePayment() gets no reply, the exception branch of the state machine fires: AUTHORIZED → TIMEOUT → FAILED, so the Order Service must execute a compensation path instead of confirming the order.',
      },
    },
  ],
  flashcards: [
    {
      front: 'Design Notations I — which UML diagrams capture STATIC/structural views?',
      back: 'Class diagrams (attributes, operations, is-a/is-part-of/depends-on), package diagrams (module aggregation + dependencies), component diagrams (Development View), deployment diagrams (Physical View). Non-UML: Dependency Structure Matrix (DSM).',
      tag: 'M5: Static Notations',
    },
    {
      front: 'Design Notations II — which diagrams capture DYNAMIC/behavioral views?',
      back: 'Sequence diagrams (lifelines, activations, messages over time), communication diagrams (topology + numbered messages), state diagrams (states + event transitions), activity diagrams (control & data flow), plus control/data flow charts of the Process View.',
      tag: 'M5: Dynamic Notations',
    },
    {
      front: 'Elements of a UML sequence diagram?',
      back: 'Lifeline (dashed vertical line per participant), activation bar (execution period), solid arrow = synchronous message (control transferred), dashed arrow = return message. Sequence diagrams serve the Logical View.',
      tag: 'M5: Sequence Diagrams',
    },
    {
      front: 'The checkout order state machine?',
      back: 'Normal: IDLE → PENDING (order created) → AUTHORIZED (payment authorized) → PAID (captured). Exception: capture times out → TIMEOUT → FAILED (compensation path instead of confirmation).',
      tag: 'M5: State Machines',
    },
    {
      front: 'Design strategy vs design method?',
      back: 'Strategy = general direction for conquering the problem (top-down, bottom-up, divide-and-conquer, stepwise refinement). Method = systematic repeatable procedure for producing a design (function-oriented/structured design, object-oriented design).',
      tag: 'M5: Strategies',
    },
    {
      front: 'Top-down vs bottom-up design?',
      back: 'Top-down: start from system goal, progressively decompose (MIS → CRS/HRS/AMS subsystems → Client/Transaction/Vehicle modules). Bottom-up: compose existing well-understood components upward until the system emerges.',
      tag: 'M5: Strategies',
    },
    {
      front: 'What does object-oriented design center on?',
      back: 'Identifying objects from problem-domain nouns (concrete + abstract), applying the 6 design techniques (abstraction, encapsulation & information hiding, coupling & cohesion, decomposition & modularisation, separation of interface & implementation, SCP), and documenting the result in UML.',
      tag: 'M5: Methods',
    },
    {
      front: 'Which 4+1 view uses: class/object/state/sequence/communication diagrams? And which ties all views together?',
      back: 'The Logical View uses class, object, state, sequence, and communication diagrams. The Use Case View is the +1 that ties all other four views together.',
      tag: 'M5: 4+1 Mapping',
    },
  ],
};
