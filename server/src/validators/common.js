// Pragmatic email check: one @, no spaces, a dot in the domain.
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const AREAS_OF_INTEREST = Object.freeze([
  'research',
  'consultancy',
  'saas',
  'content',
  'other',
]);

export function isNonEmptyString(value) {
  return typeof value === 'string' && value.length > 0;
}
