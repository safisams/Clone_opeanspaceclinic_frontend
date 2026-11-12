import type { Metadata } from 'next';
import { Suspense } from 'react';
import { findHeroImage } from '@/data/clinicians';
import { site } from '@/data/site';
import { Divider } from '@/components/ui';
import { HelpBand, HeroBanner, PageIntro } from '@/components/sections';
import { ClinicianList } from '@/features/clinicians/ClinicianList';

export const metadata: Metadata = { title: 'Find a Clinician - Openspaceclinic' };

export default function FindPage() {
  return (
    <>
      <HeroBanner image={findHeroImage} lines={['Find the', 'right clinician']} />
      <div className="bg-peach">
        <PageIntro
          titleWidth="half"
          leftClassName="xl:w-full"
          className="py-4 md:py-16"
          title={
            <>
              Choose the care you <br className="hidden lg:block" /> need
            </>
          }
        >
          <p className="type-body">
            Our community of clinicians have the tools and expertise needed to help you improve your wellbeing, whether mental or physical. Ready to find the care you need? Get started by meeting our providers below.
          </p>
          <p className="type-body">
            If you’re unsure about where to start, feel free to reach us at {site.email} for tailored advice. We’ll be happy to guide you.
          </p>
        </PageIntro>
        <Divider className="max-w-[1220px]" />
      </div>
      {/* ClinicianList reads ?q= and ?category= from the URL, which needs a Suspense boundary */}
      <Suspense>
        <ClinicianList />
      </Suspense>
      <HelpBand buttonLabel="Get Started" />
    </>
  );
}
