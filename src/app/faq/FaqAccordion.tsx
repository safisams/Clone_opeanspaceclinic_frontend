'use client';

import { Accordion } from '@mantine/core';

export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Accordion variant="separated" chevronSize="auto">
      {items.map((f) => (
        <Accordion.Item key={f.q} value={f.q}>
          <Accordion.Control>
            <h2 className="t-h2-sm">{f.q}</h2>
          </Accordion.Control>
          <Accordion.Panel>
            <div className="faq-html" dangerouslySetInnerHTML={{ __html: f.a }} />
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}
