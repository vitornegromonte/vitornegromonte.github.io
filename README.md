# Astro Starter Kit: Basics

```sh
bun create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `bun install`             | Installs dependencies                            |
| `bun dev`             | Starts local dev server at `localhost:4321`      |
| `bun build`           | Build your production site to `./dist/`          |
| `bun preview`         | Preview your build locally, before deploying     |
| `bun astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `bun astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## 🖼️ Hero photo

The homepage hero shows a small square photo plate (`src/assets/photo.jpg`, a 1200×1200 source) to the right of the name on desktop and above it on mobile. Replace that file with your own image, or update the import in `src/pages/index.astro` if the filename changes. Keep it square; Astro generates the served sizes at build time, and the backdrop is cropped with `object-cover`.

## 🗺️ Future features

Ideas for the site, inspired by [rachelchen.tech](https://www.rachelchen.tech/). Borrowing structure and voice, not visuals. In priority order:

1. **Project metadata block**: show Role, Collaborators, Timeline, and Scope under the project title. Uses the existing `role` field, which is not rendered yet. Add optional `collaborators` and `scope`.
2. **"What I learned" section**: an optional `learned` list (2–3 short statements) closing each project.
3. **Section list on long project pages**: reuse the notes table of contents (floating on wide screens, a "Jump to a section" menu on narrow ones).
4. **Stage labels on the project index**: an optional `status` field (Published, Preprint, Ongoing, Prototype, Open source) shown next to the year.
5. **Recognition lines**: an optional `recognition` line (award or competition) on project pages and rows.
6. **Question-style case study headings** (writing, not code): headings phrased as statements or questions, such as "How might we…?"

Avoid: dense card grids with many labels, playful naming, photo collages, and empty sections.
