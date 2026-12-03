import { AnimatePresence, motion } from 'motion/react';
import { useId } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProjectCard from '../components/cards/ProjectCard';
import Button from '../components/common/Button';
import PageMeta from '../components/common/PageMeta';
import { EmptyState, ErrorState, LoadingGrid } from '../components/common/States';
import Section from '../components/layout/Section';
import FinalCTA from '../components/sections/shared/FinalCTA';
import PageHeader from '../components/sections/shared/PageHeader';
import { projectFilters } from '../content/taxonomy';
import useAsync from '../hooks/useAsync';
import { getProjects } from '../services/contentService';
import { cn } from '../utils/format';

const emptyCopy = {
  research: 'Research write-ups will be published here as projects complete.',
  default: 'Nothing matches this filter yet.',
};

export default function WorkPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const uid = useId();
  const activeId = projectFilters.some((f) => f.id === searchParams.get('filter')) ? searchParams.get('filter') : 'all';
  const filter = projectFilters.find((f) => f.id === activeId);

  const { status, data, error, retry } = useAsync((signal) => getProjects(filter.params, signal), [activeId]);

  const choose = (id) => {
    setSearchParams(id === 'all' ? {} : { filter: id }, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <PageMeta title="Our work" description="Software products, custom software and research projects by InsiderAI." />
      <PageHeader
        title="Work that’s out in the world."
        lede="Software for traditional industries, products with real users, and projects still taking shape. We only show what we’ve actually built."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our work' }]}
      />

      <Section spacing="none" aria-label="Projects">
        <div className="sticky top-16 z-10 -mx-5 border-b border-line bg-bg/90 px-5 py-4 backdrop-blur-md md:mx-0 md:px-0">
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {projectFilters.map((f) => {
              const selected = f.id === activeId;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => choose(f.id)}
                  className={cn(
                    'relative inline-flex min-h-10 items-center rounded-full px-4 text-[0.9375rem] transition-colors',
                    selected ? 'text-bg' : 'text-muted hover:text-fg',
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId={`${uid}-filter`}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-fg"
                      transition={{ type: 'spring', bounce: 0.15, visualDuration: 0.3 }}
                    />
                  )}
                  <span className="relative">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="py-14 md:py-20" aria-live="polite" aria-busy={status === 'loading'}>
          {status === 'loading' && !data && (
            <LoadingGrid count={3} className="grid gap-10 md:grid-cols-2 lg:grid-cols-3" itemClassName="h-80" />
          )}
          {status === 'error' && <ErrorState error={error} onRetry={retry} title="Projects didn’t load." />}
          {data && data.length === 0 && status === 'success' && (
            <EmptyState
              title={activeId === 'research' ? 'No research projects published yet' : 'No projects here yet'}
              action={
                <Button variant="secondary" onClick={() => choose('all')}>
                  Show all projects
                </Button>
              }
            >
              {emptyCopy[activeId] ?? emptyCopy.default}
            </EmptyState>
          )}
          {data && data.length > 0 && (
            <motion.ul layout className="relative grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {data.map((project) => (
                  <motion.li
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }}
                    transition={{ type: 'spring', bounce: 0.1, visualDuration: 0.35 }}
                  >
                    <ProjectCard project={project} headingLevel="h2" />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          )}
        </div>
      </Section>

      <FinalCTA
        title="Your project could be next."
        text="Whether it’s a product, a custom system or a research question, we’d like to hear about it."
      />
    </>
  );
}
