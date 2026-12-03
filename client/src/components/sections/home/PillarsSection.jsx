import { pillars } from '../../../content/pillars';
import PillarCell from '../../cards/PillarCell';
import Section, { SectionIntro } from '../../layout/Section';

export default function PillarsSection() {
  return (
    <Section aria-labelledby="pillars-title">
      <SectionIntro
        id="pillars-title"
        title="Four ways we work on what’s next"
        lede="Research, consultancy, software and content. Each stands on its own, and each makes the others better."
      />
      <ul className="mt-14 grid border-l border-t border-line md:grid-cols-2">
        {pillars.map((pillar) => (
          <PillarCell key={pillar.id} pillar={pillar} />
        ))}
      </ul>
    </Section>
  );
}
