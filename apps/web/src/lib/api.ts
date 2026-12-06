export type PropertyTypeValue =
  | 'apartment'
  | 'single_family'
  | 'multi_family'
  | 'mixed_use'
  | 'portfolio';

export type UnitRangeValue = '1' | '2-5' | '6-15' | '16-40' | '40+';

export type RentRangeValue =
  | 'under_25k'
  | '25k_75k'
  | '75k_200k'
  | 'over_200k'
  | 'unknown';

export type TimeframeValue = 'asap' | '3_months' | '6_months' | 'exploring';

export type ContactTimeValue = 'morning' | 'afternoon' | 'evening' | 'anytime';

export interface CreateInquiryPayload {
  locale: 'nl' | 'en';
  propertyType: PropertyTypeValue;
  city: string;
  postalCode?: string;
  unitsCount: UnitRangeValue;
  estimatedAnnualRent?: RentRangeValue;
  timeframe?: TimeframeValue;
  ownerName: string;
  email: string;
  phone: string;
  preferredContactTime?: ContactTimeValue;
  notes?: string;
  consentPrivacy: boolean;
  website?: string;
}

export interface CreateInquiryResponse {
  referenceCode: string;
  status: 'received' | 'under_review' | 'indicative_offer_ready';
  advisorDesk: string;
  estimatedResponseHours: number;
  submittedAt: string;
  message: string;
}

export interface InquiryStatusResponse {
  referenceCode: string;
  status: 'received' | 'under_review' | 'indicative_offer_ready';
  propertyType: PropertyTypeValue;
  city: string;
  unitsCount: UnitRangeValue;
  advisorDesk: string;
  submittedAt: string;
  estimatedResponseHours: number;
}

export interface AgentPropertyCard {
  id: string;
  title: string;
  city: string;
  district: string;
  state: string;
  propertyType: string;
  units: number;
  livingAreaSqm: number;
  priceEur: number;
  annualNetRentEur: number;
  grossYieldPercent: number;
  yearBuilt: number;
  energyClass: string;
  occupancy: string;
  image: string;
  highlights: string[];
}

export interface AgentValuationEstimate {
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

export interface AgentChatResponse {
  reply: string;
  engine: 'gemini-langchain' | 'langchain-tools-fallback';
  model: string;
  geminiConfigured: boolean;
  toolsUsed: string[];
  properties: AgentPropertyCard[];
  valuation?: AgentValuationEstimate;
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
}

export interface AgentChatHistoryItem {
  role: 'user' | 'assistant';
  content: string;
}

const API_BASE =
  (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000').replace(/\/+$/, '');

export async function submitPropertyInquiry(
  payload: CreateInquiryPayload,
): Promise<CreateInquiryResponse> {
  const response = await fetch(`${API_BASE}/api/v1/inquiries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    const detail = Array.isArray(errorBody?.message)
      ? errorBody.message.join(', ')
      : errorBody?.message || `Request failed (${response.status})`;
    throw new Error(detail);
  }

  return response.json();
}

export async function lookupInquiryStatus(
  referenceCode: string,
): Promise<InquiryStatusResponse> {
  const encoded = encodeURIComponent(referenceCode.trim().toUpperCase());
  const response = await fetch(`${API_BASE}/api/v1/inquiries/${encoded}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
    cache: 'no-store',
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    throw new Error(errorBody?.message || `Not found (${response.status})`);
  }

  return response.json();
}

export async function sendAgentChatMessage(payload: {
  locale: 'nl' | 'en';
  message: string;
  history: AgentChatHistoryItem[];
}): Promise<AgentChatResponse> {
  const response = await fetch(`${API_BASE}/api/v1/agent/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    const detail = Array.isArray(errorBody?.message)
      ? errorBody.message.join(', ')
      : errorBody?.message || `Agent request failed (${response.status})`;
    throw new Error(detail);
  }

  return response.json();
}
