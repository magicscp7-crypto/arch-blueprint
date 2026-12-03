interface ProgressBarProps {
  /** 总段数（步骤总数） */
  total: number;
  /** 已完成 / 已到达的段数 */
  completed: number;
  /** 段填充色（Tailwind 类，默认 indigo-600） */
  fillColor?: string;
  className?: string;
}

/** 分段进度条：每个学习步骤对应一段 */
export default function ProgressBar({
  total,
  completed,
  fillColor = 'bg-indigo-600 dark:bg-indigo-400',
  className = '',
}: ProgressBarProps) {
  const segments = Array.from({ length: total }, (_, i) => i < completed);
  return (
    <div
      role="progressbar"
      aria-valuenow={Math.min(completed, total)}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-label={`Progress ${Math.min(completed, total)} of ${total}`}
      className={`flex items-center gap-1 ${className}`}
    >
      {segments.map((filled, i) => (
        <span
          key={i}
          className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
            filled ? fillColor : 'bg-slate-200 dark:bg-slate-700'
          }`}
        />
      ))}
    </div>
  );
}
