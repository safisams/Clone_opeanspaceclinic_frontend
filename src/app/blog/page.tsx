import type { Metadata } from 'next';
import { BlogList } from '@/features/blog/BlogList';

export const metadata: Metadata = { title: 'Blog - Openspaceclinic' };

export default function BlogPage() {
  return <BlogList />;
}
