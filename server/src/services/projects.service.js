import repositories from '../repositories/index.js';
import ApiError from '../utils/ApiError.js';

export const PROJECT_CATEGORIES = Object.freeze(['saas-product', 'custom-software', 'research']);
export const PROJECT_STATUSES = Object.freeze(['live', 'delivered', 'ongoing']);

function toSummary({ slug, title, category, industry, location, status, summary, images, featured }) {
  return { slug, title, category, industry, location, status, summary, images, featured };
}

export async function listProjects({ category, status }) {
  if (category && !PROJECT_CATEGORIES.includes(category)) {
    throw ApiError.badRequest(`Unknown category "${category}".`);
  }
  if (status && !PROJECT_STATUSES.includes(status)) {
    throw ApiError.badRequest(`Unknown status "${status}".`);
  }
  const projects = await repositories.projects.findAll({ category, status });
  return projects.map(toSummary);
}

export async function getProject(slug) {
  const project = await repositories.projects.findBySlug(slug);
  if (!project) throw ApiError.notFound('No project exists with that address.');

  const all = await repositories.projects.findAll();
  const related = all
    .filter((other) => other.slug !== slug)
    .sort((a, b) => Number(b.category === project.category) - Number(a.category === project.category))
    .slice(0, 2)
    .map(toSummary);

  return { ...project, related };
}
