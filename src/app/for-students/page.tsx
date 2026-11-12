import type { Metadata } from 'next';
import { site } from '@/data/site';
import { applicationDocuments, trainingPillars } from '@/data/students';
import { Button, Divider } from '@/components/ui';
import { CtaBand, Feature, FeatureSpacer, HeroBanner, PageIntro, Pillars } from '@/components/sections';

export const metadata: Metadata = { title: 'For Students - Openspaceclinic' };

export default function ForStudentsPage() {
  return (
    <>
      <HeroBanner image="/bg/service.svg" lines={['Clinical training for graduate students']} titleClassName="lg:w-[60%]" />

      <div className="bg-peach">
        <PageIntro
          title={
            <>
              Benefits of training at <br /> openspace
            </>
          }
          leftClassName="flex flex-col justify-center gap-5 lg:items-start"
          className="pt-16 pb-8 lg:pb-16"
          aside={
            <div className="hidden w-full lg:block">
              <Button variant="outline" contact className="mt-2">
                Get in touch
              </Button>
            </div>
          }
        >
          <p className="type-body">
            Are you a graduate student looking for meaningful clinical training in a collaborative and supportive environment or a social worker working towards your psychotherapy permit? <br /> <br />
            We offer practicum and internship positions to help you build strong clinical skills, gain diverse experience, and develop confidently as a mental health professional. We also offer opportunities for supervised practice for doctoral students as well as licensed clinicians working towards the OPQ psychotherapy permit.
          </p>
        </PageIntro>
        <Divider variant="thin" />
      </div>

      <div className="bg-peach p-4 text-center md:py-16">
        <h2 className="type-h2 leading-[1.2]">Clinical Training Opportunities</h2>
        {trainingPillars.map((row) => (
          <div key={row[0].title} className="mt-8">
            <Pillars items={row} />
          </div>
        ))}
        <Divider />
      </div>

      <div className="bg-peach p-4 md:pb-16">
        <Feature image="/services/service6.svg" title="Ready to Apply?" reverse>
          <p className="type-body">
            We are now accepting applications for the 2026–2027 academic year. Send the following to :{' '}
            <a href={`mailto:${site.email}`} className="font-bold text-blue-500 underline">
              {site.email}
            </a>
          </p>
          <ul className="mt-8 flex flex-col text-start">
            {applicationDocuments.map((d) => (
              <li key={d} className="flex items-center gap-3 pb-1 text-[#585858]">
                <span className="text-3xl">•</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </Feature>
        <FeatureSpacer size="sm" />
      </div>

      <CtaBand
        title="Join us"
        text={
          <>
            Join openspace and take the next step in your clinical journey in a nurturing, dynamic setting!
            <br /> We look forward to hearing from you.
          </>
        }
        button={{ label: 'Get in touch' }}
      />
    </>
  );
}
