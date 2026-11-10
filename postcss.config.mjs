// Breakpoints match the original site's Tailwind defaults:
// sm 640px · md 768px · lg 1024px · xl 1280px · 2xl 1536px
const bp = { xs: '36em', sm: '40em', md: '48em', lg: '64em', xl: '80em', '2xl': '96em' };

const config = {
  plugins: {
    'postcss-preset-mantine': {},
    'postcss-simple-vars': {
      variables: {
        'mantine-breakpoint-xs': bp.xs,
        'mantine-breakpoint-sm': bp.sm,
        'mantine-breakpoint-md': bp.md,
        'mantine-breakpoint-lg': bp.lg,
        'mantine-breakpoint-xl': bp.xl,
        'tw-sm': bp.sm,
        'tw-md': bp.md,
        'tw-lg': bp.lg,
        'tw-xl': bp.xl,
        'tw-2xl': bp['2xl'],
      },
    },
  },
};

export default config;
