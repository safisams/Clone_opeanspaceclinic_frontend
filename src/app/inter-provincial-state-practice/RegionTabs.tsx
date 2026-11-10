'use client';

import Link from 'next/link';
import { Accordion, Tabs } from '@mantine/core';
import { practiceRegions } from '@/data/site';
import classes from './practice.module.css';

export function RegionTabs() {
  return (
    <Tabs defaultValue="Canada" color="blue" classNames={{ list: classes.tabList }}>
      <Tabs.List>
        {Object.keys(practiceRegions).map((c) => (
          <Tabs.Tab key={c} value={c}>
            {c}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {Object.entries(practiceRegions).map(([country, regions]) => (
        <Tabs.Panel key={country} value={country}>
          <Accordion variant="separated" chevronSize="auto" mb={country === 'Canada' ? 'xl' : undefined}>
            {regions.map((r) => (
              <Accordion.Item key={r.region} value={r.region}>
                <Accordion.Control>{r.region}</Accordion.Control>
                <Accordion.Panel>
                  <ul className={classes.people}>
                    {r.people.length === 0 && <li>Yet to be added</li>}
                    {r.people.map((p) => (
                      <div key={p.slug} className={classes.person}>
                        <li className={classes.personName}>{p.name}</li>
                        <Link href={`/portfolio/${p.slug}`}>
                          <span className={classes.details}>Show details</span>
                        </Link>
                      </div>
                    ))}
                  </ul>
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion>
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}
