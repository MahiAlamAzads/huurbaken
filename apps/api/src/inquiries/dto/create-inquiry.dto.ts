import {
  IsBoolean,
  IsEmail,
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
  Equals,
} from 'class-validator';
import { Transform } from 'class-transformer';

export const PROPERTY_TYPES = [
  'apartment',
  'single_family',
  'multi_family',
  'mixed_use',
  'portfolio',
] as const;
export type PropertyType = (typeof PROPERTY_TYPES)[number];

export const UNIT_RANGES = ['1', '2-5', '6-15', '16-40', '40+'] as const;
export type UnitRange = (typeof UNIT_RANGES)[number];

export const RENT_RANGES = [
  'under_25k',
  '25k_75k',
  '75k_200k',
  'over_200k',
  'unknown',
] as const;
export type RentRange = (typeof RENT_RANGES)[number];

export const TIMEFRAMES = ['asap', '3_months', '6_months', 'exploring'] as const;
export type Timeframe = (typeof TIMEFRAMES)[number];

export const CONTACT_TIMES = ['morning', 'afternoon', 'evening', 'anytime'] as const;
export type ContactTime = (typeof CONTACT_TIMES)[number];

const trimString = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class CreateInquiryDto {
  @IsIn(['nl', 'en'])
  locale: 'nl' | 'en';

  @IsIn(PROPERTY_TYPES)
  propertyType: PropertyType;

  @Transform(trimString)
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  city: string;

  @IsOptional()
  @Transform(trimString)
  @IsString()
  @MaxLength(16)
  postalCode?: string;

  @IsIn(UNIT_RANGES)
  unitsCount: UnitRange;

  @IsOptional()
  @IsIn(RENT_RANGES)
  estimatedAnnualRent?: RentRange;

  @IsOptional()
  @IsIn(TIMEFRAMES)
  timeframe?: Timeframe;

  @Transform(trimString)
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  ownerName: string;

  @Transform(trimString)
  @IsEmail()
  @MaxLength(160)
  email: string;

  @Transform(trimString)
  @IsString()
  @MinLength(6)
  @MaxLength(32)
  phone: string;

  @IsOptional()
  @IsIn(CONTACT_TIMES)
  preferredContactTime?: ContactTime;

  @IsOptional()
  @Transform(trimString)
  @IsString()
  @MaxLength(1500)
  notes?: string;

  @IsBoolean()
  @Equals(true, { message: 'Privacy consent is required.' })
  consentPrivacy: boolean;

  /**
   * Accessible anti-spam honeypot field. Must remain empty for genuine submissions.
   */
  @IsOptional()
  @IsString()
  @MaxLength(200)
  website?: string;
}
