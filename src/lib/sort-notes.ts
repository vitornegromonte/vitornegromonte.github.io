import type { CollectionEntry } from 'astro:content';

// Notes order: most recently revised first. Notes without an `updated` date
// sort after the dated ones. Notes with the same date (or both undated) fall
// back to alphabetical order by file id.
export function sortNotes(notes: CollectionEntry<'notes'>[]): CollectionEntry<'notes'>[] {
  return [...notes].sort((a, b) => {
    const da = a.data.updated?.valueOf();
    const db = b.data.updated?.valueOf();
    if (da !== db) {
      if (da === undefined) return 1;
      if (db === undefined) return -1;
      return db - da;
    }
    return a.id.localeCompare(b.id);
  });
}
