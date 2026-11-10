import type { Metadata } from 'next';
import legal from '@/data/legal.json';
import { SimplePage } from '@/components/SimplePage';

export const metadata: Metadata = { title: 'Privacy Policy - Openspaceclinic' };

export default function Page() {
  return <SimplePage title="Privacy Policy" html={legal.privacy} />;
}
