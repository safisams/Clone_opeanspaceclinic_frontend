import type { Metadata } from 'next';
import { site } from '@/data/site';
import { CtaBand } from '@/components/Sections';
import { LocationMap } from './LocationMap';
import classes from './location.module.css';

export const metadata: Metadata = { title: 'Find our Location -Openspaceclinic' };

export default function LocationPage() {
  return (
    <>
      <LocationMap />

      {/* bg-Ivory px-4 py-8 */}
      <div className="bg-ivory" style={{ padding: '32px 16px' }}>
        <div className={classes.grid}>
          <div>
            <p className={`t-body ${classes.black} ${classes.center}`}>Contact Info</p>
            <h2 className={`t-h2 lh-120 ${classes.center} ${classes.half}`}>We are always happy to assist you</h2>
          </div>
          <div className={classes.contactCol}>
            <div className={classes.contactItem}>
              <p className={`t-body ${classes.black} ${classes.center}`} style={{ fontWeight: 700 }}>
                Email Address
              </p>
              <h2 className={`${classes.email} ${classes.center}`}>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </h2>
              <p className={`t-body ${classes.black} ${classes.center}`}>
                Monday - Friday 8 am to 8pm EST <br />
                Saturday 8am-6pm EST, Sunday 11am-4pm EST
              </p>
            </div>
          </div>
        </div>
      </div>

      <CtaBand
        title="Need help getting started?"
        text={
          <>
            We’ll be happy to guide you. Take the first step by contacting us at
            <br />
            {site.email}.
          </>
        }
        button={{ label: 'Get in touch' }}
      />
    </>
  );
}
