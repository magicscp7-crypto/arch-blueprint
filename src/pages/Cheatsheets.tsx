import { useState } from 'react';
import { Download, FileSpreadsheet, Sigma } from 'lucide-react';
import AppShell from '../components/layout/AppShell';
import AnkiExportModal from '../components/lesson/AnkiExportModal';
import { useLanguage } from '../hooks/useLanguage';

/** 期末高分考点速查页：核心公式、4+1 视图映射、模块/C&C 风格对比、Moore 质量分类与 Anki 导出 */
export default function Cheatsheets() {
  const { lang } = useLanguage();
  const [ankiOpen, setAnkiOpen] = useState(false);

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="bp-card flex flex-wrap items-center justify-between gap-4 rounded-xl p-5 shadow-sm sm:p-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-sky-700 dark:text-sky-400">
              <FileSpreadsheet className="h-4 w-4" />
              <span>CKS221 / CSE341 · EXAM CHEATSHEETS</span>
            </div>
            <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-bp-ink">
              {lang === 'zh' ? '软件架构期末一页速查表' : 'Architecture Exam Cheatsheets'}
            </h1>
            <p className="mt-1 text-sm text-bp-muted">
              {lang === 'zh'
                ? '涵盖全部必考公式、4+1 视图对应、模块/C&C 风格关系、Moore 质量分类与 UML 箭头规则。'
                : 'High-yield exam formulas, 4+1 view-to-diagram map, Module & C&C relations, Moore categories, and UML cues.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAnkiOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            <Download className="h-4 w-4" />
            {lang === 'zh' ? '导出 Anki 闪卡 (.tsv / .json)' : 'Export Anki Deck (.tsv / .json)'}
          </button>
        </header>

        {/* 1. 核心公式速查 */}
        <section className="bp-card rounded-xl p-5 shadow-sm">
          <div className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
            <Sigma className="h-4 w-4" />
            <span>1. Design Measures & ATAM Trade-off Formulas</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: 'CBO (Coupling Between Objects)',
                formula: 'count(distinct external classes referenced)',
                note: 'Target = 0 for decoupled classes',
              },
              {
                name: 'Cohesion (%)',
                formula: 'round( Σ|S_i| ÷ (M × max(1, F)) × 100 )',
                note: 'M = methods, F = local fields, S_i = local fields used by method i',
              },
              {
                name: 'Package Instability (I)',
                formula: 'I = Ce / (Ca + Ce)   [0 if denom = 0]',
                note: 'Ce = efferent (outgoing), Ca = afferent (incoming)',
              },
              {
                name: 'Package Abstractness (A)',
                formula: 'A = Na / Nc',
                note: 'Na = abstract classes, Nc = total classes',
              },
              {
                name: 'Main Sequence Distance (D)',
                formula: 'D = |A + I − 1|',
                note: 'D → 0 is ideal balance; D → 1 is Zone of Pain / Uselessness',
              },
              {
                name: 'ATAM Negative Correlations',
                formula: 'effPerf = Perf − max(0, Sec−30)×0.3\neffMod  = Mod  − max(0, Avail−35)×0.25',
                note: 'Models classic Security↔Perf & Avail↔Mod tradeoff points',
              },
            ].map((f) => (
              <div key={f.name} className="rounded-lg border border-bp-border bg-bp-surface-alt/60 p-3.5">
                <p className="text-xs font-bold text-bp-ink">{f.name}</p>
                <pre className="mt-1.5 whitespace-pre-wrap rounded bg-bp-surface p-2 font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                  {f.formula}
                </pre>
                <p className="mt-1.5 text-[11px] text-bp-muted">{f.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. 4+1 View Model 速查表 */}
        <section className="bp-card overflow-hidden rounded-xl shadow-sm">
          <div className="border-b border-bp-border px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
            2. Kruchten&apos;s 4+1 View Model → Stakeholders &amp; UML Diagrams
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-bp-surface-alt/80 font-mono text-[10px] uppercase tracking-wider text-bp-subtle">
                <tr>
                  <th className="px-4 py-2.5">View</th>
                  <th className="px-4 py-2.5">Focus</th>
                  <th className="px-4 py-2.5">Primary Notations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-bp-border text-bp-ink">
                <tr>
                  <td className="px-4 py-2.5 font-bold text-sky-700 dark:text-sky-400">Logical</td>
                  <td className="px-4 py-2.5 text-bp-muted">Problem domain vocabulary &amp; functionality</td>
                  <td className="px-4 py-2.5 font-mono">Class, Object, State, Sequence, Communication</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-bold text-emerald-700 dark:text-emerald-400">Process</td>
                  <td className="px-4 py-2.5 text-bp-muted">Runtime processes, concurrency &amp; sync</td>
                  <td className="px-4 py-2.5 font-mono">Control Flow &amp; Data Flow Charts, Activity</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-bold text-sky-700 dark:text-sky-400">Development</td>
                  <td className="px-4 py-2.5 text-bp-muted">Codebase packages, libraries, subsystems</td>
                  <td className="px-4 py-2.5 font-mono">Component &amp; Package Diagrams</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-bold text-rose-700 dark:text-rose-400">Physical</td>
                  <td className="px-4 py-2.5 text-bp-muted">Hardware processors &amp; software distribution</td>
                  <td className="px-4 py-2.5 font-mono">Deployment Diagram (allocated-to)</td>
                </tr>
                <tr className="bg-amber-500/8">
                  <td className="px-4 py-2.5 font-bold text-amber-700 dark:text-amber-300">+1 Use Case</td>
                  <td className="px-4 py-2.5 font-semibold">Captures requirements &amp; ties all 4 views together</td>
                  <td className="px-4 py-2.5 font-mono">Use Case Diagrams &amp; Scenarios</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. 三大结构 + Moore 质量模型 */}
        <div className="grid gap-4 md:grid-cols-2">
          <section className="bp-card rounded-xl p-5 shadow-sm">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              3. Module vs. C&amp;C vs. Allocation Relations
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-bp-muted">
              <li>
                <strong className="text-bp-ink">Module (Static):</strong>{' '}
                <code className="text-sky-700 dark:text-sky-300">is-part-of</code>,{' '}
                <code className="text-sky-700 dark:text-sky-300">depends-on</code>,{' '}
                <code className="text-sky-700 dark:text-sky-300">is-a</code>,{' '}
                <code className="text-sky-700 dark:text-sky-300">allowed-to-use</code>
              </li>
              <li>
                <strong className="text-bp-ink">C&amp;C (Runtime):</strong> ONLY ONE relation —{' '}
                <code className="text-emerald-700 dark:text-emerald-300">attachment</code> (Ports ↔ Roles)
              </li>
              <li>
                <strong className="text-bp-ink">Allocation (Non-SW):</strong>{' '}
                <code className="text-amber-700 dark:text-amber-300">allocated-to</code>,{' '}
                <code className="text-amber-700 dark:text-amber-300">migrates-to</code>,{' '}
                <code className="text-amber-700 dark:text-amber-300">containment</code>
              </li>
            </ul>
          </section>

          <section className="bp-card rounded-xl p-5 shadow-sm">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">
              4. Moore&apos;s Three Quality Categories
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-bp-muted">
              <li>
                <strong className="text-emerald-700 dark:text-emerald-400">Observable at Runtime:</strong>{' '}
                Functionality, Performance, Reliability, Usability
              </li>
              <li>
                <strong className="text-amber-700 dark:text-amber-400">Not Observable:</strong>{' '}
                Modifiability, Reusability, Testability (+ Portability)
              </li>
              <li>
                <strong className="text-rose-700 dark:text-rose-400">Intrinsic to SA/Design:</strong>{' '}
                Traceability, Consistency, Completeness
              </li>
            </ul>
          </section>
        </div>
      </div>

      <AnkiExportModal open={ankiOpen} onClose={() => setAnkiOpen(false)} />
    </AppShell>
  );
}
