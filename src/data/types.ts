// Shapes shared by several pages' content.

/** A call-to-action: links to `href`, or opens the contact drawer when `contact` is set. */
export type Cta = { label: string; href?: string; contact?: boolean };

/** An icon card (home concept, providers, students). */
export type Pillar = { title: string; icon: string; iconSize?: number; text: string };

/** An image with overlapping text and an optional button. */
export type FeatureContent = { title: string; image: string; text: string; cta?: Cta };
