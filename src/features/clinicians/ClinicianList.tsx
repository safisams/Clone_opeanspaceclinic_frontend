'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { Menu, TextInput } from '@mantine/core';
import { IconFilter } from '@tabler/icons-react';
import { clinicianCategories, clinicians } from '@/data/clinicians';
import { Container } from '@/components/ui';
import { CategoryTabs, ALL } from './CategoryTabs';
import { ClinicianCard } from './ClinicianCard';
import { useInfiniteCount } from './useInfiniteCount';

type SortKey = 'default' | 'az' | 'za';

/**
 * The /find grid: search box, sort menu, category tabs and an infinitely scrolling grid.
 * Reads ?q= and ?category= from the URL (links from the header search and the services page).
 */
export function ClinicianList() {
  const params = useSearchParams();
  const initialCategory = params.get('category')?.toUpperCase();
  const [query, setQuery] = useState(params.get('q') ?? '');
  const [category, setCategory] = useState(clinicianCategories.find((c) => c.toUpperCase() === initialCategory) ?? ALL);
  const [sort, setSort] = useState<SortKey>('default');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = clinicians.filter(
      (c) => (category === ALL || c.categories.includes(category)) && (!q || `${c.card.name} ${c.card.title}`.toLowerCase().includes(q)),
    );
    if (sort === 'default') return list;
    return [...list].sort((a, b) => (sort === 'az' ? 1 : -1) * a.card.name.localeCompare(b.card.name));
  }, [query, category, sort]);

  const filterKey = `${query}|${category}|${sort}`;
  const { visible, sentinelRef } = useInfiniteCount(results.length, filterKey);

  return (
    <div className="bg-[linear-gradient(to_top,#fff_0%,#fff_calc(100%-400px),var(--color-peach)_calc(100%-400px),var(--color-peach)_100%)] py-8 md:py-16">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-heading text-[24px] leading-[1.2] font-bold text-[#12393b] md:text-[30px] xl:text-[36px]">Our Clinicians</h1>
          <div className="flex items-center justify-end gap-4">
            <TextInput
              size="sm"
              radius={0}
              placeholder="Search Clinicians"
              value={query}
              onChange={(e) => setQuery(e.currentTarget.value)}
              classNames={{ input: 'border border-[#d1d5dc] bg-white text-[#2b2b2b] placeholder:text-[#a3a3a3]' }}
            />
            <Menu position="bottom-end">
              <Menu.Target>
                <p className="flex cursor-pointer items-center gap-1 text-[16px] text-black">
                  <IconFilter size={18} /> Sort
                </p>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Item onClick={() => setSort('az')}>Name A–Z</Menu.Item>
                <Menu.Item onClick={() => setSort('za')}>Name Z–A</Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </div>
        </div>

        <CategoryTabs value={category} onChange={setCategory} />

        <div className="grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-3">
          {results.slice(0, visible).map((c) => (
            <ClinicianCard key={c.slug} clinician={c} />
          ))}
          <div ref={sentinelRef} className="col-span-full min-h-[60px] py-8" />
        </div>
      </Container>
    </div>
  );
}
