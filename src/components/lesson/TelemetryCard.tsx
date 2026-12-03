import { Activity } from 'lucide-react';
import type { SubBeatSpec } from '../../data/visuals/types';
import { useLanguage } from '../../hooks/useLanguage';
import { localizeText, translatePhrase } from '../../data/i18n';

interface TelemetryCardProps {
  beat: SubBeatSpec;
}

const toneBadge: Record<string, string> = {
  primary: 'bg-sky-500/15 text-sky-700 dark:text-sky-300',
  emerald: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
  amber: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
  rose: 'bg-rose-500/15 text-rose-700 dark:text-rose-300',
  neutral: 'bg-slate-500/15 text-bp-muted',
};

/** 右侧栏卡片 3：同步遥测与属性读数卡（随舞台分镜实时联动高亮） */
export default function TelemetryCard({ beat }: TelemetryCardProps) {
  const { lang } = useLanguage();
  if (!beat.telemetry || beat.telemetry.length === 0) return null;

  const displayTitle =
    lang === 'zh'
      ? localizeText(beat.telemetryTitle, 'zh')
      : lang === 'bi' && translatePhrase(beat.telemetryTitle)
        ? `${beat.telemetryTitle} · ${translatePhrase(beat.telemetryTitle)}`
        : beat.telemetryTitle;

  return (
    <section className="bp-card overflow-hidden rounded-xl shadow-sm">
      <div className="flex items-center gap-2 border-b border-bp-border px-4 py-2.5">
        <Activity className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
        <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-bp-ink">
          {displayTitle}
        </h3>
      </div>

      <div className="divide-y divide-bp-border/60">
        {beat.telemetry.map((row, idx) => (
          <div
            key={idx}
            className={[
              'flex items-center justify-between gap-2 px-4 py-2 text-xs transition-colors',
              row.active ? 'bg-sky-500/8 dark:bg-sky-400/10' : '',
            ].join(' ')}
          >
            <div className="min-w-0">
              <p className={`truncate font-semibold ${row.active ? 'text-bp-ink' : 'text-bp-muted'}`}>
                {lang === 'zh'
                  ? (translatePhrase(row.metric) ?? row.zh ?? row.metric)
                  : row.metric}
              </p>
              {lang === 'bi' && (row.zh ?? translatePhrase(row.metric)) && (
                <p className="truncate text-[10px] text-bp-subtle">
                  {row.zh ?? translatePhrase(row.metric)}
                </p>
              )}
              {lang === 'zh' && row.zh && translatePhrase(row.metric) && row.zh !== translatePhrase(row.metric) && (
                <p className="truncate text-[10px] text-bp-subtle">{row.zh}</p>
              )}
            </div>
            <span
              className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                toneBadge[row.tone ?? 'primary']
              }`}
            >
              {lang === 'zh' ? (translatePhrase(row.value) ?? row.value) : row.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
