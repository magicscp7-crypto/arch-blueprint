import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, FlaskConical, HelpCircle, Layers, Search, X } from 'lucide-react';
import { modules } from '../../data/courses';
import { useProgress } from '../../hooks/useProgress';
import { useLanguage } from '../../hooks/useLanguage';
import { getStepTitle, STEP_TITLE_ZH } from '../../data/i18n';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

interface SearchHit {
  moduleId: string;
  moduleOrder: number;
  moduleTitle: string;
  stepIndex: number;
  stepId: string;
  title: string;
  type: 'concept' | 'sandbox' | 'quiz';
  snippet: string;
}

/** ⌘K / Ctrl+K 全站主题与考点快速检索弹窗 */
export default function SearchModal({ open, onClose }: SearchModalProps) {
  const navigate = useNavigate();
  const { progress } = useProgress();
  const { lang } = useLanguage();
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allHits = useMemo<SearchHit[]>(() => {
    const sorted = [...modules].sort((a, b) => a.order - b.order);
    return sorted.flatMap((m) =>
      m.steps.map((s, idx) => ({
        moduleId: m.id,
        moduleOrder: m.order,
        moduleTitle: m.title,
        stepIndex: idx,
        stepId: s.id,
        title: s.title,
        type: s.type,
        snippet: s.keyPoints?.[0] ?? s.paragraphs[0] ?? s.quiz?.question ?? '',
      })),
    );
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allHits;
    return allHits.filter(
      (h) =>
        h.title.toLowerCase().includes(q) ||
        (STEP_TITLE_ZH[h.stepId] ?? '').toLowerCase().includes(q) ||
        h.moduleTitle.toLowerCase().includes(q) ||
        h.snippet.toLowerCase().includes(q),
    );
  }, [allHits, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => Math.min(i + 1, Math.max(0, filtered.length - 1)));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => Math.max(i - 1, 0));
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        const hit = filtered[activeIdx];
        navigate(`/module/${hit.moduleId}/step/${hit.stepIndex}`);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, activeIdx, navigate, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24">
          <motion.div
            key="search-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/55 backdrop-blur-[2px]"
          />
          <motion.div
            key="search-dialog"
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16 }}
            role="dialog"
            aria-modal="true"
            aria-label="Search architecture topics"
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-xl border border-bp-border bg-bp-surface shadow-2xl"
          >
            <div className="flex items-center gap-2.5 border-b border-bp-border px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === 'zh'
                    ? '搜索 5 大模块 · 38 个架构主题（如 4+1, SOLID, ATAM, UML）...'
                    : 'Search 5 modules · 38 topics (4+1, SOLID, ATAM, UML, CBO)...'
                }
                className="w-full bg-transparent text-sm text-bp-ink outline-none placeholder:text-bp-subtle"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-md p-1 text-bp-subtle hover:bg-bp-surface-alt hover:text-bp-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bp-scrollbar max-h-[60vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-10 text-center text-sm text-bp-muted">
                  {lang === 'zh' ? '没有匹配的架构主题。' : 'No matching architecture topics found.'}
                </p>
              ) : (
                <ul className="space-y-0.5">
                  {filtered.map((hit, idx) => {
                    const done = (progress.completedSteps[hit.moduleId] ?? []).includes(hit.stepId);
                    const isFocused = idx === activeIdx;
                    return (
                      <li key={hit.stepId}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIdx(idx)}
                          onClick={() => {
                            navigate(`/module/${hit.moduleId}/step/${hit.stepIndex}`);
                            onClose();
                          }}
                          className={[
                            'flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors',
                            isFocused ? 'bg-sky-600/12 dark:bg-sky-400/15' : 'hover:bg-bp-surface-alt',
                          ].join(' ')}
                        >
                          <span className="mt-0.5 shrink-0">
                            {done ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                            ) : hit.type === 'sandbox' ? (
                              <FlaskConical className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                            ) : hit.type === 'quiz' ? (
                              <HelpCircle className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                            ) : (
                              <Layers className="h-4 w-4 text-bp-subtle" />
                            )}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[10px] font-bold text-sky-700 dark:text-sky-400">
                                M{hit.moduleOrder}
                              </span>
                              <span className="truncate text-sm font-semibold text-bp-ink">
                                {lang === 'bi' && STEP_TITLE_ZH[hit.stepId]
                                  ? `${hit.title} · ${STEP_TITLE_ZH[hit.stepId]}`
                                  : getStepTitle(hit.stepId, hit.title, lang)}
                              </span>
                            </div>
                            <p className="mt-0.5 truncate text-xs text-bp-muted">{hit.snippet}</p>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-bp-border bg-bp-surface-alt/60 px-4 py-2 font-mono text-[10px] text-bp-subtle">
              <span>↑↓ navigate · ↵ open · esc close</span>
              <span>{filtered.length} / {allHits.length} steps</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
