// Blog posts (/blog listing and /[slug] post pages). Scraped into raw/blogs.json.
import { encodeAssetUrl } from '@/lib/url';
import data from './raw/blogs.json';

/** `html` is null for posts the original site lists but has no content for (they 404). */
export type Post = { slug: string; title: string; image: string; category: string; html: string | null };

export const posts: Post[] = data.map((p) => ({ ...p, image: encodeAssetUrl(p.image) }));

/** Posts that have a page. */
export const publishedPosts = posts.filter((p): p is Post & { html: string } => p.html !== null);
