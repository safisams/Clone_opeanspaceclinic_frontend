import Link from 'next/link';
import { home } from '@/data/home';
import { Button, ProfilePhoto, Reveal } from '@/components/ui';

/** "Meet our founders": two portrait cards over a decorative circle. */
export function Founders() {
  return (
    <div className="relative mx-auto flex max-w-site flex-col items-center px-4 py-8 md:px-8 md:py-16">
      <Reveal>
        <h2 className="type-h2 leading-[1.2]">Meet our founders</h2>
      </Reveal>
      <div className="flex flex-col items-center justify-center gap-12 pt-12 md:flex-row md:gap-20">
        {home.founders.map((f, i) => (
          <Link key={f.slug} href={`/portfolio/${f.slug}`}>
            <Reveal from="card" delay={i * 150} className="group relative z-10 flex flex-col items-center text-start md:items-start">
              <ProfilePhoto src={f.image} alt={`Founder ${i + 1}`} />
              <div className="mt-4 text-center md:text-start">
                <h3 className="text-xl font-semibold text-primary">{f.name}</h3>
                <p className="text-sm text-gray-500">{f.role}</p>
              </div>
            </Reveal>
          </Link>
        ))}
      </div>
      <div className="h-8" />
      <Reveal from="up-sm" className="relative z-10">
        <Button href="/find">Meet the team</Button>
      </Reveal>
      <img
        src="/bg/bgCircle.svg"
        alt="Background circle"
        width={500}
        height={500}
        className="pointer-events-none absolute bottom-8 left-10 z-0 hidden md:block md:w-[600px] lg:w-[750px]"
      />
    </div>
  );
}
