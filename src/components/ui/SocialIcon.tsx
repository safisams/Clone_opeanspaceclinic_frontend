import { IconBrandInstagram, IconBrandLinkedinFilled, IconBrandTwitterFilled } from '@tabler/icons-react';
import type { SocialName } from '@/data/site';

/** Facebook "f" cut out of a filled circle (the original's mdi:facebook). Set --fb-cut to the background color. */
function FacebookCircle({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path
        d="M13.4 22v-7.3h2.4l.4-2.8h-2.8v-1.8c0-.8.25-1.4 1.4-1.4h1.5V6.2a19 19 0 0 0-2.2-.1c-2.2 0-3.6 1.3-3.6 3.7v2.1H8.1v2.8h2.4V22z"
        fill="var(--fb-cut, #0e2c2e)"
      />
    </svg>
  );
}

const icons = {
  X: IconBrandTwitterFilled,
  Facebook: FacebookCircle,
  LinkedIn: IconBrandLinkedinFilled,
  Instagram: IconBrandInstagram,
};

export function SocialIcon({ name, size }: { name: SocialName; size: number }) {
  const Icon = icons[name];
  return <Icon size={size} />;
}
