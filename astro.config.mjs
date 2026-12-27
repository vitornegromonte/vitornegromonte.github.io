// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import { remarkTufte } from './src/lib/remark-tufte.mjs';
import { remarkTikzSingle } from './src/lib/remark-tikz-single.mjs';
import { remarkFigure } from './src/lib/remark-figure.mjs';
import { remarkFigLabels, remarkFigRefs } from './src/lib/remark-figref.mjs';
import { rehypeTikzDims } from './src/lib/rehype-tikz-dims.mjs';
import siteShikiTheme from './src/lib/shiki-theme.mjs';

// Production URL — powers the sitemap and canonical / Open Graph URLs.
const SITE_URL = 'https://vitornegromonte.github.io';

export default defineConfig({
  site: SITE_URL,

  // react() powers the Magic UI islands (dither photo and buttons, scroll progress).
  // Pages without an island ship no React.
  integrations: [
    // /pt/… are the Portuguese twins of the main pages; the sitemap links each pair (hreflang).
    sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', pt: 'pt-BR' } } }),
    react(),
  ],

  // The CV lives on /about (and as /cv.pdf); the old /cv page now forwards there.
  redirects: {
    '/cv': '/about#curriculum-vitae',
  },

  markdown: {
    processor: unified({
      // Order: labels harvested first, numbering/refs last (after all
      // figure HTML exists). See src/content/notes/README.md for syntax.
      remarkPlugins: [remarkMath, remarkFigLabels, remarkTikzSingle, remarkFigure, remarkTufte, remarkFigRefs],
      rehypePlugins: [rehypeRaw, rehypeTikzDims, [rehypeKatex, { throwOnError: false, strict: false }]],
    }),
    shikiConfig: {
      theme: siteShikiTheme,
    },
  },

  vite: {
    plugins: [tailwindcss()],
    // Dev only: React is a CommonJS package that Vite must pre-bundle for the
    // browser. Without this, the dev server serves react-dom/client as raw CommonJS and the
    // islands (dither photo and buttons) fail to start with
    // "does not provide an export named 'createRoot'". Production builds are unaffected.
    optimizeDeps: {
      include: ['react', 'react/jsx-runtime', 'react/jsx-dev-runtime', 'react-dom', 'react-dom/client'],
    },
  },

  // Three families (DM Serif Display / Lora / JetBrains Mono), self-hosted
  // at build time. Mono is for code only. Single light theme only.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'DM Serif Display',
      cssVariable: '--ff-display',
      weights: ['400'],
      subsets: ['latin'],
    },
    {
      provider: fontProviders.google(),
      name: 'Lora',
      cssVariable: '--ff-body',
      weights: ['400', '500', '600'],
      subsets: ['latin'],
    },
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--ff-mono',
      weights: ['400', '700'],
      subsets: ['latin'],
    },
  ],
});
