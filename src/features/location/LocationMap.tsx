'use client';

import { useState } from 'react';
import { Select } from '@mantine/core';
import { IconInfoCircleFilled } from '@tabler/icons-react';
import { site } from '@/data/site';
import { Container, Reveal } from '@/components/ui';

const MAP_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5069.725929005314!2d-73.59893822965405!3d45.48938470617489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cc91a0d9964d8eb%3A0xc5f5562f02a3e329!2sopenspace%20clinic!5e1!3m2!1sen!2sbd!4v1767367028675!5m2!1sen!2sbd';

/** Google Map card with a floating label; the info icon toggles the address. */
export function LocationMap() {
  const [showAddress, setShowAddress] = useState(false);

  return (
    <Container className="py-8 md:py-16">
      <div className="relative overflow-hidden rounded-2xl border border-[#b0c0c6]">
        <div className="flex h-16 items-center justify-between border-b border-[#b0c0c6] px-4 py-3">
          <p className="text-base font-semibold text-[#0d0d12] md:text-lg lg:text-xl">Clinic Location</p>
          <Select size="sm" maw={160} data={['Openspace']} defaultValue="Openspace" allowDeselect={false} aria-label="Clinic" />
        </div>
        <iframe
          title="Openspace on Google Maps"
          src={MAP_SRC}
          height={600}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-[600px] w-full border-0"
        />
        <Reveal
          from="zoom"
          className="absolute top-18 right-2 w-1/3 rounded-xl border border-[#b0c0c6] bg-white p-4 md:top-20 md:right-4 md:p-5 lg:w-1/4"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-[#0d0d12]">Openspace</p>
            <div className="cursor-pointer" onClick={() => setShowAddress((s) => !s)} aria-label="Details">
              <IconInfoCircleFilled size={22} color="#0d0d12" />
            </div>
          </div>
          {showAddress && (
            <p className="mt-2 text-xs text-grey">
              {site.address.line1} {site.address.line2}
            </p>
          )}
        </Reveal>
      </div>
    </Container>
  );
}
