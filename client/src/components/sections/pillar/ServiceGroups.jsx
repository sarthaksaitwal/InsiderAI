import { Info } from 'lucide-react';
import { cn } from '../../../utils/format';

export default function ServiceGroups({ pillar, headingLevel: Heading = 'h3' }) {
  const many = pillar.serviceGroups.length > 1;

  return (
    <div className={cn('grid gap-px overflow-hidden rounded-lg border border-line bg-line', many && 'md:grid-cols-2')}>
      {pillar.serviceGroups.map((group) => (
        <div key={group.title} className="bg-bg p-7 md:p-9">
          <Heading className="text-[1.375rem] tracking-[-0.015em]">{group.title}</Heading>
          <ul className={cn('mt-5 grid gap-x-8', !many && 'sm:grid-cols-2')}>
            {group.items.map((item) => (
              <li key={item} className="flex items-start gap-3 border-t border-line py-3 text-muted">
                <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full" style={{ background: pillar.color }} />
                {item}
              </li>
            ))}
          </ul>
          {group.note && (
            <p className="mt-5 flex gap-3 rounded-md border border-line bg-surface p-4 text-sm text-muted">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              {group.note}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
