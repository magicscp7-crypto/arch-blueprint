import type { CourseModule } from '../schema';

/**
 * Module 1 — Architecture Foundations & Module Views (Weeks 1-4)
 * Source lectures: Lecture 1 (What is SA), Lecture 2 (Why SA matters, contexts,
 * documentation, 4+1 View Model), Lecture 3 (views & styles), Lecture 4
 * (module views), Lecture 5 (6 important module styles).
 */
export const module1: CourseModule = {
  id: 'module-1',
  order: 1,
  title: 'Architecture Foundations & Module Views',
  weeks: 'Weeks 1-4',
  description:
    'What software architecture is, why it matters, the three categories of architectural structures, the 4+1 view model, and the six important module styles — including the layered style you will experiment with hands-on.',
  accentColor: 'indigo',
  steps: [
    {
      id: 'm1-what-is-architecture',
      title: 'What Is Software Architecture?',
      type: 'concept',
      paragraphs: [
        'The study of software architecture is the study of how software systems are designed and built. Software architecture is the foundational element of software design: it involves understanding and organising a system, all of its components, their interactions, the environment in which they operate, and the core principles used to design the software. The classic building analogy maps requirements to a high-level design, which is refined into blueprints (detailed algorithms), then construction (code), and finally occupancy and use (deployment and maintenance).',
      ],
      keyPoints: [
        'Architecture is a set of software structures — a structure is simply a set of elements held together by a relation.',
        'Architecture is an abstraction: it selects certain details and suppresses others; only the public side of interfaces is architectural.',
        'Every software system has a software architecture — whether or not it was deliberately designed.',
        'Not all architectures are good architectures — the definition is indifferent to quality.',
      ],
    },
    {
      id: 'm1-structures-and-views',
      title: 'Three Categories of Structures & Views',
      type: 'concept',
      paragraphs: [
        'Software systems are composed of many structures, grouped into three architectural categories. Module structures partition the system into implementation units — modules — each assigned specific computational responsibilities; they are static structures and the primary tool for reasoning about modifiability. Component-and-Connector (C&C) structures consist of elements with runtime behavior (components) and interactions (connectors); they answer questions about major executing components, shared data stores, replication, and parallelism. Allocation structures show how software relates to non-software elements: the deployment structure maps software to hardware, the implementation structure maps modules to file structures, and the work assignment structure maps responsibility to development teams.',
        'Distinguish a structure (the set of elements themselves, as they exist in software or hardware) from a view (a representation of a coherent set of architectural elements and their relations, written and read by stakeholders). Architects design structures and document views of those structures — like the skeletal, vascular, and X-ray views of a human body: different properties, yet inherently related.',
      ],
      keyPoints: [
        'Module structures → static, modifiability reasoning (UML package/class diagrams).',
        'C&C structures → runtime behavior: performance, security, availability.',
        'Allocation structures → deployment, implementation, work assignment.',
        'A view is a representation of a structure.',
      ],
    },
    {
      id: 'm1-why-important',
      title: 'Why Is Architecture Important?',
      type: 'concept',
      paragraphs: [
        'Architecture lets you reason about and manage a system as it evolves, and enables early predictions of system qualities before expensive choices are made. A documented architecture enhances communication among stakeholders and defines a set of constraints on subsequent implementation. Architecture-based development focuses attention on the assembly of components rather than simply their creation, serves as a key artifact for reasoning about cost and schedule, and can be a transferable, reusable model at the heart of a product line.',
        'Architecture is largely about the achievement of quality attributes — good software must deliver the required functionality and quality to the user. Performance focuses on time-based behavior of elements and shared resources. Modifiability limits interactions (coupling) so each change affects a small, single element. Security builds authorization and safeguards into the architecture. Scalability avoids hard-coding resource assumptions or limits. Because quality is substantially determined by the architecture, the architect must document enough information for the architecture to be analysed.',
      ],
      keyPoints: [
        'Seven reasons: evolution, early quality prediction, communication, constraints, assembly focus, cost & schedule, reusable product-line model.',
        'Quality attributes (performance, modifiability, security, scalability) are substantially determined by the architecture.',
      ],
    },
    {
      id: 'm1-four-plus-one',
      title: 'Documenting Architecture: The 4+1 View Model',
      type: 'concept',
      paragraphs: [
        'Documenting an architecture is a matter of documenting the relevant views, then adding documentation that applies to more than one view. Philippe Kruchten (IEEE Software, 1995) proposed the 4+1 View Model to ensure architects consider and document all important aspects of software-intensive systems. The Logical View captures the vocabulary of the problem domain using classes and objects (class, object, state, sequence, communication diagrams). The Process View shows how, at run-time, the system is composed of interacting processes — concurrency and synchronization.',
        'The Development View shows the organisation of the actual software modules — libraries, packages, subsystems — the implementation view rendered as component or package diagrams. The Physical View shows the system hardware and how software components are distributed across the processors (deployment diagrams). The +1, the Use Case View, captures the requirements of the system with use cases and ties all the other four views together. Documentation serves three uses: education (introducing people to the system), communication among stakeholders, and as the basis for system analysis and construction.',
      ],
      keyPoints: [
        'Logical → classes/objects; Process → runtime processes & concurrency; Development → module organisation; Physical → hardware deployment.',
        'Use Case View is the +1 that ties the other four views together.',
        'Documentation uses: education, stakeholder communication, analysis & construction.',
      ],
    },
    {
      id: 'm1-layered-sandbox',
      title: 'Sandbox: The Layered Style & Allowed-to-Use',
      type: 'sandbox',
      paragraphs: [
        'A layered view divides a system into groups of modules — layers — that provide cohesive responsibilities. Layers relate to each other unidirectionally through the allowed-to-use relation: a higher layer may use the layer beneath it, never the reverse. A layered design helps a system achieve portability and modifiability, because each layer isolates the layers above it from changes below.',
        'In the Closed Layers variant, every request must pass through each intervening layer, preserving strict isolation between non-adjacent layers. The Open Layers variant relaxes this: a layer may skip the layer immediately beneath it, trading isolation for performance. Try drawing dependencies in the sandbox below — including the illegal upward call, which hints at the Dependency Inversion Principle — and watch how the two modes judge your connections differently.',
      ],
      sandboxId: 'layered-dependency',
    },
    {
      id: 'm1-six-module-styles',
      title: 'The Six Important Module Styles',
      type: 'concept',
      paragraphs: [
        'Every module view is defined by its elements, relations, constraints, and usage. A module is an implementation unit providing a coherent set of responsibilities; the three module relations are is-part-of (aggregation), depends-on (dependency), and is-a (generalization/specialization). Six styles matter most. The Decomposition style shows how responsibilities are allocated across modules and submodules. The Uses style shows how modules depend on one another, enabling incremental development and change-impact analysis. The Generalization style relates modules by generalization or specialization — inheritance exploiting commonality.',
        'The Layered style aggregates modules into layers related by the allowed-to-use relation, achieving portability and modifiability. The Aspects style shows aspect modules that implement crosscutting concerns (such as logging, access control, and transaction management) and how they crosscut other modules — terminology from aspect-oriented programming (AOP). Finally, the Data Model style describes the structure of data entities and their one-to-one, one-to-many, and many-to-many relationships, guiding implementation and enforcing data quality by avoiding redundancy and inconsistency. Expect at least one module view in every documentation package.',
      ],
      keyPoints: [
        'Decomposition → responsibility allocation; Uses → dependencies & impact analysis; Generalization → is-a / inheritance.',
        'Layered → allowed-to-use, portability & modifiability; Aspects → crosscutting concerns (AOP); Data Model → entities & cardinality.',
        'Module relations: is-part-of, depends-on, is-a.',
      ],
    },
    {
      id: 'm1-quiz-structures',
      title: 'Quiz: Structures, Views & the 4+1 Model',
      type: 'quiz',
      paragraphs: [],
      quiz: {
        question:
          'An architect needs to reason about which parts of a system can run in parallel and how data progresses through the system at run-time. Which architectural structure should they consult?',
        options: [
          { id: 'a', text: 'Module structures' },
          { id: 'b', text: 'Component-and-Connector structures' },
          { id: 'c', text: 'Allocation structures' },
          { id: 'd', text: 'Work assignment structure' },
        ],
        correctOptionId: 'b',
        explanation:
          'C&C structures consist of components (runtime behavior) and connectors (interaction pathways), so they answer runtime questions: major executing components, shared data stores, replication, parallelism, and how data progresses. Module structures are static; allocation structures map software to non-software elements.',
      },
    },
    {
      id: 'm1-quiz-views',
      title: 'Quiz: Module Views & Styles',
      type: 'quiz',
      paragraphs: [],
      quiz: {
        question:
          'In Kruchten\'s 4+1 View Model, which view ties all the others together, and which module style relates layers by the allowed-to-use relation?',
        options: [
          { id: 'a', text: 'Physical View ties them together; the Generalization style uses allowed-to-use.' },
          { id: 'b', text: 'Use Case View ties them together; the Layered style uses allowed-to-use.' },
          { id: 'c', text: 'Process View ties them together; the Uses style uses allowed-to-use.' },
          { id: 'd', text: 'Logical View ties them together; the Data Model style uses allowed-to-use.' },
        ],
        correctOptionId: 'b',
        explanation:
          'The Use Case View is the "+1": it captures requirements via use cases and ties the Logical, Process, Development, and Physical views together. The Layered style groups modules with cohesive responsibilities into layers related unidirectionally by the allowed-to-use relation, achieving portability and modifiability.',
      },
    },
  ],
  flashcards: [
    {
      front: 'Define software architecture (course definition).',
      back: 'The foundational element of software design: understanding and organising a system, its components, their interactions, the operating environment, and the core principles used to design the software. It is a set of structures, an abstraction, exists in every system, and is not necessarily good.',
      tag: 'M1: Foundations',
    },
    {
      front: 'Name the 3 categories of architectural structures.',
      back: '1) Module structures — implementation units with responsibilities, static. 2) Component-and-Connector structures — runtime components + connectors. 3) Allocation structures — software mapped to non-software (deployment, implementation, work assignment).',
      tag: 'M1: Structures',
    },
    {
      front: 'Structure vs View?',
      back: 'A structure is the set of elements themselves as they exist in software or hardware; a view is a representation of a coherent set of architectural elements and their relations, written and read by stakeholders. Architects design structures and document views.',
      tag: 'M1: Views',
    },
    {
      front: 'List the 4+1 View Model views (Kruchten 1995).',
      back: 'Logical (classes/objects), Process (runtime processes, concurrency), Development (module organisation), Physical (hardware deployment), + Use Case View which ties the other four together.',
      tag: 'M1: 4+1 Model',
    },
    {
      front: 'Three relations used in module views?',
      back: 'Is-part-of (aggregation of submodule into whole), Depends-on (dependency between modules), Is-a (generalization/specialization; inheritance is a special case).',
      tag: 'M1: Module Views',
    },
    {
      front: 'The 6 important module styles?',
      back: 'Decomposition (responsibility allocation), Uses (dependencies, incremental development, impact analysis), Generalization (is-a commonality), Layered (allowed-to-use, portability & modifiability), Aspects (crosscutting concerns, AOP), Data Model (entities & relationships).',
      tag: 'M1: Module Styles',
    },
    {
      front: 'What is the allowed-to-use relation in the layered style?',
      back: 'A unidirectional relation between layers: a higher layer is allowed to use the layer(s) beneath it, never the reverse. Closed layers force calls through every intervening layer; open layers permit skipping.',
      tag: 'M1: Layered Style',
    },
    {
      front: 'Why document an architecture? (3 uses)',
      back: '1) Education — introducing people to the system. 2) Communication — primary vehicle among stakeholders. 3) Basis for system analysis and construction — tells implementers what to build and supports quality evaluation.',
      tag: 'M1: Documentation',
    },
  ],
};
