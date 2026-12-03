import type { CourseModule } from '../schema';

/**
 * Module 2 — Architecture Styles & Patterns (Week 5)
 * Source lecture: Lecture 6 — Software Architecture Styles Part 2
 * (C&C structures & styles, allocation styles), anchored to Course Planner
 * topic 5 (Software Architecture Patterns) and the simulator trade-offs.
 */
export const module2: CourseModule = {
  id: 'module-2',
  order: 2,
  title: 'Architecture Styles & Patterns',
  weeks: 'Week 5',
  description:
    'Component-and-Connector views and the four categories of C&C styles — call-return, data flow, event-based, and repository — plus the allocation styles, and how real architectures trade capabilities against each other.',
  accentColor: 'emerald',
  steps: [
    {
      id: 'm2-cc-views',
      title: 'Component-and-Connector Views',
      type: 'concept',
      paragraphs: [
        'While module structures are static, C&C structures show a runtime view of the system — its dynamic aspects. A component is a unit of behavior: processes, objects, clients, servers, and data stores. Its description defines what the component can do and what it requires to do that job. A connector is an indication that a mechanism relates one component to another, through data flow or control flow, communication links and protocols, information flows, or access to shared storage.',
        'Components have ports to the outside world; connectors have roles they can be called upon to fulfill. C&C views have exactly one relation — attachment — which associates components\' ports with connectors\' roles and lays out the computational topology of the system. Every element should carry a name and quality-attribute-type properties to support analysis: for performance analysis you would document reliability, performance, resource requirements, functionality, and security. C&C views let architects answer the runtime questions: which components execute and interact, what the major shared data stores are, which parts are replicated, how data progresses, and what can run in parallel.',
      ],
      keyPoints: [
        'Component = unit of runtime behavior (ports); connector = interaction mechanism (roles).',
        'The single relation in C&C views is attachment: ports ↔ roles.',
        'Properties (reliability, performance, security…) make qualitative and quantitative analysis possible.',
      ],
    },
    {
      id: 'm2-cc-categories',
      title: 'Four Categories of C&C Styles',
      type: 'concept',
      paragraphs: [
        'An architectural style is a specialization of element and relation types, together with a set of constraints on how they can be used. C&C styles fall into four categories. Call-return styles: components interact through synchronous invocation — they receive control and data, execute, and return control to the invoker (client-server, peer-to-peer, SOA). Data flow styles: computation is driven by the flow of data through the system, where functional transformations process inputs to produce outputs (pipe-and-filter, batch sequential).',
        'Event-based styles: components interact through asynchronous events or messages — control transfer happens through the occurrence of events, not explicit calls; components publish and/or subscribe to events (publish-subscribe, SOA). Repository styles: components interact through large collections of shared data (shared-data, blackboard). Each style has unique advantages suited to different needs for communication, data handling, and user interaction: call-return for direct requests and responses, data flow for continuous processing, event-based for dynamic interactions, repository for centralized data management.',
      ],
      keyPoints: [
        'Call-return → synchronous invocation (client-server, peer-to-peer, SOA).',
        'Data flow → transformation of inputs to outputs (pipe-and-filter, batch sequential).',
        'Event-based → asynchronous events (publish-subscribe, SOA).',
        'Repository → shared data collections (shared-data, blackboard).',
      ],
    },
    {
      id: 'm2-call-return',
      title: 'Call-Return: Client-Server & SOA',
      type: 'concept',
      paragraphs: [
        'The client-server style represents a computational model in which components provide a set of services that may be invoked by other components. Clients invoke services of server components through request/reply connectors, which have two roles: a request role and a reply role. Attachment associates client service-request ports with the request role and server-reply ports with the reply role. Properties document how many clients can connect, maximum rates of service invocation, whether clients/servers can be introduced dynamically, and whether calls are local or remote or the data encrypted. The style promotes modifiability and reuse by factoring out common services and improves scalability and availability when server replication is in place — think of an ATM banking system.',
        'Service-Oriented Architecture (SOA) is both a call-return and an event-based style, depending on the connector type. Service users interact with service providers in a network through published interfaces that allow interoperability. Elements include service consumers, service providers, and infrastructure components — the Enterprise Service Bus, a registry of services, or an orchestration server coordinating how services carry out their duties. Connectors are call-return (SOAP, REST) or asynchronous messaging. A provider may also be a consumer; the relation is attachment of a service call to a service endpoint. SOA enables interoperability across platforms and dynamic reconfiguration.',
      ],
      keyPoints: [
        'Client-server: client, server, request/reply connector (request role + reply role).',
        'Client-server properties: connection limits, invocation rates, dynamic introduction, encryption.',
        'SOA: consumers, providers, ESB/registry/orchestrator; SOAP/REST + async messaging.',
      ],
    },
    {
      id: 'm2-data-event-repo',
      title: 'Data Flow, Event-Based & Repository Styles',
      type: 'concept',
      paragraphs: [
        'In the pipe-and-filter style, data is transformed serially from a system\'s external inputs to its external outputs through a series of transformations performed by filters. A filter transforms data on its input ports to data written on its output ports; a pipe is a unidirectional data conduit conveying data from a filter\'s output ports to another filter\'s input ports, preserving the order and value of data. Connected filters must agree on the type of data passed along the connecting pipe. The style improves reuse (each filter is independent), supports functional composition of data analysis, and improves throughput in serially transformed data.',
        'The publish-subscribe style is event-based: components interact via events they announce and to which they subscribe. A publish-subscribe event distributor — an event bus — has announce and listen roles; publish ports attach to announce roles, subscribe ports to listen roles, and one component may be both publisher and subscriber. It sends events to unknown recipients and isolates event producers from consumers — the core of GUI frameworks, mailing lists, bulletin boards, and social networks. In the shared-data style (repository category), data accessor components read and write a shared data store via data reading and writing connectors, allowing multiple components to access persistent data and decoupling data producers from consumers for enhanced modifiability.',
      ],
      keyPoints: [
        'Pipe-and-filter: filters + pipes (unidirectional, order & value preserved); filters must agree on data type.',
        'Publish-subscribe: event distributor with announce/listen roles; producers isolated from consumers.',
        'Shared-data: data stores + accessors with data read/write connectors.',
      ],
    },
    {
      id: 'm2-style-tradeoffs',
      title: 'Sandbox: Choosing Among Styles — The Trade-offs',
      type: 'sandbox',
      paragraphs: [
        'No style wins on every quality attribute — architecture is largely about achieving quality attributes, and each style buys some at the price of others. Call-return topologies like client-server keep interactions simple and analyzable but couple availability of caller and callee. Event-based designs isolate producers from consumers and scale elastically, but you pay with eventual consistency and harder end-to-end reasoning. Repository designs centralize data management and decouple producers from consumers, while fine-grained distributed styles trade operational simplicity for deployability and fault tolerance.',
        'Use the simulator to feel these trade-offs quantitatively. Switch between Layered Monolith, Microkernel, Event-Driven, and Microservices; adjust Traffic Load, Team Size, and Change Frequency; and watch the six capability bars — scalability, deployability, simplicity, performance, fault tolerance, and cost efficiency — respond. Read the architect\'s diagnosis: the same style can be a strong fit or an over-engineering warning depending entirely on context.',
      ],
      sandboxId: 'arch-style-simulator',
    },
    {
      id: 'm2-allocation-styles',
      title: 'Allocation Styles: Deployment, Install & Work Assignment',
      type: 'concept',
      paragraphs: [
        'Allocation structures map software to non-software elements, and they come as three styles. The deployment style describes the mapping between software\'s components and connectors and the hardware of the computing platform: software elements (usually processes from C&C views) are allocated to processors, memory, disks, and networks. Relations include allocated-to, and for dynamic allocation migrates-to, copy-migrates-to, and execution-migrates-to — a software element moving between processors, sending a copy while retaining one, or moving only its execution. Deployment views support analysis of performance, availability, deployability, and security, and help testers plan integration testing.',
        'The install style describes the mapping of components to the file system of the production environment — executables, data files, log files, configuration files, and scripts organized as a tree of configuration items with allocated-to and containment relations. It underpins build-and-deploy procedures and helps locate files needing attention. The work assignment style maps modules onto the people, teams, or organizations who will produce them, together with tools, environments, and inter-team communication channels; it is the basis for work breakdown structures, detailed budget and schedule estimates, and explaining project structure to a new hire.',
      ],
      keyPoints: [
        'Deployment: software ↔ hardware; allocated-to / migrates-to / copy-migrates-to / execution-migrates-to.',
        'Install: C&C components ↔ configuration items (files, folders) in a tree; containment.',
        'Work assignment: modules ↔ organizational units; basis of WBS, budgets, schedules.',
      ],
    },
    {
      id: 'm2-quiz-attachment',
      title: 'Quiz: C&C Elements & Relations',
      type: 'quiz',
      paragraphs: [],
      quiz: {
        question:
          'In a C&C view, how are components and connectors tied together, and what is that relation called?',
        options: [
          { id: 'a', text: 'Components implement connectors; the relation is called realization.' },
          { id: 'b', text: 'Components\' ports are attached to connectors\' roles; the relation is attachment.' },
          { id: 'c', text: 'Components depend on connectors; the relation is depends-on.' },
          { id: 'd', text: 'Connectors inherit from components; the relation is is-a.' },
        ],
        correctOptionId: 'b',
        explanation:
          'C&C views have a single relation — attachment: components expose ports, connectors expose roles (interfaces with protocols), and the attachment of ports to roles lays out the computational topology of the system. Depends-on and is-a belong to module views.',
      },
    },
    {
      id: 'm2-quiz-style-ids',
      title: 'Quiz: Identify the Style',
      type: 'quiz',
      paragraphs: [],
      quiz: {
        question:
          'A streaming analytics service passes each record through independent stages — parse, enrich, classify — where each stage transforms its input into output and stages only agree on the data type passed between them. Which C&C style is this, and why?',
        options: [
          { id: 'a', text: 'Publish-subscribe, because stages announce events to unknown recipients.' },
          { id: 'b', text: 'Shared-data, because all stages read and write one central store.' },
          { id: 'c', text: 'Pipe-and-filter, because data is transformed serially through filters joined by unidirectional pipes.' },
          { id: 'd', text: 'Client-server, because each stage synchronously invokes the next stage.' },
        ],
        correctOptionId: 'c',
        explanation:
          'Serial transformation of data through independent filters connected by unidirectional pipes (which preserve order and value, with adjacent filters agreeing on data type) is the pipe-and-filter data-flow style. It improves reuse, supports functional composition, and improves throughput for serial data transformation.',
      },
    },
  ],
  flashcards: [
    {
      front: 'Elements & relation of a C&C view?',
      back: 'Components = units of runtime behavior (processes, clients, servers, data stores) with ports; connectors = interaction mechanisms (data/control flow, protocols, shared storage) with roles. The single relation is attachment: ports ↔ roles, laying out the computational topology.',
      tag: 'M2: C&C Views',
    },
    {
      front: 'Four categories of C&C styles + one example each?',
      back: '1) Call-return (client-server, peer-to-peer, SOA) — synchronous invocation. 2) Data flow (pipe-and-filter, batch sequential). 3) Event-based (publish-subscribe, SOA). 4) Repository (shared-data, blackboard).',
      tag: 'M2: Style Categories',
    },
    {
      front: 'Client-server style: elements, connector, purpose?',
      back: 'Client invokes services of a server via a request/reply connector (request role + reply role). Promotes modifiability & reuse by factoring out common services; improves scalability/availability with server replication (e.g., ATM banking).',
      tag: 'M2: Call-Return',
    },
    {
      front: 'What makes SOA both call-return and event-based?',
      back: 'Its connector type: SOAP/REST service calls are call-return; asynchronous messaging is event-based. Elements: service consumers, service providers, infrastructure (ESB — service registry, orchestration server). Providers may also be consumers.',
      tag: 'M2: SOA',
    },
    {
      front: 'Pipe-and-filter: elements, constraints, purpose?',
      back: 'Filters transform input-port data to output-port data; pipes are unidirectional conduits preserving order and value. Constraint: connected filters must agree on the data type. For reuse, functional composition, and serial throughput.',
      tag: 'M2: Data Flow',
    },
    {
      front: 'Publish-subscribe: elements and what it is for?',
      back: 'Components with publish/subscribe ports attach to an event distributor (event bus) with announce and listen roles. Sends events to unknown recipients, isolating producers from consumers — core of GUI frameworks, mailing lists, bulletin boards, social networks.',
      tag: 'M2: Event-Based',
    },
    {
      front: 'Three allocation styles and their mappings?',
      back: 'Deployment: software (processes) ↔ hardware; relations allocated-to, migrates-to, copy-migrates-to, execution-migrates-to. Install: components ↔ file-system configuration items (tree + containment). Work assignment: modules ↔ teams/people; basis of WBS, budget, schedule.',
      tag: 'M2: Allocation',
    },
    {
      front: 'Which C&C style for: continuous data processing / direct request-response / dynamic user interaction / centralized data management?',
      back: 'Data flow for continuous processing; call-return for direct requests and responses; event-based for dynamic interactions; repository (shared-data) for centralized data management.',
      tag: 'M2: Style Selection',
    },
  ],
};
