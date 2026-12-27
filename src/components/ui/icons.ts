// Icon paths for /v2. Line icons share the site's 24px, 1.6px round-cap style.
// Brand logos: GitHub and Google Scholar come from the simple-icons package.
// LinkedIn is not in simple-icons any more, so its mark is drawn here.

export const LINE = {
  folder: ['M3.5 7A1.5 1.5 0 0 1 5 5.5h4l2 2.5h8A1.5 1.5 0 0 1 20.5 9.5v8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z'],
  user: ['M12 12.5a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5z', 'M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5'],
  mail: ['M4 6.5h16v11H4z', 'M4.5 7l7.5 6 7.5-6'],
  doc: ['M7 3.5h7.5L19 8v12.5H7z', 'M14.5 3.5V8H19', 'M10 12h6M10 15.5h6'],
  book: ['M4 5.5c2.5-1 5-1 8 1v13c-3-2-5.5-2-8-1zM20 5.5c-2.5-1-5-1-8 1v13c3-2 5.5-2 8-1z'],
  card: ['M4 6h16v12H4z', 'M8 10.5h8M8 14h5'],
  eye: ['M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z', 'M12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z'],
  wrench: ['M14.5 6.5a4 4 0 0 0 4.9 5.2L11 19.1a2.1 2.1 0 0 1-3-3l8.4-8.4a4 4 0 0 1-1.9-1.2z'],
  chip: ['M8 8h8v8H8z', 'M10 4v4M14 4v4M10 16v4M14 16v4M4 10h4M4 14h4M16 10h4M16 14h4'],
  chart: ['M4 19.5h16', 'M6.5 16V11M11.5 16V7M16.5 16v-4.5'],
  cube: ['M12 3.5 19.5 7.5v9L12 20.5 4.5 16.5v-9z', 'M4.5 7.5 12 11.5l7.5-4M12 11.5v9'],
  arrow: ['M5 12h14M13 6l6 6-6 6'],
  chevron: ['M6 9.5l6 6 6-6'],
  code: ['M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14'],
  quote: ['M9.5 7.5C7 8 5.5 10 5.5 12.5V17h5v-4.5H8c0-1.4.8-2.4 2.2-2.9zM18.5 7.5C16 8 14.5 10 14.5 12.5V17h5v-4.5H17c0-1.4.8-2.4 2.2-2.9z'],
  download: ['M12 4.5v10M7.5 10.5l4.5 4.5 4.5-4.5M5 19.5h14'],
  copy: ['M9 9h10v10.5H9z', 'M5.5 15V4.5h10'],
  globe: ['M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z', 'M3.5 12h17', 'M12 3.5c2.3 2.4 3.5 5.3 3.5 8.5s-1.2 6.1-3.5 8.5c-2.3-2.4-3.5-5.3-3.5-8.5S9.7 5.9 12 3.5z'],
} as const;

export type LineName = keyof typeof LINE;

// The LinkedIn mark: a rounded square with the "in" cut out (even-odd fill).
export const LINKEDIN_PATH =
  'M5 2h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3zM7.6 6a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zM6.4 9.6h2.4v8.4H6.4zM10.6 9.6h2.3v1.2c.4-.7 1.3-1.4 2.7-1.4 2.6 0 3 1.7 3 3.9v4.7h-2.4v-4.2c0-1-.1-2.3-1.4-2.3s-1.6 1.1-1.6 2.2v4.3h-2.4z';

// Picks a line icon for a project category.
export function categoryIcon(category = ''): LineName {
  const c = category.toLowerCase();
  if (/interpret/.test(c)) return 'eye';
  if (/tabular|data|analytic/.test(c)) return 'chart';
  if (/vision/.test(c)) return 'eye';
  if (/study|notes/.test(c)) return 'book';
  if (/developer|tool|software/.test(c)) return 'wrench';
  if (/machine|ml|system/.test(c)) return 'chip';
  return 'cube';
}

// Maps a social link label from site.json to its logo.
export function brandFor(label: string): 'github' | 'linkedin' | 'scholar' | undefined {
  const l = label.toLowerCase();
  if (l.includes('github')) return 'github';
  if (l.includes('linkedin')) return 'linkedin';
  if (l.includes('scholar')) return 'scholar';
  return undefined;
}
