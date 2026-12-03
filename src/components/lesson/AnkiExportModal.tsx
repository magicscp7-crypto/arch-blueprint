import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, FileJson, FileText, X } from 'lucide-react';
import { modules } from '../../data/courses';
import type { Flashcard } from '../../data/schema';

interface AnkiExportModalProps {
  open: boolean;
  onClose: () => void;
}

function escapeTsvField(value: string): string {
  return value.replace(/\t/g, ' ').replace(/\r?\n/g, '<br>');
}

/** Anki 导出弹窗：汇总全站 Flashcards，支持按模块筛选，一键下载 .tsv / .json */
export default function AnkiExportModal({ open, onClose }: AnkiExportModalProps) {
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const cards = useMemo<Flashcard[]>(() => {
    const selected = modules.find((m) => m.id === filter);
    return selected ? selected.flashcards : modules.flatMap((m) => m.flashcards);
  }, [filter]);

  const download = (filename: string, content: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  const exportTsv = () => {
    const tsv = cards
      .map((card) => `${escapeTsvField(card.front)}\t${escapeTsvField(card.back)}\t${escapeTsvField(card.tag)}`)
      .join('\n');
    download('byte-sized-architecture-anki.tsv', tsv, 'text/tab-separated-values;charset=utf-8');
  };

  const exportJson = () => {
    const json = JSON.stringify(
      { deck: 'Byte-Sized Architecture', exportedAt: new Date().toISOString(), cards },
      null,
      2,
    );
    download('byte-sized-architecture-anki.json', json, 'application/json;charset=utf-8');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="anki-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Export flashcards to Anki"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  Export Flashcards
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Download the deck for Anki desktop: the <code>.tsv</code> file imports directly
                  via File → Import (Tab separated, 3 columns: Front / Back / Tag). The{' '}
                  <code>.json</code> file keeps a structured backup.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* 模块筛选 */}
            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Filter by module
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  aria-pressed={filter === 'all'}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    filter === 'all'
                      ? 'border-indigo-600 bg-indigo-600 text-white dark:border-indigo-500 dark:bg-indigo-500'
                      : 'border-slate-200 text-slate-600 hover:border-indigo-400 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  All modules ({modules.reduce((sum, m) => sum + m.flashcards.length, 0)})
                </button>
                {modules.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setFilter(m.id)}
                    aria-pressed={filter === m.id}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      filter === m.id
                        ? 'border-indigo-600 bg-indigo-600 text-white dark:border-indigo-500 dark:bg-indigo-500'
                        : 'border-slate-200 text-slate-600 hover:border-indigo-400 dark:border-slate-700 dark:text-slate-300'
                    }`}
                  >
                    M{m.order} ({m.flashcards.length})
                  </button>
                ))}
              </div>
            </div>

            {/* 导出按钮 */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={exportTsv}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
              >
                <FileText className="h-4 w-4" />
                Download .tsv
              </button>
              <button
                type="button"
                onClick={exportJson}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <FileJson className="h-4 w-4" />
                Download .json
              </button>
            </div>

            <p className="mt-4 flex items-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500">
              <Download className="h-3 w-3" />
              {cards.length} card(s) ready — generated entirely in your browser.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
