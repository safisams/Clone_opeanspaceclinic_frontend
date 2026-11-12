// Site-wide settings: contact details, navigation and social links.

export const site = {
  name: 'Openspaceclinic',
  email: 'info@openspaceclinic.com',
  hours: 'Monday - Friday 6 am to 8 pm EST',
  address: {
    line1: '4115 Sherbrooke St West, Suite 200 &',
    line2: '400 & 420, Westmount, QC, H3Z 1K9',
  },
  transit: { bus: '66, 24, 104, 138', metro: 'Atwater' },
  director: 'Amanda Steinberg, Director',
  developer: { label: 'Devs On Steroids', url: 'https://www.devsonsteroids.com/' },
};

export type NavLink = { label: string; href: string };

/** Header links left of the logo. */
export const primaryNav: NavLink[] = [
  { label: 'Services', href: '/services' },
  { label: 'Find a Clinician', href: '/find' },
  { label: 'For Providers', href: '/for-providers' },
  { label: 'For Students', href: '/for-students' },
  { label: 'Blog', href: '/blog' },
];

/** Header links right of the logo. "Contact Us" is added before these by the header (it opens the contact drawer). */
export const secondaryNav: NavLink[] = [
  { label: 'Provincial/State', href: '/inter-provincial-state-practice' },
  { label: 'Location', href: '/location' },
  { label: 'FAQ', href: '/faq' },
];

export type SocialName = 'X' | 'Facebook' | 'LinkedIn' | 'Instagram';
export type SocialLink = { name: SocialName; href: string };

const facebook = 'https://www.facebook.com/profile.php?id=100028989475377#';
const instagram = 'https://www.instagram.com/openspaceclinic/';
const linkedin = 'https://www.linkedin.com/company/openspaceclinic/';

/** Icons in the dark bar above the header. */
export const topSocials: SocialLink[] = [
  { name: 'Instagram', href: instagram },
  { name: 'Facebook', href: facebook },
  { name: 'LinkedIn', href: linkedin },
];

/** Icons in the footer. */
export const footerSocials: SocialLink[] = [
  { name: 'X', href: 'https://www.x.com/openspaceclinic' },
  { name: 'Facebook', href: facebook },
  { name: 'LinkedIn', href: linkedin },
  { name: 'Instagram', href: instagram },
];
