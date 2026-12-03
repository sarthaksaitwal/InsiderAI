// Mirrors server/src/validators so people get the same feedback before submitting.
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const MIN_DESCRIPTION = 20;

export function validateEmail(value) {
  const email = value.trim();
  if (!email) return 'Enter your email address.';
  if (!EMAIL_PATTERN.test(email)) return 'Enter an email address like name@company.com.';
  return null;
}

export function validateContact(values) {
  const errors = {};
  const name = values.fullName.trim();
  if (!name) errors.fullName = 'Enter your full name.';
  else if (name.length > 100) errors.fullName = 'Keep your name under 100 characters.';

  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;

  if (values.company.trim().length > 120) errors.company = 'Keep the company name under 120 characters.';

  if (!values.areaOfInterest) errors.areaOfInterest = 'Choose the area you are interested in.';

  const description = values.description.trim();
  if (!description) errors.description = 'Tell us a little about your project.';
  else if (description.length < MIN_DESCRIPTION)
    errors.description = `Add a bit more detail — at least ${MIN_DESCRIPTION} characters.`;
  else if (description.length > 4000) errors.description = 'Keep the description under 4000 characters.';

  return errors;
}
