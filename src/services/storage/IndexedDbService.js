const DB_NAME = 'hf4-db';

export async function openIndexedDb() {
  return { name: DB_NAME, mode: 'placeholder', note: 'Sprint 1.2 將以 IndexedDB 取代 localStorage。' };
}
