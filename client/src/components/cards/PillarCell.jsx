import { Link } from 'react-router-dom';
import PillarGlyph from '../common/PillarGlyph';

/**
 * One cell in the shared-border pillar grid. The whole cell is the link.
 * The parent grid draws the top/left borders; each cell draws right/bottom.
 */
export default function PillarCell({ pillar, headingLevel: Heading = 'h3' }) {
  return (
    <li className="border-b border-r border-line">
      <Link
        to={`/what-we-do/${pillar.id}`}
        className="group relative flex h-full flex-col p-7 transition-colors duration-300 focus-visible:-outline-offset-2 md:p-10"
        style={{ '--accent': pillar.color }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[color-mix(in_oklab,var(--accent)_7%,transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <div className="relative flex items-start justify-between">
          <span className="text-sm text-subtle">{pillar.number}</span>
          <PillarGlyph
            id={pillar.id}
            size={56}
            className="transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:-translate-y-1 group-hover:rotate-[-4deg]"
            style={{ color: pillar.color }}
          />
        </div>
        <Heading className="relative mt-10 text-h2">{pillar.title}</Heading>
        <p className="relative mt-2 font-display text-[1.25rem] tracking-[-0.01em]" style={{ color: pillar.color }}>
          {pillar.tagline}
        </p>
        <p className="relative mt-4 max-w-md text-muted">{pillar.short}</p>
        <span className="relative mt-8 text-[0.9375rem] font-medium underline decoration-line-strong underline-offset-[6px] transition-colors group-hover:decoration-[var(--accent)]">
          Explore {pillar.title.toLowerCase() === 'saas' ? 'SaaS' : pillar.title.toLowerCase()}
        </span>
      </Link>
    </li>
  );
}
