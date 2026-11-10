import type { Metadata } from 'next';
import { site } from '@/data/site';
import { CtaBand, HeroBanner } from '@/components/Sections';
import { RegionTabs } from './RegionTabs';
import pages from '../pages.module.css';
import classes from './practice.module.css';

export const metadata: Metadata = { title: 'Inter-Provincial/State Practice - Openspaceclinic' };

export default function Page() {
  return (
    <>
      <HeroBanner image="/bg/service.svg" lines={['Inter- Provincial /State Practice']} titleClass={classes.heroTitle} />

      <div className="bg-ivory">
        <div className={classes.grid}>
          <div className={classes.left}>
            <h2 className={`t-h2 lh-120 ${classes.center}`}>Our clinic is located in Montreal, Quebec, Canada.</h2>
            <p className={`t-body ${classes.center}`}>We offer services in Canada as well as in Florida, USA. Services offered: In-person / online (telemedicine).</p>
          </div>
          <div>
            <RegionTabs />
          </div>
        </div>
      </div>

      <CtaBand
        title="Need help getting started?"
        text={
          <>
            We’ll be happy to guide you. Take the first step by contacting us at
            <br className={pages.brMd} />
            {site.email}.
          </>
        }
      />
    </>
  );
}
