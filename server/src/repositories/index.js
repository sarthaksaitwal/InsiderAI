import createMemoryArticlesRepository from './memory/articles.repository.js';
import createMemoryContactRepository from './memory/contact.repository.js';
import createMemoryNewsletterRepository from './memory/newsletter.repository.js';
import createMemoryProjectsRepository from './memory/projects.repository.js';

/**
 * The single place where storage is chosen. When a database is selected,
 * add e.g. repositories/postgres/*.repository.js with the same methods and
 * switch the factories here. Services and controllers do not change.
 */
const repositories = {
  projects: createMemoryProjectsRepository(),
  articles: createMemoryArticlesRepository(),
  contact: createMemoryContactRepository(),
  newsletter: createMemoryNewsletterRepository(),
};

export default repositories;
