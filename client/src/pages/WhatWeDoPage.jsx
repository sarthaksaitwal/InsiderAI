import Button from '../components/common/Button';
import PageMeta from '../components/common/PageMeta';
import PillarGlyph from '../components/common/PillarGlyph';
import Section from '../components/layout/Section';
import FinalCTA from '../components/sections/shared/FinalCTA';
import PageHeader from '../components/sections/shared/PageHeader';
import { pillars } from '../content/pillars';

export default function WhatWeDoPage() {
  return (
    <>
      <PageMeta
        title="What we do"
        description="Research, consultancy, SaaS and content: the four pillars of InsiderAI."
      />
      <PageHeader
        title="Four pillars. One way of thinking."
        lede="We research what’s emerging, advise on what to do about it, build the software that makes it real, and share what we learn. Here’s what each pillar covers."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'What we do' }]}
      >
        <nav aria-label="Jump to a pillar" className="mt-10">
          <ul className="flex flex-wrap gap-2">
            {pillars.map((pillar) => (
              <li key={pillar.id}>
                <a
                  href={`#${pillar.id}`}
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-line-strong px-4 text-[0.9375rem] transition-colors hover:border-fg"
                >
                  <span aria-hidden="true" className="size-2 rounded-[2px]" style={{ background: pillar.color }} />
                  {pillar.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      {pillars.map((pillar) => {
        const services = pillar.serviceGroups.flatMap((g) => g.items);
        return (
          <Section key={pillar.id} id={pillar.id} aria-labelledby={`${pillar.id}-title`}>
            <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
              <div>
                <div className="flex items-center gap-4">
                  <PillarGlyph id={pillar.id} size={52} style={{ color: pillar.color }} />
                  <span className="text-sm text-subtle">Pillar {pillar.number}</span>
                </div>
                <h2 id={`${pillar.id}-title`} className="mt-8 text-h1">
                  {pillar.title}
                </h2>
                <p className="mt-5 max-w-lg font-display text-h3" style={{ color: pillar.color }}>
                  “{pillar.message}”
                </p>
                <p className="mt-6 max-w-lg text-muted">{pillar.overview[0]}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button to={`/what-we-do/${pillar.id}`}>Explore {pillar.id === 'saas' ? 'SaaS' : pillar.title.toLowerCase()}</Button>
                  <Button to={`/contact?interest=${pillar.id}`} variant="secondary">
                    {pillar.cta}
                  </Button>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-subtle">
                  {pillar.id === 'content' ? 'What we publish' : 'Services'}
                </h3>
                <ul className="mt-4 border-t border-line">
                  {services.slice(0, 8).map((item) => (
                    <li key={item} className="flex items-center gap-3 border-b border-line py-3.5">
                      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full" style={{ background: pillar.color }} />
                      {item}
                    </li>
                  ))}
                </ul>
                {services.length > 8 && (
                  <p className="mt-4 text-sm text-muted">
                    And {services.length - 8} more on the {pillar.title.toLowerCase()} page.
                  </p>
                )}
              </div>
            </div>
          </Section>
        );
      })}

      <FinalCTA
        title="Not sure which pillar fits? Start anywhere."
        text="Most projects touch more than one. Tell us the problem and we’ll work out the right mix together."
      />
    </>
  );
}
