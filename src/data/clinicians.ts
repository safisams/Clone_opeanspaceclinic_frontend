// Clinician profiles (/find listing and /portfolio/[slug] pages).
// Scraped from the live site into raw/clinicians.json.
import { CMS_ASSETS, encodeAssetUrl } from '@/lib/url';
import data from './raw/clinicians.json';

export type Profile = {
  slug: string;
  name: string;
  title: string;
  image: string;
  bio: string; // CMS HTML
  /** What the /find grid shows. Every listed clinician has one. */
  card: { name: string; title: string; image: string } | null;
  categories: string[];
};

/** Filter tabs on /find (e.g. PSYCHOTHERAPY, NUTRITION). */
export const clinicianCategories: string[] = data.categories;

/** Every profile page, including people not listed on /find. */
export const profiles: Profile[] = data.profiles.map((p) => ({
  ...p,
  image: encodeAssetUrl(p.image),
  card: p.card && { ...p.card, image: encodeAssetUrl(p.card.image) },
}));

export type ListedClinician = Profile & { card: NonNullable<Profile['card']> };

/** Clinicians shown on /find, in the site's order. */
export const clinicians = data.order.map((slug) => profiles.find((p) => p.slug === slug)!) as ListedClinician[];

export const findHeroImage = `${CMS_ASSETS}/66e79af5-4260-4448-83af-8b2f71675a4b/Find-a-provider.jpg`;
