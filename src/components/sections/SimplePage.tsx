import { RichText } from '@/components/ui';

/** A plain text page from the CMS (privacy policy, terms). */
export function SimplePage({ title, html }: { title: string; html: string }) {
  return (
    <div className="mx-auto min-h-[60vh] max-w-[1200px] px-4 py-8 md:px-8 md:py-12">
      <h1 className="mb-8 font-heading text-3xl font-bold text-primary md:text-4xl xl:text-6xl">{title}</h1>
      <RichText html={html} className="font-sans text-slate-700" />
    </div>
  );
}
