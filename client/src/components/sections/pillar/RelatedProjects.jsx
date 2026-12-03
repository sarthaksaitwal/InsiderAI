import useAsync from '../../../hooks/useAsync';
import { getProjects } from '../../../services/contentService';
import ProjectCard from '../../cards/ProjectCard';
import Button from '../../common/Button';
import { EmptyState, ErrorState, LoadingGrid } from '../../common/States';

export default function RelatedProjects({ category, emptyTitle, emptyText }) {
  const { status, data, error, retry } = useAsync(
    (signal) => getProjects(category ? { category } : {}, signal),
    [category],
  );

  if (status === 'loading' && !data) {
    return <LoadingGrid count={3} className="grid gap-10 md:grid-cols-3" itemClassName="h-72" />;
  }
  if (status === 'error') return <ErrorState error={error} onRetry={retry} title="Projects didn’t load." />;
  if (!data?.length) {
    return (
      <EmptyState
        title={emptyTitle}
        action={
          <Button to="/contact?interest=research" variant="secondary">
            Propose a research project
          </Button>
        }
      >
        {emptyText}
      </EmptyState>
    );
  }

  return (
    <div className="grid gap-x-8 gap-y-14 md:grid-cols-3">
      {data.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}
