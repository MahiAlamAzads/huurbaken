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

export type InquiryStatusValue =
  | 'received'
  | 'under_review'
  | 'indicative_offer_ready'
  | 'inspection_scheduled'
  | 'notary_closing'
  | 'archived';

export type InquiryPriorityValue = 'high' | 'normal' | 'low';

export interface CreateInquiryResponse {
  referenceCode: string;
  status: InquiryStatusValue;
  advisorDesk: string;
  estimatedResponseHours: number;
  submittedAt: string;
  message: string;
}

export interface InquiryStatusResponse {
  referenceCode: string;
  status: InquiryStatusValue;
  propertyType: PropertyTypeValue;
  city: string;
  unitsCount: UnitRangeValue;
  advisorDesk: string;
  submittedAt: string;
  estimatedResponseHours: number;
}

export interface AdminInquiryRecord {
  id: string;
  referenceCode: string;
  locale: 'nl' | 'en';
  propertyType: PropertyTypeValue;
  city: string;
  postalCode?: string;
  unitsCount: UnitRangeValue;
  estimatedAnnualRent: RentRangeValue;
  timeframe: TimeframeValue;
  ownerName: string;
  email: string;
  phone: string;
  preferredContactTime: ContactTimeValue;
  notes?: string;
  status: InquiryStatusValue;
  priority: InquiryPriorityValue;
  advisorDesk: string;
  indicativeOfferLowEur?: number;
  indicativeOfferHighEur?: number;
  internalNotes?: string;
  activityLog: Array<{ at: string; actor: string; action: string }>;
  submittedAt: string;
  updatedAt: string;
}

export interface AdminCatalogProperty {
  id: string;
  title: { nl: string; en: string };
  city: string;
  district: string;
  state: string;
  propertyType: 'apartment' | 'single_family' | 'multi_family' | 'mixed_use';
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

export interface AdminAnalyticsResponse {
  inquiries: {
    totalInquiries: number;
    activePipelineCount: number;
    highPriorityCount: number;
    offersOrClosingCount: number;
    estimatedPipelineVolumeEur: number;
    byStatus: Record<InquiryStatusValue, number>;
    byDesk: Record<string, number>;
    byPropertyType: Record<string, number>;
    recentActivity: Array<{
      referenceCode: string;
      city: string;
      ownerName: string;
      at: string;
      actor: string;
      action: string;
    }>;
  };
  catalog: {
    totalProperties: number;
    totalUnits: number;
    avgGrossYieldPercent: number;
    totalCatalogValueEur: number;
  };
  agent: {
    status: string;
    framework: string;
    model: string;
    geminiConfigured: boolean;
    engine: string;
    catalogSize: number;
    tools: string[];
  };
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

// --- Admin API Client ---

function adminHeaders(token: string) {
  return {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

export async function adminLogin(email: string, password: string): Promise<{
  token: string;
  user: { email: string; name: string; role: string };
  expiresAt: string;
}> {
  const res = await fetch(`${API_BASE}/api/v1/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message || 'Invalid credentials');
  }
  return res.json();
}

export async function fetchAdminAnalytics(token: string): Promise<AdminAnalyticsResponse> {
  const res = await fetch(`${API_BASE}/api/v1/admin/analytics`, {
    headers: adminHeaders(token),
    cache: 'no-store',
  });
  if (res.status === 401) throw new Error('UNAUTHORIZED');
  if (!res.ok) throw new Error(`Analytics failed (${res.status})`);
  return res.json();
}

export async function fetchAdminInquiries(
  token: string,
  filters?: { q?: string; status?: string; propertyType?: string; desk?: string },
): Promise<AdminInquiryRecord[]> {
  const sp = new URLSearchParams();
  if (filters?.q) sp.set('q', filters.q);
  if (filters?.status && filters.status !== 'all') sp.set('status', filters.status);
  if (filters?.propertyType && filters.propertyType !== 'all')
    sp.set('propertyType', filters.propertyType);
  if (filters?.desk && filters.desk !== 'all') sp.set('desk', filters.desk);
  const qs = sp.toString();
  const res = await fetch(
    `${API_BASE}/api/v1/admin/inquiries${qs ? `?${qs}` : ''}`,
    { headers: adminHeaders(token), cache: 'no-store' },
  );
  if (res.status === 401) throw new Error('UNAUTHORIZED');
  if (!res.ok) throw new Error(`Failed to fetch inquiries (${res.status})`);
  return res.json();
}

export async function updateAdminInquiry(
  token: string,
  referenceCode: string,
  patch: {
    status?: InquiryStatusValue;
    priority?: InquiryPriorityValue;
    advisorDesk?: string;
    indicativeOfferLowEur?: number;
    indicativeOfferHighEur?: number;
    internalNotes?: string;
  },
): Promise<AdminInquiryRecord> {
  const res = await fetch(
    `${API_BASE}/api/v1/admin/inquiries/${encodeURIComponent(referenceCode)}`,
    {
      method: 'PATCH',
      headers: adminHeaders(token),
      body: JSON.stringify(patch),
    },
  );
  if (res.status === 401) throw new Error('UNAUTHORIZED');
  if (!res.ok) throw new Error(`Update failed (${res.status})`);
  return res.json();
}

export async function deleteAdminInquiry(
  token: string,
  referenceCode: string,
): Promise<{ deleted: boolean; referenceCode: string }> {
  const res = await fetch(
    `${API_BASE}/api/v1/admin/inquiries/${encodeURIComponent(referenceCode)}`,
    {
      method: 'DELETE',
      headers: adminHeaders(token),
    },
  );
  if (res.status === 401) throw new Error('UNAUTHORIZED');
  if (!res.ok) throw new Error(`Delete failed (${res.status})`);
  return res.json();
}

export async function generateAdminAiBrief(
  token: string,
  referenceCode: string,
  locale: 'nl' | 'en',
): Promise<{
  brief: string;
  engine: 'gemini-langchain' | 'template-fallback';
  model: string;
  generatedAt: string;
}> {
  const res = await fetch(
    `${API_BASE}/api/v1/admin/inquiries/${encodeURIComponent(referenceCode)}/ai-brief`,
    {
      method: 'POST',
      headers: adminHeaders(token),
      body: JSON.stringify({ locale }),
    },
  );
  if (res.status === 401) throw new Error('UNAUTHORIZED');
  if (!res.ok) throw new Error(`AI brief failed (${res.status})`);
  return res.json();
}

export async function downloadAdminCsv(token: string): Promise<string> {
  const res = await fetch(`${API_BASE}/api/v1/admin/inquiries/export/csv`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.status === 401) throw new Error('UNAUTHORIZED');
  if (!res.ok) throw new Error(`CSV export failed (${res.status})`);
  return res.text();
}

export async function fetchAdminProperties(token: string): Promise<AdminCatalogProperty[]> {
  const res = await fetch(`${API_BASE}/api/v1/admin/properties`, {
    headers: adminHeaders(token),
    cache: 'no-store',
  });
  if (res.status === 401) throw new Error('UNAUTHORIZED');
  if (!res.ok) throw new Error(`Failed to load properties (${res.status})`);
  return res.json();
}

export async function createAdminProperty(
  token: string,
  payload: {
    titleNl: string;
    titleEn: string;
    city: string;
    district: string;
    state: string;
    propertyType: 'apartment' | 'single_family' | 'multi_family' | 'mixed_use';
    units: number;
    livingAreaSqm: number;
    priceEur: number;
    annualNetRentEur: number;
    yearBuilt: number;
    energyClass: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
    occupancy?: string;
    image?: string;
  },
): Promise<AdminCatalogProperty> {
  const res = await fetch(`${API_BASE}/api/v1/admin/properties`, {
    method: 'POST',
    headers: adminHeaders(token),
    body: JSON.stringify(payload),
  });
  if (res.status === 401) throw new Error('UNAUTHORIZED');
  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(
      Array.isArray(err?.message) ? err.message.join(', ') : err?.message || 'Create failed',
    );
  }
  return res.json();
}

export async function updateAdminProperty(
  token: string,
  id: string,
  patch: {
    priceEur?: number;
    annualNetRentEur?: number;
    occupancy?: string;
    energyClass?: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
    units?: number;
  },
): Promise<AdminCatalogProperty> {
  const res = await fetch(
    `${API_BASE}/api/v1/admin/properties/${encodeURIComponent(id)}`,
    {
      method: 'PATCH',
      headers: adminHeaders(token),
      body: JSON.stringify(patch),
    },
  );
  if (res.status === 401) throw new Error('UNAUTHORIZED');
  if (!res.ok) throw new Error(`Update property failed (${res.status})`);
  return res.json();
}

export async function deleteAdminProperty(
  token: string,
  id: string,
): Promise<{ deleted: boolean; id: string }> {
  const res = await fetch(
    `${API_BASE}/api/v1/admin/properties/${encodeURIComponent(id)}`,
    {
      method: 'DELETE',
      headers: adminHeaders(token),
    },
  );
  if (res.status === 401) throw new Error('UNAUTHORIZED');
  if (!res.ok) throw new Error(`Delete property failed (${res.status})`);
  return res.json();
}
