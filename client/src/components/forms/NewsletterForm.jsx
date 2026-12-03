import { Check, Loader2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';
import { subscribeToNewsletter } from '../../services/formsService';
import { cn } from '../../utils/format';
import { validateEmail } from '../../utils/validation';

export default function NewsletterForm({ className, label = 'Email address' }) {
  const id = useId();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  const onSubmit = async (event) => {
    event.preventDefault();
    const error = validateEmail(email);
    if (error) {
      setStatus('invalid');
      setMessage(error);
      return;
    }

    setStatus('loading');
    setMessage('');
    try {
      const res = await subscribeToNewsletter(email.trim());
      setStatus('success');
      setMessage(res.message);
      setEmail('');
    } catch (err) {
      setStatus('error');
      setMessage(err.fields?.email ?? err.message);
    }
  };

  const hasError = status === 'invalid' || status === 'error';

  return (
    <form onSubmit={onSubmit} noValidate className={className}>
      <label htmlFor={`${id}-email`} className="text-[0.9375rem] font-medium">
        {label}
      </label>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <input
          id={`${id}-email`}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== 'loading') setStatus('idle');
          }}
          aria-invalid={hasError || undefined}
          aria-describedby={`${id}-status`}
          className="h-11 min-w-0 flex-1 rounded-full border border-line bg-surface px-4 text-base placeholder:text-subtle transition-colors hover:border-line-strong focus:border-fg focus:outline-none aria-invalid:border-danger"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-fg px-5 text-[0.9375rem] font-medium text-bg transition-colors hover:bg-white disabled:opacity-60"
        >
          {status === 'loading' && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
          {status === 'loading' ? 'Subscribing' : 'Subscribe'}
        </button>
      </div>
      <div id={`${id}-status`} aria-live="polite" className="min-h-6">
        <AnimatePresence mode="wait" initial={false}>
          {message && (
            <motion.p
              key={message}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              transition={{ duration: 0.2 }}
              className={cn('mt-2 flex items-center gap-2 text-sm', hasError ? 'text-danger' : 'text-success')}
            >
              {status === 'success' && <Check aria-hidden="true" className="size-4" />}
              {message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
