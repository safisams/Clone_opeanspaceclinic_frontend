'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Pagination } from '@mantine/core';
import { IconDeviceAirpodsCase } from '@tabler/icons-react';
import { posts, type Post } from '@/data/blog';

const PER_PAGE = 6;

function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/${post.slug}`} className="flex flex-col gap-4 overflow-hidden rounded-xl p-4 shadow-lg transition-transform duration-300 hover:scale-102">
      <div className="w-full">
        <img src={post.image} alt="" width={500} height={300} className="size-full rounded-lg object-cover" />
      </div>
      <div className="flex justify-center px-4">
        <h1 className="text-center font-heading text-base font-bold text-primary md:text-lg xl:text-xl">{post.title}</h1>
      </div>
      <div className="flex items-center justify-center gap-1 text-xs text-primary">
        <IconDeviceAirpodsCase size={12} />
        <span>{post.category}</span>
      </div>
    </Link>
  );
}

/** /blog: paginated grid of post cards, 6 per page. */
export function BlogList() {
  const [page, setPage] = useState(1);
  const items = posts.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div>
      <h1 className="my-4 text-center font-heading text-[36px] leading-[1.2] font-bold text-primary md:text-[48px] xl:text-[60px]">
        Articles by our clinicians
      </h1>
      <div className="mx-auto grid max-w-site grid-cols-1 gap-8 px-4 py-8 md:grid-cols-2 md:px-8 md:py-10 lg:grid-cols-3">
        {items.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
      <div className="flex items-center justify-center">
        <Pagination
          total={Math.ceil(posts.length / PER_PAGE)}
          value={page}
          onChange={(v) => {
            setPage(v);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          size="sm"
          radius="md"
          color="var(--color-primary)"
        />
      </div>
    </div>
  );
}
