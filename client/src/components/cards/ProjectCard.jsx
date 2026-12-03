import { Link } from 'react-router-dom';
import { projectCategoryLabels } from '../../content/taxonomy';
import ProjectVisual from '../common/ProjectVisual';
import StatusBadge from '../common/StatusBadge';

export default function ProjectCard({ project, headingLevel: Heading = 'h3' }) {
  return (
    <article className="group relative flex h-full flex-col rounded-md has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-8 has-[a:focus-visible]:outline-fg">
      <ProjectVisual project={project} className="transition-colors duration-300 group-hover:border-fg/40" />
      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
        <StatusBadge status={project.status} />
        <span>{project.industry}</span>
        <span aria-hidden="true" className="text-line-strong">/</span>
        <span>{projectCategoryLabels[project.category]}</span>
      </div>
      <Heading className="mt-3 text-h3">
        <Link to={`/work/${project.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
          {project.title}
        </Link>
      </Heading>
      <p className="mt-2 text-muted">{project.summary}</p>
      <span aria-hidden="true" className="mt-4 text-sm font-medium text-fg underline decoration-line-strong underline-offset-[6px] transition-colors group-hover:decoration-fg">
        View project
      </span>
    </article>
  );
}
