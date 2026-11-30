'use client';

import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { PROPERTY } from '@/lib/property-data';

type BuyerProfile = 'Investor' | 'Developer' | 'Hospitality' | 'Institutional';
type RequestPurpose =
  | 'Price & Commercials'
  | 'Property Documents'
  | 'Guided Site Visit';

const BUYER_PROFILES: BuyerProfile[] = [
  'Investor',
  'Developer',
  'Hospitality',
  'Institutional',
];

const REQUEST_PURPOSES: RequestPurpose[] = [
  'Price & Commercials',
  'Property Documents',
  'Guided Site Visit',
];

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
}

export default function InquirySection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [profile, setProfile] = useState<BuyerProfile>('Investor');
  const [selectedPurposes, setSelectedPurposes] = useState<RequestPurpose[]>([
    'Price & Commercials',
    'Property Documents',
  ]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const togglePurpose = (purpose: RequestPurpose) => {
    setSelectedPurposes((prev) =>
      prev.includes(purpose)
        ? prev.length > 1
          ? prev.filter((p) => p !== purpose)
          : prev
        : [...prev, purpose]
    );
  };

  const buildInquirySummary = () => {
    const lines = [
      `Inquiry: 35.507 Kanal Land — Sidhra, Jammu (GPS: ${PROPERTY.gps.formatted})`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Buyer Profile: ${profile}`,
      `Requested: ${selectedPurposes.join(', ')}`,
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

    const cleanedPhone = phone.replace(/[^\d+]/g, '');
    if (cleanedPhone.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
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
      await navigator.clipboard.writeText(buildInquirySummary());
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2000);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROPERTY.contact.phoneRaw);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  };

  const whatsappDirectUrl = `${PROPERTY.contact.whatsappBase}?text=${encodeURIComponent(
    `Hello, I am interested in the 35.507 Kanal land parcel in Sidhra, Jammu (${PROPERTY.gps.formatted}). Please share price, property documents, and site visit details.`
  )}`;

  const whatsappBriefUrl = `${PROPERTY.contact.whatsappBase}?text=${encodeURIComponent(
    buildInquirySummary()
  )}`;

  return (
    <section id="inquire" className="bg-[#0B1320] py-16 sm:py-24 text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Seller Contact & Qualification */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium text-[#F5C45E]">
              Direct Property Inquiry
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
              Request Pricing, Documents &amp; Site Visit
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Pricing, ownership records, demarcation details, and on-site walkthroughs
              are shared directly with qualified buyers. Reach out by phone, WhatsApp,
              or the inquiry form.
            </p>

            {/* Primary Contact Block */}
            <div className="mt-8 rounded-xl border border-white/15 bg-[#121D2E] p-6">
              <p className="text-xs font-medium text-slate-400">
                Direct Contact Number
              </p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <a
                  href={PROPERTY.contact.telHref}
                  className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-white hover:text-[#F5C45E] transition-colors duration-150"
                >
                  {PROPERTY.contact.phoneRaw}
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 hover:bg-white/15 transition-colors duration-150"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#F5C45E]" />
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

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={PROPERTY.contact.telHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#D4A64A] px-4 py-2.5 text-sm font-medium text-[#0B1320] whitespace-nowrap shrink-0 hover:bg-[#E0B762] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>

                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-white/15 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A64A]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp DM</span>
                </a>
              </div>
            </div>

            {/* Key Site Reference */}
            <dl className="mt-8 divide-y divide-white/10 border-t border-b border-white/10 text-sm">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-slate-400">Parcel Area</dt>
                <dd className="font-mono tabular-nums text-white">35.507 Kanal</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-slate-400">Perimeter</dt>
                <dd className="font-mono tabular-nums text-white">
                  {PROPERTY.perimeterFeet}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-slate-400">GPS Coordinates</dt>
                <dd className="font-mono tabular-nums text-white">
                  <a
                    href={PROPERTY.gps.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#F5C45E] transition-colors duration-150"
                  >
                    <span>{PROPERTY.gps.formatted}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-slate-400">Eligibility</dt>
                <dd className="text-right font-medium text-[#F5C45E]">
                  {PROPERTY.qualificationNote}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Validated Site Visit & Document Request Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 text-[#0B1320]">
              {!submitted ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#0B1320]">
                      Schedule a Private Site Visit or Document Briefing
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Prepare a structured inquiry brief to send directly via WhatsApp or
                      share with the owner on call.
                    </p>
                  </div>

                  {/* Buyer Profile Selector */}
                  <div>
                    <span className="block text-xs font-semibold text-slate-700 mb-2">
                      Buyer Profile
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Buyer profile"
                      className="grid grid-cols-2 gap-2 sm:grid-cols-4"
                    >
                      {BUYER_PROFILES.map((item) => {
                        const active = profile === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setProfile(item)}
                            className={`min-h-[42px] rounded-md border px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48327] ${
                              active
                                ? 'border-[#0B1320] bg-[#0B1320] text-white'
                                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Contact Inputs */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Rajesh Sharma"
                        className="w-full min-h-[44px] rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1320] placeholder:text-slate-400 focus:border-[#0B1320] focus:outline-none focus:ring-2 focus:ring-[#B48327]/25"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-medium text-red-700">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full min-h-[44px] rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#0B1320] placeholder:font-sans placeholder:text-slate-400 focus:border-[#0B1320] focus:outline-none focus:ring-2 focus:ring-[#B48327]/25"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="name@organization.com"
                      className="w-full min-h-[44px] rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1320] placeholder:text-slate-400 focus:border-[#0B1320] focus:outline-none focus:ring-2 focus:ring-[#B48327]/25"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Information Requested */}
                  <div>
                    <span className="block text-xs font-semibold text-slate-700 mb-2">
                      Information Requested
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {REQUEST_PURPOSES.map((purpose) => {
                        const checked = selectedPurposes.includes(purpose);
                        return (
                          <button
                            key={purpose}
                            type="button"
                            aria-pressed={checked}
                            onClick={() => togglePurpose(purpose)}
                            className={`inline-flex min-h-[40px] items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48327] ${
                              checked
                                ? 'border-[#9A6E1E] bg-[#9A6E1E]/10 text-[#0B1320]'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                            }`}
                          >
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded border ${
                                checked
                                  ? 'border-[#9A6E1E] bg-[#9A6E1E] text-white'
                                  : 'border-slate-300 bg-white'
                              }`}
                            >
                              {checked && <Check className="h-3 w-3" />}
                            </span>
                            <span>{purpose}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-notes"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Intended Use or Preferred Visit Window (Optional)
                    </label>
                    <textarea
                      id="inquiry-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share your development plan, preferred date for site inspection, or specific documents required."
                      className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1320] placeholder:text-slate-400 focus:border-[#0B1320] focus:outline-none focus:ring-2 focus:ring-[#B48327]/25"
                    />
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#0B1320] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#1A283D] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48327]"
                    >
                      <Send className="h-4 w-4" />
                      <span>Prepare Direct Inquiry</span>
                    </button>

                    <p className="text-xs text-slate-500">
                      Direct owner inquiry · No broker intermediaries
                    </p>
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800">
                      <Check className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-[#0B1320]">
                        Inquiry Brief Ready
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        Your details for the 35.507 Kanal Sidhra parcel are formatted
                        below. Dispatch immediately via WhatsApp or call{' '}
                        <span className="font-mono font-medium text-[#0B1320]">
                          {PROPERTY.contact.phoneRaw}
                        </span>
                        .
                      </p>
                    </div>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800">
                    {buildInquirySummary()}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappBriefUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#0B1320] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#1A283D] transition-colors duration-150"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-[#0B1320] whitespace-nowrap shrink-0 hover:bg-slate-50 transition-colors duration-150"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-700" />
                          <span>Brief Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex min-h-[46px] items-center px-3 py-2 text-sm font-medium text-slate-600 hover:text-[#0B1320] transition-colors duration-150"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
