import { Link } from 'react-router-dom';
import { projectCategoryLabels } from '../../content/taxonomy';
import ProjectVisual from '../common/ProjectVisual';
import StatusBadge from '../common/StatusBadge';

/** Editorial list row used where projects are read in sequence. */
export default function ProjectRow({ project }) {
  return (
    <li className="border-t border-line first:border-t-0">
      <Link
        to={`/work/${project.slug}`}
        className="group grid gap-6 py-10 focus-visible:outline-offset-4 md:grid-cols-[1fr_minmax(0,22rem)] md:items-center md:gap-12"
      >
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
            <StatusBadge status={project.status} />
            <span>{project.industry}</span>
            <span aria-hidden="true" className="text-line-strong">/</span>
            <span>{projectCategoryLabels[project.category]}</span>
          </div>
          <h3 className="mt-4 text-h2 transition-colors group-hover:text-white">{project.title}</h3>
          <p className="mt-3 max-w-xl text-muted">{project.summary}</p>
          <span className="mt-6 inline-block text-[0.9375rem] font-medium underline decoration-line-strong underline-offset-[6px] transition-colors group-hover:decoration-fg">
            View project
          </span>
        </div>
        <ProjectVisual project={project} className="transition-colors duration-300 group-hover:border-fg/40" />
      </Link>
    </li>
  );
}
