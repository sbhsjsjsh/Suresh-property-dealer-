'use client';

import { useEffect, useState } from 'react';
import { X, ZoomIn, ZoomOut, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BOUNDARY_SEGMENTS, BoundarySegment, PROPERTY } from '@/lib/property-data';
import ParcelBlueprintSvg from '@/components/ParcelBlueprintSvg';

interface SurveyLightboxProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SurveyLightbox({ isOpen, onClose }: SurveyLightboxProps) {
  const [zoomed, setZoomed] = useState(false);
  const [selectedSegment, setSelectedSegment] = useState<BoundarySegment>(
    BOUNDARY_SEGMENTS[0]
  );

  const handleClose = () => {
    setZoomed(false);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setZoomed(false);
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Full parcel cadastral survey blueprint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex flex-col bg-[#0B1320]/96 backdrop-blur-sm"
          onClick={handleClose}
        >
          {/* Top toolbar */}
          <div
            className="flex items-center justify-between gap-4 border-b border-white/10 px-4 sm:px-6 py-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">
                {PROPERTY.title} — {PROPERTY.location}
              </p>
              <p className="text-xs font-mono tabular-nums text-slate-300">
                GPS {PROPERTY.gps.formatted} · Perimeter {PROPERTY.perimeterFeet}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 hover:bg-white/20 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A64A]"
              >
                {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                <span>{zoomed ? 'Fit Screen' : 'Zoom In'}</span>
              </button>

              <a
                href={PROPERTY.gps.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 hover:bg-white/20 transition-colors duration-150"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Google Maps</span>
              </a>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close survey blueprint preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/10 text-white hover:bg-white/20 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A64A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Interactive Blueprint Viewport */}
          <div
            className="flex-1 overflow-auto p-4 sm:p-8 flex flex-col items-center justify-center gap-4"
            onClick={handleClose}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`transition-all duration-200 ease-out ${
                zoomed ? 'w-[140%] sm:w-[115%] max-w-5xl' : 'w-full max-w-3xl'
              }`}
            >
              <div className="rounded-xl border border-white/15 bg-[#0B1320] p-2 sm:p-4 shadow-2xl">
                <ParcelBlueprintSvg
                  activeSegmentId={selectedSegment.id}
                  onSelectSegment={(seg) => setSelectedSegment(seg)}
                />
              </div>
            </div>

            {/* Active Segment Readout Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-lg border border-white/15 bg-[#121D2E] px-4 py-3 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
            >
              <div className="text-xs text-slate-300">
                <span className="font-mono text-[#D4A64A] mr-2">{selectedSegment.code}</span>
                <span className="font-medium text-white">{selectedSegment.orientation}</span>
                <span className="mx-2 text-slate-500">·</span>
                <span>{selectedSegment.adjacency}</span>
              </div>
              <div className="font-mono tabular-nums text-sm font-medium text-[#F5C45E] shrink-0">
                {selectedSegment.lengthFt}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
