import useAsync from '../../../hooks/useAsync';
import { getArticles } from '../../../services/contentService';
import ArticleCard from '../../cards/ArticleCard';
import Button from '../../common/Button';
import { ErrorState, LoadingGrid } from '../../common/States';
import NewsletterForm from '../../forms/NewsletterForm';
import Section, { SectionIntro } from '../../layout/Section';
import InstagramPages from '../shared/InstagramPages';

export default function InsightsSection() {
  const { status, data, error, retry } = useAsync((signal) => getArticles({ limit: 3 }, signal), []);

  return (
    <Section aria-labelledby="insights-title">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionIntro
          id="insights-title"
          title="What we’re learning, shared"
          lede="Articles, research notes, explainers and a monthly newsletter about where technology is heading."
        />
        <Button to="/insights" variant="secondary" className="self-start md:self-auto">
          Explore all insights
        </Button>
      </div>

      <div className="mt-12">
        {status === 'loading' && !data && <LoadingGrid count={3} className="grid gap-10 md:grid-cols-3" itemClassName="h-80" />}
        {status === 'error' && <ErrorState error={error} onRetry={retry} title="Articles didn’t load." />}
        {data && (
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-3">
            {data.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-20 grid gap-12 border-t border-line pt-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h3 className="text-h3">Insider Notes, monthly</h3>
          <p className="mt-3 max-w-md text-muted">
            One email a month: what we researched, what we built and what caught our attention.
          </p>
          <NewsletterForm className="mt-6 max-w-md" />
        </div>
        <InstagramPages />
      </div>
    </Section>
  );
}
