// Content for /services.
import { CMS_ASSETS } from '@/lib/url';
import type { FeatureContent } from './types';

/** `circle`: the last service shows a cropped photo over a white circle. */
export type Service = FeatureContent & { circle?: boolean };

const img = (file: string) => encodeURI(`${CMS_ASSETS}/70aa3dfc-a0a4-4491-9af3-d954d1de86ab/${file}`);
const findCta = { label: 'Find a clinician', href: '/find' };

export const services: Service[] = [
  { title: 'Psychotherapy', image: img('Clinical Social Workers.png'), text: 'Benefit from therapy provided by psychologists, mental health workers, or clinical social workers.', cta: findCta },
  { title: 'Nutrition', image: img('Container (2).png'), text: 'Improve health conditions and overall quality of life through personalized nutritional guidance.', cta: findCta },
  { title: 'Counselling', image: img('Counselling.png'), text: 'Seek guidance for a range of issues, whether individually or with loved ones.', cta: findCta },
  { title: 'Adjunct Treatments', image: img('Adjunctive Therapy.png'), text: 'Improve health and happiness through acupuncture, equine therapy, osteopathy and more.', cta: findCta },
  { title: 'Corporate Wellness', image: img('Psychology Therapy Near Me.png'), text: 'Empowering companies to establish a culture that promotes health and wellness.', cta: { label: 'Learn More', contact: true } },
  { title: 'Career/Vocational Testing', image: img('Vocational Testing.png'), text: 'Discover potential career paths by exploring your career interests and better understanding your way of approaching the world.', cta: findCta },
  { title: 'Neuropsychological/Psychoeducational/Psychological Assessments', image: '/services/hgjhghj.jpg', circle: true, text: 'Gain a better understanding of your cognitive strengths and weaknesses, and improve every day functioning.', cta: findCta },
];
