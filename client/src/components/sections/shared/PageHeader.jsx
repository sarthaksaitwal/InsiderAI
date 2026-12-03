import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PageHeader({ title, lede, breadcrumbs, children, aside }) {
  return (
    <header className="frame pb-16 pt-14 md:pb-24 md:pt-20">
      {breadcrumbs && (
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
            {breadcrumbs.map((crumb, i) => (
              <li key={crumb.label} className="inline-flex items-center gap-1.5">
                {i > 0 && <ChevronRight aria-hidden="true" className="size-3.5 text-subtle" />}
                {crumb.to ? (
                  <Link to={crumb.to} className="rounded hover:text-fg">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-fg">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h1 className="max-w-[18ch] text-h1">{title}</h1>
          {lede && <p className="mt-6 max-w-2xl text-lede text-muted">{lede}</p>}
          {children}
        </div>
        {aside}
      </div>
    </header>
  );
}
