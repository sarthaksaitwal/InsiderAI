import articles from '../../data/articles.js';

const byNewest = (a, b) => b.publishedAt.localeCompare(a.publishedAt);

function matchesQuery(article, query) {
  if (!query) return true;
  const needle = query.toLowerCase();
  return [article.title, article.excerpt, ...article.tags].some((text) =>
    text.toLowerCase().includes(needle),
  );
}

export default function createMemoryArticlesRepository() {
  return {
    async findAll({ category, query, limit } = {}) {
      const results = articles
        .filter((article) => (category ? article.category === category : true))
        .filter((article) => matchesQuery(article, query))
        .sort(byNewest);
      return limit ? results.slice(0, limit) : results;
    },

    async findBySlug(slug) {
      return articles.find((article) => article.slug === slug) ?? null;
    },
  };
}
