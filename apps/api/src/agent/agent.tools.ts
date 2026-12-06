import { tool } from '@langchain/core/tools';
import { z } from 'zod';
import { InquiriesService } from '../inquiries/inquiries.service';
import {
  CatalogProperty,
  GERMAN_PROPERTIES_CATALOG,
} from './data/properties.catalog';

export interface ValuationEstimateResult {
  city: string;
  propertyType: string;
  units: number;
  annualNetRentEur: number;
  condition: string;
  multiplierLow: number;
  multiplierHigh: number;
  estimatedOfferLowEur: number;
  estimatedOfferHighEur: number;
  advisorDesk: string;
}

export interface AgentToolArtifacts {
  properties: CatalogProperty[];
  valuation?: ValuationEstimateResult;
  createdInquiry?: {
    referenceCode: string;
    advisorDesk: string;
    status: string;
    message: string;
  };
  inquiryStatus?: {
    referenceCode: string;
    status: string;
    city: string;
    unitsCount: string;
    advisorDesk: string;
    submittedAt: string;
  };
  toolsUsed: string[];
}

function normalizeCityToken(value: string): string {
  return value
    .toLowerCase()
    .replace(/ü/g, 'u')
    .replace(/ö/g, 'o')
    .replace(/ä/g, 'a')
    .replace(/ß/g, 'ss')
    .replace(/cologne/g, 'koln')
    .replace(/keulen/g, 'koln')
    .replace(/munich/g, 'munchen')
    .replace(/munchen/g, 'munchen')
    .replace(/berlijn/g, 'berlin')
    .replace(/noordrijn-westfalen/g, 'nrw')
    .replace(/north rhine-westphalia/g, 'nrw')
    .trim();
}

export function filterCatalogProperties(
  catalog: CatalogProperty[],
  params: {
    cityOrRegion?: string;
    propertyType?: 'apartment' | 'single_family' | 'multi_family' | 'mixed_use';
    minPriceEur?: number;
    maxPriceEur?: number;
    minUnits?: number;
    maxUnits?: number;
    minYieldPercent?: number;
    keyword?: string;
  },
): CatalogProperty[] {
  const cityToken = params.cityOrRegion
    ? normalizeCityToken(params.cityOrRegion)
    : '';
  const keywordToken = params.keyword ? normalizeCityToken(params.keyword) : '';

  return catalog.filter((prop) => {
    if (params.propertyType && prop.propertyType !== params.propertyType) {
      return false;
    }
    if (params.minPriceEur !== undefined && prop.priceEur < params.minPriceEur) {
      return false;
    }
    if (params.maxPriceEur !== undefined && prop.priceEur > params.maxPriceEur) {
      return false;
    }
    if (params.minUnits !== undefined && prop.units < params.minUnits) {
      return false;
    }
    if (params.maxUnits !== undefined && prop.units > params.maxUnits) {
      return false;
    }
    if (
      params.minYieldPercent !== undefined &&
      prop.grossYieldPercent < params.minYieldPercent
    ) {
      return false;
    }
    if (cityToken) {
      const searchableCity = normalizeCityToken(
        `${prop.city} ${prop.district} ${prop.state}`,
      );
      if (!searchableCity.includes(cityToken)) {
        return false;
      }
    }
    if (keywordToken) {
      const searchableText = normalizeCityToken(
        `${prop.title.nl} ${prop.title.en} ${prop.city} ${prop.district} ${prop.state} ${prop.highlights.nl.join(' ')} ${prop.highlights.en.join(' ')} ${prop.energyClass}`,
      );
      if (!searchableText.includes(keywordToken)) {
        return false;
      }
    }
    return true;
  }).sort((a, b) => b.grossYieldPercent - a.grossYieldPercent);
}

export function computeOfferEstimate(params: {
  city: string;
  propertyType: 'apartment' | 'single_family' | 'multi_family' | 'mixed_use';
  units: number;
  annualNetRentEur: number;
  condition: 'good' | 'average' | 'needs_renovation';
}): ValuationEstimateResult {
  const cityNorm = normalizeCityToken(params.city);

  let baseLow = 14.5;
  let baseHigh = 17.5;
  let advisorDesk = 'Germany Direct Acquisition Desk';

  if (/(munchen|hamburg|frankfurt|stuttgart)/.test(cityNorm)) {
    baseLow = 18.5;
    baseHigh = 22.0;
    advisorDesk = /(hamburg)/.test(cityNorm)
      ? 'North Germany Desk'
      : /(frankfurt)/.test(cityNorm)
        ? 'Rhine-Main Acquisition Desk'
        : 'South Germany Desk';
  } else if (/(dusseldorf|koln|berlin|munster|bonn)/.test(cityNorm)) {
    baseLow = 16.5;
    baseHigh = 19.5;
    advisorDesk = /(berlin)/.test(cityNorm)
      ? 'Berlin & East Germany Desk'
      : 'NRW & Rhine-Ruhr Desk';
  } else if (/(essen|dortmund|duisburg|leipzig|bremen|hannover|osnabruck)/.test(cityNorm)) {
    baseLow = 13.5;
    baseHigh = 16.5;
    advisorDesk = /(leipzig)/.test(cityNorm)
      ? 'Berlin & East Germany Desk'
      : /(bremen|hannover|osnabruck)/.test(cityNorm)
        ? 'North Germany Desk'
        : 'NRW & Rhine-Ruhr Desk';
  }

  const conditionAdj =
    params.condition === 'good'
      ? 1.0
      : params.condition === 'needs_renovation'
        ? -2.0
        : 0;

  const multiplierLow = Math.max(10, Number((baseLow + conditionAdj).toFixed(1)));
  const multiplierHigh = Math.max(
    multiplierLow + 2,
    Number((baseHigh + conditionAdj).toFixed(1)),
  );

  const estimatedOfferLowEur =
    Math.round((params.annualNetRentEur * multiplierLow) / 5000) * 5000;
  const estimatedOfferHighEur =
    Math.round((params.annualNetRentEur * multiplierHigh) / 5000) * 5000;

  return {
    city: params.city,
    propertyType: params.propertyType,
    units: params.units,
    annualNetRentEur: params.annualNetRentEur,
    condition: params.condition,
    multiplierLow,
    multiplierHigh,
    estimatedOfferLowEur,
    estimatedOfferHighEur,
    advisorDesk,
  };
}

export function createHuurbakenTools(
  inquiriesService: InquiriesService,
  getCatalog: () => Promise<CatalogProperty[]>,
  artifacts: AgentToolArtifacts,
  locale: 'nl' | 'en',
) {
  const searchHousesTool = tool(
    async (input) => {
      artifacts.toolsUsed.push('search_houses');
      const catalog = await getCatalog();
      const matches = filterCatalogProperties(catalog, input);
      const topMatches = matches.slice(0, 6);
      const existingIds = new Set(artifacts.properties.map((p) => p.id));
      for (const prop of topMatches) {
        if (!existingIds.has(prop.id) && artifacts.properties.length < 6) {
          artifacts.properties.push(prop);
          existingIds.add(prop.id);
        }
      }

      return JSON.stringify({
        totalFound: matches.length,
        properties: topMatches.map((p) => ({
          id: p.id,
          title: p.title[locale],
          city: p.city,
          district: p.district,
          state: p.state,
          propertyType: p.propertyType,
          units: p.units,
          livingAreaSqm: p.livingAreaSqm,
          priceEur: p.priceEur,
          annualNetRentEur: p.annualNetRentEur,
          grossYieldPercent: p.grossYieldPercent,
          energyClass: p.energyClass,
          highlights: p.highlights[locale],
        })),
      });
    },
    {
      name: 'search_houses',
      description:
        'Search Huurbaken’s German rented houses, apartments, multi-family buildings, and mixed-use properties by city/region, property type, budget (EUR), unit count, gross yield %, or keyword.',
      schema: z.object({
        cityOrRegion: z
          .string()
          .optional()
          .describe('German city, district, or state, e.g. Düsseldorf, Köln, Berlin, NRW, Hamburg, Munich, Essen, Münster, Leipzig.'),
        propertyType: z
          .enum(['apartment', 'single_family', 'multi_family', 'mixed_use'])
          .optional()
          .describe('Filter by asset category.'),
        minPriceEur: z.number().optional().describe('Minimum price in EUR.'),
        maxPriceEur: z.number().optional().describe('Maximum price in EUR.'),
        minUnits: z.number().optional().describe('Minimum number of residential/commercial units.'),
        maxUnits: z.number().optional().describe('Maximum number of units.'),
        minYieldPercent: z.number().optional().describe('Minimum gross rental yield percentage (e.g. 5.0).'),
        keyword: z.string().optional().describe('Optional feature keyword such as balcony, garden, Altbau, border, heat pump, energy class.'),
      }),
    },
  );

  const getHouseDetailsTool = tool(
    async ({ propertyId }) => {
      artifacts.toolsUsed.push('get_house_details');
      const catalog = await getCatalog();
      const found = catalog.find(
        (p) => p.id.toUpperCase() === propertyId.trim().toUpperCase(),
      );
      if (!found) {
        return JSON.stringify({ error: `Property ${propertyId} not found.` });
      }
      if (!artifacts.properties.some((p) => p.id === found.id)) {
        artifacts.properties.push(found);
      }
      return JSON.stringify({
        ...found,
        title: found.title[locale],
        highlights: found.highlights[locale],
      });
    },
    {
      name: 'get_house_details',
      description: 'Get full specifications and rental yield metrics for a specific Huurbaken catalog property ID (e.g. HB-PROP-01).',
      schema: z.object({
        propertyId: z.string().describe('Catalog property ID such as HB-PROP-01.'),
      }),
    },
  );

  const estimatePropertyOfferTool = tool(
    async (input) => {
      artifacts.toolsUsed.push('estimate_property_offer');
      const estimate = computeOfferEstimate(input);
      artifacts.valuation = estimate;
      return JSON.stringify(estimate);
    },
    {
      name: 'estimate_property_offer',
      description:
        'Calculate a non-binding indicative direct-purchase offer range (EUR and German rent multiplier Faktor) for a property owner selling a rented home or building in Germany.',
      schema: z.object({
        city: z.string().describe('German city where the property is located.'),
        propertyType: z.enum(['apartment', 'single_family', 'multi_family', 'mixed_use']),
        units: z.number().int().min(1).describe('Number of rented units.'),
        annualNetRentEur: z
          .number()
          .min(1000)
          .describe('Annual net cold rent (Jahreskaltmiete) in EUR.'),
        condition: z
          .enum(['good', 'average', 'needs_renovation'])
          .default('average')
          .describe('Overall building condition.'),
      }),
    },
  );

  const createOwnerInquiryTool = tool(
    async (input) => {
      artifacts.toolsUsed.push('create_owner_inquiry');
      const created = await inquiriesService.create({
        locale,
        propertyType: input.propertyType,
        city: input.city,
        postalCode: input.postalCode,
        unitsCount: input.unitsCount,
        estimatedAnnualRent: 'unknown',
        timeframe: 'exploring',
        ownerName: input.ownerName,
        email: input.email,
        phone: input.phone,
        preferredContactTime: 'anytime',
        notes: input.notes || 'Submitted via Huurbaken AI Property Assistant',
        consentPrivacy: true,
      });

      artifacts.createdInquiry = {
        referenceCode: created.referenceCode,
        advisorDesk: created.advisorDesk,
        status: created.status,
        message: created.message,
      };
      return JSON.stringify(created);
    },
    {
      name: 'create_owner_inquiry',
      description:
        'Submit a direct callback and non-binding offer inquiry to Huurbaken’s acquisition desk ONLY after the user explicitly provides their name, email, phone number, city, and confirms they want Huurbaken to contact them.',
      schema: z.object({
        ownerName: z.string().min(2),
        email: z.string().email(),
        phone: z.string().min(6),
        city: z.string().min(2),
        postalCode: z.string().optional(),
        propertyType: z.enum(['apartment', 'single_family', 'multi_family', 'mixed_use', 'portfolio']),
        unitsCount: z.enum(['1', '2-5', '6-15', '16-40', '40+']),
        notes: z.string().optional(),
      }),
    },
  );

  const checkInquiryStatusTool = tool(
    async ({ referenceCode }) => {
      artifacts.toolsUsed.push('check_inquiry_status');
      try {
        const status = await inquiriesService.findByReferenceCode(referenceCode);
        artifacts.inquiryStatus = status;
        return JSON.stringify(status);
      } catch {
        return JSON.stringify({
          found: false,
          referenceCode,
          message: `No inquiry found for ${referenceCode}`,
        });
      }
    },
    {
      name: 'check_inquiry_status',
      description:
        'Look up the live status of an existing Huurbaken property inquiry using its reference code (e.g. HB-2026-1042).',
      schema: z.object({
        referenceCode: z.string().describe('Reference number like HB-2026-1042.'),
      }),
    },
  );

  return [
    searchHousesTool,
    getHouseDetailsTool,
    estimatePropertyOfferTool,
    createOwnerInquiryTool,
    checkInquiryStatusTool,
  ];
}
