'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Pagination } from '@mantine/core';
import { IconDeviceAirpodsCase } from '@tabler/icons-react';
import { posts } from '@/data/site';
import classes from './blog.module.css';

const PER_PAGE = 6;

export function BlogList() {
  const [page, setPage] = useState(1);
  const items = posts.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div>
      <h1 className={classes.heading}>Articles by our clinicians</h1>
      <div className={classes.grid}>
        {items.map((p) => (
          <Link key={p.slug} href={`/${p.slug}`} className={classes.card}>
            <div style={{ width: '100%' }}>
              <img src={p.image} alt="" width={500} height={300} className={classes.image} />
            </div>
            <div className={classes.titleWrap}>
              <h1 className={classes.title}>{p.title}</h1>
            </div>
            <div className={classes.cat}>
              <IconDeviceAirpodsCase size={12} />
              <span>{p.category}</span>
            </div>
          </Link>
        ))}
      </div>
      <div className={classes.pager}>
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
