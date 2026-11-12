// Content for the home page (/).
import type { Pillar } from './types';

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
    cta: { label: 'Learn More', contact: true },
  },
  conceptTitle: ['The openspace', 'concept'],
  pillars: [
    { title: 'Care', icon: '/images/care1.png', iconSize: 80, text: 'Access the individual care you need,  or provide the care you specialize in.' },
    { title: 'Clarity', icon: '/images/care2.png', iconSize: 60, text: 'Easy to find, easy to provide. We keep  every step of the process simple.' },
    { title: 'Community', icon: '/images/care1.png', iconSize: 80, text: 'Find comfort in a community of experts offering a range of clinical services.' },
  ] satisfies Pillar[],
  founders: [
    { slug: 'mara', name: 'Mara Riff, PhD', role: 'Co-Founder', image: '/images/founder1.png' },
    { slug: 'amanda', name: 'Amanda Steinberg, P.Dt', role: 'Co-Founder', image: '/images/founder2.png' },
  ],
};
