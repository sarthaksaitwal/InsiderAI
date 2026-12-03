import projects from '../../data/projects.js';

/**
 * Read-only repository over static project data.
 * A database-backed repository must expose the same async methods.
 */
const byOrder = (a, b) => a.order - b.order;

export default function createMemoryProjectsRepository() {
  return {
    async findAll({ category, status } = {}) {
      return projects
        .filter((project) => (category ? project.category === category : true))
        .filter((project) => (status ? project.status === status : true))
        .sort(byOrder);
    },

    async findBySlug(slug) {
      return projects.find((project) => project.slug === slug) ?? null;
    },
  };
}
