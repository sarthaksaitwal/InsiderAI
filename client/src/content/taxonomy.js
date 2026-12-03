export const projectCategoryLabels = {
  'saas-product': 'SaaS product',
  'custom-software': 'Custom software',
  research: 'Research',
};

export const projectStatusLabels = {
  live: 'Live',
  delivered: 'Delivered',
  ongoing: 'Ongoing',
};

export const projectFilters = [
  { id: 'all', label: 'All projects', params: {} },
  { id: 'saas-product', label: 'SaaS products', params: { category: 'saas-product' } },
  { id: 'custom-software', label: 'Custom software', params: { category: 'custom-software' } },
  { id: 'research', label: 'Research', params: { category: 'research' } },
  { id: 'ongoing', label: 'Ongoing', params: { status: 'ongoing' } },
];

export const articleCategories = [
  { id: 'ai-research', label: 'AI research', color: 'var(--color-research)' },
  { id: 'technology-updates', label: 'Technology updates', color: 'var(--color-consultancy)' },
  { id: 'industry-insights', label: 'Industry insights', color: 'var(--color-saas)' },
  { id: 'tutorials', label: 'Tutorials', color: 'var(--color-content)' },
  { id: 'newsletter', label: 'Newsletter', color: 'var(--color-fg)' },
];

export const articleCategoryById = Object.fromEntries(articleCategories.map((c) => [c.id, c]));

export const areasOfInterest = [
  { value: 'research', label: 'Research' },
  { value: 'consultancy', label: 'Consultancy' },
  { value: 'saas', label: 'SaaS / software development' },
  { value: 'content', label: 'Content / collaboration' },
  { value: 'other', label: 'Other' },
];
