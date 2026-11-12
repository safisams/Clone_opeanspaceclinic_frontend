import { clinicianCategories } from '@/data/clinicians';

export const ALL = 'Show All';
const tabs = [ALL, ...clinicianCategories];

/** Underlined category tabs (sm+), or a native select on small phones. */
export function CategoryTabs({ value, onChange }: { value: string; onChange: (category: string) => void }) {
  return (
    <div className="flex items-center justify-start md:justify-center">
      <div className="my-6 md:px-4">
        <div className="hidden flex-wrap justify-center gap-4 text-sm sm:flex">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => onChange(t)}
              data-active={value === t || undefined}
              className="relative cursor-pointer pb-6 font-body font-semibold text-[#a3a3a3] uppercase after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:bg-current after:transition-all after:duration-150 hover:text-[#2b2b2b] data-active:text-[#2b2b2b]"
            >
              {t}
            </button>
          ))}
        </div>
        <div className="block sm:hidden">
          <select
            value={value}
            onChange={(e) => onChange(e.currentTarget.value)}
            className="w-full rounded border border-[#d1d5dc] bg-white px-3 py-2 text-[14px]"
          >
            {tabs.map((t) => (
              <option key={t} value={t}>
                {t.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
