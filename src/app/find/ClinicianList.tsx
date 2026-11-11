'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Menu, TextInput } from '@mantine/core';
import { IconFilter } from '@tabler/icons-react';
import { clinicianCategories, clinicians } from '@/data/site';
import { Reveal } from '@/components/Reveal';
import classes from './find.module.css';

type SortKey = 'default' | 'az' | 'za';
const ALL = 'Show All';
const PAGE = 10; // the original loads 10 more each time the end of the grid scrolls into view

export function ClinicianList() {
  const params = useSearchParams();
  const initialCat = params.get('category')?.toUpperCase();
  const [query, setQuery] = useState(params.get('q') ?? '');
  const [category, setCategory] = useState(clinicianCategories.find((c) => c.toUpperCase() === initialCat) ?? ALL);
  const [sort, setSort] = useState<SortKey>('default');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = clinicians.filter(
      (c) => (category === ALL || c.categories.includes(category)) && (!q || `${c.card!.name} ${c.card!.title}`.toLowerCase().includes(q)),
    );
    if (sort === 'default') return list;
    return [...list].sort((a, b) => (sort === 'az' ? 1 : -1) * a.card!.name.localeCompare(b.card!.name));
  }, [query, category, sort]);

  // How many cards are shown; resets to PAGE whenever the search / filter / sort changes.
  const filterKey = `${query}|${category}|${sort}`;
  const [initialKey] = useState(filterKey); // the search / filter / sort the page opened with
  const [paging, setPaging] = useState({ key: filterKey, count: PAGE });
  const visible = paging.key === filterKey ? paging.count : PAGE;
  const sentinel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sentinel.current;
    if (!el || visible >= results.length) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setPaging((p) => ({ key: filterKey, count: (p.key === filterKey ? p.count : PAGE) + PAGE })),
      { rootMargin: '200px' },
    );
    io.observe(el);
    return () => io.disconnect();
    // re-observe after every batch so it keeps loading while the sentinel stays in view
  }, [visible, results.length, filterKey]);

  const tabs = [ALL, ...clinicianCategories];

  return (
    <div className={classes.section}>
      <div className={classes.inner}>
        <div className={classes.toolbar}>
          <h1 className={classes.title}>Our Clinicians</h1>
          <div className={classes.tools}>
            <TextInput size="sm" radius={0} classNames={{ input: classes.search }} placeholder="Search Clinicians" value={query} onChange={(e) => setQuery(e.currentTarget.value)} />
            <Menu position="bottom-end">
              <Menu.Target>
                <p className={classes.sort}>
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

        <div className={classes.tabsRow}>
          <div className={classes.tabsWrap}>
            <div className={classes.tabs}>
              {tabs.map((t) => (
                <button key={t} type="button" className={classes.tab} data-active={category === t || undefined} onClick={() => setCategory(t)}>
                  {t}
                </button>
              ))}
            </div>
            <div className={classes.mobileSelect}>
              <select value={category} onChange={(e) => setCategory(e.currentTarget.value)}>
                {tabs.map((t) => (
                  <option key={t} value={t}>
                    {t.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className={classes.grid}>
          {results.slice(0, visible).map((c, i) => {
            const card = (
              <Link href={`/portfolio/${c.slug}`}>
                <div className={classes.card}>
                  <div className={classes.photo}>
                    <img src={c.card!.image} alt={c.card!.name} loading="lazy" />
                    <div className={classes.overlay}>
                      <span>See profile</span>
                    </div>
                  </div>
                  <h1 className={classes.name}>{c.card!.name}</h1>
                  <p className="t-body">{c.card!.title}</p>
                </div>
              </Link>
            );

            // First batch on initial load: show straight away, no animation
            if (filterKey === initialKey && i < PAGE) return <div key={c.slug}>{card}</div>;

            return (
              <Reveal key={`${category}-${c.slug}`} dir="flip">
                {card}
              </Reveal>
            );
          })}
          <div ref={sentinel} className={classes.sentinel} />
        </div>
      </div>
    </div>
  );
}