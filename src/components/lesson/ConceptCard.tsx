import { motion } from 'framer-motion';
import { Lightbulb } from 'lucide-react';
import type { LessonStep } from '../../data/schema';

interface ConceptCardProps {
  step: LessonStep;
}

/** 概念微课卡片：精炼段落 + 可选高亮要点列表 */
export default function ConceptCard({ step }: ConceptCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8"
    >
      <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 sm:text-2xl">
        {step.title}
      </h2>

      <div className="mt-4 space-y-4">
        {step.paragraphs.map((paragraph, i) => (
          <p
            key={i}
            className="leading-relaxed text-slate-600 dark:text-slate-400"
          >
            {paragraph}
          </p>
        ))}
      </div>

      {step.keyPoints && step.keyPoints.length > 0 && (
        <div className="mt-6 rounded-lg border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/40">
          <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300">
            <Lightbulb className="h-4 w-4 shrink-0" />
            <span className="text-sm font-semibold uppercase tracking-wide">
              Key Points
            </span>
          </div>
          <ul className="mt-3 space-y-2">
            {step.keyPoints.map((point, i) => (
              <li
                key={i}
                className="flex gap-2 text-sm font-medium leading-relaxed text-indigo-900 dark:text-indigo-200"
              >
                <span
                  aria-hidden
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600 dark:bg-indigo-400"
                />
                {point}
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.article>
  );
}
