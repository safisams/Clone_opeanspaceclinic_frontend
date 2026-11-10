import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { profiles } from '@/data/site';
import { CtaButton } from '@/components/Sections';
import classes from './portfolio.module.css';

export function generateStaticParams() {
  return profiles.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = profiles.find((x) => x.slug === slug);
  return { title: p ? `${p.name} - Openspaceclinic` : 'Page not found' };
}

export default async function ProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = profiles.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <div className={classes.wrap}>
      <div className={classes.grid}>
        <img src={p.image} alt={p.name} width={5000} height={5000} className={classes.photo} />
        <div className={`bg-mystic ${classes.panel}`}>
          <div className={classes.text}>
            <h2 className="t-h2 lh-120">{p.name}</h2>
            <p className={`t-body ${classes.role}`}>{p.title}</p>
            <div className={classes.bio}>
              <div className="clinician-html" dangerouslySetInnerHTML={{ __html: p.bio }} />
            </div>
          </div>
          <div>
            <CtaButton contact>Get in touch</CtaButton>
          </div>
        </div>
      </div>
    </div>
  );
}
