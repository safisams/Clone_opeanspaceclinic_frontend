'use client';

import { Accordion } from '@mantine/core';
import type { Faq } from '@/data/faqs';
import { RichText } from '@/components/ui';

export function FaqAccordion({ items }: { items: Faq[] }) {
  return (
    <Accordion variant="separated" chevronSize="auto">
      {items.map((f) => (
        <Accordion.Item key={f.q} value={f.q}>
          <Accordion.Control>
            <h2 className="type-h2-sm">{f.q}</h2>
          </Accordion.Control>
          <Accordion.Panel>
            <RichText html={f.a} className="text-[16px]" />
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}
