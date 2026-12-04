# ArchBlueprint

**Interactive Cyanotype Blueprint learning studio for Software Architecture & Design.** Explore software architecture through a split-screen 2.5D isometric + 2D CAD stage across all 38 lesson steps, interactive micro-experiments, five mission-based engineering sandboxes, 3-way `EN / 双语 / 中` study mode, knowledge-check quizzes, 60-second Speed Match drills, exam cheatsheets, and one-click Anki flashcard export — all in a single static site that runs anywhere.

## ✨ Features

- **5 course modules** mapped to the official course planner (Weeks 1–15), authored from the lecturer's slide decks in `reference_materials/` — terminology, classifications, and exam focus follow the original lectures.
- **40 Anki-ready flashcards** across 5 modules, filterable per module, exported as `.tsv` (native Anki desktop import) or `.json` — generated 100% in the browser, no server involved.
- **Quick Review mode** — shuffles 5 random quiz questions across all modules, scores first-attempt correctness, and tracks your best streak.
- **Progress dashboard** — per-module and overall completion, quizzes passed, and current/best streak, persisted in `localStorage`.
- **Dark mode** — follows your system preference on first visit, toggleable, persisted.
- **Keyboard-first learning** — `←` / `→` flip lesson steps (smart enough not to hijack slider controls).

## 🧪 Five Interactive Sandboxes

| Sandbox | What you do | What you learn |
| --- | --- | --- |
| **Layered Dependency Lab** | Draw dependencies between 4 layers under *Closed* vs *Open* layer rules | Allowed-to-use relations, skip-layer violations, upward calls & the Dependency Inversion Principle |
| **Arch Style Simulator** | Switch between Layered Monolith / Microkernel / Event-Driven / Microservices and tune traffic, team size, change frequency | Six-capability trade-off profile (scalability, deployability, simplicity, performance, fault tolerance, cost efficiency) with an architect's diagnosis (e.g. *Over-engineering Warning*) |
| **Design Metrics Lab** | Move `chargeCard()`, `refundCard()`, … between two classes | Live **CBO** and **Cohesion %** computed from the course formulas — reach low coupling + high cohesion to earn the *Optimal Refactoring Achieved* badge |
| **Quality Tradeoff Matrix** | Spend a 100-point ATAM budget on Security / Performance / Availability / Modifiability | Negative-correlation trade-offs (`effectivePerf`, `effectiveMod`) against three live stress-test scenarios (Flash Sale Spike, SQLi & DDoS, Urgent Feature Pivot) |
| **UML Sequence Animator** | Play / step / reset an animated checkout sequence; arm the *Simulate Payment Timeout* switch | Lifelines, activation bars, sync vs return messages, and the order state machine `IDLE → PENDING → AUTHORIZED → PAID` (exception: `TIMEOUT → FAILED`) — rendered in pure SVG |

All visualizations are hand-built with **native SVG + Tailwind + Framer Motion** — no D3, no Three.js, no WASM.

## 🗺️ Course Mapping

| Module | Weeks | Topics | Anchor lectures |
| --- | --- | --- | --- |
| 1 — Architecture Foundations & Module Views | 1–4 | What/why SA, 3 structure categories, 4+1 view model, 6 module styles | Lecture 1–5 |
| 2 — Architecture Styles & Patterns | 5 | C&C views, call-return / data-flow / event-based / repository styles, allocation styles | Lecture 6 |
| 3 — Design Fundamentals, Coupling & Cohesion | 6–7, 11 | Design process, Moore's 6 techniques, SOLID, CBO & cohesion measures, distributed-system issues | Lectures 7-8, 9, 10 |
| 4 — Quality Attributes & Evaluation (ATAM) | 9–10 | Quality models, evaluation techniques, ATAM trade-offs, humanising interfaces | Lecture 10 + HCI session |
| 5 — UML Notations & Design Strategies | 12–15 | Static/behavioral notations, design strategies & methods | Planner topics 11–14 + main references |

See `reference_materials/_extracted/INDEX.md` for the full lecture → module mapping (extracted text is git-ignored; regenerate it with `python -I scripts/extract_materials.py` after placing PDFs in `reference_materials/`).

## 🛠️ Tech Stack

- [Vite 5](https://vitejs.dev/) + [React 18](https://react.dev/) + TypeScript (strict)
- [Tailwind CSS 3](https://tailwindcss.com/) with `darkMode: 'class'`
- [react-router-dom](https://reactrouter.com/) with **HashRouter** (zero-config static hosting & Vercel)
- [Framer Motion](https://www.framer.com/motion/) for feedback animations
- [lucide-react](https://lucide.dev/) icons
- Pure-frontend Blob export for Anki `.tsv` / `.json`

## 🚀 Run Locally

```bash
npm install
npm run dev        # start dev server
```

## ✅ Validation & Build

```bash
npx tsc --noEmit                    # type check
npm run build                       # type check + production build (dist/)
npm run validate                    # lesson content validator:
                                    #   • 0 TODO/FIXME allowed in src/
                                    #   • every module needs ≥6 steps, ≥2 quizzes,
                                    #     ≥1 sandbox, ≥4 flashcards
node scripts/extract_materials.py   # (optional) re-extract lecture PDFs to plain text
```

## ☁️ Deploy to Vercel

The app uses `HashRouter`, so any static host works with zero configuration.

1. Push this repository to GitHub.
2. On [Vercel](https://vercel.com), **Import Project** → framework preset **Vite**.
3. Build command `npm run build`, output directory `dist` (auto-detected).
4. Deploy — done.

## 📁 Project Structure

```
├── src/
│   ├── components/
│   │   ├── layout/        # Navbar, ProgressBar, AppShell
│   │   ├── lesson/        # ConceptCard, QuizCard, AnkiExportModal
│   │   └── sandboxes/     # 5 interactive labs + registry
│   ├── data/
│   │   ├── schema.ts      # CourseModule / LessonStep / QuizData / Flashcard types
│   │   └── courses/       # module1.ts … module5.ts + aggregated index.ts
│   ├── engine/metrics.ts  # CBO, Cohesion %, Instability, Abstractness, Distance
│   ├── hooks/             # useTheme, useProgress (shared localStorage store)
│   ├── pages/             # Home (dashboard + course map), LessonView, QuickReview
│   └── utils/accent.ts    # per-module accent color tokens
├── scripts/
│   ├── validate-lessons.mjs   # anti-lazy content validator
│   └── extract_materials.py   # PDF/PPTX → text extractor (pypdf)
└── reference_materials/       # lecture PDFs + _extracted/ plain-text index
```

## 📚 References

1. Richards, M., & Ford, N. (2024). *Fundamentals of Software Architecture*. O'Reilly.
2. Ford, N., Richards, M., Sadalage, P., & Dehghani, Z. (2024). *Software Architecture: The Hard Parts*. O'Reilly.
3. Bass, L., Clements, P., & Kazman, R. (2021). *Software Architecture in Practice* (4th ed.). Addison-Wesley.
