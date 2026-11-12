import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Teach tailwind-merge the custom fonts from globals.css, so `font-heading`
// isn't mistaken for a font weight and dropped next to `font-semibold`.
const twMerge = extendTailwindMerge({
  extend: { classGroups: { 'font-family': [{ font: ['heading', 'body'] }] } },
});

/**
 * Joins class names and resolves Tailwind conflicts, so a `className` prop
 * can override a component's defaults: cn('px-4 mt-2', 'mt-8') → 'px-4 mt-8'.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
