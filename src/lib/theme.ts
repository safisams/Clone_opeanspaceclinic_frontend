import { createTheme, type MantineColorsTuple } from '@mantine/core';

// Mantine theme. Keep the colors and breakpoints in sync with the @theme block in app/globals.css.

// Shades built around the site's primary #0e2c2e (index 9) and tertiary #036369 (index 7)
const brand: MantineColorsTuple = [
  '#e6f4f4', '#c9e3e4', '#a3cfd1', '#78b8bb', '#4f9fa3',
  '#2b8489', '#137178', '#036369', '#08474b', '#0e2c2e',
];

// The original site renders body text in Tailwind's default sans stack, so Mantine uses it too.
const sans = 'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"';

export const theme = createTheme({
  primaryColor: 'brand',
  primaryShade: 9,
  colors: { brand },
  // Tailwind's breakpoints, so Mantine's responsive props line up with sm:/md:/lg:/xl: classes
  breakpoints: { xs: '36em', sm: '40em', md: '48em', lg: '64em', xl: '80em' },
  fontFamily: sans,
  headings: { fontFamily: sans },
  defaultRadius: 'md',
});
