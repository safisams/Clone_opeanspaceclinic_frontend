# Openspace Clinic — frontend

A clone of [openspaceclinic.com](https://openspaceclinic.com): a Montreal wellness clinic's marketing site with a clinician directory, blog, FAQ and contact form.

**Stack:** Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · Mantine v9 · Tabler icons · TypeScript

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (also type-checks)
npm run lint
```

There's no backend or environment variables. All content is static and lives in `src/data/`. The contact form shows a thank-you message on submit but doesn't send the answers anywhere yet.

---

## Folder structure

```
src/
├── app/                  Routes only. Each page.tsx stacks sections and features.
│   ├── layout.tsx        Fonts, Mantine provider, header, footer, contact drawer
│   ├── globals.css       The ONLY CSS file: Tailwind theme, type scale, base styles
│   ├── page.tsx          /
│   ├── [slug]/           /<post-slug>  blog post (same URLs as the original site)
│   ├── portfolio/[slug]/ /portfolio/<slug>  clinician profile
│   └── …                 one folder per route (services, find, faq, blog, …)
│
├── components/
│   ├── ui/               Small building blocks used everywhere
│   │                     Button, Container, Divider, Lines, ProfilePhoto, Reveal, RichText, SocialIcon
│   ├── sections/         Full-width page sections reused across pages
│   │                     HeroBanner, PageIntro, Feature, Pillars, CtaBand / HelpBand, SimplePage
│   └── layout/           Site chrome: Header, MobileNav, Footer
│
├── features/             Pieces that belong to one feature or page, grouped by feature
│   ├── contact/          ContactDrawer (provider + trigger), ContactForm
│   ├── search/           SearchModal (header search)
│   ├── clinicians/       ClinicianList, ClinicianCard, CategoryTabs, useInfiniteCount (/find)
│   ├── blog/             BlogList (/blog)
│   ├── faq/              FaqAccordion
│   ├── practice/         RegionTabs (/inter-provincial-state-practice)
│   ├── location/         LocationMap
│   ├── providers/        Testimonials (/for-providers)
│   └── home/             Founders, VisitUs, PrivacyOfficer
│
├── data/                 All site content: edit text here, not in components
│   ├── site.ts           Name, email, address, nav links, social links
│   ├── home.ts, services.ts, providers.ts, students.ts, practice.ts
│   ├── clinicians.ts, blog.ts, faqs.ts, legal.ts   typed wrappers around raw/
│   ├── types.ts          Shared content types (Cta, Pillar, …)
│   └── raw/              JSON scraped from the original site (clinicians, blogs, faqs, legal)
│
└── lib/
    ├── cn.ts             cn(): merge class names, resolving Tailwind conflicts
    ├── theme.ts          Mantine theme (colors, breakpoints, font)
    └── url.ts            CMS image base URL + URL encoding helper
```

**Where does something go?**

| You're adding… | Put it in |
| --- | --- |
| A new page | `src/app/<route>/page.tsx`, built from `components/sections` |
| Text or images for a page | `src/data/<page>.ts` |
| A section that appears on 2+ pages | `src/components/sections/` (and export it from `index.ts`) |
| A small generic element (button, badge…) | `src/components/ui/` (and export it from `index.ts`) |
| Something interactive used by one page | `src/features/<feature>/` |

Import shared pieces from the barrels: `import { Button, Reveal } from '@/components/ui'` and `import { HeroBanner, CtaBand } from '@/components/sections'`.

---

## Styling

All styling is **Tailwind classes in the components**. There are no CSS modules. `src/app/globals.css` holds only:

- **Design tokens** (`@theme`). Colors: `primary` `secondary` `tertiary` `grey` `muted` `peach` `mystic` `ivory`, used as `bg-peach`, `text-primary`, `border-mystic`, etc.
  - Fonts: `font-heading` (Poppins) and `font-body` (Lato).
  - Width: `max-w-site` (1500px page container).
- **Type scale:** `type-hero`, `type-h2`, `type-h2-sm`, `type-h3`, `type-body`, `type-body-sm`. These are responsive text presets. They sit in the `components` layer, so any utility overrides them: `type-body text-white`, `type-h2 leading-[1.2]`.
- **`bare-page:` variant:** hides the header and footer on a page whose root has `data-bare-page` (used by the 404).

Breakpoints are Tailwind's defaults (`sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280 · `2xl` 1536). `src/lib/theme.ts` gives Mantine the same ones.

### Tailwind + Mantine

Mantine provides the interactive components: Drawer, Modal, Burger, Accordion, Tabs, Select, TextInput, Checkbox, Menu, Pagination. Its CSS is loaded in its own cascade layer, between Tailwind's reset and Tailwind's utilities:

```css
@layer theme, base, mantine, components, utilities;
```

So style Mantine components by passing Tailwind classes to `className` or `classNames`. They win over Mantine's defaults without `!important`:

```tsx
<TextInput classNames={{ input: 'border-0 border-b border-white/40 bg-transparent text-white' }} />
```

### Conventions

- Use `cn()` from `@/lib/cn` whenever a component accepts a `className`, so callers can override defaults (`cn('mt-2', className)`).
- Use theme colors (`text-primary`) over hex values. One-off colors from the original design stay as arbitrary values (`text-[#585858]`).
- Scroll animations: wrap content in `<Reveal from="left" | "right" | "up" | "card" | "flip" | …>`.
- CMS HTML (blog posts, bios, FAQ answers) goes through `<RichText html={…} />`, which restores heading sizes and list bullets that Tailwind's reset removes.

---

## Content notes

- Clinician, blog, FAQ and legal content was scraped from the live site into `src/data/raw/*.json`. Photos are served from the original CMS bucket (`CMS_ASSETS` in `lib/url.ts`).
- Blog posts with `html: null` are listed on `/blog` but 404 when opened, the same as the original.
- Old `/en/...` URLs redirect to the same page without the prefix (`next.config.ts`).
