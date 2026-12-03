import { sanitizeEmail } from '../utils/sanitize.js';
import { EMAIL_PATTERN, isNonEmptyString } from './common.js';

export default function validateNewsletter(body) {
  const value = { email: sanitizeEmail(body.email) };
  const errors = {};

  if (!isNonEmptyString(value.email)) {
    errors.email = 'Enter your email address.';
  } else if (value.email.length > 254 || !EMAIL_PATTERN.test(value.email)) {
    errors.email = 'Enter an email address like name@company.com.';
  }

  return { value, errors };
}
