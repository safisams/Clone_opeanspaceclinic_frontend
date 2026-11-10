import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import { ContactTrigger } from './ContactDrawer';
import { Reveal } from './Reveal';
import classes from './Sections.module.css';

/* ───── Button ───── */
type CtaProps = {
  href?: string;
  /** open the "Get in touch" drawer instead of navigating */
  contact?: boolean;
  variant?: 'filled' | 'outline';
  children: ReactNode;
  className?: string;
};
export function CtaButton({ href, contact, variant = 'filled', children, className = '' }: CtaProps) {
  const cls = `btn btn-${variant} ${className}`;
  if (contact) return <ContactTrigger className={cls}>{children}</ContactTrigger>;
  if (!href) return <button type="button" className={cls}>{children}</button>;
  if (/^(https?:|mailto:)/.test(href)) return <a href={href} className={cls}>{children}</a>;
  return <Link href={href} className={cls}>{children}</Link>;
}

/** Renders ['a', 'b'] as a<br/>b (with the trailing space the original keeps before each break). */
export function Lines({ lines, brClass }: { lines: ReactNode[]; brClass?: string }) {
  return (
    <>
      {lines.map((l, i) => (
        <Fragment key={i}>
          {l}
          {i < lines.length - 1 && (
            <>
              {' '}
              <br className={brClass} />
            </>
          )}
        </Fragment>
      ))}
    </>
  );
}

/* ───── Hero ───── */
export function HeroBanner({ image, lines, text, titleClass = '' }: { image: string; lines: ReactNode[]; text?: string; titleClass?: string }) {
  return (
    <section className={classes.hero}>
      <div className={classes.heroFrame}>
        <div className={classes.heroImage} style={{ backgroundImage: `url("${image}")` }}>
          <div className={classes.heroContent}>
            <h1 className={`t-hero ${titleClass}`}>
              <Lines lines={lines} />
            </h1>
            {text && (
              <>
                <hr className={classes.heroRule} />
                <p className={`t-body ${classes.heroText}`}>{text}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───── Split intro (home "Wellbeing starts here") ───── */
type SplitProps = { title: string[]; paragraphs: ReactNode[] };
export function SplitIntro({ title, paragraphs }: SplitProps) {
  return (
    <div className={classes.split}>
      <h2 className={`t-h2 ${classes.splitTitle}`}>
        <Lines lines={title} brClass={classes.brMd} />
      </h2>
      <div className={classes.splitBody}>
        {paragraphs.map((p, i) => (
          <p key={i} className={`t-body ${classes.splitP} ${classes.splitPNarrow}`}>
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}

/* ───── Page intro: heading block left, paragraphs right (services, find, faq, providers, students) ───── */
type PageIntroProps = {
  title: ReactNode;
  children: ReactNode;
  aside?: ReactNode;
  leftClass?: string;
  /** 'half' = the h2 itself is lg:w-[50%] (services, find) */
  titleWidth?: 'full' | 'half';
  className?: string;
};
export function PageIntro({ title, children, aside, leftClass = '', titleWidth = 'full', className = '' }: PageIntroProps) {
  return (
    <div className={`${classes.intro} ${className}`}>
      <div className={`${classes.introLeft} ${leftClass}`}>
        <h2 className={`t-h2 ${classes.introTitle}`} data-half={titleWidth === 'half' || undefined}>
          {title}
        </h2>
        {aside}
      </div>
      <div className={classes.introBody}>{children}</div>
    </div>
  );
}

/* ───── Feature (image + overlapping text) ───── */
type FeatureProps = {
  image: string;
  title: ReactNode;
  children: ReactNode;
  cta?: { label: string; href?: string; contact?: boolean };
  reverse?: boolean;
  /** last service: cropped photo over a white circle */
  circle?: boolean;
};
export function Feature({ image, title, children, cta, reverse, circle }: FeatureProps) {
  return (
    <div className={classes.feature} data-reverse={reverse || undefined}>
      <Reveal dir={reverse ? 'right' : 'left'} className={classes.featureImage}>
        {circle ? (
          <>
            <img src={image} alt="section image" width={500} height={400} className={classes.circleImg} />
            <div className={classes.circleBg} />
          </>
        ) : (
          <img src={image} alt="section image" width={500} height={400} />
        )}
      </Reveal>
      <Reveal dir={reverse ? 'left' : 'right'} className={classes.featureText}>
        <h2 className={`t-h2 ${classes.featureTitle}`}>{title}</h2>
        <div className={`t-body-feature ${classes.featureCopy}`}>{children}</div>
        {cta && (
          <div style={{ marginTop: 12 }}>
            <CtaButton href={cta.href} contact={cta.contact}>
              {cta.label}
            </CtaButton>
          </div>
        )}
      </Reveal>
    </div>
  );
}

export function FeatureSpacer({ size = 'lg' }: { size?: 'lg' | 'sm' }) {
  return <div className={size === 'lg' ? classes.spacer : classes.spacerSm} />;
}

/* ───── Pillar cards (home concept, providers, students) ───── */
type Pillar = { title: string; icon: string; size?: number; text: string };
export function Pillars({ items, className = '' }: { items: Pillar[]; className?: string }) {
  return (
    <div className={`${classes.pillarsWrap} ${className}`}>
      <div className={classes.pillars}>
        {items.map((p, i) => (
          <Reveal key={p.title} dir="card" delay={i * 150} className={classes.pillar}>
            <div className={classes.pillarIcon}>
              <img src={p.icon} alt={p.title} width={p.size ?? 50} height={p.size ?? 50} style={{ width: p.size ?? 50 }} />
            </div>
            <Reveal dir="up-xs" delay={i * 150 + 200}>
              <h3 className="t-h3">{p.title}</h3>
              <p className={`t-body ${classes.pillarText}`}>{p.text}</p>
            </Reveal>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ───── CTA band ───── */
type BandProps = { title?: string; text: ReactNode; button?: { label: string; href?: string } };
export function CtaBand({ title, text, button = { label: 'Get In Touch' } }: BandProps) {
  return (
    <div className={classes.band}>
      {title && <h2 className="t-h2 lh-120">{title}</h2>}
      <p className="t-body">{text}</p>
      <CtaButton variant="outline" href={button.href} contact={!button.href} className={classes.bandBtn}>
        {button.label}
      </CtaButton>
    </div>
  );
}
