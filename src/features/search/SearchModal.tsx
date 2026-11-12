'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { Modal, TextInput } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import { posts } from '@/data/blog';
import { clinicians } from '@/data/clinicians';

/** Instant results: blog posts and clinicians whose name/title match. */
function useSearchResults(query: string) {
  return useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const articles = posts
      .filter((p) => p.title.toLowerCase().includes(q))
      .slice(0, 7)
      .map((p) => ({ href: `/${p.slug}`, label: p.title, sub: p.category }));
    const people = clinicians
      .filter((c) => `${c.card.name} ${c.card.title}`.toLowerCase().includes(q))
      .slice(0, 7)
      .map((c) => ({ href: `/portfolio/${c.slug}`, label: c.card.name, sub: c.card.title }));
    return [...articles, ...people];
  }, [query]);
}

/** Spotlight-style search opened from the header. Enter jumps to /find with the query. */
export function SearchModal({ opened, onClose }: { opened: boolean; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const results = useSearchResults(query);

  return (
    <Modal opened={opened} onClose={onClose} withCloseButton={false} radius={0} size={600} yOffset={80} padding={0}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onClose();
          router.push(`/find?q=${encodeURIComponent(query)}`);
        }}
      >
        <TextInput
          data-autofocus
          radius={0}
          size="md"
          placeholder="Search..."
          leftSection={<IconSearch size={18} />}
          value={query}
          onChange={(e) => setQuery(e.currentTarget.value)}
        />
      </form>
      {query.trim() && (
        <div className="max-h-[420px] overflow-y-auto p-1">
          {results.length === 0 && <p className="p-4 text-center text-[14px] text-gray-500">Nothing found...</p>}
          {results.map((r) => (
            <Link key={r.href} href={r.href} className="flex flex-col px-3 py-2 text-primary hover:bg-secondary" onClick={onClose}>
              <span className="text-[14px] font-medium">{r.label}</span>
              <span className="text-[12px] text-gray-500">{r.sub}</span>
            </Link>
          ))}
        </div>
      )}
    </Modal>
  );
}
