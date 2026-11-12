import { IconCircleHalf2 } from '@tabler/icons-react';
import { site } from '@/data/site';
import { cn } from '@/lib/cn';

const textClass =
  'type-body max-w-3xs text-center md:max-w-sm lg:max-w-2xs [&_a]:text-primary [&_a]:transition-colors [&_a]:duration-300 [&_a:hover]:text-muted';

const mailLink = (
  <a href={`mailto:${site.email}`} target="_blank">
    {site.email}
  </a>
);

const items = [
  { icon: '/locationIcon.svg', title: 'Visit us', body: <>{site.address.line1} <br /> {site.address.line2}</> },
  { icon: '/stmPathIcon.svg', title: 'By STM', body: <>Bus: {site.transit.bus} <br /> Metro: {site.transit.metro}</> },
  { icon: '/contactMailIcon.svg', title: 'Contact us', body: mailLink },
];

/** Address, transit and email in three columns on a peach band. */
export function VisitUs() {
  return (
    <div className="relative flex flex-col items-center justify-center gap-16 overflow-hidden bg-peach px-4 py-16 md:min-h-[360px] md:flex-row md:py-0">
      {items.map((item) => (
        <div key={item.title} className="flex h-full min-w-[200px] flex-col items-center justify-start gap-2 space-y-3">
          <img src={item.icon} alt={item.title} width={24} height={24} className="size-12 text-primary" />
          <h2 className="type-h2-sm w-full text-center">{item.title}</h2>
          <p className={cn(textClass, 'min-h-12')}> {item.body}</p>
        </div>
      ))}
    </div>
  );
}

/** Name and email of the person responsible for personal information (Québec Law 25). */
export function PrivacyOfficer() {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-4 py-16 text-center">
      <IconCircleHalf2 size={18} color="var(--color-primary)" />
      <h2 className="type-h2-sm">
        {site.director} <br /> openspaceclinic
      </h2>
      <p className={cn(textClass, 'mx-auto')}>{mailLink}</p>
      <p className="type-body mx-auto max-w-2xs text-center">Person responsible for the protection of personal information</p>
    </div>
  );
}
