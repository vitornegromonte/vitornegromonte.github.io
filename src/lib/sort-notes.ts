import type { CollectionEntry } from 'astro:content';

// Reading path: shelves appear in this order. Notes without a shelf (or with a
// shelf not listed here) go last, under "Other".
export const SHELF_ORDER = ['Foundations', 'Generative Models', 'World Models'];
export const OTHER_SHELF = 'Other';

// One colour per shelf, in SHELF_ORDER. Pastels: text on them is ink, never paper.
// Every pastel here has the same lightness and chroma (OKLCH L 0.86, C 0.045-0.05),
// with hues spaced around the wheel, so none of them shouts over the others.
export const SHELF_TONES = ['#b1dbd5', '#c8cfef', '#e7ccae'];
export const UNSHELVED_TONE = '#d8d3cc';
// Tones for standalone categories in the Library view, after the shelf colours.
export const CATEGORY_TONES = ['#e5c6dd', '#c2d9bd', '#edc7c0', '#b2d8e7', '#d7d2b1'];
export const toneOf = (shelf: string): string => {
  const index = SHELF_ORDER.indexOf(shelf);
  return index === -1 ? UNSHELVED_TONE : SHELF_TONES[index];
};

// A note belongs to a series only when it names a shelf. Standalone notes have none.
export function isSeries(note: CollectionEntry<'notes'>): boolean {
  return Boolean(note.data.shelf);
}

export function shelfOf(note: CollectionEntry<'notes'>): string {
  return note.data.shelf ?? OTHER_SHELF;
}

function shelfRank(note: CollectionEntry<'notes'>): number {
  const index = SHELF_ORDER.indexOf(shelfOf(note));
  return index === -1 ? SHELF_ORDER.length : index;
}

// Reading order: by shelf, then by `order` within the shelf. Notes with no
// `order` follow the numbered ones, ties fall back to the most recent revision,
// then to the file id.
export function sortNotes(notes: CollectionEntry<'notes'>[]): CollectionEntry<'notes'>[] {
  return [...notes].sort((a, b) => {
    const shelves = shelfRank(a) - shelfRank(b);
    if (shelves !== 0) return shelves;
    const orderA = a.data.order ?? Number.MAX_SAFE_INTEGER;
    const orderB = b.data.order ?? Number.MAX_SAFE_INTEGER;
    if (orderA !== orderB) return orderA - orderB;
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
