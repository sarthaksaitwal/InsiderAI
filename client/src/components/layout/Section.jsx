import { cn } from '../../utils/format';

/**
 * A full-width band separated by a hairline, with content held in the framed
 * column. `spacing` controls vertical rhythm so sections never stack paddings.
 */
const spacingClasses = {
  default: 'py-20 md:py-28',
  compact: 'py-14 md:py-20',
  none: '',
};

export default function Section({ id, as: Tag = 'section', spacing = 'default', className, innerClassName, children, ...props }) {
  return (
    <Tag id={id} className={cn('border-t border-line', className)} {...props}>
      <div className={cn('frame', spacingClasses[spacing], innerClassName)}>{children}</div>
    </Tag>
  );
}

export function SectionIntro({ id, title, lede, as: Heading = 'h2', className, children }) {
  return (
    <div className={cn('max-w-3xl', className)}>
      <Heading id={id} className="text-h2">
        {title}
      </Heading>
      {lede && <p className="mt-5 max-w-2xl text-lede text-muted">{lede}</p>}
      {children}
    </div>
  );
}
