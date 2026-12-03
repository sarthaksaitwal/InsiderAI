import { sanitizeEmail, sanitizeText } from '../utils/sanitize.js';
import { AREAS_OF_INTEREST, EMAIL_PATTERN, isNonEmptyString } from './common.js';

const LIMITS = {
  fullName: 100,
  email: 254,
  company: 120,
  service: 120,
  description: 4000,
};

const MIN_DESCRIPTION = 20;

export default function validateContact(body) {
  const value = {
    fullName: sanitizeText(body.fullName),
    email: sanitizeEmail(body.email),
    company: sanitizeText(body.company ?? ''),
    areaOfInterest: sanitizeText(body.areaOfInterest),
    service: sanitizeText(body.service ?? ''),
    description: sanitizeText(body.description),
  };

  const errors = {};

  if (!isNonEmptyString(value.fullName)) {
    errors.fullName = 'Enter your full name.';
  } else if (value.fullName.length > LIMITS.fullName) {
    errors.fullName = `Keep your name under ${LIMITS.fullName} characters.`;
  }

  if (!isNonEmptyString(value.email)) {
    errors.email = 'Enter your email address.';
  } else if (value.email.length > LIMITS.email || !EMAIL_PATTERN.test(value.email)) {
    errors.email = 'Enter an email address like name@company.com.';
  }

  if (typeof value.company !== 'string') {
    errors.company = 'Company must be text.';
  } else if (value.company.length > LIMITS.company) {
    errors.company = `Keep the company name under ${LIMITS.company} characters.`;
  }

  if (!AREAS_OF_INTEREST.includes(value.areaOfInterest)) {
    errors.areaOfInterest = 'Choose the area you are interested in.';
  }

  if (typeof value.service !== 'string') {
    errors.service = 'Service must be text.';
  } else if (value.service.length > LIMITS.service) {
    errors.service = 'Choose a service from the list.';
  }

  if (!isNonEmptyString(value.description)) {
    errors.description = 'Tell us a little about your project.';
  } else if (value.description.length < MIN_DESCRIPTION) {
    errors.description = `Add a bit more detail — at least ${MIN_DESCRIPTION} characters.`;
  } else if (value.description.length > LIMITS.description) {
    errors.description = `Keep the description under ${LIMITS.description} characters.`;
  }

  return { value, errors };
}
