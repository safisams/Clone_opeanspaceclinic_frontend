'use client';

import { useState } from 'react';
import { Select } from '@mantine/core';
import { IconInfoCircleFilled } from '@tabler/icons-react';
import { site } from '@/data/site';
import { Reveal } from '@/components/Reveal';
import classes from './location.module.css';

export function LocationMap() {
  const [details, setDetails] = useState(false);
  const mapSrc =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5069.725929005314!2d-73.59893822965405!3d45.48938470617489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cc91a0d9964d8eb%3A0xc5f5562f02a3e329!2sopenspace%20clinic!5e1!3m2!1sen!2sbd!4v1767367028675!5m2!1sen!2sbd';

  return (
    <div className={classes.mapSection}>
      <div className={classes.mapCard}>
        <div className={classes.mapHeader}>
          <p className={classes.mapTitle}>Clinic Location</p>
          <Select size="sm" maw={160} data={['Openspace']} defaultValue="Openspace" allowDeselect={false} aria-label="Clinic" />
        </div>
        <iframe
          title="Openspace on Google Maps"
          src={mapSrc}
          className={classes.iframe}
          height={600}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <Reveal dir="zoom" className={classes.floating}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
            <p className={classes.floatingTitle}>Openspace</p>
            {/* carbon:information-filled, size-5.5 */}
            <div style={{ cursor: 'pointer' }} onClick={() => setDetails((d) => !d)} aria-label="Details">
              <IconInfoCircleFilled size={22} color="#0d0d12" />
            </div>
          </div>
          {details && (
            <p className={classes.floatingText}>
              {site.address.line1} {site.address.line2}
            </p>
          )}
        </Reveal>
      </div>
    </div>
  );
}
