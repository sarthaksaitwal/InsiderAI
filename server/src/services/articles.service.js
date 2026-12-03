import { ARTICLE_CATEGORIES } from '../data/articles.js';
import repositories from '../repositories/index.js';
import ApiError from '../utils/ApiError.js';
import { sanitizeText } from '../utils/sanitize.js';

const MAX_LIMIT = 50;

function toSummary({ content: _content, ...summary }) {
  return summary;
}

export async function listArticles({ category, q, limit }) {
  if (category && !ARTICLE_CATEGORIES.includes(category)) {
    throw ApiError.badRequest(`Unknown category "${category}".`);
  }

  let parsedLimit;
  if (limit !== undefined) {
    parsedLimit = Number.parseInt(limit, 10);
    if (!Number.isInteger(parsedLimit) || parsedLimit < 1 || parsedLimit > MAX_LIMIT) {
      throw ApiError.badRequest(`limit must be a whole number between 1 and ${MAX_LIMIT}.`);
    }
  }

  const query = typeof q === 'string' ? sanitizeText(q).slice(0, 100) : undefined;
  const articles = await repositories.articles.findAll({ category, query, limit: parsedLimit });
  return articles.map(toSummary);
}

export async function getArticle(slug) {
  const article = await repositories.articles.findBySlug(slug);
  if (!article) throw ApiError.notFound('No article exists with that address.');

  const sameCategory = await repositories.articles.findAll({ category: article.category });
  const others = await repositories.articles.findAll();
  const related = [...sameCategory, ...others]
    .filter((other, index, list) => other.slug !== slug && list.findIndex((a) => a.slug === other.slug) === index)
    .slice(0, 3)
    .map(toSummary);

  return { ...article, related };
}

export { ARTICLE_CATEGORIES };
