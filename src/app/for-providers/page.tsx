import type { Metadata } from 'next';
import { membershipPrivileges, membershipTerms, providerPillars } from '@/data/providers';
import { Button, Divider } from '@/components/ui';
import { CtaBand, Feature, FeatureSpacer, HeroBanner, PageIntro, Pillars } from '@/components/sections';
import { Testimonials } from '@/features/providers/Testimonials';

export const metadata: Metadata = { title: 'For Providers - Openspaceclinic' };

export default function ForProvidersPage() {
  return (
    <>
      <HeroBanner image="/bg/faq.svg" lines={['Practice with us']} />

      <div className="bg-peach">
        <PageIntro
          title="Offer your expertise"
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
            At openspace clinic, we welcome providers in a variety of fields to collaborate with us and share our space. If you’re looking to practice in a warm, inclusive environment, we invite you to explore our flexible membership options.
          </p>
        </PageIntro>
        <Divider variant="thin" />
      </div>

      <div className="bg-peach p-4 text-center md:py-16">
        <h2 className="type-h2 leading-[1.2]">Practicing at openspace</h2>
        <Pillars items={providerPillars} className="my-4" />
        <Divider />
      </div>

      <div className="bg-peach p-4 md:pb-16">
        <Feature image="/images/1.svg" title="Membership privileges">
          <ul className="m-0 list-disc pl-[1.25em] text-start">
            {membershipPrivileges.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Feature>
        <FeatureSpacer size="sm" />
      </div>

      {/* Membership card over a decorative circle */}
      <div className="relative flex items-center justify-center overflow-hidden bg-mystic p-4 md:min-h-[700px]">
        <img
          src="/bg/bgCircle.svg"
          alt="Circle background"
          width={600}
          height={600}
          className="absolute top-10 z-0 hidden w-[350px] opacity-90 md:top-38 md:left-[90px] md:block md:w-[400px] lg:left-[270px] xl:top-10 xl:w-[550px]"
        />
        <div className="relative z-10 flex w-full flex-col items-center gap-8 md:w-4/6 xl:w-4/7">
          <h2 className="type-h2 py-4 leading-[1.2]">Membership</h2>
          <div className="w-full rounded-xl bg-mystic p-4 text-center shadow-xl md:p-20">
            <div className="mt-6 flex flex-col gap-3">
              {membershipTerms.map((m) => (
                <p key={m} className="type-body pb-1 text-[#585858]">
                  {m}
                </p>
              ))}
              <p className="type-body pb-1 text-[#585858]" />
            </div>
            <div className="hidden w-full lg:block">
              <Button variant="outline" contact className="mt-2">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center bg-peach px-4 py-16 text-center">
        <h2 className="type-h2 leading-[1.2]">
          What our members
          <br />
          are saying
        </h2>
        <img src="/bg/speech.svg" alt="Quote icon" width={50} height={50} className="my-4" />
        <Testimonials />
      </div>

      <CtaBand
        title="Want to practice with us?"
        text={
          <>
            If you provide any of the services we offer and would like to talk to us about
            <br className="hidden md:block" />
            how openspace can benefit your practice, we’d love to hear from you.
          </>
        }
        button={{ label: 'Learn More' }}
      />
    </>
  );
}
