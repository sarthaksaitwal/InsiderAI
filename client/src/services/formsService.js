import { request } from './apiClient';

export const submitContact = (data) => request('/contact', { method: 'POST', body: data });

export const subscribeToNewsletter = (email) =>
  request('/newsletter', { method: 'POST', body: { email } });
