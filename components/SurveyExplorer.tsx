'use client';

import { useState } from 'react';
import { Check, Copy, ExternalLink, Maximize2 } from 'lucide-react';
import {
  AREA_UNITS,
  AreaUnitOption,
  BOUNDARY_SEGMENTS,
  BoundarySegment,
  PROPERTY,
} from '@/lib/property-data';
import ParcelBlueprintSvg from '@/components/ParcelBlueprintSvg';

interface SurveyExplorerProps {
  onOpenSurveyModal: () => void;
}

export default function SurveyExplorer({ onOpenSurveyModal }: SurveyExplorerProps) {
  const [selectedUnit, setSelectedUnit] = useState<AreaUnitOption>(AREA_UNITS[0]);
  const [activeSegment, setActiveSegment] = useState<BoundarySegment>(
    BOUNDARY_SEGMENTS[0]
  );
  const [copied, setCopied] = useState(false);

  const handleCopyGps = async () => {
    try {
      await navigator.clipboard.writeText(PROPERTY.gps.formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="survey" className="border-b border-slate-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header + Interactive Area Converter */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#9A6E1E]">
              Cadastral Dimensions &amp; Road Geometry
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1320] text-balance">
              Surveyed Boundary Map &amp; Area Breakdown
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Select any boundary edge on the interactive parcel diagram or table below
              to inspect its exact surveyed length and adjacent road infrastructure.
            </p>
          </div>

          {/* Interactive Area Unit Segmented Control */}
          <div className="w-full lg:w-auto">
            <div
              role="tablist"
              aria-label="Convert parcel area unit"
              className="inline-flex w-full sm:w-auto overflow-x-auto rounded-lg bg-slate-100 p-1"
            >
              {AREA_UNITS.map((unit) => {
                const isSelected = unit.id === selectedUnit.id;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedUnit(unit)}
                    className={`min-h-[40px] flex-1 sm:flex-none rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48327] ${
                      isSelected
                        ? 'bg-white text-[#0B1320] shadow-xs'
                        : 'text-slate-600 hover:text-[#0B1320]'
                    }`}
                  >
                    {unit.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Area Readout Bar */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Parcel Size in {selectedUnit.label}
            </p>
            <div className="mt-1 flex items-baseline gap-2.5">
              <span className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-[#0B1320]">
                {selectedUnit.value}
              </span>
              <span className="text-sm font-medium text-slate-600">
                {selectedUnit.unitLabel}
              </span>
            </div>
          </div>
          <p className="max-w-md text-xs sm:text-sm leading-relaxed text-slate-600">
            {selectedUnit.formulaNote}
          </p>
        </div>

        {/* Two-Column Survey Blueprint + Boundary Dimension Ledger */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Architectural Blueprint */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#0B1320] p-3 sm:p-4">
              <ParcelBlueprintSvg
                activeSegmentId={activeSegment.id}
                onSelectSegment={(seg) => setActiveSegment(seg)}
              />

              {/* Blueprint Action Footer */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 px-1">
                <div className="text-xs text-slate-300">
                  <span className="font-mono text-[#F5C45E] mr-2">
                    {activeSegment.code}
                  </span>
                  <span className="font-medium text-white">
                    {activeSegment.orientation}
                  </span>
                  <span className="mx-1.5 text-slate-500">·</span>
                  <span className="font-mono tabular-nums text-white">
                    {activeSegment.lengthFt}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyGps}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 hover:bg-white/15 transition-colors duration-150"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#F5C45E]" />
                        <span>GPS Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy GPS</span>
                      </>
                    )}
                  </button>

                  <a
                    href={PROPERTY.gps.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 hover:bg-white/15 transition-colors duration-150"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Google Maps</span>
                  </a>

                  <button
                    type="button"
                    onClick={onOpenSurveyModal}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md bg-[#D4A64A] px-3 py-1.5 text-xs font-medium text-[#0B1320] whitespace-nowrap shrink-0 hover:bg-[#E0B762] transition-colors duration-150"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>Fullscreen</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Surveyed Boundary Segment Table */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <h3 className="text-sm font-semibold text-[#0B1320]">
                  Surveyed Boundary Segments
                </h3>
                <span className="font-mono text-xs tabular-nums text-slate-500">
                  Total {PROPERTY.perimeterFeet}
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {BOUNDARY_SEGMENTS.map((segment) => {
                  const isActive = segment.id === activeSegment.id;
                  return (
                    <button
                      key={segment.id}
                      type="button"
                      onClick={() => setActiveSegment(segment)}
                      onMouseEnter={() => setActiveSegment(segment)}
                      className={`w-full text-left px-5 py-3.5 transition-colors duration-150 flex items-start justify-between gap-4 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#B48327] ${
                        isActive ? 'bg-slate-50' : 'bg-white hover:bg-slate-50/70'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-mono text-xs font-medium ${
                              isActive ? 'text-[#9A6E1E]' : 'text-slate-400'
                            }`}
                          >
                            {segment.code}
                          </span>
                          <span className="text-sm font-medium text-[#0B1320] truncate">
                            {segment.orientation}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {segment.adjacency}
                        </p>
                      </div>

                      <span
                        className={`font-mono text-sm tabular-nums whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'font-semibold text-[#9A6E1E]'
                            : 'font-medium text-slate-700'
                        }`}
                      >
                        {segment.lengthFt}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-slate-200 bg-slate-50/70 px-5 py-3.5 text-xs text-slate-500">
                All labeled edge dimensions are transcribed from the site survey sheet.
                Full revenue &amp; demarcation records provided upon inquiry.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
