import type { Metadata } from 'next';
import legal from '@/data/legal.json';
import { SimplePage } from '@/components/SimplePage';

export const metadata: Metadata = { title: 'Terms & Conditions - Openspaceclinic' };

export default function Page() {
  return <SimplePage title="Terms & Conditions" html={legal.terms} />;
}
