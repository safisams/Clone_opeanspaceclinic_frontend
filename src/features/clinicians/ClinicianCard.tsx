import Link from 'next/link';
import type { ListedClinician } from '@/data/clinicians';
import { ProfilePhoto } from '@/components/ui';

/** Portrait card linking to the clinician's profile. Grows and blurs on hover. */
export function ClinicianCard({ clinician }: { clinician: ListedClinician }) {
  const { card, slug } = clinician;
  return (
    <Link href={`/portfolio/${slug}`}>
      <div className="group cursor-pointer transition-transform duration-300 hover:scale-105">
        <ProfilePhoto src={card.image} alt={card.name} variant="clinician" />
        <h1 className="mt-3 font-heading text-base font-bold text-primary md:text-lg xl:text-xl">{card.name}</h1>
        <p className="type-body">{card.title}</p>
      </div>
    </Link>
  );
}
