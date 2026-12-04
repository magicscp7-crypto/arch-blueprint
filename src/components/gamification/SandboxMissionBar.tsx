import { useEffect } from 'react';
import { CheckCircle2, Circle, Star } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useProgress } from '../../hooks/useProgress';
import MentorBubble from './MentorBubble';

export interface SandboxMission {
  id: string;
  titleEn: string;
  titleZh: string;
  achieved: boolean;
  xp?: number;
}

interface SandboxMissionBarProps {
  sandboxId: string;
  briefEn: string;
  briefZh: string;
  missions: SandboxMission[];
}

/**
 * 沙盒闯关任务横幅：
 * - 自动监听每个沙盒的实时状态，条件达成即自动勾选、点亮星级、发放 XP 并触发庆祝动效
 * - 采用 ArchBlueprint 原生青金石蓝图卡片视觉，搭配 Archie 导师即时反馈
 */
export default function SandboxMissionBar({
  sandboxId,
  briefEn,
  briefZh,
  missions,
}: SandboxMissionBarProps) {
  const { lang } = useLanguage();
  const { progress, completeMission } = useProgress();
  const scopeId = `sandbox:${sandboxId}`;
  const persisted = progress.completedMissions[scopeId] ?? [];

  useEffect(() => {
    missions.forEach((m) => {
      if (m.achieved && !persisted.includes(m.id)) {
        completeMission(
          scopeId,
          m.id,
          m.xp ?? 30,
          lang === 'zh' ? `沙盒任务完成：${m.titleZh}` : `Mission Clear: ${m.titleEn}`,
        );
      }
    });
  }, [missions, persisted, scopeId, completeMission, lang]);

  const doneCount = missions.filter((m) => m.achieved || persisted.includes(m.id)).length;
  const allDone = doneCount === missions.length && missions.length > 0;

  return (
    <div className="mb-4 space-y-2.5 rounded-xl border border-sky-500/30 bg-bp-surface-alt/65 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-700 dark:text-sky-400">
          {lang === 'zh' ? '工程闯关任务 · MISSION BRIEF' : 'ENGINEERING MISSIONS · LIVE CHECK'}
        </span>
        <div className="flex items-center gap-1" aria-label={`${doneCount} of ${missions.length} stars`}>
          {missions.map((m) => {
            const cleared = m.achieved || persisted.includes(m.id);
            return (
              <Star
                key={m.id}
                className={`h-4 w-4 transition-all ${
                  cleared
                    ? 'fill-amber-400 text-amber-500 drop-shadow-sm'
                    : 'text-bp-border-strong'
                }`}
              />
            );
          })}
          <span className="ml-1 font-mono text-[11px] font-bold text-bp-muted">
            {doneCount}/{missions.length}
          </span>
        </div>
      </div>

      <MentorBubble
        compact
        mood={allDone ? 'celebrate' : doneCount > 0 ? 'happy' : 'idle'}
        tag={allDone ? 'ARCHIE · ALL CLEAR' : 'ARCHIE · LAB BRIEF'}
        messageEn={
          allDone
            ? 'Outstanding architecture work! Every mission objective is verified and logged.'
            : briefEn
        }
        messageZh={
          allDone
            ? '太棒了！本沙盒的全部工程闯关任务已达成，XP 与星级已计入你的档案！'
            : briefZh
        }
      />

      <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
        {missions.map((m) => {
          const cleared = m.achieved || persisted.includes(m.id);
          return (
            <div
              key={m.id}
              className={`flex items-start gap-2 rounded-lg border px-2.5 py-2 text-xs transition-all ${
                cleared
                  ? 'border-emerald-500/45 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                  : 'border-bp-border bg-bp-surface text-bp-muted'
              }`}
            >
              {cleared ? (
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bp-border-strong" />
              )}
              <div className="min-w-0 flex-1">
                <p className="font-semibold leading-snug">
                  {lang === 'zh' ? m.titleZh : m.titleEn}
                </p>
                <span className="font-mono text-[10px] opacity-75">+{m.xp ?? 30} XP</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
