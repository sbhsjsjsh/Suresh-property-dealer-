'use client';

import { MessageCircle, Phone } from 'lucide-react';
import { PROPERTY } from '@/lib/property-data';

export default function FloatingContactActions() {
  const whatsappUrl = `${PROPERTY.contact.whatsappBase}?text=${encodeURIComponent(
    `Hello, I am interested in the 35.507 Kanal land parcel in Sidhra, Jammu (GPS: ${PROPERTY.gps.formatted}). Please share price, property documents, and site visit details.`
  )}`;

  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3 sm:bottom-6 sm:right-6"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp about Sidhra 35.507 Kanal parcel"
        title={`WhatsApp ${PROPERTY.contact.phoneDisplay}`}
        className="flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-full bg-[#15803D] text-white shadow-lg ring-1 ring-black/10 transition-transform duration-150 hover:scale-105 hover:bg-[#166534] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
      >
        <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
      </a>

      <a
        href={PROPERTY.contact.telHref}
        aria-label={`Call ${PROPERTY.contact.phoneDisplay}`}
        title={`Call ${PROPERTY.contact.phoneDisplay}`}
        className="flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-full bg-[#0B1320] text-[#F5C45E] shadow-lg ring-1 ring-[#D4A64A]/40 transition-transform duration-150 hover:scale-105 hover:bg-[#1A283D] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A64A]"
      >
        <Phone className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
      </a>
    </div>
  );
}
