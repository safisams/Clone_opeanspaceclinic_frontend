import { ContactTrigger } from '@/features/contact/ContactDrawer';

/** 404. A bare page like the original: `data-bare-page` hides the header and footer (see globals.css). */
export default function NotFound() {
  return (
    <div data-bare-page className="flex min-h-screen flex-col items-center justify-center gap-12 bg-white px-4 py-8 lg:flex-row lg:gap-24">
      <div className="flex flex-col gap-2">
        <div className="mb-4 flex items-center gap-3 text-[18px] font-semibold text-black">
          <img src="/logo.svg" alt="Logo" width={48} height={26} />
          <span>Openspaceclinic</span>
        </div>
        <h1 className="text-[48px] leading-[1.2] font-bold text-black md:text-[60px]">Page not found</h1>
        <p className="text-[16px] text-black">The page you’re looking for doesn’t exist or may have moved.</p>
        <div className="mt-7 flex justify-center">
          <ContactTrigger className="h-[50px] cursor-pointer rounded-md border border-black bg-white px-5 text-[16px] text-black transition-colors duration-200 hover:bg-gray-100">
            Contact us
          </ContactTrigger>
        </div>
      </div>
      <div className="w-full max-w-[494px]">
        <img src="/images/errorImg.jpg" alt="" className="aspect-[494/546] w-full rounded-xl object-cover" />
      </div>
    </div>
  );
}
