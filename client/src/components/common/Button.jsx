import { Link } from 'react-router-dom';
import { cn } from '../../utils/format';

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-[0.9375rem] font-medium transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50';

const variants = {
  primary: 'bg-fg text-bg hover:bg-white',
  secondary: 'border border-line-strong text-fg hover:border-fg hover:bg-raised',
  ghost: 'px-0 text-fg underline decoration-line-strong underline-offset-[6px] hover:decoration-fg',
};

export default function Button({ to, href, variant = 'primary', className, children, ...props }) {
  const classes = cn(base, variants[variant], variant === 'ghost' && 'min-h-0 rounded-none', className);

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer" {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
