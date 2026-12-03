import { useParams } from 'react-router-dom';
import ProjectCard from '../components/cards/ProjectCard';
import Button from '../components/common/Button';
import PageMeta from '../components/common/PageMeta';
import { PendingText } from '../components/common/Placeholder';
import ProjectVisual from '../components/common/ProjectVisual';
import { ErrorState } from '../components/common/States';
import StatusBadge from '../components/common/StatusBadge';
import Section from '../components/layout/Section';
import FinalCTA from '../components/sections/shared/FinalCTA';
import PageHeader from '../components/sections/shared/PageHeader';
import { projectCategoryLabels, projectStatusLabels } from '../content/taxonomy';
import useAsync from '../hooks/useAsync';
import { getProject } from '../services/contentService';
import NotFoundPage from './NotFoundPage';

function DetailBlock({ title, children }) {
  return (
    <div className="grid gap-4 border-t border-line py-10 md:grid-cols-[14rem_1fr] md:gap-12">
      <h2 className="text-[1.375rem] tracking-[-0.015em]">{title}</h2>
      <div>{children}</div>
    </div>
  );
}

function ListOrPending({ items }) {
  if (!items?.length) return <PendingText />;
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="rounded-md border border-line px-4 py-3">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const { status, data: project, error, retry } = useAsync((signal) => getProject(slug, signal), [slug]);

  if (status === 'error' && error?.status === 404) return <NotFoundPage what="project" />;

  if (status === 'error') {
    return (
      <div className="frame py-24">
        <ErrorState error={error} onRetry={retry} title="This project didn’t load." />
      </div>
    );
  }

  if (!project || project.slug !== slug) {
    return (
      <div className="frame py-24" role="status" aria-live="polite">
        <span className="sr-only">Loading project…</span>
        <div aria-hidden="true" className="h-14 w-2/3 max-w-xl animate-pulse rounded-md bg-surface" />
        <div aria-hidden="true" className="mt-10 aspect-[16/8] animate-pulse rounded-lg bg-surface" />
      </div>
    );
  }

  const facts = [
    { label: 'Industry', value: project.industry },
    { label: 'Type', value: projectCategoryLabels[project.category] },
    { label: 'Status', value: <StatusBadge status={project.status} /> },
    project.location && { label: 'Location', value: project.location },
  ].filter(Boolean);

  return (
    <>
      <PageMeta title={project.title} description={project.summary} />
      <PageHeader
        title={project.title}
        lede={project.summary}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our work', to: '/work' },
          { label: project.title },
        ]}
      />

      <div className="frame">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-bg p-5">
              <dt className="text-sm text-subtle">{fact.label}</dt>
              <dd className="mt-2">{fact.value}</dd>
            </div>
          ))}
        </dl>
        {project.status === 'ongoing' && (
          <p className="mt-4 text-sm text-muted">
            This project is {projectStatusLabels.ongoing.toLowerCase()} and not yet complete. Details will be added as it
            progresses.
          </p>
        )}
        <ProjectVisual project={project} className="mt-10" />
      </div>

      <div className="frame mt-16 pb-14 md:pb-20">
        <DetailBlock title="Overview">
          <p className="max-w-2xl text-lede text-muted">{project.overview}</p>
        </DetailBlock>
        <DetailBlock title="The problem">
          {project.problem ? <p className="max-w-2xl text-muted">{project.problem}</p> : <PendingText />}
        </DetailBlock>
        <DetailBlock title="The solution">
          {project.solution ? <p className="max-w-2xl text-muted">{project.solution}</p> : <PendingText />}
        </DetailBlock>
        <DetailBlock title="Features">
          <ListOrPending items={project.features} />
        </DetailBlock>
        <DetailBlock title="Technology">
          <ListOrPending items={project.technologies} />
        </DetailBlock>
        {project.images?.length > 1 && (
          <DetailBlock title="Screenshots">
            <div className="grid gap-4 sm:grid-cols-2">
              {project.images.slice(1).map((image) => (
                <img key={image.src} src={image.src} alt={image.alt} loading="lazy" className="rounded-md border border-line" />
              ))}
            </div>
          </DetailBlock>
        )}
      </div>

      {project.related?.length > 0 && (
        <Section aria-labelledby="related-projects">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="related-projects" className="text-h2">
              Related projects
            </h2>
            <Button to="/work" variant="secondary" className="self-start sm:self-auto">
              All work
            </Button>
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {project.related.map((related) => (
              <ProjectCard key={related.slug} project={related} />
            ))}
          </div>
        </Section>
      )}

      <FinalCTA title="Need something like this?" text="Tell us about your business and what you need software to do." to="/contact?interest=saas" />
    </>
  );
}
