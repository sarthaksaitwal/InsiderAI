import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils/format';

const control =
  'w-full rounded-md border bg-surface px-4 text-base text-fg placeholder:text-subtle transition-colors duration-150 hover:border-line-strong focus:border-fg focus:outline-none aria-invalid:border-danger';

/**
 * Label, control, helper text and error wired together with
 * aria-describedby. `children` receives the props for the control.
 */
export default function Field({ id, label, required, hint, error, className, children }) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[0.9375rem] font-medium">
        {label}
        {required ? (
          <span className="text-muted"> (required)</span>
        ) : (
          <span className="text-subtle"> (optional)</span>
        )}
      </label>
      {hint && (
        <p id={hintId} className="mt-1 text-sm text-subtle">
          {hint}
        </p>
      )}
      <div className="mt-2">
        {children({
          id,
          name: id,
          'aria-invalid': error ? true : undefined,
          'aria-describedby': [hintId, errorId].filter(Boolean).join(' ') || undefined,
          'aria-required': required || undefined,
        })}
      </div>
      {error && (
        <p id={errorId} className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function Input({ className, ...props }) {
  return <input className={cn(control, 'h-12 border-line', className)} {...props} />;
}

export function Textarea({ className, ...props }) {
  return <textarea className={cn(control, 'min-h-40 resize-y border-line py-3 leading-relaxed', className)} {...props} />;
}

export function Select({ className, children, ...props }) {
  return (
    <div className="relative">
      <select className={cn(control, 'h-12 appearance-none border-line pr-10', className)} {...props}>
        {children}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
    </div>
  );
}
