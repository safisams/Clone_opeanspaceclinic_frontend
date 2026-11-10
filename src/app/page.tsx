import Link from 'next/link';
import { IconCircleHalf2 } from '@tabler/icons-react';
import { founders, home, site } from '@/data/site';
import { Reveal } from '@/components/Reveal';
import { CtaButton, Feature, FeatureSpacer, HeroBanner, Lines, Pillars, SplitIntro } from '@/components/Sections';
import classes from './Home.module.css';

export default function HomePage() {
  const { hero, wellbeing, chooseCare, practice, pillars, concept } = home;

  return (
    <>
      <HeroBanner image={hero.image} lines={hero.lines} text={hero.text} />

      <div className={`bg-peach ${classes.wellbeing}`}>
        <SplitIntro title={wellbeing.title} paragraphs={wellbeing.paragraphs} />
        <hr className={classes.divider} />
        <FeatureSpacer />
        <Feature image={chooseCare.image} title={<Lines lines={chooseCare.title} />} cta={chooseCare.cta}>
          {chooseCare.text}
        </Feature>
        <FeatureSpacer />
        <Feature image={practice.image} title={practice.title} cta={{ ...practice.cta, contact: true }} reverse>
          {practice.text}
        </Feature>
        <FeatureSpacer size="sm" />
      </div>

      <div className={`bg-mystic ${classes.mystic}`}>
        <div style={{ height: 32 }} />
        <h2 className={`t-h2 lh-120 ${classes.conceptTitle}`}>
          <Lines lines={concept} />
        </h2>
        <Pillars items={pillars} />

        <div className={classes.founders}>
          <Reveal>
            <h2 className="t-h2 lh-120">Meet our founders</h2>
          </Reveal>
          <div className={classes.founderRow}>
            {founders.map((f, i) => (
              <Link key={f.slug} href={`/portfolio/${f.slug}`}>
                <Reveal dir="card" delay={i * 150} className={classes.founder}>
                  <div className={classes.founderPhoto}>
                    <img src={f.image} alt={`Founder ${i + 1}`} width={350} height={350} />
                    <div className={classes.founderOverlay}>
                      <span>See profile</span>
                    </div>
                  </div>
                  <div className={classes.founderMeta}>
                    <h3 className={classes.founderName}>{f.name}</h3>
                    <p className={classes.founderRole}>{f.role}</p>
                  </div>
                </Reveal>
              </Link>
            ))}
          </div>
          <div className={classes.h8} />
          <Reveal dir="up-sm" style={{ position: 'relative', zIndex: 10 }}>
            <CtaButton href="/find">Meet the team</CtaButton>
          </Reveal>
          <img src="/bg/bgCircle.svg" alt="Background circle" width={500} height={500} className={classes.bgCircle} />
        </div>
      </div>

      <div className={`bg-peach ${classes.visit}`}>
        <div className={classes.visitItem}>
          <img src="/locationIcon.svg" alt="Visit us" width={24} height={24} className={classes.visitIcon} />
          <h2 className={`t-h2-sm ${classes.visitTitle}`}>Visit us</h2>
          <p className={`t-body ${classes.visitText}`}>
            {' '}
            {site.address.line1} <br /> {site.address.line2}
          </p>
        </div>
        <div className={classes.visitItem}>
          <img src="/stmPathIcon.svg" alt="By STM" width={24} height={24} className={classes.visitIcon} />
          <h2 className={`t-h2-sm ${classes.visitTitle}`}>By STM</h2>
          <p className={`t-body ${classes.visitText}`}>
            {' '}
            Bus: {site.transit.bus} <br /> Metro: {site.transit.metro}
          </p>
        </div>
        <div className={classes.visitItem}>
          <img src="/contactMailIcon.svg" alt="Contact us" width={24} height={24} className={classes.visitIcon} />
          <h2 className={`t-h2-sm ${classes.visitTitle}`}>Contact us</h2>
          <p className={`t-body ${classes.visitText}`}>
            {' '}
            <a href={`mailto:${site.email}`} target="_blank">
              {site.email}
            </a>
          </p>
        </div>
      </div>

      <div className={classes.director}>
        <IconCircleHalf2 size={18} color="var(--color-primary)" />
        <h2 className="t-h2-sm">
          {site.director} <br /> openspaceclinic
        </h2>
        <p className={`t-body ${classes.visitText} ${classes.directorText}`}>
          <a href={`mailto:${site.email}`} target="_blank">
            {site.email}
          </a>
        </p>
        <p className={`t-body ${classes.directorNote}`}>Person responsible for the protection of personal information</p>
      </div>
    </>
  );
}
