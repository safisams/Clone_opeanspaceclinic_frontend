import type { Metadata } from 'next';
import { legal } from '@/data/legal';
import { SimplePage } from '@/components/sections';

export const metadata: Metadata = { title: 'Privacy Policy - Openspaceclinic' };

export default function PrivacyPolicyPage() {
  return <SimplePage title="Privacy Policy" html={legal.privacy} />;
}
