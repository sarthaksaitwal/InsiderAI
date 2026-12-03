import { randomUUID } from 'node:crypto';

/**
 * IN-MEMORY ONLY. Submissions are lost when the server restarts.
 * Swap this for a database-backed repository with the same interface.
 */
export default function createMemoryContactRepository() {
  const submissions = [];

  return {
    persistent: false,

    async create(data) {
      const record = { id: randomUUID(), ...data, createdAt: new Date().toISOString() };
      submissions.push(record);
      return record;
    },

    async findAll() {
      return [...submissions];
    },
  };
}
