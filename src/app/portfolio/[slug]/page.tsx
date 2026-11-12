import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { profiles } from '@/data/clinicians';
import { Button, RichText } from '@/components/ui';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return profiles.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = profiles.find((x) => x.slug === slug);
  return { title: p ? `${p.name} - Openspaceclinic` : 'Page not found' };
}

/** Clinician profile: photo on the left, name / title / bio on the right (stacked below xl). */
export default async function ProfilePage({ params }: Props) {
  const { slug } = await params;
  const p = profiles.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <div className="mx-auto my-4">
      <div className="grid grid-cols-1 lg:overflow-hidden xl:h-200 xl:grid-cols-2">
        <img src={p.image} alt={p.name} width={5000} height={5000} className="w-full object-cover xl:h-full" />
        <div className="flex flex-col justify-start gap-4 bg-mystic px-6 py-10 sm:px-10 md:py-16 lg:min-h-screen">
          <div className="max-w-[700px]">
            <h2 className="type-h2 leading-[1.2]">{p.name}</h2>
            <p className="type-body text-[#307377]">{p.title}</p>
            <RichText html={p.bio} underlineLinks className="mt-4" />
          </div>
          <div>
            <Button contact>Get in touch</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
