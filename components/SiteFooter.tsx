import { PROPERTY } from '@/lib/property-data';

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 pt-10 pb-28 sm:py-12 text-slate-600">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-serif text-lg font-semibold text-[#0B1320]">
              {PROPERTY.brandName}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              35.507 Kanal · Sidhra, Jammu · GPS {PROPERTY.gps.formatted}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600"
          >
            <a href="#overview" className="hover:text-[#0B1320] transition-colors">
              Overview
            </a>
            <a href="#survey" className="hover:text-[#0B1320] transition-colors">
              Survey Map
            </a>
            <a href="#connectivity" className="hover:text-[#0B1320] transition-colors">
              Connectivity
            </a>
            <a href="#development" className="hover:text-[#0B1320] transition-colors">
              Development
            </a>
            <a
              href={PROPERTY.contact.telHref}
              className="font-mono tabular-nums text-[#0B1320] hover:text-[#9A6E1E] transition-colors"
            >
              {PROPERTY.contact.phoneDisplay}
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-500">
          <p>
            All measurements, boundary dimensions, and landmark distances are
            indicative as per site survey. {PROPERTY.landUseDisclaimer}
          </p>
          <p className="whitespace-nowrap shrink-0">
            {PROPERTY.qualificationNote}
          </p>
        </div>
      </div>
    </footer>
  );
}
