import { useParams } from 'react-router-dom';
import ArticleCard from '../components/cards/ArticleCard';
import ArticleCover from '../components/common/ArticleCover';
import PageMeta from '../components/common/PageMeta';
import { ErrorState } from '../components/common/States';
import { SampleBadge } from '../components/common/StatusBadge';
import NewsletterForm from '../components/forms/NewsletterForm';
import Section from '../components/layout/Section';
import PageHeader from '../components/sections/shared/PageHeader';
import { articleCategoryById } from '../content/taxonomy';
import useAsync from '../hooks/useAsync';
import { getArticle } from '../services/contentService';
import { formatDate } from '../utils/format';
import NotFoundPage from './NotFoundPage';

function Block({ block }) {
  switch (block.type) {
    case 'h2':
      return <h2>{block.text}</h2>;
    case 'ul':
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case 'quote':
      return (
        <blockquote>
          <p>{block.text}</p>
        </blockquote>
      );
    default:
      return <p>{block.text}</p>;
  }
}

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const { status, data: article, error, retry } = useAsync((signal) => getArticle(slug, signal), [slug]);

  if (status === 'error' && error?.status === 404) return <NotFoundPage what="article" />;
  if (status === 'error') {
    return (
      <div className="frame py-24">
        <ErrorState error={error} onRetry={retry} title="This article didn’t load." />
      </div>
    );
  }
  if (!article || article.slug !== slug) {
    return (
      <div className="frame py-24" role="status" aria-live="polite">
        <span className="sr-only">Loading article…</span>
        <div aria-hidden="true" className="h-14 w-3/4 max-w-2xl animate-pulse rounded-md bg-surface" />
        <div aria-hidden="true" className="mt-6 h-5 w-1/2 max-w-md animate-pulse rounded bg-surface" />
      </div>
    );
  }

  const category = articleCategoryById[article.category];

  return (
    <article style={{ '--accent': category?.color }}>
      <PageMeta title={article.title} description={article.excerpt} />
      <PageHeader
        title={article.title}
        lede={article.excerpt}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Insights', to: '/insights' },
          { label: category?.label ?? 'Article' },
        ]}
      >
        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
          <span className="inline-flex items-center gap-2 text-fg">
            <span aria-hidden="true" className="size-2 rounded-[2px]" style={{ background: category?.color }} />
            {category?.label}
          </span>
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          <span>{article.readingMinutes} min read</span>
          <span>By {article.author}</span>
          {article.sample && <SampleBadge />}
        </div>
      </PageHeader>

      <div className="frame">
        <div className="aspect-[21/9] overflow-hidden rounded-lg border border-line">
          <ArticleCover slug={article.slug} category={article.category} />
        </div>
      </div>

      <div className="frame py-16 md:py-24">
        {article.sample && (
          <p className="mx-auto mb-12 max-w-[42rem] rounded-md border border-dashed border-line-strong p-4 text-sm text-muted">
            This is sample content written to show how articles will look. It will be replaced with articles reviewed by
            the InsiderAI team.
          </p>
        )}
        <div className="prose-article mx-auto max-w-[42rem]">
          {article.content.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>
        {article.tags?.length > 0 && (
          <ul aria-label="Tags" className="mx-auto mt-14 flex max-w-[42rem] flex-wrap gap-2">
            {article.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
                {tag}
              </li>
            ))}
          </ul>
        )}
        <div className="mx-auto mt-14 max-w-[42rem] rounded-lg border border-line bg-surface p-7">
          <p className="font-display text-h3">Get Insider Notes</p>
          <p className="mt-2 text-muted">One email a month with what we’re researching and building.</p>
          <NewsletterForm className="mt-5" />
        </div>
      </div>

      {article.related?.length > 0 && (
        <Section aria-labelledby="related-articles">
          <h2 id="related-articles" className="text-h2">
            Keep reading
          </h2>
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {article.related.map((related) => (
              <ArticleCard key={related.slug} article={related} />
            ))}
          </div>
        </Section>
      )}
    </article>
  );
}
