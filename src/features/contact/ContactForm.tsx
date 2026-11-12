'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Checkbox, Select, Textarea, TextInput } from '@mantine/core';
import { cn } from '@/lib/cn';
import { softButtonClass } from '@/components/ui';

/** Underlined white inputs on the dark drawer. */
const inputClassNames = {
  input:
    'h-auto border-0 border-b border-white/40 bg-transparent px-2 py-3 text-white transition-all duration-150 placeholder:text-white/50 focus:border-white',
};

const linkClass = 'underline hover:opacity-80';

const intro = [
  'Some of our providers have full practices and are not taking new clients. In this case, you may be contacted by our referral team who will assist you in finding a suitable provider.',
  'Openspace provides a matching service between client and practitioner. You are under no obligation to engage the practitioners services nor is the practitioner under an obligation to provide services. Should you however choose to engage an openspace practitioner, openspace shall not be held responsible in any manner whatsoever for the services provided.',
  'By submitting this form, I consent to the collection and use of my personal information, including sensitive personal information related to my mental health or therapy needs, by openspace clinic for the purposes of: responding to my inquiry, matching me with an appropriate clinician, administrative communications.',
  'I understand that openspace may contact me via email, phone, voicemail, or text regarding my request. I acknowledge that email and text messages are not always secure forms of communication.',
];

/**
 * The "Get in touch" form. There's no backend yet: submitting shows a thank-you
 * message in place of the form and the answers are not sent anywhere.
 * `onNavigate` closes the drawer when the privacy policy link is followed.
 */
export function ContactForm({ onNavigate }: { onNavigate: () => void }) {
  const [consent, setConsent] = useState(false);
  const [sent, setSent] = useState(false);

  const privacyLink = (
    <Link className={linkClass} href="/privacy-policy" onClick={onNavigate}>
      Privacy Policy
    </Link>
  );

  return (
    <div className="mx-auto w-full text-white md:px-10">
      <h1 className="mb-4 text-center font-heading text-[36px] leading-[1.2] font-semibold text-white md:text-[48px] xl:text-[60px]">Get in touch</h1>
      <p className="mb-8 text-center font-body text-[14px] leading-[1.625] tracking-[0.02em] text-white xl:text-[16px]">
        <span className="font-black">
          We do our best to respond to all inquiries within 48 hours. If you have not received a response, please remember to check your junk and spam email folders..
        </span>
        <br />
        <br />
        {intro.map((text) => (
          <span key={text}>
            {text}
            <br />
            <br />
          </span>
        ))}
        <span>To view our complete policy please click on the link {privacyLink}.</span>
        <br />
        <br />
        <span className="text-[20px] font-black">Thank you!</span>
        <br />
        <br />
      </p>

      {sent ? (
        <div role="status" className="flex flex-col items-center gap-6 py-10 text-center">
          <p className="font-heading text-[24px] font-semibold md:text-[30px]">Thank you!</p>
          <p className="max-w-md text-[16px] leading-[1.625] text-white/90">Your message has been received. We’ll get back to you within 48 hours.</p>
          <button type="button" className={cn(softButtonClass, 'cursor-pointer')} onClick={() => { setSent(false); setConsent(false); }}>
            Send another message
          </button>
        </div>
      ) : (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <TextInput name="First Name" placeholder="First Name" classNames={inputClassNames} />
          <TextInput name="Last Name" placeholder="Last Name" classNames={inputClassNames} />
          <TextInput name="Age" placeholder="Age" classNames={inputClassNames} />
          <TextInput name="Phone Number" placeholder="Phone Number" classNames={inputClassNames} />
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6">
          <TextInput name="Email Address" type="email" placeholder="Email Address" classNames={inputClassNames} />
          <Select
            name="Preference"
            placeholder="Would you prefer?"
            data={['Openspace', 'Telehealth', 'In-office', 'Either']}
            classNames={inputClassNames}
            comboboxProps={{ zIndex: 400 }}
          />
          <TextInput name="Clinician gender preference" placeholder="Please indicate your preference for clinician gender" classNames={inputClassNames} />
        </div>
        <div className="mt-10">
          <Textarea name="Message" placeholder="What prompted you to reach out today?" classNames={inputClassNames} />
        </div>
        <p className="mt-8 text-left text-[14px] leading-[1.625] text-white/90">
          Openspace Clinic collects the information in this form, including what you share about why you are reaching out, to respond to your request and match you with a clinician. Only our intake team and the clinician(s) we refer you to can access it. We use service providers to host our systems, send email and manage bookings (OfficeRnD); some of them store information outside Quebec. You can ask to access, correct or delete your information, or withdraw your consent, by writing to our Privacy Officer at [privacy email]. See our {privacyLink}.
        </p>
        <Checkbox
          mt="md"
          required
          checked={consent}
          onChange={(e) => setConsent(e.currentTarget.checked)}
          classNames={{ label: 'text-[14px] leading-[1.625] text-white' }}
          label="I consent to Openspace Clinic using my information as described above to respond to my request and refer me to a clinician. (Required)"
        />
        <div className="flex items-center justify-center">
          <button type="submit" disabled={!consent} className={cn(softButtonClass, 'mt-8 mb-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60')}>
            Let’s Talk
          </button>
        </div>
      </form>
      )}
    </div>
  );
}
