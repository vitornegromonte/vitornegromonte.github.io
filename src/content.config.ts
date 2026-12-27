import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// "work" entries live in src/content/work/*.md
// Each file's `id` is derived from its filename, e.g. mars.md -> "mars",
// which becomes the project URL at /mars.
const work = defineCollection({
  loader: glob({ base: './src/content/work', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(240),
    role: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    url: z.url().optional(),
    repo: z.url().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    category: z.string().optional(),
    // Shown as a small label on the Projects list. Leave out to show no label.
    status: z.enum(['active', 'archived', 'complete']).optional(),
    // Optional detail-page sections; rendered only when present.
    problem: z.string().optional(),
    approach: z.string().optional(),
    results: z.array(z.object({ value: z.string(), note: z.string().optional() })).optional(),
    abstract: z.string().optional(),
    keyword: z.string().optional(),
    acrostic: z.boolean().optional(),
  }),
});

// "publications" entries live in src/content/publications/*.md
const publications = defineCollection({
  loader: glob({ base: './src/content/publications', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    year: z.string(),
    venue: z.string(),
    venueDetails: z.string().optional(),
    pdfUrl: z.url().optional(),
    // Blank until the link is known; a blank value renders no Cite link.
    citeUrl: z.union([z.url(), z.literal('')]).optional(),
    codeUrl: z.url().optional(),
    // Optional BibTeX entry (a block scalar in the frontmatter); adds a "BibTeX" copy button.
    bibtex: z.string().optional(),
    summary: z.string().optional(),
  }),
});

// "notes" entries live in src/content/notes/*.md — markdown study notes with
// KaTeX math ($…$/$$…$$) and tufte sidenotes. The file id (e.g. world-models)
// becomes the note URL at /notes/world-models.
const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    topic: z.string(),
    lang: z.string(),
    keyword: z.string().optional(),
    summary: z.string().optional(),
    // Shelf groups related notes into a reading path (see SHELF_ORDER in lib/sort-notes.ts).
    shelf: z.string().optional(),
    // Position within the shelf, 1 = read first. Unnumbered notes follow the numbered ones.
    order: z.number().int().positive().optional(),
    // "book" (default) stands upright on the shelf; "notebook" lies flat on the board at the end.
    kind: z.enum(['book', 'notebook']).default('book'),
    // Drafts are kept off the site: they are not built, listed, or put in the feed.
    draft: z.boolean().default(false),
    // For standalone notes (no shelf): groups them in the Library view, e.g. "NLP".
    category: z.string().optional(),
    // Ids of the notes this one builds on; drawn as edges in the network view.
    builds_on: z.array(z.string()).default([]),
    // Optional "last revised" date: shown on the note page and in its RSS pubDate.
    updated: z.coerce.date().optional(),
    // Byline for print. Defaults to the site name when omitted.
    authors: z.array(z.string()).optional(),
  }),
});

// "about" is a single file (src/content/about/index.md): role + interest and
// tool lists in frontmatter, bio paragraphs as the body. Editable in the
// local admin panel like any other collection.
const about = defineCollection({
  loader: glob({ base: './src/content/about', pattern: '**/*.md' }),
  schema: z.object({
    role: z.string(),
    interests: z.array(z.string()).default([]),
    tools: z.array(z.string()).default([]),
  }),
});

export const collections = { work, publications, notes, about };
