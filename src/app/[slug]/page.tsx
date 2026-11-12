import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { publishedPosts } from '@/data/blog';
import { Container, RichText } from '@/components/ui';

// Blog posts live at /<slug>, like the original site. Posts without content 404.
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publishedPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = publishedPosts.find((x) => x.slug === slug);
  return { title: p ? `${p.title} - Openspaceclinic` : 'Page not found' };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const p = publishedPosts.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <Container className="flex flex-col gap-4 py-4 md:py-8">
      <div className="relative aspect-square w-full md:w-1/2 lg:w-1/3">
        <img src={p.image} alt="" className="absolute inset-0 size-full rounded-lg" />
      </div>
      <div className="flex flex-col gap-4">
        <div className="inline-flex h-[26px] items-center self-start rounded-sm bg-[rgb(240,245,255)] px-4 text-[12px] font-normal text-primary capitalize">
          {p.category}
        </div>
        <h1 className="font-heading text-xl font-bold text-primary md:text-2xl xl:text-3xl">{p.title}</h1>
        <RichText html={p.html} underlineLinks />
      </div>
    </Container>
  );
}
