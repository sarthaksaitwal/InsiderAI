import { request } from './apiClient';

export const getProjects = (params, signal) =>
  request('/projects', { params, signal }).then((res) => res.data);

export const getProject = (slug, signal) =>
  request(`/projects/${encodeURIComponent(slug)}`, { signal }).then((res) => res.data);

export const getArticles = (params, signal) =>
  request('/articles', { params, signal }).then((res) => res.data);

export const getArticle = (slug, signal) =>
  request(`/articles/${encodeURIComponent(slug)}`, { signal }).then((res) => res.data);
