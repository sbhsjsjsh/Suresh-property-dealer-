export const PROPERTY = {
  brandName: 'Sidhra 35.5',
  title: '35.507 Kanal Prime Highway Land',
  location: 'Sidhra, Jammu',
  corridor: 'Jammu–Srinagar National Highway / Expressway',
  subCorridor: 'Sidhra – Katra Corridor',
  totalAreaKanal: 35.507,
  perimeterFeet: '1,975.72 ft',
  gps: {
    lat: 32.761829,
    lng: 74.913073,
    formatted: '32.761829, 74.913073',
    mapsUrl: 'https://www.google.com/maps?q=32.761829,74.913073',
  },
  contact: {
    phoneRaw: '9797167373',
    phoneDisplay: '+91 97971 67373',
    telHref: 'tel:+919797167373',
    whatsappBase: 'https://wa.me/919797167373',
  },
  heroImagePath: '/images/hero_sidhra_aerial.jpg',
  corridorImagePath: '/images/corridor_hospitality_vision.jpg',
  qualificationNote: 'Serious Buyers, Investors & Developers Only',
  landUseDisclaimer: 'Subject to applicable land-use permissions and official verification.',
} as const;

export interface AreaUnitOption {
  id: 'kanal' | 'acres' | 'sqft' | 'sqyd' | 'marla';
  label: string;
  value: string;
  unitLabel: string;
  formulaNote: string;
}

// Standard Jammu & Kashmir land measurement: 1 Kanal = 20 Marlas = 5,445 sq. ft. = 605 sq. yd. = 0.125 Acres
export const AREA_UNITS: AreaUnitOption[] = [
  {
    id: 'kanal',
    label: 'Kanal',
    value: '35.507',
    unitLabel: 'Kanal',
    formulaNote: 'Official measured area recorded on the property survey sheet.',
  },
  {
    id: 'acres',
    label: 'Acres',
    value: '4.438',
    unitLabel: 'Acres (approx.)',
    formulaNote: 'Calculated at 8 Kanal per Acre (standard J&K revenue conversion).',
  },
  {
    id: 'sqft',
    label: 'Sq. Feet',
    value: '1,93,336',
    unitLabel: 'Sq. Ft. (approx.)',
    formulaNote: 'Calculated at 5,445 sq. ft. per Kanal across the full parcel.',
  },
  {
    id: 'sqyd',
    label: 'Sq. Yards',
    value: '21,482',
    unitLabel: 'Sq. Yd. (approx.)',
    formulaNote: 'Calculated at 605 sq. yd. per Kanal for site planning estimates.',
  },
  {
    id: 'marla',
    label: 'Marla',
    value: '710.14',
    unitLabel: 'Marla (approx.)',
    formulaNote: 'Calculated at 20 Marla per Kanal (standard local subdivision unit).',
  },
];

export interface BoundarySegment {
  id: string;
  code: string;
  orientation: string;
  lengthFt: string;
  adjacency: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  labelX: number;
  labelY: number;
}

// Exact labeled boundary measurements from the attached Sidhra survey map
export const BOUNDARY_SEGMENTS: BoundarySegment[] = [
  {
    id: 'nw',
    code: 'N1',
    orientation: 'North-West Edge',
    lengthFt: '214.06 ft',
    adjacency: '50 ft Wide Road (Back Side)',
    x1: 118,
    y1: 58,
    x2: 242,
    y2: 112,
    labelX: 184,
    labelY: 70,
  },
  {
    id: 'n',
    code: 'N2',
    orientation: 'North Edge',
    lengthFt: '194.99 ft',
    adjacency: '50 ft Wide Road (Back Side)',
    x1: 242,
    y1: 112,
    x2: 334,
    y2: 170,
    labelX: 298,
    labelY: 126,
  },
  {
    id: 'ne',
    code: 'N3',
    orientation: 'North-East Edge',
    lengthFt: '73.78 ft',
    adjacency: 'Eastern Green Belt / Approach',
    x1: 334,
    y1: 170,
    x2: 382,
    y2: 210,
    labelX: 374,
    labelY: 176,
  },
  {
    id: 'e',
    code: 'E1',
    orientation: 'East Boundary',
    lengthFt: '332.02 ft',
    adjacency: 'Adjoining Plantation & Residential Zone',
    x1: 382,
    y1: 210,
    x2: 432,
    y2: 416,
    labelX: 432,
    labelY: 312,
  },
  {
    id: 'se',
    code: 'S1',
    orientation: 'South-East Frontage',
    lengthFt: '161.60 ft',
    adjacency: 'Facing Jammu–Srinagar National Highway',
    x1: 432,
    y1: 416,
    x2: 280,
    y2: 372,
    labelX: 358,
    labelY: 418,
  },
  {
    id: 'sw-step',
    code: 'S2',
    orientation: 'South-West Inner Return',
    lengthFt: '67.04 ft',
    adjacency: 'Highway Link Approach Corner',
    x1: 280,
    y1: 372,
    x2: 264,
    y2: 300,
    labelX: 296,
    labelY: 338,
  },
  {
    id: 'sw',
    code: 'W2',
    orientation: 'Lower West Frontage',
    lengthFt: '88.48 ft',
    adjacency: '50 ft Wide Road (Expressway Connector)',
    x1: 194,
    y1: 316,
    x2: 144,
    y2: 248,
    labelX: 142,
    labelY: 296,
  },
  {
    id: 'w',
    code: 'W1',
    orientation: 'West Frontage',
    lengthFt: '232.26 ft',
    adjacency: '50 ft Wide Road (Main Approach)',
    x1: 144,
    y1: 248,
    x2: 102,
    y2: 112,
    labelX: 92,
    labelY: 184,
  },
];

export interface ConnectivityItem {
  index: string;
  landmark: string;
  distance: string;
  detail: string;
}

export const CONNECTIVITY_HIGHLIGHTS: ConnectivityItem[] = [
  {
    index: '01.',
    landmark: 'Tirupati Balaji Mandir',
    distance: '1 km',
    detail:
      'Immediate proximity to Sri Venkateswara Swamy Temple in Sidhra, anchoring steady year-round religious tourism and hospitality demand.',
  },
  {
    index: '02.',
    landmark: 'IIT Jammu & IIM Jammu',
    distance: 'Approx. 7 km',
    detail:
      'Direct arterial access to both premier national institutes, positioning the corridor for academic, residential, and executive infrastructure.',
  },
  {
    index: '03.',
    landmark: 'Sidhra – Katra Corridor',
    distance: 'On Corridor',
    detail:
      'Situated directly on the primary Sidhra–Katra growth spine alongside the Jammu–Srinagar National Highway / Expressway.',
  },
  {
    index: '04.',
    landmark: 'Katra (Mata Vaishno Devi Base)',
    distance: 'Approx. 40 km',
    detail:
      'Seamless highway connectivity serving millions of annual travelers moving between Jammu and Katra.',
  },
  {
    index: '05.',
    landmark: 'Dual 50 ft Wide Approach Roads',
    distance: 'Front & Back',
    detail:
      'Bounded by a 50 ft wide expressway-link road on the west and a 50 ft wide back road on the north for separated entry and service circulation.',
  },
];

export interface DevelopmentCase {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  siteAdvantage: string;
  spanClass: string;
}

export const DEVELOPMENT_USE_CASES: DevelopmentCase[] = [
  {
    index: '01.',
    title: 'Hospitality & Destination Resort',
    subtitle: 'Hotels · Convention Grounds · Pilgrim Retreats',
    description:
      'With Tirupati Balaji Mandir just 1 km away and Katra 40 km along the same corridor, the 35.507 Kanal footprint comfortably supports a multi-wing hotel, banquet lawns, parking bays, and independent back-of-house logistics.',
    siteAdvantage: 'Dual 50 ft road access enables separate guest arrival and service entry.',
    spanClass: 'md:col-span-7',
  },
  {
    index: '02.',
    title: 'Commercial & Highway Plaza',
    subtitle: 'Retail Hub · Showrooms · Transit Complex',
    description:
      'High-visibility frontage toward the Jammu–Srinagar National Highway / Expressway paired with wide 50 ft perimeter road geometry suits destination retail, automotive plazas, or commercial complexes.',
    siteAdvantage: '161.60 ft south-east highway-facing frontage with 232.26 ft west road edge.',
    spanClass: 'md:col-span-5',
  },
  {
    index: '03.',
    title: 'Institutional & Academic Campus',
    subtitle: 'Education · Healthcare · Training Center',
    description:
      'Located approximately 7 km from both IIT Jammu and IIM Jammu, the contiguous 4.44-acre tract offers quiet green surroundings with direct expressway connectivity for an institutional campus or specialty hospital.',
    siteAdvantage: 'Contiguous 1,975.72 ft perimeter with minimal fragmentation.',
    spanClass: 'md:col-span-5',
  },
  {
    index: '04.',
    title: 'Long-Term Strategic Investment',
    subtitle: 'Land Banking · Joint Development',
    description:
      'Large contiguous parcels with dual 50 ft wide approach roads on the Sidhra–Katra corridor are increasingly scarce. Verified GPS boundaries and expressway adjacency anchor long-horizon capital preservation.',
    siteAdvantage: 'Direct single-parcel holding ready for documentation review.',
    spanClass: 'md:col-span-7',
  },
];
