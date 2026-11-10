'use client';

import Link from 'next/link';
import { createContext, useContext, useState, type ReactNode } from 'react';
import { Checkbox, Drawer, Select, Textarea, TextInput } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { site } from '@/data/site';
import classes from './ContactDrawer.module.css';

const ContactContext = createContext<() => void>(() => {});

/** Returns a function that opens the "Get in touch" drawer. */
export const useContactDrawer = () => useContext(ContactContext);

/** Any element that should open the contact drawer (Contact Us, Get In Touch, Learn More…). */
export function ContactTrigger({ children, className, as = 'button' }: { children: ReactNode; className?: string; as?: 'button' | 'div' }) {
  const open = useContactDrawer();
  if (as === 'div') {
    return (
      <div role="button" tabIndex={0} className={className} onClick={open} onKeyDown={(e) => e.key === 'Enter' && open()}>
        {children}
      </div>
    );
  }
  return (
    <button type="button" className={className} onClick={open}>
      {children}
    </button>
  );
}

const inputClasses = { input: classes.input };

export function ContactProvider({ children }: { children: ReactNode }) {
  const [opened, { open, close }] = useDisclosure(false);
  const [consent, setConsent] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <ContactContext.Provider value={open}>
      {children}
      <Drawer
        opened={opened}
        onClose={close}
        position="right"
        size="xl"
        classNames={{ header: classes.header, body: classes.body, close: classes.close, content: classes.content }}
      >
        <div className={classes.inner}>
          <h1 className={classes.title}>Get in touch</h1>
          <p className={classes.intro}>
            <span style={{ fontWeight: 900 }}>
              We do our best to respond to all inquiries within 48 hours. If you have not received a response, please remember to check your junk and spam email folders..
            </span>
            <br />
            <br />
            <span>
              Some of our providers have full practices and are not taking new clients. In this case, you may be contacted by our referral team who will assist you in finding a suitable provider.
            </span>
            <br />
            <br />
            <span>
              Openspace provides a matching service between client and practitioner. You are under no obligation to engage the practitioners services nor is the practitioner under an obligation to provide services. Should you however choose to engage an openspace practitioner, openspace shall not be held responsible in any manner whatsoever for the services provided.
            </span>
            <br />
            <br />
            <span>
              By submitting this form, I consent to the collection and use of my personal information, including sensitive personal information related to my mental health or therapy needs, by openspace clinic for the purposes of: responding to my inquiry, matching me with an appropriate clinician, administrative communications.
            </span>
            <br />
            <br />
            <span>
              I understand that openspace may contact me via email, phone, voicemail, or text regarding my request. I acknowledge that email and text messages are not always secure forms of communication.
            </span>
            <br />
            <br />
            <span>
              To view our complete policy please click on the link{' '}
              <Link className={classes.link} href="/privacy-policy" onClick={close}>
                Privacy Policy
              </Link>
              .
            </span>
            <br />
            <br />
            <span style={{ fontWeight: 900, fontSize: 20 }}>Thank you!</span>
            <br />
            <br />
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const body = [...f.entries()].map(([k, v]) => `${k}: ${v}`).join('\n');
              window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Website inquiry')}&body=${encodeURIComponent(body)}`;
              setSent(true);
            }}
          >
            <div className={classes.grid2}>
              <TextInput name="First Name" placeholder="First Name" classNames={inputClasses} />
              <TextInput name="Last Name" placeholder="Last Name" classNames={inputClasses} />
              <TextInput name="Age" placeholder="Age" classNames={inputClasses} />
              <TextInput name="Phone Number" placeholder="Phone Number" classNames={inputClasses} />
            </div>
            <div className={classes.grid1}>
              <TextInput name="Email Address" type="email" placeholder="Email Address" classNames={inputClasses} />
              <Select
                name="Preference"
                placeholder="Would you prefer?"
                data={['Openspace', 'Telehealth', 'In-office', 'Either']}
                classNames={inputClasses}
                comboboxProps={{ zIndex: 400 }}
              />
              <TextInput name="Clinician gender preference" placeholder="Please indicate your preference for clinician gender" classNames={inputClasses} />
            </div>
            <div style={{ marginTop: 40 }}>
              <Textarea name="Message" placeholder="What prompted you to reach out today?" classNames={inputClasses} />
            </div>
            <p className={classes.notice}>
              Openspace Clinic collects the information in this form, including what you share about why you are reaching out, to respond to your request and match you with a clinician. Only our intake team and the clinician(s) we refer you to can access it. We use service providers to host our systems, send email and manage bookings (OfficeRnD); some of them store information outside Quebec. You can ask to access, correct or delete your information, or withdraw your consent, by writing to our Privacy Officer at [privacy email]. See our{' '}
              <Link className={classes.link} href="/privacy-policy" onClick={close}>
                Privacy Policy
              </Link>
              .
            </p>
            <Checkbox
              mt="md"
              required
              checked={consent}
              onChange={(e) => setConsent(e.currentTarget.checked)}
              classNames={{ label: classes.checkLabel }}
              label="I consent to Openspace Clinic using my information as described above to respond to my request and refer me to a clinician. (Required)"
            />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <button type="submit" className={classes.submit} disabled={!consent}>
                {sent ? 'Thank you!' : 'Let’s Talk'}
              </button>
            </div>
          </form>
        </div>
      </Drawer>
    </ContactContext.Provider>
  );
}
