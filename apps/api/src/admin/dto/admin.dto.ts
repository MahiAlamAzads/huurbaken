import {
  IsArray,
  IsEmail,
  IsIn,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { Type } from 'class-transformer';
import {
  INQUIRY_PRIORITIES,
  INQUIRY_STATUSES,
  type InquiryPriority,
  type InquiryStatus,
} from '../../inquiries/entities/inquiry.entity';

export class AdminLoginDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(4)
  @MaxLength(120)
  password: string;
}

export class UpdateInquiryAdminDto {
  @IsOptional()
  @IsIn(INQUIRY_STATUSES)
  status?: InquiryStatus;

  @IsOptional()
  @IsIn(INQUIRY_PRIORITIES)
  priority?: InquiryPriority;

  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(80)
  advisorDesk?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  indicativeOfferLowEur?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  indicativeOfferHighEur?: number;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  internalNotes?: string;
}

export class AiBriefDto {
  @IsOptional()
  @IsIn(['nl', 'en'])
  locale?: 'nl' | 'en';
}

export class CreatePropertyAdminDto {
  @IsString()
  @MinLength(3)
  @MaxLength(160)
  titleNl: string;

  @IsString()
  @MinLength(3)
  @MaxLength(160)
  titleEn: string;

  @IsString()
  @MinLength(2)
  @MaxLength(80)
  city: string;

  @IsString()
  @MinLength(2)
  @MaxLength(80)
  district: string;

  @IsString()
  @MinLength(2)
  @MaxLength(80)
  state: string;

  @IsIn(['apartment', 'single_family', 'multi_family', 'mixed_use'])
  propertyType: 'apartment' | 'single_family' | 'multi_family' | 'mixed_use';

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(500)
  units: number;

  @Type(() => Number)
  @IsInt()
  @Min(20)
  @Max(50000)
  livingAreaSqm: number;

  @Type(() => Number)
  @IsNumber()
  @Min(50000)
  priceEur: number;

  @Type(() => Number)
  @IsNumber()
  @Min(1000)
  annualNetRentEur: number;

  @Type(() => Number)
  @IsInt()
  @Min(1850)
  @Max(2030)
  yearBuilt: number;

  @IsIn(['A', 'B', 'C', 'D', 'E', 'F'])
  energyClass: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

  @IsOptional()
  @IsString()
  @MaxLength(60)
  occupancy?: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  image?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  highlightsNl?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  highlightsEn?: string[];
}

export class UpdatePropertyAdminDto {
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(50000)
  priceEur?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1000)
  annualNetRentEur?: number;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  occupancy?: string;

  @IsOptional()
  @IsIn(['A', 'B', 'C', 'D', 'E', 'F'])
  energyClass?: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  units?: number;
}
