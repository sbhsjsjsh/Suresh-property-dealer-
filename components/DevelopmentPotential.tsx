import { DEVELOPMENT_USE_CASES, PROPERTY } from '@/lib/property-data';

export default function DevelopmentPotential() {
  return (
    <section
      id="development"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#9A6E1E]">
              Development Viability
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1320] text-balance">
              Built for Scale Across Four High-Conviction Uses
            </h2>
          </div>

          <p className="text-xs text-slate-500 max-w-xs sm:text-right">
            {PROPERTY.landUseDisclaimer}
          </p>
        </div>

        {/* Asymmetric 12-column Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          {DEVELOPMENT_USE_CASES.map((item) => (
            <article
              key={item.index}
              className={`${item.spanClass} flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8`}
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-medium text-[#9A6E1E]">
                    {item.index}
                  </span>
                  <span>{item.subtitle}</span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-[#0B1320]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-200/90 pt-4 text-xs font-medium text-[#0B1320]">
                {item.siteAdvantage}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
