import type { Metadata } from 'next';
import { CtaBand, CtaButton, Feature, FeatureSpacer, HeroBanner, PageIntro, Pillars } from '@/components/Sections';
import { Testimonials } from './Testimonials';
import pages from '../pages.module.css';
import classes from './providers.module.css';

export const metadata: Metadata = { title: 'For Providers - Openspaceclinic' };

const cards = [
  { title: 'Flexibility', icon: '/images/card4.svg', text: 'Choose a membership option based on your changing needs.' },
  { title: 'Freedom', icon: '/images/card5.svg', text: 'Practice as much and when you please in our comfortable shared space.' },
  { title: 'Fraternity', icon: '/images/card6.svg', text: 'Find support and inspiration from collaborating with like-minded providers.' },
];

const privileges = [
  'Access to referral network',
  'Community events, professional education and development',
  'Professional photoshoot, biography',
  'Practice setup assistance',
  'Peer consultation groups, journal club ',
  'Ability to book private office spaces including conference rooms (fee applicable) ',
];

const membership = ['3-month minimum commitment', 'Streamlined booking process', 'Rooms may be booked up to one month in advance'];

export default function ForProvidersPage() {
  return (
    <>
      <HeroBanner image="/bg/faq.svg" lines={['Practice with us']} />

      <div className="bg-peach">
        <PageIntro
          title="Offer your expertise"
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
            At openspace clinic, we welcome providers in a variety of fields to collaborate with us and share our space. If you’re looking to practice in a warm, inclusive environment, we invite you to explore our flexible membership options.
          </p>
        </PageIntro>
        <hr className={pages.divider90} />
      </div>

      <div className={`bg-peach ${pages.cardsSection}`}>
        <h2 className="t-h2 lh-120">Practicing at openspace</h2>
        <Pillars items={cards} className={classes.my4} />
        <hr className={pages.divider7xl} />
      </div>

      <div className={`bg-peach ${pages.featureBlockPb}`}>
        <Feature image="/images/1.svg" title="Membership privileges">
          <ul className={classes.list}>
            {privileges.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Feature>
        <FeatureSpacer size="sm" />
      </div>

      {/* bg-Mystic relative mx-auto flex items-center justify-center overflow-hidden p-4 md:min-h-[700px] */}
      <div className={`bg-mystic ${classes.join}`}>
        <img src="/bg/bgCircle.svg" alt="Circle background" width={600} height={600} className={classes.circle} />
        <div className={classes.joinInner}>
          <h2 className="t-h2 lh-120" style={{ paddingBlock: 16 }}>
            Membership
          </h2>
          <div className={classes.formCard}>
            <div className={classes.memberList}>
              {membership.map((m) => (
                <p key={m} className={`t-body ${classes.memberItem}`}>
                  {m}
                </p>
              ))}
              <p className={`t-body ${classes.memberItem}`} />
            </div>
            <div className={pages.desktopOnly}>
              <CtaButton variant="outline" contact className={classes.mt2}>
                Learn More
              </CtaButton>
            </div>
          </div>
        </div>
      </div>

      <div className={`bg-peach ${classes.reviews}`}>
        <h2 className="t-h2 lh-120">
          What our members
          <br />
          are saying
        </h2>
        <img src="/bg/speech.svg" alt="Quote icon" width={50} height={50} className={classes.quote} />
        <Testimonials />
      </div>

      <CtaBand
        title="Want to practice with us?"
        text={
          <>
            If you provide any of the services we offer and would like to talk to us about
            <br className={pages.brMd} />
            how openspace can benefit your practice, we’d love to hear from you.
          </>
        }
        button={{ label: 'Learn More' }}
      />
    </>
  );
}
