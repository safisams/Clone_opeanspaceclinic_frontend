// FAQ entries for /faq. Answers are CMS HTML. Scraped into raw/faqs.json.
import data from './raw/faqs.json';

export type Faq = { q: string; a: string };

export const faqs: Faq[] = data;
