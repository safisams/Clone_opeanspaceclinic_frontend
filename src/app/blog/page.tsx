import type { Metadata } from 'next';
import { BlogList } from './BlogList';

export const metadata: Metadata = { title: 'Blog - Openspaceclinic' };

export default function Page() {
  return <BlogList />;
}
