import { cn } from '@/lib/cn';

/**
 * CMS HTML (blog posts, clinician bios, FAQ answers, legal pages).
 * Tailwind's reset strips default heading sizes and list bullets, so they're restored here.
 */
const prose =
  '[&_h3]:text-[1.17em] [&_h3]:font-bold [&_h6]:text-[0.67em] [&_h6]:font-bold ' +
  '[&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-[1.25em] [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-[1.25em] [&_img]:inline-block ' +
  '[&_table]:my-2 [&_table]:border-collapse [&_td]:border [&_td]:border-[#ccc] [&_td]:px-2 [&_td]:py-1 [&_td]:align-top';

type RichTextProps = {
  html: string;
  /** Underline links (blog posts and bios do, FAQ and legal pages don't). */
  underlineLinks?: boolean;
  className?: string;
};

/** Font and color default to Lato on black; override through className. */
export function RichText({ html, underlineLinks, className }: RichTextProps) {
  return (
    <div
      className={cn(prose, 'font-body text-black', underlineLinks && '[&_a]:underline', className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
