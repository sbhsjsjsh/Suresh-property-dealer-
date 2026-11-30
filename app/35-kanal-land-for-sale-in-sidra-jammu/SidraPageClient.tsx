'use client';

import { useState, useEffect } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Menu,
  MessageSquare,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const PHONE_DISPLAY = '+91-9797167373';
const PHONE_TEL = 'tel:+919797167373';
const WHATSAPP_BASE = 'https://wa.me/919797167373';
const GPS_COORDS = '32.761829, 74.913073';
const GPS_MAPS_URL = 'https://www.google.com/maps?q=32.761829,74.913073';

const NAV_LINKS = [
  { href: '#overview', label: 'Overview' },
  { href: '#location', label: 'Location' },
  { href: '#potential', label: 'Potential' },
  { href: '#faqs', label: 'FAQs' },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export function SidraPageHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 h-16 bg-slate-50/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-tight text-[#0B1320] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B48327]"
        >
          Sidra 35.5 Kanal
        </a>

        <nav
          aria-label="Page navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 whitespace-nowrap shrink-0 text-slate-600 hover:text-[#0B1320] transition-colors duration-150 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B48327]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#inquiry-form"
            className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#0B1320] px-4 py-2 text-xs sm:text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#1A283D] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48327]"
          >
            Book a Site Visit
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 bg-white text-[#0B1320] hover:bg-slate-100 transition-colors duration-150"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile page navigation"
            className="md:hidden border-b border-slate-200 bg-white px-5 py-4 shadow-sm"
          >
            <div className="flex flex-col divide-y divide-slate-100">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center text-base font-medium text-[#0B1320] hover:text-[#9A6E1E] transition-colors duration-150"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PHONE_TEL}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-between pt-2 text-sm font-mono tabular-nums text-[#9A6E1E] font-medium"
              >
                <span>Call Now</span>
                <span>{PHONE_DISPLAY}</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export function CopyGpsButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(GPS_COORDS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label="Copy GPS coordinates"
      className="inline-flex items-center gap-1 text-xs font-medium text-[#9A6E1E] hover:text-[#0B1320] transition-colors duration-150 whitespace-nowrap shrink-0"
    >
      {copied ? (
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
  );
}

export function SidraFaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full min-h-[56px] items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48327]"
            >
              <h3 className="text-base sm:text-lg font-semibold text-[#0B1320]">
                {item.question}
              </h3>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#9A6E1E]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {isOpen && (
              <div className="pb-5 pr-8 text-sm sm:text-base leading-relaxed text-slate-600">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

type BuyerCategory =
  | 'Hotel / Hospitality'
  | 'Commercial Developer'
  | 'Institution / Trust'
  | 'Investor / Land Banker';

type DocumentRequest =
  | 'Asking price & price per Kanal'
  | 'Ownership & land-use documents'
  | 'Khasra, Jamabandi & mutation'
  | 'Road frontage & site layout'
  | 'Book a site visit';

const BUYER_CATEGORIES: BuyerCategory[] = [
  'Hotel / Hospitality',
  'Commercial Developer',
  'Institution / Trust',
  'Investor / Land Banker',
];

const DOCUMENT_REQUESTS: DocumentRequest[] = [
  'Asking price & price per Kanal',
  'Ownership & land-use documents',
  'Khasra, Jamabandi & mutation',
  'Road frontage & site layout',
  'Book a site visit',
];

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
}

export function SidraInquiryForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [buyerType, setBuyerType] = useState<BuyerCategory>('Investor / Land Banker');
  const [requests, setRequests] = useState<DocumentRequest[]>([
    'Asking price & price per Kanal',
    'Book a site visit',
  ]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const toggleRequest = (item: DocumentRequest) => {
    setRequests((prev) =>
      prev.includes(item)
        ? prev.length > 1
          ? prev.filter((r) => r !== item)
          : prev
        : [...prev, item]
    );
  };

  const buildBrief = () => {
    const lines = [
      'Property Inquiry: 35.507 Kanal Land for Sale in Sidra, Jammu',
      `GPS: ${GPS_COORDS}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Buyer Profile: ${buyerType}`,
      `Details Requested: ${requests.join(', ')}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (phone.replace(/[^\d+]/g, '').length < 10) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBrief());
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2000);
    } catch {
      setCopiedBrief(false);
    }
  };

  const whatsappUrl = `${WHATSAPP_BASE}?text=${encodeURIComponent(buildBrief())}`;

  if (submitted) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 text-[#0B1320] space-y-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-emerald-200 bg-emerald-50 text-emerald-800">
            <Check className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#0B1320]">
              Your Inquiry Details Are Ready
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Send your inquiry directly on WhatsApp or call{' '}
              <a
                href={PHONE_TEL}
                className="font-mono font-medium text-[#0B1320] underline underline-offset-2"
              >
                {PHONE_DISPLAY}
              </a>{' '}
              to receive the latest price, documents, and site visit schedule.
            </p>
          </div>
        </div>

        <pre className="whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800">
          {buildBrief()}
        </pre>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#0B1320] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#1A283D] transition-colors duration-150"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Send via WhatsApp</span>
          </a>

          <a
            href={PHONE_TEL}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-[#0B1320] whitespace-nowrap shrink-0 hover:bg-slate-50 transition-colors duration-150"
          >
            <Phone className="h-4 w-4" />
            <span>Call {PHONE_DISPLAY}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyBrief}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-[#0B1320] whitespace-nowrap shrink-0 hover:bg-slate-50 transition-colors duration-150"
          >
            {copiedBrief ? (
              <>
                <Check className="h-4 w-4 text-emerald-700" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy Details</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex min-h-[44px] items-center px-2 py-2 text-sm font-medium text-slate-600 hover:text-[#0B1320]"
          >
            Edit Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 text-[#0B1320] space-y-5"
    >
      <div>
        <h3 className="font-serif text-2xl font-semibold text-[#0B1320]">
          Get Price, Property Documents &amp; Site Visit
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          Fill out the form below or call{' '}
          <a
            href={PHONE_TEL}
            className="font-mono font-medium text-[#0B1320] hover:text-[#9A6E1E]"
          >
            {PHONE_DISPLAY}
          </a>{' '}
          directly.
        </p>
      </div>

      <div>
        <span className="block text-xs font-semibold text-slate-700 mb-2">
          Buyer Profile
        </span>
        <div
          role="radiogroup"
          aria-label="Buyer profile"
          className="grid grid-cols-1 gap-2 sm:grid-cols-2"
        >
          {BUYER_CATEGORIES.map((category) => {
            const active = buyerType === category;
            return (
              <button
                key={category}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setBuyerType(category)}
                className={`min-h-[42px] rounded-md border px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                  active
                    ? 'border-[#0B1320] bg-[#0B1320] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="sidra-name"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="sidra-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Your full name"
            className="w-full min-h-[44px] rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1320] placeholder:text-slate-400 focus:border-[#0B1320] focus:outline-none focus:ring-2 focus:ring-[#B48327]/25"
          />
          {errors.name && (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="sidra-phone"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="sidra-phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            placeholder="+91-98XXXXXXXX"
            className="w-full min-h-[44px] rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#0B1320] placeholder:font-sans placeholder:text-slate-400 focus:border-[#0B1320] focus:outline-none focus:ring-2 focus:ring-[#B48327]/25"
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.phone}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="sidra-email"
          className="block text-xs font-semibold text-slate-700 mb-1.5"
        >
          Email Address (Optional)
        </label>
        <input
          id="sidra-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          placeholder="you@company.com"
          className="w-full min-h-[44px] rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1320] placeholder:text-slate-400 focus:border-[#0B1320] focus:outline-none focus:ring-2 focus:ring-[#B48327]/25"
        />
        {errors.email && (
          <p className="mt-1 text-xs font-medium text-red-700">{errors.email}</p>
        )}
      </div>

      <div>
        <span className="block text-xs font-semibold text-slate-700 mb-2">
          What details would you like?
        </span>
        <div className="flex flex-wrap gap-2">
          {DOCUMENT_REQUESTS.map((item) => {
            const active = requests.includes(item);
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => toggleRequest(item)}
                className={`inline-flex min-h-[38px] items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                  active
                    ? 'border-[#9A6E1E] bg-[#9A6E1E]/10 text-[#0B1320]'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                    active
                      ? 'border-[#9A6E1E] bg-[#9A6E1E] text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {active && <Check className="h-3 w-3" />}
                </span>
                <span>{item}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label
          htmlFor="sidra-notes"
          className="block text-xs font-semibold text-slate-700 mb-1.5"
        >
          Preferred Visit Date or Project Notes (Optional)
        </label>
        <textarea
          id="sidra-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Let us know your preferred site visit date or intended project use."
          className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1320] placeholder:text-slate-400 focus:border-[#0B1320] focus:outline-none focus:ring-2 focus:ring-[#B48327]/25"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
        <button
          type="submit"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#0B1320] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#1A283D] transition-colors duration-150"
        >
          <Send className="h-4 w-4" />
          <span>Request Price &amp; Site Visit</span>
        </button>

        <a
          href={GPS_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#0B1320]"
        >
          <span>View GPS on Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </form>
  );
}
