import type { Metadata } from 'next';
import { legal } from '@/data/legal';
import { SimplePage } from '@/components/sections';

export const metadata: Metadata = { title: 'Terms & Conditions - Openspaceclinic' };

export default function TermsPage() {
  return <SimplePage title="Terms & Conditions" html={legal.terms} />;
}
