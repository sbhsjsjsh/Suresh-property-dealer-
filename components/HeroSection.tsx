'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Check,
  Copy,
  Maximize2,
  Phone,
  MapPin,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PROPERTY } from '@/lib/property-data';

interface HeroSectionProps {
  onOpenSurveyModal: () => void;
}

export default function HeroSection({ onOpenSurveyModal }: HeroSectionProps) {
  const [copiedGps, setCopiedGps] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleCopyGps = async () => {
    try {
      await navigator.clipboard.writeText(PROPERTY.gps.formatted);
      setCopiedGps(true);
      setTimeout(() => setCopiedGps(false), 2000);
    } catch {
      setCopiedGps(false);
    }
  };

  return (
    <section
      id="overview"
      className="border-b border-slate-200/80 bg-slate-50 pt-10 pb-14 sm:pt-14 sm:pb-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Two-column balanced hero split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Editorial Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              {/* Unboxed clean metadata kicker (Zero-Pill Discipline) */}
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-slate-500">
                <span className="text-[#9A6E1E]">{PROPERTY.location}</span>
                <span aria-hidden="true">·</span>
                <span>{PROPERTY.subCorridor}</span>
              </div>

              <h1
                className="mt-4 font-serif font-semibold tracking-tight text-[#0B1320] text-balance"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.55rem)',
                  lineHeight: 1.08,
                }}
              >
                35.507 Kanal Prime Highway Land in Sidhra, Jammu.
              </h1>

              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600">
                A contiguous 4.44-acre parcel anchored on the Jammu–Srinagar National
                Highway corridor with dual 50 ft wide approach roads—1 km from Tirupati
                Balaji Mandir and approximately 7 km from IIT &amp; IIM Jammu.
              </p>

              {/* Single Primary CTA + Quiet Secondary Phone Link */}
              <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
                <a
                  href="#inquire"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#0B1320] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#1A283D] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48327]"
                >
                  <span>Request Price &amp; Documents</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={PROPERTY.contact.telHref}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#0B1320] whitespace-nowrap shrink-0 hover:text-[#9A6E1E] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B48327]"
                >
                  <Phone className="h-4 w-4 text-[#9A6E1E]" />
                  <span className="font-mono tabular-nums">
                    {PROPERTY.contact.phoneDisplay}
                  </span>
                </a>
              </div>
            </div>

            {/* Qualification & Road Access Footnote */}
            <div className="mt-10 border-t border-slate-200 pt-5">
              <p className="text-xs sm:text-sm text-slate-600">
                <span className="font-semibold text-[#0B1320]">
                  {PROPERTY.qualificationNote}
                </span>
                <span className="mx-2 text-slate-300" aria-hidden="true">
                  /
                </span>
                <span>DM or call for commercial pricing, revenue records, and guided site visit.</span>
              </p>
            </div>
          </motion.div>

          {/* Right Column: Dominant Aerial Focal Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="relative flex-1 min-h-[280px] sm:min-h-[360px] lg:h-full overflow-hidden rounded-xl border border-slate-200 bg-[#0B1320]">
              {!imageError ? (
                <Image
                  src={PROPERTY.heroImagePath}
                  alt="Aerial view of the prime 35.507 Kanal Sidhra land parcel bordered by wide approach roads and the Jammu–Srinagar National Highway"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1320] to-[#1A283D] p-8 text-center text-white">
                  <MapPin className="h-8 w-8 text-[#D4A64A]" />
                  <p className="mt-3 font-serif text-xl font-semibold">
                    {PROPERTY.title}
                  </p>
                  <p className="mt-1 text-xs font-mono text-slate-300">
                    {PROPERTY.gps.formatted}
                  </p>
                </div>
              )}

              {/* Measured Scrim Overlay for High Contrast Readout */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0B1320]/90 via-[#0B1320]/45 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                <div className="min-w-0 text-white">
                  <p className="text-xs font-mono tabular-nums text-[#F5C45E]">
                    {PROPERTY.gps.formatted}
                  </p>
                  <p className="mt-0.5 truncate text-sm font-medium text-white">
                    Dual 50 ft Wide Roads · Direct Expressway Access
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onOpenSurveyModal}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-white/95 px-3.5 py-2 text-xs font-medium text-[#0B1320] whitespace-nowrap shrink-0 hover:bg-white transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A64A]"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>Inspect Survey Plan</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Specifications Strip (Directly below Hero Split) */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-slate-500">Total Measured Area</p>
            <p className="mt-1.5 font-mono text-xl sm:text-2xl font-medium tabular-nums text-[#0B1320]">
              35.507 Kanal
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Approx. 4.44 Acres · 1,93,336 sq ft
            </p>
          </div>

          <div className="p-5 sm:p-6 sm:border-l sm:border-slate-200 lg:border-l-0">
            <p className="text-xs font-medium text-slate-500">Total Perimeter</p>
            <p className="mt-1.5 font-mono text-xl sm:text-2xl font-medium tabular-nums text-[#0B1320]">
              {PROPERTY.perimeterFeet}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Front/side &amp; back 50 ft wide roads
            </p>
          </div>

          <div className="p-5 sm:p-6 sm:border-t sm:border-slate-200 lg:border-t-0">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-500">GPS Coordinates</p>
              <button
                type="button"
                onClick={handleCopyGps}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#9A6E1E] hover:text-[#0B1320] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48327]"
                aria-label="Copy GPS coordinates to clipboard"
              >
                {copiedGps ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <p className="mt-1.5 font-mono text-base sm:text-lg font-medium tabular-nums text-[#0B1320]">
              {PROPERTY.gps.formatted}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Verified parcel centroid in Sidhra
            </p>
          </div>

          <div className="p-5 sm:p-6 sm:border-t sm:border-l sm:border-slate-200 lg:border-t-0 lg:border-l-0">
            <p className="text-xs font-medium text-slate-500">Anchor Distances</p>
            <p className="mt-1.5 font-mono text-xl sm:text-2xl font-medium tabular-nums text-[#0B1320]">
              1 km · 7 km
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Tirupati Balaji · IIT &amp; IIM Jammu
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
