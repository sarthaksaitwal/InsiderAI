import { Link } from 'react-router-dom';
import { pillars } from '../../../content/pillars';
import PillarGlyph from '../../common/PillarGlyph';
import Section from '../../layout/Section';

export default function OtherPillars({ currentId }) {
  const others = pillars.filter((p) => p.id !== currentId);

  return (
    <Section aria-labelledby="other-pillars-title" spacing="compact">
      <h2 id="other-pillars-title" className="text-h3">
        The other three pillars
      </h2>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {others.map((pillar) => (
          <li key={pillar.id}>
            <Link
              to={`/what-we-do/${pillar.id}`}
              className="group flex h-full items-center gap-5 rounded-lg border border-line p-5 transition-colors hover:border-line-strong hover:bg-surface"
            >
              <PillarGlyph id={pillar.id} size={40} style={{ color: pillar.color }} />
              <span>
                <span className="block font-display text-[1.375rem] tracking-[-0.015em]">{pillar.title}</span>
                <span className="block text-sm text-muted">{pillar.tagline}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
