import { useParams } from 'react-router-dom';
import PageMeta from '../components/common/PageMeta';
import PillarGlyph from '../components/common/PillarGlyph';
import NewsletterForm from '../components/forms/NewsletterForm';
import Section, { SectionIntro } from '../components/layout/Section';
import OtherPillars from '../components/sections/pillar/OtherPillars';
import RelatedProjects from '../components/sections/pillar/RelatedProjects';
import ResearchAreas from '../components/sections/pillar/ResearchAreas';
import ServiceGroups from '../components/sections/pillar/ServiceGroups';
import FinalCTA from '../components/sections/shared/FinalCTA';
import InstagramPages from '../components/sections/shared/InstagramPages';
import LatestArticles from '../components/sections/shared/LatestArticles';
import PageHeader from '../components/sections/shared/PageHeader';
import { pillarById } from '../content/pillars';
import NotFoundPage from './NotFoundPage';

const ctaCopy = {
  research: {
    title: 'Got a question nobody has answered yet?',
    text: 'Bring us a research problem — internal curiosity or a commercial challenge — and we’ll scope how to explore it.',
  },
  consultancy: {
    title: 'Facing a decision you want to get right?',
    text: 'Tell us where you’re stuck. We’ll help you see the options clearly and choose a direction.',
  },
  saas: {
    title: 'Have software you need built?',
    text: 'A product idea, a process that should be digital, or a system that no longer fits. Let’s talk it through.',
  },
  content: {
    title: 'Want to collaborate on content?',
    text: 'Partnerships, guest pieces or a topic you think we should cover — we’d like to hear it.',
  },
};

export default function PillarPage() {
  const { pillarId } = useParams();
  const pillar = pillarById[pillarId];

  if (!pillar) return <NotFoundPage />;

  const displayName = pillar.id === 'saas' ? 'SaaS' : pillar.title;

  return (
    <div style={{ '--accent': pillar.color }}>
      <PageMeta title={displayName} description={`${pillar.message} ${pillar.short}`} />

      <PageHeader
        title={pillar.message}
        lede={pillar.short}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'What we do', to: '/what-we-do' },
          { label: displayName },
        ]}
        aside={
          <div className="flex items-center gap-4 lg:flex-col lg:items-end">
            <PillarGlyph id={pillar.id} size={120} className="size-20 lg:size-32" style={{ color: pillar.color }} />
            <p className="text-sm text-muted">
              Pillar {pillar.number}: <span className="text-fg">{displayName}</span>
            </p>
          </div>
        }
      />

      <Section aria-labelledby="pillar-overview">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-20">
          <h2 id="pillar-overview" className="text-h2">
            Overview
          </h2>
          <div className="space-y-5 text-lede text-muted">
            {pillar.overview.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      {pillar.areas && (
        <Section aria-labelledby="pillar-areas">
          <SectionIntro id="pillar-areas" title={pillar.areasTitle} lede="Choose an area to see what we mean by it." />
          <div className="mt-12">
            <ResearchAreas pillar={pillar} />
          </div>
        </Section>
      )}

      <Section aria-labelledby="pillar-services">
        <SectionIntro
          id="pillar-services"
          title={pillar.id === 'content' ? 'What we publish' : 'Services'}
          lede={
            pillar.id === 'saas'
              ? 'Two delivery models: products that serve many users, and software built around one business.'
              : undefined
          }
        />
        <div className="mt-12">
          <ServiceGroups pillar={pillar} />
        </div>
      </Section>

      {pillar.id === 'saas' && (
        <Section aria-labelledby="pillar-projects">
          <SectionIntro id="pillar-projects" title="Projects" lede="Software we have delivered, launched or are building now." />
          <div className="mt-12">
            <RelatedProjects />
          </div>
        </Section>
      )}

      {pillar.id === 'research' && (
        <Section aria-labelledby="pillar-projects">
          <SectionIntro id="pillar-projects" title="Research projects" />
          <div className="mt-12">
            <RelatedProjects
              category="research"
              emptyTitle="Published research is on its way"
              emptyText="Our research write-ups will appear here as projects are completed and cleared for publication. Meanwhile, our AI research articles share what we’re exploring."
            />
          </div>
        </Section>
      )}

      {pillar.id === 'content' && (
        <>
          <Section aria-labelledby="pillar-latest">
            <SectionIntro id="pillar-latest" title="Latest on the site" />
            <div className="mt-12">
              <LatestArticles />
            </div>
          </Section>
          <Section aria-labelledby="pillar-channels">
            <h2 id="pillar-channels" className="sr-only">
              Channels
            </h2>
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
              <InstagramPages />
              <div>
                <h3 className="text-h3">Insider Notes, monthly</h3>
                <p className="mt-3 max-w-md text-muted">
                  Our newsletter: research notes, tools worth trying and developments across the AI ecosystem.
                </p>
                <NewsletterForm className="mt-6 max-w-md" />
              </div>
            </div>
          </Section>
        </>
      )}

      <OtherPillars currentId={pillar.id} />

      <FinalCTA {...ctaCopy[pillar.id]} cta={pillar.cta} to={`/contact?interest=${pillar.id}`} />
    </div>
  );
}
