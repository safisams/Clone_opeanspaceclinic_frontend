import type { Metadata } from 'next';
import { HelpBand, HeroBanner } from '@/components/sections';
import { RegionTabs } from '@/features/practice/RegionTabs';

export const metadata: Metadata = { title: 'Inter-Provincial/State Practice - Openspaceclinic' };

export default function PracticePage() {
  return (
    <>
      <HeroBanner image="/bg/service.svg" lines={['Inter- Provincial /State Practice']} titleClassName="lg:w-[60%]" />

      <div className="bg-ivory">
        <div className="mx-auto grid max-w-site grid-cols-1 items-start px-4 pb-8 md:px-8 md:pb-16 lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col gap-4 py-4 lg:w-[80%] lg:py-14">
            <h2 className="type-h2 text-center leading-[1.2] lg:text-start">Our clinic is located in Montreal, Quebec, Canada.</h2>
            <p className="type-body text-center lg:text-start">
              We offer services in Canada as well as in Florida, USA. Services offered: In-person / online (telemedicine).
            </p>
          </div>
          <div>
            <RegionTabs />
          </div>
        </div>
      </div>

      <HelpBand />
    </>
  );
}
