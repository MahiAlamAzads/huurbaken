import {
  ContactTime,
  PropertyType,
  RentRange,
  Timeframe,
  UnitRange,
} from '../dto/create-inquiry.dto';

export const INQUIRY_STATUSES = [
  'received',
  'under_review',
  'indicative_offer_ready',
  'inspection_scheduled',
  'notary_closing',
  'archived',
] as const;

export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export const INQUIRY_PRIORITIES = ['high', 'normal', 'low'] as const;
export type InquiryPriority = (typeof INQUIRY_PRIORITIES)[number];

export interface InquiryActivityEntry {
  at: string;
  actor: string;
  action: string;
}

export interface PropertyInquiry {
  id: string;
  referenceCode: string;
  locale: 'nl' | 'en';
  propertyType: PropertyType;
  city: string;
  postalCode?: string;
  unitsCount: UnitRange;
  estimatedAnnualRent: RentRange;
  timeframe: Timeframe;
  ownerName: string;
  email: string;
  phone: string;
  preferredContactTime: ContactTime;
  notes?: string;
  status: InquiryStatus;
  priority: InquiryPriority;
  advisorDesk: string;
  indicativeOfferLowEur?: number;
  indicativeOfferHighEur?: number;
  internalNotes?: string;
  activityLog: InquiryActivityEntry[];
  submittedAt: string;
  updatedAt: string;
}

export interface InquiryPublicStatus {
  referenceCode: string;
  status: InquiryStatus;
  propertyType: PropertyType;
  city: string;
  unitsCount: UnitRange;
  advisorDesk: string;
  submittedAt: string;
  estimatedResponseHours: number;
}
