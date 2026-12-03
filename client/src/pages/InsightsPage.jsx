import { Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useId, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ArticleCard from '../components/cards/ArticleCard';
import Button from '../components/common/Button';
import PageMeta from '../components/common/PageMeta';
import { EmptyState, ErrorState, LoadingGrid } from '../components/common/States';
import NewsletterForm from '../components/forms/NewsletterForm';
import Section from '../components/layout/Section';
import InstagramPages from '../components/sections/shared/InstagramPages';
import PageHeader from '../components/sections/shared/PageHeader';
import { articleCategories } from '../content/taxonomy';
import useAsync from '../hooks/useAsync';
import { getArticles } from '../services/contentService';
import { cn } from '../utils/format';

export default function InsightsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const uid = useId();
  const category = articleCategories.some((c) => c.id === searchParams.get('category')) ? searchParams.get('category') : '';
  const query = searchParams.get('q') ?? '';
  const [draft, setDraft] = useState(query);

  const updateParams = (next) => {
    const params = { category, q: query, ...next };
    Object.keys(params).forEach((key) => !params[key] && delete params[key]);
    setSearchParams(params, { replace: true, preventScrollReset: true });
  };

  useEffect(() => {
    if (draft.trim() === query) return undefined;
    const timer = setTimeout(() => updateParams({ q: draft.trim() }), 300);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft]);

  const { status, data, error, retry } = useAsync(
    (signal) => getArticles({ category: category || undefined, q: query || undefined }, signal),
    [category, query],
  );

  const filtering = Boolean(category || query);
  const [featured, ...rest] = data ?? [];

  const clearAll = () => {
    setDraft('');
    setSearchParams({}, { replace: true, preventScrollReset: true });
  };

  const chips = [{ id: '', label: 'Everything' }, ...articleCategories];

  return (
    <>
      <PageMeta
        title="Insights"
        description="Articles, AI research notes, tutorials, industry insights and the Insider Notes newsletter from InsiderAI."
      />
      <PageHeader
        title="Knowledge grows when it’s shared."
        lede="Research notes, explainers, industry insights and our monthly newsletter — written for people who want to understand technology, not just keep up with it."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Insights' }]}
      />

      <Section spacing="none" aria-label="Articles">
        <div className="grid gap-4 border-b border-line py-5 lg:grid-cols-[1fr_18rem] lg:items-center">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {chips.map((chip) => {
              const selected = chip.id === category;
              return (
                <button
                  key={chip.id || 'all'}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => updateParams({ category: chip.id })}
                  className={cn(
                    'relative inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-[0.9375rem] transition-colors',
                    selected ? 'text-bg' : 'text-muted hover:text-fg',
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId={`${uid}-chip`}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-fg"
                      transition={{ type: 'spring', bounce: 0.15, visualDuration: 0.3 }}
                    />
                  )}
                  {chip.color && (
                    <span aria-hidden="true" className="relative size-2 rounded-[2px]" style={{ background: chip.color }} />
                  )}
                  <span className="relative">{chip.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative">
            <label htmlFor={`${uid}-search`} className="sr-only">
              Search articles
            </label>
            <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-subtle" />
            <input
              id={`${uid}-search`}
              type="search"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Search articles"
              className="h-11 w-full rounded-full border border-line bg-surface pl-10 pr-10 text-base placeholder:text-subtle hover:border-line-strong focus:border-fg focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {draft && (
              <button
                type="button"
                onClick={() => {
                  setDraft('');
                  updateParams({ q: '' });
                }}
                aria-label="Clear search"
                className="absolute right-1 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:text-fg"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            )}
          </div>
        </div>

        <div className="py-14 md:py-20" aria-busy={status === 'loading'}>
          <p aria-live="polite" className="sr-only">
            {status === 'success' && `${data.length} article${data.length === 1 ? '' : 's'} found`}
          </p>

          {status === 'loading' && !data && (
            <LoadingGrid count={3} className="grid gap-10 md:grid-cols-3" itemClassName="h-80" />
          )}
          {status === 'error' && <ErrorState error={error} onRetry={retry} title="Articles didn’t load." />}

          {data && data.length === 0 && (
            <EmptyState
              title="No articles match that"
              action={
                <Button variant="secondary" onClick={clearAll}>
                  Clear search and filters
                </Button>
              }
            >
              Try a broader word, or browse everything we’ve published.
            </EmptyState>
          )}

          {data && data.length > 0 && (
            <div className={cn('transition-opacity duration-200', status === 'loading' && 'opacity-50')}>
              {!filtering && featured ? (
                <>
                  <ArticleCard article={featured} featured headingLevel="h2" />
                  {rest.length > 0 && (
                    <div className="mt-16 grid gap-x-8 gap-y-14 border-t border-line pt-14 md:grid-cols-2 lg:grid-cols-3">
                      {rest.map((article) => (
                        <ArticleCard key={article.slug} article={article} headingLevel="h2" />
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
                  {data.map((article) => (
                    <ArticleCard key={article.slug} article={article} headingLevel="h2" />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </Section>

      <Section aria-labelledby="insights-channels">
        <h2 id="insights-channels" className="sr-only">
          Newsletter and social channels
        </h2>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h3 className="text-h2">Insider Notes</h3>
            <p className="mt-4 max-w-md text-lede text-muted">
              A monthly newsletter from the team: research notes, tools worth trying, and what’s changing across the AI
              ecosystem.
            </p>
            <NewsletterForm className="mt-8 max-w-md" />
          </div>
          <InstagramPages />
        </div>
      </Section>
    </>
  );
}
