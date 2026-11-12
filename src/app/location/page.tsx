import type { Metadata } from 'next';
import { site } from '@/data/site';
import { HelpBand } from '@/components/sections';
import { LocationMap } from '@/features/location/LocationMap';

export const metadata: Metadata = { title: 'Find our Location -Openspaceclinic' };

const center = 'text-center lg:text-start';

export default function LocationPage() {
  return (
    <>
      <LocationMap />

      <div className="bg-ivory px-4 py-8">
        <div className="mx-auto grid max-w-site grid-cols-1 gap-4 p-4 lg:grid-cols-2 lg:p-8">
          <div>
            <p className={`type-body text-black ${center}`}>Contact Info</p>
            <h2 className={`type-h2 leading-[1.2] lg:w-1/2 ${center}`}>We are always happy to assist you</h2>
          </div>
          <div className="flex flex-col items-center justify-center gap-8 lg:flex-row lg:items-start">
            <div className="flex flex-col gap-2 lg:gap-4">
              <p className={`type-body font-bold text-black ${center}`}>Email Address</p>
              <h2 className={`w-full font-heading text-lg font-semibold break-words text-black md:text-3xl lg:text-xl xl:text-2xl ${center}`}>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </h2>
              <p className={`type-body text-black ${center}`}>
                Monday - Friday 8 am to 8pm EST <br />
                Saturday 8am-6pm EST, Sunday 11am-4pm EST
              </p>
            </div>
          </div>
        </div>
      </div>

      <HelpBand buttonLabel="Get in touch" breakOnMobile />
    </>
  );
}
