import { useEffect, useState } from 'react';
import { Code2, Compass } from 'lucide-react';
import type { SubBeatSpec } from '../../data/visuals/types';
import { useLanguage } from '../../hooks/useLanguage';
import { localizeText, translatePhrase } from '../../data/i18n';

interface AdaptiveInspectorCardProps {
  beat: SubBeatSpec;
}

/**
 * 右侧栏卡片 2：随章节自适应的“架构规约 + 代码聚光灯”双形态检视器
 * - 视图/风格/ATAM 章节默认展示四要素架构规约表（Elements / Relations / Constraints / Usage）
 * - 耦合内聚/SOLID/UML 章节默认展示带行号与聚光聚焦条的暗色代码窗
 * - 同时具备两者时支持一键切换 Spec / Code
 */
export default function AdaptiveInspectorCard({ beat }: AdaptiveInspectorCardProps) {
  const { lang } = useLanguage();
  const hasSpec = Boolean(beat.specRows && beat.specRows.length > 0);
  const hasCode = Boolean(beat.codeBlock);

  const defaultTab = hasCode && !hasSpec ? 'code' : 'spec';
  const [tab, setTab] = useState<'spec' | 'code'>(defaultTab);

  useEffect(() => {
    if (hasCode && !hasSpec) setTab('code');
    else if (hasSpec && !hasCode) setTab('spec');
  }, [beat.id, hasCode, hasSpec]);

  if (!hasSpec && !hasCode) return null;

  const displayTitle =
    lang === 'zh'
      ? localizeText(beat.inspectorTitle, 'zh')
      : lang === 'bi' && translatePhrase(beat.inspectorTitle)
        ? `${beat.inspectorTitle} · ${translatePhrase(beat.inspectorTitle)}`
        : beat.inspectorTitle;

  return (
    <section className="bp-card overflow-hidden rounded-xl shadow-sm">
      <div className="flex items-center justify-between gap-2 border-b border-bp-border px-4 py-2.5">
        <div className="flex items-center gap-2">
          {tab === 'code' ? (
            <Code2 className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
          ) : (
            <Compass className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
          )}
          <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-bp-ink">
            {displayTitle}
          </h3>
        </div>

        {hasSpec && hasCode && (
          <div className="flex rounded-md border border-bp-border bg-bp-surface-alt p-0.5">
            <button
              type="button"
              onClick={() => setTab('spec')}
              className={[
                'rounded px-2 py-0.5 font-mono text-[10px] font-bold transition-colors',
                tab === 'spec'
                  ? 'bg-sky-600 text-white dark:bg-sky-500'
                  : 'text-bp-muted hover:text-bp-ink',
              ].join(' ')}
            >
              Spec
            </button>
            <button
              type="button"
              onClick={() => setTab('code')}
              className={[
                'rounded px-2 py-0.5 font-mono text-[10px] font-bold transition-colors',
                tab === 'code'
                  ? 'bg-sky-600 text-white dark:bg-sky-500'
                  : 'text-bp-muted hover:text-bp-ink',
              ].join(' ')}
            >
              {'</> Code'}
            </button>
          </div>
        )}
      </div>

      {tab === 'spec' && beat.specRows && (
        <div className="divide-y divide-bp-border/70">
          {beat.specRows.map((row, idx) => (
            <div
              key={idx}
              className={[
                'px-4 py-2.5 text-xs transition-colors',
                row.highlight ? 'bg-sky-500/8 dark:bg-sky-400/10' : '',
              ].join(' ')}
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                  {localizeText(row.label, lang)}
                </span>
                <span className="text-right font-medium text-bp-ink">
                  {lang === 'zh' && row.zh ? row.zh : row.value}
                </span>
              </div>
              {lang === 'bi' && row.zh && (
                <p className="mt-0.5 text-right text-[11px] text-bp-muted">{row.zh}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === 'code' && beat.codeBlock && (
        <div
          className="bp-scrollbar overflow-x-auto p-3 font-mono text-[11.5px] leading-relaxed"
          style={{ backgroundColor: 'var(--bp-code-bg)' }}
        >
          <div className="mb-2 flex items-center justify-between text-[10px] text-slate-400">
            <span>{beat.codeBlock.filename}</span>
            <span className="uppercase tracking-wider text-sky-400">{beat.codeBlock.language}</span>
          </div>
          <pre className="m-0">
            {beat.codeBlock.lines.map((line, i) => {
              const lineNo = i + 1;
              const isFocus = beat.codeBlock!.focusLines.includes(lineNo);
              return (
                <div
                  key={lineNo}
                  className={[
                    'flex items-start gap-3 rounded-sm px-2 py-0.5 transition-colors',
                    isFocus
                      ? 'border-l-2 border-sky-400 bg-sky-500/15 text-slate-100'
                      : 'border-l-2 border-transparent text-slate-400',
                  ].join(' ')}
                >
                  <span className="w-5 shrink-0 select-none text-right text-[10px] text-slate-500">
                    {lineNo}
                  </span>
                  <code className="whitespace-pre">{line}</code>
                </div>
              );
            })}
          </pre>
        </div>
      )}
    </section>
  );
}
