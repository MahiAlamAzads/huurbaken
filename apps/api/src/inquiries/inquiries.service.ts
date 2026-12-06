import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { randomBytes } from 'node:crypto';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { CreateInquiryDto } from './dto/create-inquiry.dto';
import { InquiryPublicStatus, PropertyInquiry } from './entities/inquiry.entity';

const SEED_INQUIRIES: PropertyInquiry[] = [
  {
    id: 'seed-1',
    referenceCode: 'HB-2026-1042',
    locale: 'nl',
    propertyType: 'multi_family',
    city: 'Düsseldorf',
    postalCode: '40213',
    unitsCount: '6-15',
    estimatedAnnualRent: '75k_200k',
    timeframe: '3_months',
    ownerName: 'H. van der Berg',
    email: 'demo-owner-1@example.com',
    phone: '+31 6 12345678',
    preferredContactTime: 'morning',
    notes: 'Test record — 9 rented apartments in Bilk.',
    status: 'under_review',
    advisorDesk: 'NRW & Rhine-Ruhr Desk',
    submittedAt: '2026-12-04T09:15:00.000Z',
  },
  {
    id: 'seed-2',
    referenceCode: 'HB-2026-1089',
    locale: 'en',
    propertyType: 'mixed_use',
    city: 'Köln',
    postalCode: '50667',
    unitsCount: '16-40',
    estimatedAnnualRent: 'over_200k',
    timeframe: '6_months',
    ownerName: 'M. Lindner',
    email: 'demo-owner-2@example.com',
    phone: '+49 170 0000000',
    preferredContactTime: 'afternoon',
    notes: 'Test record — corner residential and ground-floor retail asset.',
    status: 'indicative_offer_ready',
    advisorDesk: 'West Germany Acquisition Desk',
    submittedAt: '2026-12-05T14:30:00.000Z',
  },
];

@Injectable()
export class InquiriesService {
  private readonly logger = new Logger(InquiriesService.name);
  private readonly storageFile: string;
  private readonly store = new Map<string, PropertyInquiry>();

  constructor() {
    const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
    this.storageFile = isServerless
      ? path.join(os.tmpdir(), 'huurbaken-inquiries.json')
      : path.join(process.cwd(), 'data', 'inquiries.json');

    this.hydrate();
  }

  private hydrate() {
    for (const item of SEED_INQUIRIES) {
      this.store.set(item.referenceCode.toUpperCase(), item);
    }

    try {
      if (fs.existsSync(this.storageFile)) {
        const raw = fs.readFileSync(this.storageFile, 'utf8');
        const parsed = JSON.parse(raw) as PropertyInquiry[];
        if (Array.isArray(parsed)) {
          for (const item of parsed) {
            if (item?.referenceCode) {
              this.store.set(item.referenceCode.toUpperCase(), item);
            }
          }
        }
      }
    } catch (err) {
      this.logger.warn(`Unable to load local inquiry cache: ${(err as Error).message}`);
    }
  }

  private persist() {
    try {
      const dir = path.dirname(this.storageFile);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(
        this.storageFile,
        JSON.stringify(Array.from(this.store.values()), null, 2),
        'utf8',
      );
    } catch (err) {
      this.logger.warn(`Unable to persist inquiry cache: ${(err as Error).message}`);
    }
  }

  private resolveAdvisorDesk(city: string): string {
    const normalized = city.toLowerCase();
    if (/(düsseldorf|dusseldorf|köln|cologne|essen|dortmund|duisburg|bonn|münster|aachen|wuppertal|bochum)/.test(normalized)) {
      return 'NRW & Rhine-Ruhr Desk';
    }
    if (/(münchen|munich|stuttgart|nürnberg|augsburg|karlsruhe|freiburg|heidelberg)/.test(normalized)) {
      return 'South Germany Desk';
    }
    if (/(berlin|potsdam|leipzig|dresden|halle)/.test(normalized)) {
      return 'Berlin & East Germany Desk';
    }
    if (/(hamburg|bremen|hannover|lübeck|kiel|osnabrück|oldenburg)/.test(normalized)) {
      return 'North Germany Desk';
    }
    if (/(frankfurt|wiesbaden|mainz|darmstadt|kassel|mannheim)/.test(normalized)) {
      return 'Rhine-Main Acquisition Desk';
    }
    return 'Germany Direct Acquisition Desk';
  }

  private generateReferenceCode(): string {
    const year = new Date().getFullYear();
    for (let attempt = 0; attempt < 10; attempt++) {
      const num = 2000 + (randomBytes(2).readUInt16BE(0) % 7999);
      const code = `HB-${year}-${num}`;
      if (!this.store.has(code)) {
        return code;
      }
    }
    return `HB-${year}-${Date.now().toString().slice(-4)}`;
  }

  create(dto: CreateInquiryDto) {
    // Honeypot check: silently accept without storing if bot filled the hidden website field
    if (dto.website && dto.website.trim().length > 0) {
      this.logger.warn('Honeypot field triggered — ignoring automated submission.');
      return {
        referenceCode: `HB-${new Date().getFullYear()}-0000`,
        status: 'received' as const,
        advisorDesk: 'Germany Direct Acquisition Desk',
        estimatedResponseHours: 48,
        submittedAt: new Date().toISOString(),
        message:
          dto.locale === 'nl'
            ? 'Bedankt voor uw aanvraag. Wij nemen binnen 48 uur contact met u op.'
            : 'Thank you for your inquiry. We will contact you within 48 hours.',
      };
    }

    const referenceCode = this.generateReferenceCode();
    const advisorDesk = this.resolveAdvisorDesk(dto.city);
    const submittedAt = new Date().toISOString();

    const record: PropertyInquiry = {
      id: randomBytes(8).toString('hex'),
      referenceCode,
      locale: dto.locale,
      propertyType: dto.propertyType,
      city: dto.city,
      postalCode: dto.postalCode || undefined,
      unitsCount: dto.unitsCount,
      estimatedAnnualRent: dto.estimatedAnnualRent || 'unknown',
      timeframe: dto.timeframe || 'exploring',
      ownerName: dto.ownerName,
      email: dto.email,
      phone: dto.phone,
      preferredContactTime: dto.preferredContactTime || 'anytime',
      notes: dto.notes || undefined,
      status: 'received',
      advisorDesk,
      submittedAt,
    };

    this.store.set(referenceCode.toUpperCase(), record);
    this.persist();

    this.logger.log(
      `New property inquiry ${referenceCode} (${record.propertyType}, ${record.city}, ${record.unitsCount} units) routed to ${advisorDesk}`,
    );

    return {
      referenceCode: record.referenceCode,
      status: record.status,
      advisorDesk: record.advisorDesk,
      estimatedResponseHours: 48,
      submittedAt: record.submittedAt,
      message:
        dto.locale === 'nl'
          ? `Uw aanvraag (${record.referenceCode}) is ontvangen. Een aankoopadviseur van onze ${advisorDesk} neemt binnen 48 uur persoonlijk contact met u op.`
          : `Your inquiry (${record.referenceCode}) has been received. An acquisition specialist from our ${advisorDesk} will contact you personally within 48 hours.`,
    };
  }

  findByReferenceCode(referenceCode: string): InquiryPublicStatus {
    const normalized = referenceCode.trim().toUpperCase();
    const record = this.store.get(normalized);
    if (!record) {
      throw new NotFoundException(`No inquiry found for reference ${normalized}`);
    }

    return {
      referenceCode: record.referenceCode,
      status: record.status,
      propertyType: record.propertyType,
      city: record.city,
      unitsCount: record.unitsCount,
      advisorDesk: record.advisorDesk,
      submittedAt: record.submittedAt,
      estimatedResponseHours: 48,
    };
  }

  getSummaryStats() {
    return {
      totalInquiriesProcessed: this.store.size,
      averageResponseHours: 48,
      brokerCommissionPercent: 0,
      sampleReferenceCodes: SEED_INQUIRIES.map((i) => i.referenceCode),
    };
  }
}
