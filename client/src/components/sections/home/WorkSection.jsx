import useAsync from '../../../hooks/useAsync';
import { getProjects } from '../../../services/contentService';
import ProjectRow from '../../cards/ProjectRow';
import Button from '../../common/Button';
import { ErrorState, LoadingGrid } from '../../common/States';
import Section, { SectionIntro } from '../../layout/Section';

export default function WorkSection() {
  const { status, data, error, retry } = useAsync((signal) => getProjects({}, signal), []);

  return (
    <Section aria-labelledby="work-title">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionIntro
          id="work-title"
          title="Software in the real world"
          lede="Work for traditional industries and products with real users — including one project still in progress."
        />
        <Button to="/work" variant="secondary" className="self-start md:self-auto">
          See all work
        </Button>
      </div>

      <div className="mt-12">
        {status === 'loading' && !data && <LoadingGrid count={3} className="space-y-4" itemClassName="h-48" />}
        {status === 'error' && <ErrorState error={error} onRetry={retry} title="Projects didn’t load." />}
        {data && (
          <ul aria-busy={status === 'loading'}>
            {data.map((project) => (
              <ProjectRow key={project.slug} project={project} />
            ))}
          </ul>
        )}
      </div>
    </Section>
  );
}
