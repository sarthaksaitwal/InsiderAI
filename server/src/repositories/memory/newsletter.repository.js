/**
 * IN-MEMORY ONLY. Subscriptions are lost when the server restarts, so
 * duplicate detection only works within a single server run.
 */
export default function createMemoryNewsletterRepository() {
  const subscribers = new Map();

  return {
    persistent: false,

    async findByEmail(email) {
      return subscribers.get(email) ?? null;
    },

    async create(email) {
      const record = { email, subscribedAt: new Date().toISOString() };
      subscribers.set(email, record);
      return record;
    },
  };
}
