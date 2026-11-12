import { cn } from '@/lib/cn';

type ProfilePhotoProps = {
  src: string;
  alt: string;
  /** 'founder': plain dark overlay. 'clinician': fixed portrait ratio, blur and uppercase label. */
  variant?: 'founder' | 'clinician';
  className?: string;
};

/**
 * A person's photo that shows a "See profile" overlay on hover.
 * The hover is driven by the nearest parent with the `group` class.
 * The founder overlay covers the nearest positioned parent (the whole card, name included).
 */
export function ProfilePhoto({ src, alt, variant = 'founder', className }: ProfilePhotoProps) {
  const clinician = variant === 'clinician';
  return (
    <div className={cn(clinician && 'relative aspect-[332/472] w-full overflow-hidden', className)}>
      <img
        src={src}
        alt={alt}
        width={350}
        height={350}
        loading={clinician ? 'lazy' : undefined}
        className={cn(
          'object-cover',
          clinician
            ? 'absolute inset-0 size-full transition-all duration-300 group-hover:scale-105 group-hover:blur-sm'
            : 'h-auto w-[350px]',
        )}
      />
      <div
        className={cn(
          'absolute inset-0 flex cursor-pointer items-center justify-center bg-black/40 text-lg font-semibold text-white opacity-0 duration-300 group-hover:opacity-100',
          clinician ? 'tracking-wider uppercase backdrop-blur-[2px] transition-all' : 'tracking-wide transition-opacity',
        )}
      >
        <span>See profile</span>
      </div>
    </div>
  );
}
