import type { PropertyType } from '../../inquiries/dto/create-inquiry.dto';

export interface CatalogProperty {
  id: string;
  title: { nl: string; en: string };
  city: string;
  district: string;
  state: string;
  propertyType: Exclude<PropertyType, 'portfolio'>;
  units: number;
  livingAreaSqm: number;
  priceEur: number;
  annualNetRentEur: number;
  grossYieldPercent: number;
  yearBuilt: number;
  energyClass: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  occupancy: string;
  image: string;
  highlights: { nl: string[]; en: string[] };
}

/**
 * Fictional test catalog of German rented residential homes and buildings
 * used by the Huurbaken AI House Finder & Acquisition Advisor.
 */
export const GERMAN_PROPERTIES_CATALOG: CatalogProperty[] = [
  {
    id: 'HB-PROP-01',
    title: {
      nl: 'Verhuurde Altbau-meergezinswoning in Düsseldorf-Bilk',
      en: 'Tenanted Altbau Multi-Family Building in Düsseldorf-Bilk',
    },
    city: 'Düsseldorf',
    district: 'Bilk',
    state: 'North Rhine-Westphalia (NRW)',
    propertyType: 'multi_family',
    units: 8,
    livingAreaSqm: 610,
    priceEur: 1480000,
    annualNetRentEur: 76960,
    grossYieldPercent: 5.2,
    yearBuilt: 1912,
    energyClass: 'D',
    occupancy: '100% rented',
    image: '/images/residential-brick.jpg',
    highlights: {
      nl: ['Volledig verhuurd aan langjarige huurders', 'Gerenoveerd dak (2021)', 'Nabij universiteit en tramhalte'],
      en: ['100% leased to long-standing tenants', 'Renovated roof (2021)', 'Near university and tram links'],
    },
  },
  {
    id: 'HB-PROP-02',
    title: {
      nl: 'Verhuurd 3-kamerappartement nabij de Rijn',
      en: 'Rented 3-Room Apartment near the Rhine',
    },
    city: 'Düsseldorf',
    district: 'Unterbilk',
    state: 'North Rhine-Westphalia (NRW)',
    propertyType: 'apartment',
    units: 1,
    livingAreaSqm: 84,
    priceEur: 345000,
    annualNetRentEur: 16560,
    grossYieldPercent: 4.8,
    yearBuilt: 1998,
    energyClass: 'C',
    occupancy: '100% rented',
    image: '/images/hero-berlin.jpg',
    highlights: {
      nl: ['Zonnig balkon op het zuidwesten', 'Stabiel huurcontract sinds 2019', 'Actieve en gezonde VvE (WEG)'],
      en: ['Sunny south-west balcony', 'Stable lease since 2019', 'Well-funded homeowners association (WEG)'],
    },
  },
  {
    id: 'HB-PROP-03',
    title: {
      nl: 'Verhuurde twee-onder-een-kapwoning met tuin',
      en: 'Rented Semi-Detached Family Home with Garden',
    },
    city: 'Münster',
    district: 'Gievenbeck',
    state: 'North Rhine-Westphalia (NRW)',
    propertyType: 'single_family',
    units: 1,
    livingAreaSqm: 138,
    priceEur: 495000,
    annualNetRentEur: 22275,
    grossYieldPercent: 4.5,
    yearBuilt: 2006,
    energyClass: 'B',
    occupancy: '100% rented',
    image: '/images/berlin-housing.jpg',
    highlights: {
      nl: ['Populaire gezinswijk dicht bij Nederlandse grens', 'Warmtepomp geïnstalleerd', 'Langjarig verhuurd aan gezin'],
      en: ['Popular family district close to the Dutch border', 'Heat pump installed', 'Long-term family tenancy'],
    },
  },
  {
    id: 'HB-PROP-04',
    title: {
      nl: 'Stedelijk woon- en winkelpand in Köln-Ehrenfeld',
      en: 'Urban Mixed-Use Building in Cologne-Ehrenfeld',
    },
    city: 'Köln',
    district: 'Ehrenfeld',
    state: 'North Rhine-Westphalia (NRW)',
    propertyType: 'mixed_use',
    units: 10,
    livingAreaSqm: 820,
    priceEur: 2250000,
    annualNetRentEur: 121500,
    grossYieldPercent: 5.4,
    yearBuilt: 1958,
    energyClass: 'D',
    occupancy: '100% rented',
    image: '/images/boulevard-berlin.jpg',
    highlights: {
      nl: ['8 woningen + 2 buurtwinkels (78% wonen)', 'Sterke huurgroei in Ehrenfeld', 'Geen directe CapEx vereist'],
      en: ['8 apartments + 2 neighborhood shops (78% residential)', 'Strong rental demand in Ehrenfeld', 'No immediate CapEx required'],
    },
  },
  {
    id: 'HB-PROP-05',
    title: {
      nl: 'Hoogrenderende meergezinswoning in Essen-Rüttenscheid',
      en: 'High-Yield Multi-Family Building in Essen-Rüttenscheid',
    },
    city: 'Essen',
    district: 'Rüttenscheid',
    state: 'North Rhine-Westphalia (NRW)',
    propertyType: 'multi_family',
    units: 12,
    livingAreaSqm: 890,
    priceEur: 1320000,
    annualNetRentEur: 80520,
    grossYieldPercent: 6.1,
    yearBuilt: 1964,
    energyClass: 'E',
    occupancy: '100% rented',
    image: '/images/residential-brick.jpg',
    highlights: {
      nl: ['Sterk bruto rendement van 6,1%', 'Gewilde wijk Rüttenscheid', 'Verduurzamingspotentieel met subsidie'],
      en: ['Strong 6.1% gross rental yield', 'Sought-after Rüttenscheid district', 'Energy upgrade upside'],
    },
  },
  {
    id: 'HB-PROP-06',
    title: {
      nl: 'Verhuurde eengezinswoning nabij de grens in Osnabrück',
      en: 'Rented Single-Family House near the Border in Osnabrück',
    },
    city: 'Osnabrück',
    district: 'Westerberg',
    state: 'Lower Saxony',
    propertyType: 'single_family',
    units: 1,
    livingAreaSqm: 124,
    priceEur: 365000,
    annualNetRentEur: 18615,
    grossYieldPercent: 5.1,
    yearBuilt: 1989,
    energyClass: 'C',
    occupancy: '100% rented',
    image: '/images/berlin-housing.jpg',
    highlights: {
      nl: ['Op 45 min van Enschede', 'Ruime achtertuin en garage', 'Betrouwbare huurders sinds 2017'],
      en: ['45 min from the Dutch border (Enschede)', 'Spacious backyard and garage', 'Reliable tenants since 2017'],
    },
  },
  {
    id: 'HB-PROP-07',
    title: {
      nl: 'Bakstenen appartementencomplex in Hamburg-Eimsbüttel',
      en: 'Brick Apartment Block in Hamburg-Eimsbüttel',
    },
    city: 'Hamburg',
    district: 'Eimsbüttel',
    state: 'Hamburg',
    propertyType: 'multi_family',
    units: 14,
    livingAreaSqm: 1080,
    priceEur: 3450000,
    annualNetRentEur: 162150,
    grossYieldPercent: 4.7,
    yearBuilt: 1931,
    energyClass: 'D',
    occupancy: '100% rented',
    image: '/images/residential-brick.jpg',
    highlights: {
      nl: ['Karakteristieke rode baksteengevel', 'A-locatie met minimale leegstand', 'Vernieuwde cv-installatie (2023)'],
      en: ['Signature North-German red brick facade', 'Prime A-location with near-zero vacancy', 'Updated heating system (2023)'],
    },
  },
  {
    id: 'HB-PROP-08',
    title: {
      nl: 'Modern verhuurd appartement in Berlijn-Charlottenburg',
      en: 'Modern Rented Apartment in Berlin-Charlottenburg',
    },
    city: 'Berlin',
    district: 'Charlottenburg',
    state: 'Berlin',
    propertyType: 'apartment',
    units: 1,
    livingAreaSqm: 72,
    priceEur: 390000,
    annualNetRentEur: 17160,
    grossYieldPercent: 4.4,
    yearBuilt: 2014,
    energyClass: 'B',
    occupancy: '100% rented',
    image: '/images/hero-berlin.jpg',
    highlights: {
      nl: ['Energieklasse B, lift en ondergrondse parkeerplaats', 'Centrale ligging bij Savignyplatz', 'Direct overdraagbaar'],
      en: ['Energy class B, elevator and underground parking', 'Central setting near Savignyplatz', 'Ready for smooth transfer'],
    },
  },
  {
    id: 'HB-PROP-09',
    title: {
      nl: 'Boulevard woon- en winkelpand in Berlijn-Friedrichshain',
      en: 'Boulevard Mixed-Use Building in Berlin-Friedrichshain',
    },
    city: 'Berlin',
    district: 'Friedrichshain',
    state: 'Berlin',
    propertyType: 'mixed_use',
    units: 18,
    livingAreaSqm: 1460,
    priceEur: 4100000,
    annualNetRentEur: 205000,
    grossYieldPercent: 5.0,
    yearBuilt: 1955,
    energyClass: 'D',
    occupancy: '95% rented',
    image: '/images/boulevard-berlin.jpg',
    highlights: {
      nl: ['16 verhuurde woningen + 2 plintruimtes', 'Representatieve natuurstenen gevel', 'Sterke huurdersmix'],
      en: ['16 rented apartments + 2 ground-floor units', 'Distinguished limestone boulevard facade', 'Resilient tenant mix'],
    },
  },
  {
    id: 'HB-PROP-10',
    title: {
      nl: 'Gründerzeit meergezinswoning in Leipzig-Plagwitz',
      en: 'Gründerzeit Multi-Family House in Leipzig-Plagwitz',
    },
    city: 'Leipzig',
    district: 'Plagwitz',
    state: 'Saxony',
    propertyType: 'multi_family',
    units: 9,
    livingAreaSqm: 720,
    priceEur: 1180000,
    annualNetRentEur: 69620,
    grossYieldPercent: 5.9,
    yearBuilt: 1904,
    energyClass: 'D',
    occupancy: '100% rented',
    image: '/images/hero-berlin.jpg',
    highlights: {
      nl: ['Snelst groeiende huurmarkt in Oost-Duitsland', '5,9% bruto rendement', 'Volledig gerenoveerde trappenhuizen'],
      en: ['Fastest-growing rental market in Eastern Germany', '5.9% gross rental yield', 'Fully restored staircases'],
    },
  },
  {
    id: 'HB-PROP-11',
    title: {
      nl: 'Verhuurde rijtjeswoning in Frankfurt-Riedberg',
      en: 'Rented Terraced Home in Frankfurt-Riedberg',
    },
    city: 'Frankfurt am Main',
    district: 'Riedberg',
    state: 'Hesse',
    propertyType: 'single_family',
    units: 1,
    livingAreaSqm: 142,
    priceEur: 685000,
    annualNetRentEur: 30140,
    grossYieldPercent: 4.4,
    yearBuilt: 2016,
    energyClass: 'A',
    occupancy: '100% rented',
    image: '/images/berlin-housing.jpg',
    highlights: {
      nl: ['Top energieklasse A (KfW-55)', 'Uitstekende bereikbaarheid financieel centrum', 'Zorgeloos onderhoudsarm bezit'],
      en: ['Top energy class A (KfW-55)', 'Direct transit to Frankfurt financial district', 'Low-maintenance modern construction'],
    },
  },
  {
    id: 'HB-PROP-12',
    title: {
      nl: 'Klein appartementencomplex in München-Sendling',
      en: 'Boutique Apartment Building in Munich-Sendling',
    },
    city: 'München',
    district: 'Sendling',
    state: 'Bavaria',
    propertyType: 'multi_family',
    units: 6,
    livingAreaSqm: 495,
    priceEur: 2890000,
    annualNetRentEur: 121380,
    grossYieldPercent: 4.2,
    yearBuilt: 1974,
    energyClass: 'C',
    occupancy: '100% rented',
    image: '/images/residential-brick.jpg',
    highlights: {
      nl: ['Waardevaste A-locatie in Zuid-Duitsland', '6 ruime balkons en 6 parkeerplaatsen', 'Langjarige huurstabiliteit'],
      en: ['Prime wealth-preservation A-location in Southern Germany', '6 generous balconies and 6 parking bays', 'Long-term tenant stability'],
    },
  },
];
