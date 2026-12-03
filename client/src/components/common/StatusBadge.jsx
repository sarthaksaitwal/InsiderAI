import { projectStatusLabels } from '../../content/taxonomy';
import { cn } from '../../utils/format';

const tone = {
  live: 'text-success',
  delivered: 'text-fg',
  ongoing: 'text-saas',
};

export default function StatusBadge({ status, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-line-strong px-2.5 py-0.5 text-[0.8125rem] font-medium text-fg',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'size-1.5 rounded-full bg-current',
          tone[status],
          status === 'ongoing' && 'animate-pulse',
        )}
      />
      {projectStatusLabels[status] ?? status}
    </span>
  );
}

export function SampleBadge() {
  return (
    <span className="inline-flex items-center rounded-full border border-dashed border-line-strong px-2.5 py-0.5 text-[0.8125rem] text-subtle">
      Sample content
    </span>
  );
}
