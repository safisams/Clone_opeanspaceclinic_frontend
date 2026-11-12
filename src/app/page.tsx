import { home } from '@/data/home';
import { Lines } from '@/components/ui';
import { Feature, FeatureSpacer, HeroBanner, PageIntro, Pillars } from '@/components/sections';
import { Founders } from '@/features/home/Founders';
import { PrivacyOfficer, VisitUs } from '@/features/home/VisitUs';

export default function HomePage() {
  const { hero, wellbeing, chooseCare, practice } = home;

  return (
    <>
      <HeroBanner image={hero.image} lines={hero.lines} text={hero.text} />

      <div className="bg-peach py-8 md:py-16">
        <PageIntro title={<Lines lines={wellbeing.title} brClassName="hidden md:block" />} className="py-8">
          {wellbeing.paragraphs.map((p) => (
            <p key={p} className="type-body mx-auto max-w-lg lg:max-w-sm xl:max-w-md 2xl:max-w-lg">
              {p}
            </p>
          ))}
        </PageIntro>
        <hr className="mx-auto my-12 max-w-site border-0 border-t border-primary/30" />
        <FeatureSpacer />
        <Feature image={chooseCare.image} title={<Lines lines={chooseCare.title} />} cta={chooseCare.cta}>
          {chooseCare.text}
        </Feature>
        <FeatureSpacer />
        <Feature image={practice.image} title={practice.title} cta={practice.cta} reverse>
          {practice.text}
        </Feature>
        <FeatureSpacer size="sm" />
      </div>

      <div className="bg-mystic p-4 md:p-8">
        <div className="h-8" />
        <h2 className="type-h2 pt-10 text-center leading-[1.2]">
          <Lines lines={home.conceptTitle} />
        </h2>
        <Pillars items={home.pillars} />
        <Founders />
      </div>

      <VisitUs />
      <PrivacyOfficer />
    </>
  );
}
