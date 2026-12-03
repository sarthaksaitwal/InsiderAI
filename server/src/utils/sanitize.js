const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const HTML_TAGS = /<\/?[a-z][^>]*>/gi;

/**
 * Normalises free-text input before it is validated or stored.
 * Removes control characters and HTML tags and trims surrounding whitespace.
 * Output escaping is still the job of whatever renders the value later.
 */
export function sanitizeText(value) {
  if (typeof value !== 'string') return value;
  return value.replace(CONTROL_CHARS, '').replace(HTML_TAGS, '').trim();
}

export function sanitizeEmail(value) {
  if (typeof value !== 'string') return value;
  return value.trim().toLowerCase();
}
