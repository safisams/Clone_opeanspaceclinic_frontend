import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { posts } from '@/data/site';
import classes from './post.module.css';

// Blog posts live at /<slug>. Posts without content 404 (same as the original site).
const published = posts.filter((p) => p.html);

export function generateStaticParams() {
  return published.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = published.find((x) => x.slug === slug);
  return { title: p ? `${p.title} - Openspaceclinic` : 'Page not found' };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = published.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <div className={classes.wrap}>
      <div className={classes.imageBox}>
        <img src={p.image} alt="" className={classes.image} />
      </div>
      <div className={classes.content}>
        <div className={classes.badge}>{p.category}</div>
        <h1 className={classes.title}>{p.title}</h1>
        <div className="blog-html" dangerouslySetInnerHTML={{ __html: p.html! }} />
      </div>
    </div>
  );
}
