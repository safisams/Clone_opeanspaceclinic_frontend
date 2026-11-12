'use client';

import Link from 'next/link';
import { Accordion, Tabs } from '@mantine/core';
import { practiceRegions } from '@/data/practice';

/** Country tabs, each with an accordion of regions listing the clinicians licensed there. */
export function RegionTabs() {
  return (
    <Tabs defaultValue="Canada" color="blue" classNames={{ list: 'mt-8 mb-4 flex items-center justify-center gap-0' }}>
      <Tabs.List>
        {Object.keys(practiceRegions).map((country) => (
          <Tabs.Tab key={country} value={country}>
            {country}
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
                  <ul className="m-0 list-inside list-disc pl-0">
                    {r.people.length === 0 && <li>Yet to be added</li>}
                    {r.people.map((p) => (
                      <div key={p.slug} className="flex items-center justify-between gap-2 py-2">
                        <li className="mx-auto max-w-[50%] overflow-hidden md:mx-0">{p.name}</li>
                        <Link href={`/portfolio/${p.slug}`}>
                          <span className="my-2 inline-block bg-ivory px-4 py-1 font-heading text-[12px] font-semibold text-primary transition-[color,opacity] duration-300 hover:text-muted hover:opacity-80 xl:text-[14px]">
                            Show details
                          </span>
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
