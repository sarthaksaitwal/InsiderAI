import { AlertCircle, RotateCw } from 'lucide-react';
import { cn } from '../../utils/format';
import Button from './Button';

export function LoadingGrid({ count = 3, className, itemClassName = 'h-72' }) {
  return (
    <div className={className} role="status" aria-live="polite">
      <span className="sr-only">Loading…</span>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} aria-hidden="true" className={cn('animate-pulse rounded-lg bg-surface', itemClassName)} />
      ))}
    </div>
  );
}

export function ErrorState({ error, onRetry, title = 'This section didn’t load.', className }) {
  return (
    <div role="alert" className={cn('flex flex-col items-start gap-4 rounded-lg border border-line p-6 sm:flex-row sm:items-center', className)}>
      <AlertCircle aria-hidden="true" className="size-5 shrink-0 text-danger" />
      <div className="flex-1">
        <p className="font-medium">{title}</p>
        <p className="mt-1 text-sm text-muted">{error?.message ?? 'Something went wrong.'}</p>
      </div>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          <RotateCw aria-hidden="true" className="size-4" />
          Try again
        </Button>
      )}
    </div>
  );
}

export function EmptyState({ title, children, action, className }) {
  return (
    <div className={cn('rounded-lg border border-dashed border-line-strong p-8 md:p-10', className)}>
      <p className="font-display text-h3">{title}</p>
      {children && <p className="mt-3 max-w-xl text-muted">{children}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
