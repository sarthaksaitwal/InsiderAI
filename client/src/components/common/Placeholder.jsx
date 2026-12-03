import { cn } from '../../utils/format';

/**
 * A visibly-marked gap for information InsiderAI hasn't supplied yet.
 * Never dress these up as real content.
 */
export default function Placeholder({ label, hint, className, children }) {
  return (
    <div
      className={cn(
        'relative flex flex-col justify-center rounded-md border border-dashed border-line-strong bg-[repeating-linear-gradient(135deg,transparent_0_10px,rgb(255_255_255/0.018)_10px_20px)] p-5 text-sm',
        className,
      )}
    >
      <span className="font-medium text-fg">{label}</span>
      {hint && <span className="mt-1 text-subtle">{hint}</span>}
      {children}
    </div>
  );
}

export function PendingText({ children = 'To be added by the InsiderAI team.' }) {
  return (
    <p className="rounded-md border border-dashed border-line-strong px-4 py-3 text-sm text-subtle">{children}</p>
  );
}
