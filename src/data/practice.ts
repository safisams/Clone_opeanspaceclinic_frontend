// Content for /inter-provincial-state-practice: which clinicians can practice in which region.

export type PracticeRegion = { region: string; people: { name: string; slug: string }[] };

export const practiceRegions: Record<string, PracticeRegion[]> = {
  Canada: [
    { region: 'Quebec', people: [] },
    { region: 'British Columbia', people: [{ name: 'Erika Nolan', slug: 'erika-nolan-phd-she-her-2' }] },
    { region: 'Ontario', people: [{ name: 'Amanda Steinberg', slug: 'amanda' }, { name: 'Erika Nolan', slug: 'erika-nolan-phd-she-her-2' }] },
  ],
  USA: [
    { region: 'Florida', people: [{ name: 'Mara Riff', slug: 'mara' }, { name: 'Maude Guilmette', slug: 'maude' }] },
    { region: 'New York', people: [{ name: 'Mara Riff', slug: 'mara' }] },
  ],
};
