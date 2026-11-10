// Central content + config for the site. All copy mirrors the rendered openspaceclinic.com/en.
import clinicianData from './clinicians.json';
import blogData from './blogs.json';
import faqData from './faqs.json';

export const site = {
  name: 'Openspaceclinic',
  email: 'info@openspaceclinic.com',
  portalUrl: 'https://portal.openspaceclinic.com/',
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

// Left of the logo
export const primaryNav: NavLink[] = [
  { label: 'Services', href: '/services' },
  { label: 'Find a Clinician', href: '/find' },
  { label: 'For Providers', href: '/for-providers' },
  { label: 'For Students', href: '/for-students' },
  { label: 'Blog', href: '/blog' },
];

// Right of the logo. "Contact Us" comes first and opens the contact drawer (rendered in Header).
export const secondaryNav: NavLink[] = [
  { label: 'Provincial/State', href: '/inter-provincial-state-practice' },
  { label: 'Location', href: '/location' },
  { label: 'FAQ', href: '/faq' },
];

const fb = 'https://www.facebook.com/profile.php?id=100028989475377#';
const ig = 'https://www.instagram.com/openspaceclinic/';
const li = 'https://www.linkedin.com/company/openspaceclinic/';

export const topSocials = [
  { name: 'Instagram', href: ig, icon: 'instagram' },
  { name: 'Facebook', href: fb, icon: 'facebook' },
  { name: 'LinkedIn', href: li, icon: 'linkedin' },
] as const;

export const footerSocials = [
  { name: 'X', href: 'https://www.x.com/openspaceclinic', icon: '/social/footer/x.svg' },
  { name: 'Facebook', href: fb, icon: '/social/footer/fb.svg' },
  { name: 'LinkedIn', href: li, icon: '/social/footer/linkedIn.svg' },
  { name: 'Instagram', href: ig, icon: '/social/footer/insta.svg' },
];

export const home = {
  hero: {
    image: '/bg/homeHero.jpg',
    lines: ['Discover', 'Our', 'Openspace'],
    text: 'Openspace is a community of wellness professionals and counsellors empowered with tools to offer the best care.',
  },
  wellbeing: {
    title: ['Wellbeing starts', 'here'],
    paragraphs: [
      'Truly a next-generation wellness centre, openspace clinic offers a complete, integrated, and accessible approach to therapy for all. Open the doors to greater wellbeing, healthier relationships, and a more holistic lifestyle through our range of clinical services.',
      'Conveniently located in Westmount, our clinic is home to therapists and wellness professionals who offer the knowledge, expertise, and care you need in a comfortable, welcoming space.',
      'Connecting with the right therapist shouldn’t be challenging. We’re all for proper care without complication. Welcome to openspace.',
    ],
  },
  chooseCare: {
    image: '/images/1.png',
    title: ['Choose the care', 'you need'],
    text: 'Whether you’re caring for your mind or your body, it’s important to connect with the right therapist or wellness professional for your unique needs. From psychotherapy, to nutrition, to acupuncture and beyond, we make it easy to find the right match.',
    cta: { label: 'Find a clinician', href: '/find' },
  },
  practice: {
    image: '/images/2.png',
    title: 'Practice with us',
    text: 'As a provider, having the right space in which to offer your services gives you the ability to offer even better care. Want to work alongside likeminded individuals? See how collaborating with openspace can elevate your practice.',
    cta: { label: 'Learn More' },
  },
  concept: ['The openspace', 'concept'],
  pillars: [
    { title: 'Care', icon: '/images/care1.png', size: 80, text: 'Access the individual care you need,  or provide the care you specialize in.' },
    { title: 'Clarity', icon: '/images/care2.png', size: 60, text: 'Easy to find, easy to provide. We keep  every step of the process simple.' },
    { title: 'Community', icon: '/images/care1.png', size: 80, text: 'Find comfort in a community of experts offering a range of clinical services.' },
  ],
};

export const founders = [
  { slug: 'mara', name: 'Mara Riff, PhD', role: 'Co-Founder', image: '/images/founder1.png' },
  { slug: 'amanda', name: 'Amanda Steinberg, P.Dt', role: 'Co-Founder', image: '/images/founder2.png' },
];

const R2 = 'https://pub-27d042c88a3340cd81208deccdf9c0f4.r2.dev/tenants/00000000-0000-0000-0000-000000000000/folders';

export type Service = { title: string; image: string; text: string; cta: { label: string; href?: string; contact?: boolean }; circle?: boolean };
const services_: Service[] = [
  { title: 'Psychotherapy', image: `${R2}/70aa3dfc-a0a4-4491-9af3-d954d1de86ab/Clinical Social Workers.png`, text: 'Benefit from therapy provided by psychologists, mental health workers, or clinical social workers.', cta: { label: 'Find a clinician', href: '/find?category=PSYCHOTHERAPY' } },
  { title: 'Nutrition', image: `${R2}/70aa3dfc-a0a4-4491-9af3-d954d1de86ab/Container (2).png`, text: 'Improve health conditions and overall quality of life through personalized nutritional guidance.', cta: { label: 'Find a clinician', href: '/find?category=NUTRITION' } },
  { title: 'Counselling', image: `${R2}/70aa3dfc-a0a4-4491-9af3-d954d1de86ab/Counselling.png`, text: 'Seek guidance for a range of issues, whether individually or with loved ones.', cta: { label: 'Find a clinician', href: '/find?category=COUNSELLING' } },
  { title: 'Adjunct Treatments', image: `${R2}/70aa3dfc-a0a4-4491-9af3-d954d1de86ab/Adjunctive Therapy.png`, text: 'Improve health and happiness through acupuncture, equine therapy, osteopathy and more.', cta: { label: 'Find a clinician', href: '/find?category=ADJUNCT THERAPY' } },
  { title: 'Corporate Wellness', image: `${R2}/70aa3dfc-a0a4-4491-9af3-d954d1de86ab/Psychology Therapy Near Me.png`, text: 'Empowering companies to establish a culture that promotes health and wellness.', cta: { label: 'Learn More', contact: true } },
  { title: 'Career/Vocational Testing', image: `${R2}/70aa3dfc-a0a4-4491-9af3-d954d1de86ab/Vocational Testing.png`, text: 'Discover potential career paths by exploring your career interests and better understanding your way of approaching the world.', cta: { label: 'Find a clinician', href: '/find?category=VOCATIONAL TESTING' } },
  { title: 'Neuropsychological/Psychoeducational/Psychological Assessments', image: '/services/hgjhghj.jpg', circle: true, text: 'Gain a better understanding of your cognitive strengths and weaknesses, and improve every day functioning.', cta: { label: 'Find a clinician', href: '/find?category=NEUROPSYCHOLOGICAL ASSESSMENTS' } },
];

export const services = services_.map((s) => ({ ...s, image: encodeURI(s.image) }));

export const findHeroImage = `${R2}/66e79af5-4260-4448-83af-8b2f71675a4b/Find-a-provider.jpg`;

/** Scraped from the rendered /en/faq (answers are CMS HTML). */
export const faqs: { q: string; a: string }[] = faqData;

/* ───── Clinicians (scraped from the live /en/find listing + each /en/portfolio page) ───── */
export type Profile = {
  slug: string;
  name: string;
  title: string;
  image: string;
  bio: string;
  card: { name: string; title: string; image: string } | null;
  categories: string[];
};
export const clinicianCategories: string[] = clinicianData.categories;
// encodeURI: CMS file names contain spaces and odd unicode (e.g. U+202F), which break preload headers
const enc = (u: string) => (/%[0-9A-F]{2}/i.test(u) ? u : encodeURI(u));
export const profiles: Profile[] = clinicianData.profiles.map((p) => ({
  ...p,
  image: enc(p.image),
  card: p.card && { ...p.card, image: enc(p.card.image) },
}));
/** Clinicians in the order the Find page lists them. */
export const clinicians = clinicianData.order.map((slug) => profiles.find((p) => p.slug === slug)!);

/* ───── Blog ───── */
export type Post = { slug: string; title: string; image: string; category: string; html: string | null };
export const posts: Post[] = blogData.map((p) => ({ ...p, image: enc(p.image) }));

/* ───── Inter-provincial / state practice ───── */
export const practiceRegions = {
  Canada: [
    { region: 'Quebec', people: [] as { name: string; slug: string }[] },
    { region: 'British Columbia', people: [{ name: 'Erika Nolan', slug: 'erika-nolan-phd-she-her-2' }] },
    { region: 'Ontario', people: [{ name: 'Amanda Steinberg', slug: 'amanda' }, { name: 'Erika Nolan', slug: 'erika-nolan-phd-she-her-2' }] },
  ],
  USA: [
    { region: 'Florida', people: [{ name: 'Mara Riff', slug: 'mara' }, { name: 'Maude Guilmette', slug: 'maude' }] },
    { region: 'New York', people: [{ name: 'Mara Riff', slug: 'mara' }] },
  ],
};
