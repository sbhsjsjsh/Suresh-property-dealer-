'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ExternalLink, MapPin } from 'lucide-react';
import { CONNECTIVITY_HIGHLIGHTS, PROPERTY } from '@/lib/property-data';

export default function ConnectivitySection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="connectivity"
      className="border-b border-slate-200/80 bg-slate-50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Corridor Thesis + Architectural Visual */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium text-[#9A6E1E]">
              Strategic Corridor Advantage
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1320] text-balance">
              Positioned Directly on the Sidhra–Katra Growth Axis
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Sidhra sits at the confluence of Jammu&apos;s national highway infrastructure,
              premier academic campuses, and high-volume religious tourism toward Katra.
              Dual 50 ft wide approach roads give this parcel rare ingress flexibility
              right off the Jammu–Srinagar Expressway.
            </p>

            {/* Editorial Visual */}
            <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-[#0B1320]">
              <div className="relative aspect-[4/3] w-full">
                {!imageError ? (
                  <Image
                    src={PROPERTY.corridorImagePath}
                    alt="Architectural concept of a stone and glass resort pavilion nestled in the Sidhra Jammu foothills"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1320] to-[#1E293B] p-6 text-center text-white">
                    <MapPin className="h-7 w-7 text-[#D4A64A]" />
                    <p className="mt-2 font-serif text-lg">Sidhra – Katra Corridor</p>
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-slate-200 bg-white px-4 py-3">
                <span className="text-xs text-slate-600">
                  Illustrative hospitality &amp; institutional setting in Sidhra
                </span>
                <a
                  href={PROPERTY.gps.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#9A6E1E] whitespace-nowrap shrink-0 hover:text-[#0B1320] transition-colors duration-150"
                >
                  <span>View Pin</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Numbered Distance Ledger */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {CONNECTIVITY_HIGHLIGHTS.map((item) => (
                <div
                  key={item.index}
                  className="py-6 sm:py-7 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <div className="sm:col-span-8 flex items-baseline gap-3">
                    <span className="font-mono text-xs font-medium text-[#9A6E1E] shrink-0">
                      {item.index}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-[#0B1320]">
                        {item.landmark}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                  </div>

                  <div className="sm:col-span-4 sm:text-right pl-8 sm:pl-0">
                    <span className="font-mono text-base sm:text-lg font-medium tabular-nums text-[#0B1320]">
                      {item.distance}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
