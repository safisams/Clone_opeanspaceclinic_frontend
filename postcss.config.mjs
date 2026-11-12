// Tailwind v4 runs as a PostCSS plugin. Mantine needs no PostCSS setup because
// the project has no CSS modules: every component is styled with Tailwind classes.
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};

export default config;
