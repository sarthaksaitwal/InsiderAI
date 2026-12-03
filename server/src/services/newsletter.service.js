import repositories from '../repositories/index.js';

export async function subscribe(email) {
  const existing = await repositories.newsletter.findByEmail(email);
  if (existing) {
    return { status: 'already_subscribed' };
  }
  await repositories.newsletter.create(email);
  return { status: 'subscribed' };
}
