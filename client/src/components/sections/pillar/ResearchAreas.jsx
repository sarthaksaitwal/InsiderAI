import { useState } from 'react';
import { cn } from '../../../utils/format';

/**
 * Research areas as a small interactive constellation: each area is a node,
 * and choosing one connects it to its neighbours. The list is the real
 * control; the diagram mirrors it.
 */
const layout = [
  { x: 12, y: 30 },
  { x: 32, y: 12 },
  { x: 55, y: 26 },
  { x: 82, y: 14 },
  { x: 24, y: 70 },
  { x: 60, y: 66 },
  { x: 88, y: 58 },
];

const edges = [
  [0, 1], [1, 2], [2, 3], [0, 4], [2, 5], [4, 5], [5, 6], [3, 6], [1, 4], [2, 6],
];

export default function ResearchAreas({ pillar }) {
  const [active, setActive] = useState(0);
  const area = pillar.areas[active];

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <ul className="border-t border-line" aria-label={pillar.areasTitle}>
        {pillar.areas.map((a, i) => (
          <li key={a.title} className="border-b border-line">
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={cn(
                'flex min-h-14 w-full items-center gap-4 py-3 text-left font-display text-[1.25rem] tracking-[-0.015em] transition-colors focus-visible:-outline-offset-2',
                i === active ? 'text-fg' : 'text-muted hover:text-fg',
              )}
            >
              <span
                aria-hidden="true"
                className={cn('size-2 rounded-full transition-transform duration-300', i === active ? 'scale-150' : 'scale-100 opacity-40')}
                style={{ background: pillar.color }}
              />
              {a.title}
            </button>
          </li>
        ))}
      </ul>

      <div className="flex flex-col">
        <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-line bg-surface">
          <svg viewBox="0 0 100 80" className="absolute inset-0 size-full" aria-hidden="true" preserveAspectRatio="none">
            {edges.map(([a, b]) => {
              const lit = a === active || b === active;
              return (
                <line
                  key={`${a}-${b}`}
                  x1={layout[a].x}
                  y1={layout[a].y}
                  x2={layout[b].x}
                  y2={layout[b].y}
                  stroke={lit ? pillar.color : 'var(--color-line-strong)'}
                  strokeWidth={lit ? 0.5 : 0.3}
                  vectorEffect="non-scaling-stroke"
                  style={{ transition: 'stroke 300ms' }}
                />
              );
            })}
          </svg>
          {layout.map((p, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="absolute size-3 rounded-full border transition-[transform,background-color] duration-300"
              style={{
                left: `${p.x}%`,
                top: `${(p.y / 80) * 100}%`,
                borderColor: pillar.color,
                background: i === active ? pillar.color : 'var(--color-bg)',
                transform: `translate(-50%, -50%) scale(${i === active ? 1.6 : 1})`,
              }}
            />
          ))}
        </div>
        <div aria-live="polite" className="mt-6">
          <p className="font-display text-h3">{area.title}</p>
          <p className="mt-2 max-w-lg text-muted">{area.text}</p>
        </div>
      </div>
    </div>
  );
}
