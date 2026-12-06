import {
  ContactTime,
  PropertyType,
  RentRange,
  Timeframe,
  UnitRange,
} from '../dto/create-inquiry.dto';

export type InquiryStatus =
  | 'received'
  | 'under_review'
  | 'indicative_offer_ready';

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
  advisorDesk: string;
  submittedAt: string;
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
