import * as articlesService from '../services/articles.service.js';
import * as projectsService from '../services/projects.service.js';

export async function listProjects(req, res) {
  const { category, status } = req.query;
  const data = await projectsService.listProjects({ category, status });
  res.json({ data, meta: { count: data.length, source: 'static' } });
}

export async function getProject(req, res) {
  const data = await projectsService.getProject(req.params.slug);
  res.json({ data });
}

export async function listArticles(req, res) {
  const { category, q, limit } = req.query;
  const data = await articlesService.listArticles({ category, q, limit });
  res.json({ data, meta: { count: data.length, source: 'static' } });
}

export async function getArticle(req, res) {
  const data = await articlesService.getArticle(req.params.slug);
  res.json({ data });
}
