// Material Theme Lighter adapted to the site: warm --surface ground and every
// foreground one step darker so tokens clear 4.5:1 on it. Scope assignments
// stay exactly as the bundled theme defines them.
import materialLighter from '@shikijs/themes/material-theme-lighter';

const palette = {
  '#90a4ae': '#455a64', // base text, variables, comments
  '#90a4ae90': '#455a64', // fenced code inside markdown
  '#fafafa': '#f0ebe1', // global token background
  '#39adb5': '#006064', // keywords, punctuation, builtins
  '#6182b8': '#3f51b5', // functions
  '#e53935': '#c62828', // properties, modules, YAML tags
  '#e2931d': '#8a5a00', // types, entities, attributes
  '#91b859': '#33691e', // strings
  '#f76d47': '#bf360c', // numbers, keyword.other
  '#9c3eda': '#7b1fa2', // storage, JSON keys
  '#ff5370': '#c2185b', // booleans, quote marks
  '#8796b0': '#546e7a', // CSS property names
  '#916b53': '#6d4c41', // rare nested JSON case
};

const mapColor = (color) => (color ? (palette[color.toLowerCase()] ?? color) : color);

const mapSettings = (settings) => {
  if (!settings) return settings;
  const next = { ...settings };
  if (next.foreground) next.foreground = mapColor(next.foreground);
  if (next.background) next.background = mapColor(next.background);
  return next;
};

export default {
  ...materialLighter,
  name: 'site-material-lighter',
  colors: {
    ...materialLighter.colors,
    // Keep in sync with --surface in src/styles/global.css.
    'editor.background': '#f0ebe1',
    'editor.foreground': mapColor(materialLighter.colors?.['editor.foreground']),
  },
  tokenColors: materialLighter.tokenColors?.map(({ settings, ...rule }) => ({
    ...rule,
    settings: mapSettings(settings),
  })),
};
