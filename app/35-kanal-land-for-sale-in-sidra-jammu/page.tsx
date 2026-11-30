import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowRight, ExternalLink, Phone } from 'lucide-react';
import FloatingContactActions from '@/components/FloatingContactActions';
import {
  CopyGpsButton,
  FaqItem,
  SidraFaqAccordion,
  SidraInquiryForm,
  SidraPageHeader,
} from './SidraPageClient';

const PAGE_SLUG = '/35-kanal-land-for-sale-in-sidra-jammu';
const META_TITLE = '35 Kanal Land for Sale in Sidra Jammu | 35.507 Kanal Property';
const META_DESCRIPTION =
  '35.507 Kanal land for sale in Sidra, Jammu by Suresh Property Dealer. Large land parcel with 50 ft wide road access, near Jammu-Srinagar National Highway. Call +91-9797167373 or fill the form for price, documents and site visit.';

const canonicalBase = process.env.APP_URL
  ? process.env.APP_URL.replace(/\/$/, '')
  : '';
const canonicalUrl = canonicalBase ? `${canonicalBase}${PAGE_SLUG}` : PAGE_SLUG;

export const metadata: Metadata = {
  title: META_TITLE,
  description: META_DESCRIPTION,
  keywords: [
    '35 Kanal Land for Sale in Sidra Jammu',
    'land for sale in Sidra Jammu',
    'commercial land for sale in Jammu',
    'large land for sale in Jammu',
    'investment land in Jammu',
    'land near Jammu Srinagar National Highway',
    'hotel project land in Jammu',
    'institutional land for sale in Jammu',
    '35 Kanal land for sale in Jammu',
    'land for sale in Sidhra Jammu',
    'highway facing land for sale in Jammu',
    'land for hotel project in Sidra Jammu',
    'land for commercial development in Jammu',
    'investment property in Sidra Jammu',
    'large commercial plot near NH-44 Jammu',
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: META_TITLE,
    description: META_DESCRIPTION,
    url: canonicalUrl,
    type: 'website',
    siteName: 'Sidra 35.5 Kanal Property',
    images: [
      {
        url: '/images/hero_sidhra_aerial.jpg',
        width: 1200,
        height: 675,
        alt: '35.507 Kanal land for sale in Sidra, Jammu near Jammu-Srinagar National Highway',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: META_TITLE,
    description: META_DESCRIPTION,
    images: ['/images/hero_sidhra_aerial.jpg'],
  },
};

const OVERVIEW_ROWS = [
  { detail: 'Location', info: 'Sidra (Sidhra), Jammu, J&K' },
  { detail: 'Total Area', info: '35.507 Kanal', mono: true },
  { detail: 'Approx. Acres', info: '4.44 Acres', mono: true },
  { detail: 'Approx. Sq. Ft.', info: '193,336 sq. ft.', mono: true },
  { detail: 'Perimeter', info: '1,975.72 ft', mono: true },
  { detail: 'Road Access', info: '50 ft wide roads on two sides' },
  { detail: 'Nearby Highway', info: 'Jammu–Srinagar National Highway (NH-44)' },
  { detail: 'GPS Location', info: '32.761829, 74.913073', mono: true, isGps: true },
];

const LOCATION_ADVANTAGES = [
  {
    index: '01.',
    title: 'Connected to NH-44',
    description:
      'Sidra is connected to the Jammu–Srinagar National Highway, giving smooth access to Jammu city and the wider region.',
  },
  {
    index: '02.',
    title: 'Part of the Sidra–Katra Corridor',
    description:
      "The Sidra–Katra corridor is one of Jammu's most active growth belts, with steady traffic, hospitality demand and expanding commercial activity.",
  },
  {
    index: '03.',
    title: 'Close to Katra Route',
    description:
      'Katra, the base for Vaishno Devi pilgrimage, is approximately 40 km away, which supports hotel, resort and hospitality potential.',
  },
  {
    index: '04.',
    title: 'Near Tirupati Balaji Mandir',
    description:
      "The well-known Tirupati Balaji Mandir is approximately 1 km from the property, adding to the area's visibility and footfall.",
  },
];

const ROAD_CONNECTIVITY = [
  '50 ft wide roads on two sides, giving strong frontage and easy entry and exit',
  'Close to the Jammu–Srinagar National Highway',
  'Suitable for projects that need visibility, truck or bus access and easy customer reach',
];

const COMMERCIAL_USES = [
  'Hotel and resort projects',
  'Hospitality and wellness developments',
  'Commercial complexes and retail',
  'Institutional projects such as schools, colleges and hospitals',
  'Warehousing and logistics',
  'Real estate development',
  'Long-term land banking',
];

const LAND_MEASUREMENTS = [
  { label: 'Total Area', value: '35.507 Kanal' },
  { label: 'Approx. Acres', value: '4.44 Acres' },
  { label: 'Approx. Sq. Ft.', value: '193,336 sq. ft.' },
  { label: 'Perimeter', value: '1,975.72 ft' },
  { label: 'Road Frontage', value: '50 ft wide roads on two sides' },
];

const NEARBY_LANDMARKS = [
  'Tirupati Balaji Mandir (approx. 1 km)',
  'Jammu–Srinagar National Highway (NH-44)',
  'Sidra–Katra corridor',
  'Katra (approx. 40 km)',
  'Leading educational institutions in the wider Jammu region',
];

const BUYER_PROFILES = [
  {
    index: '01.',
    title: 'Hotel and Hospitality Developers',
    description:
      'Build a hotel or resort on a highway-connected parcel on the route towards Katra.',
    span: 'md:col-span-7',
  },
  {
    index: '02.',
    title: 'Commercial Developers',
    description:
      'Plan retail, offices or mixed-use projects with strong road frontage.',
    span: 'md:col-span-5',
  },
  {
    index: '03.',
    title: 'Institutions and Trusts',
    description:
      'Set up a school, college, hospital or institution on a large, accessible parcel.',
    span: 'md:col-span-5',
  },
  {
    index: '04.',
    title: 'Investors and Land Bankers',
    description:
      'Hold a large parcel in a growing corridor for long-term appreciation.',
    span: 'md:col-span-7',
  },
];

const DOCUMENT_CHECKLIST = [
  'Asking price and price per Kanal',
  'Ownership and land-use documents',
  'Khasra numbers, Jamabandi and mutation records',
  'Exact road frontage and site layout',
  'Electricity and water availability',
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Where is the 35.507 Kanal land located?',
    answer:
      'The property is in Sidra (Sidhra), Jammu, Jammu and Kashmir, near the Jammu–Srinagar National Highway.',
  },
  {
    question: 'What is the total land area?',
    answer:
      'The total area is 35.507 Kanal, approximately 4.44 acres or 193,336 sq. ft.',
  },
  {
    question: 'Is the land suitable for commercial development?',
    answer:
      'It can be considered for commercial, hospitality and institutional projects, subject to applicable land-use permissions.',
  },
  {
    question: 'What is the road access?',
    answer: 'The property has 50 ft wide roads on two sides.',
  },
  {
    question: 'Is the land near the highway?',
    answer:
      'Yes. Sidra is connected to the Jammu–Srinagar National Highway (NH-44).',
  },
  {
    question: 'What is the price of the land?',
    answer:
      'Price depends on the final deal and documents. Fill the form or call +91-9797167373 for the latest price.',
  },
  {
    question: 'How can I book a site visit?',
    answer:
      'Fill the form or call +91-9797167373 and our team will arrange your visit.',
  },
];

export default function SidraLandListingPage() {
  const realEstateSchema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: '35.507 Kanal Land for Sale in Sidra, Jammu',
    description: META_DESCRIPTION,
    url: canonicalUrl,
    telephone: '+91-9797167373',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Sidra (Sidhra), Jammu',
      addressRegion: 'Jammu and Kashmir',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 32.761829,
      longitude: 74.913073,
    },
    floorSize: {
      '@type': 'QuantitativeValue',
      value: 193336,
      unitCode: 'FTK',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-[#0B1320]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(realEstateSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <SidraPageHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-slate-200/80 bg-slate-50 pt-10 pb-14 sm:pt-14 sm:pb-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-slate-500">
                    <span className="text-[#9A6E1E]">Sidra (Sidhra), Jammu</span>
                    <span aria-hidden="true">·</span>
                    <span>Sidra–Katra Corridor</span>
                    <span aria-hidden="true">·</span>
                    <span>NH-44</span>
                  </div>

                  <h1
                    className="mt-4 font-serif font-semibold tracking-tight text-[#0B1320] text-balance"
                    style={{
                      fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                      lineHeight: 1.08,
                    }}
                  >
                    35.507 Kanal Land for Sale in Sidra, Jammu
                  </h1>

                  <p className="mt-4 text-lg sm:text-xl font-medium text-[#0B1320]/90">
                    Large Highway-Connected Land Parcel with 50 ft Wide Roads on Two Sides
                  </p>

                  <p className="mt-4 text-base leading-relaxed text-slate-600">
                    Large, well-connected land parcels are rare in Jammu. This{' '}
                    <strong className="font-semibold text-[#0B1320]">
                      35.507 Kanal land for sale in Sidra, Jammu
                    </strong>{' '}
                    (approx. 4.44 acres) sits in the fast-growing Sidra–Katra corridor,
                    close to the Jammu–Srinagar National Highway. It is a strong option
                    for commercial development, hospitality projects, institutional use
                    and long-term investment.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-5">
                    <a
                      href="#inquiry-form"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#0B1320] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#1A283D] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48327]"
                    >
                      <span>Get Price &amp; Documents – Fill the Form</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>

                    <a
                      href="tel:+919797167373"
                      className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#0B1320] whitespace-nowrap shrink-0 hover:text-[#9A6E1E] transition-colors duration-150"
                    >
                      <Phone className="h-4 w-4 text-[#9A6E1E]" />
                      <span className="font-mono tabular-nums">
                        Call Now: +91-9797167373
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col">
                <div className="relative min-h-[280px] sm:min-h-[360px] lg:h-full overflow-hidden rounded-xl border border-slate-200 bg-[#0B1320]">
                  <Image
                    src="/images/hero_sidhra_aerial.jpg"
                    alt="Aerial view of the 35.507 Kanal land parcel for sale in Sidra, Jammu near NH-44 with 50 ft wide roads on two sides"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B1320]/90 via-[#0B1320]/45 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5 text-white">
                    <div>
                      <p className="font-mono text-xs tabular-nums text-[#F5C45E]">
                        GPS 32.761829, 74.913073
                      </p>
                      <p className="mt-0.5 text-sm font-medium">
                        35.507 Kanal · 50 ft Wide Roads on Two Sides
                      </p>
                    </div>
                    <a
                      href="https://www.google.com/maps?q=32.761829,74.913073"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-white/95 px-3 py-1.5 text-xs font-medium text-[#0B1320] whitespace-nowrap shrink-0 hover:bg-white transition-colors"
                    >
                      <span>View Map</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Property Overview Table */}
        <section id="overview" className="border-b border-slate-200/80 bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-[#9A6E1E]">
                  Key Specifications
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1320]">
                  Property Overview – 35.507 Kanal Land in Sidra
                </h2>
              </div>

              <a
                href="#inquiry-form"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#0B1320] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#1A283D] transition-colors duration-150"
              >
                <span>Request Price &amp; Site Visit – Fill the Form</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50">
                      <th
                        scope="col"
                        className="px-5 py-3.5 text-xs font-semibold text-slate-600 w-2/5 sm:w-1/3"
                      >
                        Detail
                      </th>
                      <th
                        scope="col"
                        className="px-5 py-3.5 text-xs font-semibold text-slate-600"
                      >
                        Information
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm sm:text-base">
                    {OVERVIEW_ROWS.map((row) => (
                      <tr key={row.detail} className="hover:bg-slate-50/70">
                        <th
                          scope="row"
                          className="px-5 py-4 font-medium text-slate-600 align-top"
                        >
                          {row.detail}
                        </th>
                        <td
                          className={`px-5 py-4 text-[#0B1320] ${
                            row.mono ? 'font-mono tabular-nums font-medium' : 'font-medium'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <span>{row.info}</span>
                            {row.isGps && <CopyGpsButton />}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Location Advantages + Road Connectivity */}
        <section id="location" className="border-b border-slate-200/80 bg-slate-50 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-[#9A6E1E]">
                Corridor &amp; Access
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1320] text-balance">
                Location Advantages of Sidra, Jammu
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {LOCATION_ADVANTAGES.map((item) => (
                <article
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7"
                >
                  <p className="font-mono text-xs font-medium text-[#9A6E1E]">
                    {item.index}
                  </p>
                  <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-[#0B1320]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            {/* Road Connectivity + Nearby Landmarks + Land Measurements */}
            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1320]">
                  Road Connectivity and Highway Access
                </h2>
                <ul className="mt-5 space-y-3.5 text-sm sm:text-base leading-relaxed text-slate-700">
                  {ROAD_CONNECTIVITY.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 border-b border-slate-100 pb-3.5 last:border-b-0 last:pb-0"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9A6E1E]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-slate-200 pt-6">
                  <h2 className="font-serif text-2xl font-semibold text-[#0B1320]">
                    Nearby Landmarks and Institutions
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-slate-700">
                    {NEARBY_LANDMARKS.map((landmark) => (
                      <li key={landmark} className="flex items-start gap-3">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B1320]"
                          aria-hidden="true"
                        />
                        <span>{landmark}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col gap-6">
                <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1320]">
                    Land Area and Property Measurements
                  </h2>
                  <dl className="mt-5 divide-y divide-slate-200 border-t border-b border-slate-200">
                    {LAND_MEASUREMENTS.map((item) => (
                      <div
                        key={item.label}
                        className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <dt className="text-sm font-medium text-slate-600">
                          {item.label}
                        </dt>
                        <dd className="font-mono text-sm sm:text-base font-medium tabular-nums text-[#0B1320]">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#0B1320]">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src="/images/corridor_hospitality_vision.jpg"
                      alt="Illustrative hospitality and commercial development setting in Sidra, Jammu"
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Commercial and Investment Potential + Who Should Buy */}
        <section id="potential" className="border-b border-slate-200/80 bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="text-xs sm:text-sm font-medium text-[#9A6E1E]">
                  Development Scope
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1320] text-balance">
                  Commercial and Investment Potential
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  A land parcel of this size gives you room to plan big. Subject to
                  applicable land-use permissions, it can suit a wide range of
                  commercial, hospitality, and institutional developments.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  Two-side road access and highway proximity make the parcel easier to
                  plan, develop and market.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
                  <h3 className="text-sm font-semibold text-[#0B1320]">
                    Suitable Project Categories (Subject to Applicable Land-Use Permissions)
                  </h3>
                  <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {COMMERCIAL_USES.map((useCase, idx) => (
                      <li
                        key={useCase}
                        className="flex items-start gap-2.5 rounded-lg border border-slate-200/90 bg-white px-4 py-3 text-sm text-[#0B1320]"
                      >
                        <span className="font-mono text-xs font-medium text-[#9A6E1E] pt-0.5">
                          0{idx + 1}.
                        </span>
                        <span>{useCase}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Who Should Buy This Land? */}
            <div className="mt-16 border-t border-slate-200 pt-14">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1320]">
                Who Should Buy This Land?
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
                {BUYER_PROFILES.map((buyer) => (
                  <article
                    key={buyer.title}
                    className={`${buyer.span} rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7`}
                  >
                    <span className="font-mono text-xs font-medium text-[#9A6E1E]">
                      {buyer.index}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0B1320]">
                      {buyer.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
                      {buyer.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Property Documents, Site Visit & Lead Form */}
        <section id="inquiry-form" className="bg-[#0B1320] py-16 sm:py-24 text-white">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="text-xs sm:text-sm font-medium text-[#F5C45E]">
                  Verified Due Diligence
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
                  Property Documents and Site Visit
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Serious buyers can request the following details through the form or by
                  phone:
                </p>

                <ul className="mt-6 divide-y divide-white/10 border-t border-b border-white/10 text-sm sm:text-base text-slate-200">
                  {DOCUMENT_CHECKLIST.map((doc, idx) => (
                    <li key={doc} className="flex items-start gap-3 py-3.5">
                      <span className="font-mono text-xs text-[#F5C45E] pt-1">
                        0{idx + 1}.
                      </span>
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-sm sm:text-base leading-relaxed text-slate-300">
                  Book a site visit to see the land, the road access and the surroundings
                  in person.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="tel:+919797167373"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#D4A64A] px-5 py-2.5 text-sm font-medium text-[#0B1320] whitespace-nowrap shrink-0 hover:bg-[#E0B762] transition-colors duration-150"
                  >
                    <Phone className="h-4 w-4" />
                    <span className="font-mono tabular-nums">
                      Call Now: +91-9797167373
                    </span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <SidraInquiryForm />
              </div>
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section id="faqs" className="border-b border-slate-200/80 bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <p className="text-xs sm:text-sm font-medium text-[#9A6E1E]">
              Buyer Questions
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1320]">
              Frequently Asked Questions (FAQs)
            </h2>

            <div className="mt-8">
              <SidraFaqAccordion items={FAQ_ITEMS} />
            </div>
          </div>
        </section>

        {/* Final Conversion CTA Section */}
        <section className="bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1320] text-balance">
              Own a Prime Large Land Parcel in Sidra, Jammu
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              Large, highway-connected parcels with two-side road access don&apos;t stay
              available for long. Fill the form or call now to get the price, documents
              and site visit details.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#inquiry-form"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#0B1320] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#1A283D] transition-colors duration-150"
              >
                <span>Book a Site Visit – Fill the Form</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="tel:+919797167373"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-[#0B1320] whitespace-nowrap shrink-0 hover:bg-slate-100 transition-colors duration-150"
              >
                <Phone className="h-4 w-4 text-[#9A6E1E]" />
                <span className="font-mono tabular-nums">
                  Call Now: +91-9797167373
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white pt-10 pb-28 sm:py-12 text-slate-600">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-serif text-lg font-semibold text-[#0B1320]">
                35.507 Kanal Land for Sale in Sidra, Jammu
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Sidra (Sidhra), Jammu, J&amp;K · NH-44 · GPS 32.761829, 74.913073
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600"
            >
              <a href="#overview" className="hover:text-[#0B1320]">
                Overview
              </a>
              <a href="#location" className="hover:text-[#0B1320]">
                Location
              </a>
              <a href="#potential" className="hover:text-[#0B1320]">
                Potential
              </a>
              <a href="#faqs" className="hover:text-[#0B1320]">
                FAQs
              </a>
              <a
                href="tel:+919797167373"
                className="font-mono tabular-nums text-[#0B1320] hover:text-[#9A6E1E]"
              >
                +91-9797167373
              </a>
            </nav>
          </div>

          <p className="mt-8 border-t border-slate-200 pt-6 text-xs text-slate-500">
            All measurements and distances are approximate and subject to official
            verification. Development options including hotel, commercial, and
            institutional projects are subject to applicable land-use permissions.
          </p>
        </div>
      </footer>

      <FloatingContactActions />
    </div>
  );
}
