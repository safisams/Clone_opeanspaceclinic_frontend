import type { Metadata } from 'next';
import { Suspense } from 'react';
import { findHeroImage, site } from '@/data/site';
import { CtaBand, HeroBanner, PageIntro } from '@/components/Sections';
import { ClinicianList } from './ClinicianList';
import classes from '../pages.module.css';

export const metadata: Metadata = { title: 'Find a Clinician - Openspaceclinic' };

export default function FindPage() {
  return (
    <>
      <HeroBanner image={findHeroImage} lines={['Find the', 'right clinician']} />
      <div className="bg-peach">
        <PageIntro
          titleWidth="half"
          leftClass={classes.findLeft}
          className={classes.py4_16}
          title={
            <>
              Choose the care you <br className={classes.brLg} /> need
            </>
          }
        >
          <p className="t-body">
            Our community of clinicians have the tools and expertise needed to help you improve your wellbeing, whether mental or physical. Ready to find the care you need? Get started by meeting our providers below.
          </p>
          <p className="t-body">
            If you’re unsure about where to start, feel free to reach us at {site.email} for tailored advice. We’ll be happy to guide you.
          </p>
        </PageIntro>
        <hr className={classes.divider1220} />
      </div>
      <Suspense>
        <ClinicianList />
      </Suspense>
      <CtaBand
        title="Need help getting started?"
        text={
          <>
            We’ll be happy to guide you. Take the first step by contacting us at
            <br className={classes.brMd} />
            {site.email}.
          </>
        }
        button={{ label: 'Get Started' }}
      />
    </>
  );
}
