import useAsync from '../../../hooks/useAsync';
import { getArticles } from '../../../services/contentService';
import ArticleCard from '../../cards/ArticleCard';
import { ErrorState, LoadingGrid } from '../../common/States';

export default function LatestArticles({ limit = 3, category, exclude }) {
  const { status, data, error, retry } = useAsync(
    (signal) => getArticles({ limit: limit + (exclude ? 1 : 0), category }, signal),
    [limit, category, exclude],
  );

  if (status === 'loading' && !data) {
    return <LoadingGrid count={limit} className="grid gap-10 md:grid-cols-3" itemClassName="h-80" />;
  }
  if (status === 'error') return <ErrorState error={error} onRetry={retry} title="Articles didn’t load." />;

  const articles = (data ?? []).filter((a) => a.slug !== exclude).slice(0, limit);

  return (
    <div className="grid gap-x-8 gap-y-14 md:grid-cols-3">
      {articles.map((article) => (
        <ArticleCard key={article.slug} article={article} />
      ))}
    </div>
  );
}
