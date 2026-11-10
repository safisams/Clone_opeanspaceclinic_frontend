import type { Metadata } from 'next';
import { site } from '@/data/site';
import { CtaBand, CtaButton, Feature, FeatureSpacer, HeroBanner, PageIntro, Pillars } from '@/components/Sections';
import pages from '../pages.module.css';
import classes from './students.module.css';

export const metadata: Metadata = { title: 'For Students - Openspaceclinic' };

const row1 = [
  {
    title: 'Supportive & Mentorship-Focused Culture',
    icon: '/images/icon6.svg',
    text: 'Enjoy ongoing guidance, thoughtful feedback, and a collegial team atmosphere dedicated to your professional growth.',
  },
  {
    title: 'Learn from Diverse Experts',
    icon: '/images/icon4.svg',
    text: 'Our multidisciplinary team (psychologists, neuropsychologists, family therapists, social workers and counsellors) offers rich perspectives and collaborative care approaches.',
  },
];
const row2 = [
  {
    title: 'Our Structured Training Program',
    icon: '/images/icon5.svg',
    text: 'Fosters interdisciplinary learning with students from diverse programs; offers individual, group, and peer supervision, and includes training in the business of private practice, along with opportunities for community engagement.',
  },
  {
    title: 'Broad Clinical Experience',
    icon: '/images/icon8.svg',
    text: 'Work with clients of all ages and backgrounds on issues including anxiety, depression, trauma, OCD, eating disorders, and more. Gain hands-on experience in individual, couples, family and group therapy.',
  },
];

const documents = ['Curriculum vitae (CV)', 'Cover letter', 'Academic transcript', 'Two letters of recommendation'];

export default function ForStudentsPage() {
  return (
    <>
      <HeroBanner image="/bg/service.svg" lines={['Clinical training for graduate students']} titleClass={classes.heroTitle} />

      <div className="bg-peach">
        <PageIntro
          title={
            <>
              Benefits of training at <br /> openspace
            </>
          }
          leftClass={pages.stackLeft}
          className={pages.pt16}
          aside={
            <div className={pages.desktopOnly}>
              <CtaButton variant="outline" contact className={classes.mt2}>
                Get in touch
              </CtaButton>
            </div>
          }
        >
          <p className="t-body">
            Are you a graduate student looking for meaningful clinical training in a collaborative and supportive environment or a social worker working towards your psychotherapy permit? <br /> <br />
            We offer practicum and internship positions to help you build strong clinical skills, gain diverse experience, and develop confidently as a mental health professional. We also offer opportunities for supervised practice for doctoral students as well as licensed clinicians working towards the OPQ psychotherapy permit.
          </p>
        </PageIntro>
        <hr className={pages.divider90} />
      </div>

      <div className={`bg-peach ${pages.cardsSection}`}>
        <h2 className="t-h2 lh-120">Clinical Training Opportunities</h2>
        <div className={classes.mt8}>
          <Pillars items={row1} />
        </div>
        <div className={classes.mt8}>
          <Pillars items={row2} />
        </div>
        <hr className={pages.divider7xl} />
      </div>

      <div className={`bg-peach ${pages.featureBlockPb}`}>
        <Feature image="/services/service6.svg" title="Ready to Apply?" reverse>
          <p className="t-body">
            We are now accepting applications for the 2026–2027 academic year. Send the following to :{' '}
            <a href={`mailto:${site.email}`} className={classes.email}>
              {site.email}
            </a>
          </p>
          <ul className={classes.docs}>
            {documents.map((d) => (
              <li key={d}>
                <span className={classes.bullet}>•</span>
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
