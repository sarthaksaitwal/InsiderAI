import config from '../config/index.js';
import repositories from '../repositories/index.js';

export async function submitContact(data) {
  const record = await repositories.contact.create(data);

  if (!config.isProduction) {
    console.info(`[contact] New enquiry from ${record.email} about ${record.areaOfInterest} (id ${record.id})`);
  }

  // Email notification hook: integrate a mail provider here when one is chosen.

  return { id: record.id, receivedAt: record.createdAt };
}
