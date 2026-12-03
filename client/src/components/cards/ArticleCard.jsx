import { Link } from 'react-router-dom';
import { articleCategoryById } from '../../content/taxonomy';
import { cn, formatDate } from '../../utils/format';
import ArticleCover from '../common/ArticleCover';
import { SampleBadge } from '../common/StatusBadge';

export default function ArticleCard({ article, featured = false, headingLevel: Heading = 'h3' }) {
  const category = articleCategoryById[article.category];

  return (
    <article className={cn('group relative flex h-full flex-col rounded-md has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-8 has-[a:focus-visible]:outline-fg', featured && 'md:grid md:grid-cols-2 md:gap-10')}>
      <div className="aspect-video overflow-hidden rounded-md border border-line transition-colors duration-300 group-hover:border-fg/40">
        <ArticleCover slug={article.slug} category={article.category} />
      </div>
      <div className={cn('flex flex-1 flex-col', featured ? 'mt-5 md:mt-0 md:justify-center' : 'mt-5')}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
          <span className="inline-flex items-center gap-2 text-fg">
            <span aria-hidden="true" className="size-2 rounded-[2px]" style={{ background: category?.color }} />
            {category?.label}
          </span>
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          {article.sample && <SampleBadge />}
        </div>
        <Heading className={cn('mt-3', featured ? 'text-h2' : 'text-h3')}>
          <Link to={`/insights/${article.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {article.title}
          </Link>
        </Heading>
        <p className="mt-3 text-muted">{article.excerpt}</p>
        <p className="mt-auto pt-4 text-sm text-subtle">{article.readingMinutes} min read</p>
      </div>
    </article>
  );
}
