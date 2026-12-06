import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { randomBytes } from 'node:crypto';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { CreateInquiryDto } from './dto/create-inquiry.dto';
import {
  INQUIRY_STATUSES,
  InquiryPriority,
  InquiryPublicStatus,
  InquiryStatus,
  PropertyInquiry,
} from './entities/inquiry.entity';

export interface UpdateInquiryAdminInput {
  status?: InquiryStatus;
  priority?: InquiryPriority;
  advisorDesk?: string;
  indicativeOfferLowEur?: number;
  indicativeOfferHighEur?: number;
  internalNotes?: string;
}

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
    ownerName: 'Hendrik van der Berg',
    email: 'h.vanderberg@example.nl',
    phone: '+31 6 12345678',
    preferredContactTime: 'morning',
    notes: '9 rented apartments in Bilk, long-term tenants, roof renewed in 2021.',
    status: 'under_review',
    priority: 'high',
    advisorDesk: 'NRW & Rhine-Ruhr Desk',
    indicativeOfferLowEur: 1420000,
    indicativeOfferHighEur: 1620000,
    internalNotes: 'Dutch private owner retiring. Rent roll requested; strong Bilk micro-location.',
    activityLog: [
      { at: '2026-12-04T09:15:00.000Z', actor: 'System', action: 'Inquiry submitted via web form (NL)' },
      { at: '2026-12-04T11:40:00.000Z', actor: 'Sanne van Dijk', action: 'Moved to Under Review & called owner' },
    ],
    submittedAt: '2026-12-04T09:15:00.000Z',
    updatedAt: '2026-12-04T11:40:00.000Z',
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
    ownerName: 'Markus Lindner',
    email: 'm.lindner@example.de',
    phone: '+49 170 4412090',
    preferredContactTime: 'afternoon',
    notes: 'Corner residential and ground-floor bakery/pharmacy asset, 82% residential.',
    status: 'indicative_offer_ready',
    priority: 'high',
    advisorDesk: 'NRW & Rhine-Ruhr Desk',
    indicativeOfferLowEur: 3650000,
    indicativeOfferHighEur: 4050000,
    internalNotes: 'Indicative offer sheet approved by IC. Presentation call scheduled.',
    activityLog: [
      { at: '2026-12-05T14:30:00.000Z', actor: 'System', action: 'Inquiry submitted via web form (EN)' },
      { at: '2026-12-06T08:50:00.000Z', actor: 'Lukas Lindemann', action: 'Set indicative range €3.65M – €4.05M' },
    ],
    submittedAt: '2026-12-05T14:30:00.000Z',
    updatedAt: '2026-12-06T08:50:00.000Z',
  },
  {
    id: 'seed-3',
    referenceCode: 'HB-2026-1114',
    locale: 'nl',
    propertyType: 'single_family',
    city: 'Münster',
    postalCode: '48161',
    unitsCount: '1',
    estimatedAnnualRent: 'under_25k',
    timeframe: 'asap',
    ownerName: 'Marjan Vermeer',
    email: 'm.vermeer@example.nl',
    phone: '+31 6 88210443',
    preferredContactTime: 'evening',
    notes: 'Inherited rented semi-detached home in Gievenbeck. Wants discreet off-market sale.',
    status: 'inspection_scheduled',
    priority: 'normal',
    advisorDesk: 'NRW & Rhine-Ruhr Desk',
    indicativeOfferLowEur: 430000,
    indicativeOfferHighEur: 475000,
    internalNotes: 'Single discreet walkthrough booked with Dr. Martin Weber for next Tuesday.',
    activityLog: [
      { at: '2026-12-02T16:20:00.000Z', actor: 'System', action: 'Inquiry submitted via web form (NL)' },
      { at: '2026-12-03T10:05:00.000Z', actor: 'Sanne van Dijk', action: 'Indicative offer accepted in principle' },
      { at: '2026-12-05T09:10:00.000Z', actor: 'Dr. Martin Weber', action: 'Scheduled single discreet inspection' },
    ],
    submittedAt: '2026-12-02T16:20:00.000Z',
    updatedAt: '2026-12-05T09:10:00.000Z',
  },
  {
    id: 'seed-4',
    referenceCode: 'HB-2026-1128',
    locale: 'en',
    propertyType: 'multi_family',
    city: 'Berlin',
    postalCode: '10243',
    unitsCount: '6-15',
    estimatedAnnualRent: '75k_200k',
    timeframe: '3_months',
    ownerName: 'Claire Hoffmann',
    email: 'c.hoffmann@example.com',
    phone: '+44 7700 900412',
    preferredContactTime: 'morning',
    notes: '11-unit Altbau block in Friedrichshain, energy class E, heating upgrade pending.',
    status: 'notary_closing',
    priority: 'high',
    advisorDesk: 'Berlin & East Germany Desk',
    indicativeOfferLowEur: 2450000,
    indicativeOfferHighEur: 2550000,
    internalNotes: 'Draft Kaufvertrag circulated with Berlin notary; target completion 18 Dec.',
    activityLog: [
      { at: '2026-11-26T12:10:00.000Z', actor: 'System', action: 'Inquiry submitted via web form (EN)' },
      { at: '2026-12-01T15:30:00.000Z', actor: 'Lukas Lindemann', action: 'Binding offer signed at €2.50M' },
      { at: '2026-12-05T17:00:00.000Z', actor: 'Dr. Martin Weber', action: 'Notary deed draft sent to seller' },
    ],
    submittedAt: '2026-11-26T12:10:00.000Z',
    updatedAt: '2026-12-05T17:00:00.000Z',
  },
  {
    id: 'seed-5',
    referenceCode: 'HB-2026-1153',
    locale: 'nl',
    propertyType: 'apartment',
    city: 'Hamburg',
    postalCode: '20255',
    unitsCount: '2-5',
    estimatedAnnualRent: '25k_75k',
    timeframe: 'exploring',
    ownerName: 'Pieter de Groot',
    email: 'p.degroot@example.nl',
    phone: '+31 6 55109283',
    preferredContactTime: 'anytime',
    notes: 'Package of 3 rented flats in Eimsbüttel, owned since 2014.',
    status: 'received',
    priority: 'normal',
    advisorDesk: 'North Germany Desk',
    indicativeOfferLowEur: 920000,
    indicativeOfferHighEur: 1050000,
    internalNotes: 'New inbound lead — awaiting initial 48h advisor callback.',
    activityLog: [
      { at: '2026-12-06T13:45:00.000Z', actor: 'System', action: 'Inquiry submitted via web form (NL)' },
    ],
    submittedAt: '2026-12-06T13:45:00.000Z',
    updatedAt: '2026-12-06T13:45:00.000Z',
  },
  {
    id: 'seed-6',
    referenceCode: 'HB-2026-1160',
    locale: 'en',
    propertyType: 'portfolio',
    city: 'Frankfurt am Main',
    postalCode: '60322',
    unitsCount: '16-40',
    estimatedAnnualRent: 'over_200k',
    timeframe: '6_months',
    ownerName: 'Dr. Sabine Keller',
    email: 's.keller@example.de',
    phone: '+49 172 9903120',
    preferredContactTime: 'afternoon',
    notes: 'Family trust considering off-market exit of 2 residential blocks (24 units total).',
    status: 'received',
    priority: 'high',
    advisorDesk: 'Rhine-Main Acquisition Desk',
    indicativeOfferLowEur: 5400000,
    indicativeOfferHighEur: 6100000,
    internalNotes: 'High-priority family office portfolio inquiry.',
    activityLog: [
      { at: '2026-12-06T15:10:00.000Z', actor: 'System', action: 'Inquiry submitted via AI Assistant (EN)' },
    ],
    submittedAt: '2026-12-06T15:10:00.000Z',
    updatedAt: '2026-12-06T15:10:00.000Z',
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
      this.store.set(item.referenceCode.toUpperCase(), {
        ...item,
        activityLog: [...item.activityLog],
      });
    }

    try {
      if (fs.existsSync(this.storageFile)) {
        const raw = fs.readFileSync(this.storageFile, 'utf8');
        const parsed = JSON.parse(raw) as PropertyInquiry[];
        if (Array.isArray(parsed)) {
          for (const item of parsed) {
            if (item?.referenceCode) {
              this.store.set(item.referenceCode.toUpperCase(), {
                ...item,
                priority: item.priority ?? 'normal',
                activityLog: Array.isArray(item.activityLog) ? item.activityLog : [],
                updatedAt: item.updatedAt ?? item.submittedAt,
              });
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
    if (/(düsseldorf|dusseldorf|köln|cologne|keulen|essen|dortmund|duisburg|bonn|münster|munster|aachen|wuppertal|bochum)/.test(normalized)) {
      return 'NRW & Rhine-Ruhr Desk';
    }
    if (/(münchen|munich|stuttgart|nürnberg|augsburg|karlsruhe|freiburg|heidelberg)/.test(normalized)) {
      return 'South Germany Desk';
    }
    if (/(berlin|berlijn|potsdam|leipzig|dresden|halle)/.test(normalized)) {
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

  private inferDefaultEstimate(rentRange: string): [number, number] {
    switch (rentRange) {
      case 'under_25k':
        return [260000, 390000];
      case '25k_75k':
        return [750000, 1150000];
      case '75k_200k':
        return [1650000, 2400000];
      case 'over_200k':
        return [3500000, 5200000];
      default:
        return [600000, 950000];
    }
  }

  create(dto: CreateInquiryDto) {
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
    const rent = dto.estimatedAnnualRent || 'unknown';
    const [estLow, estHigh] = this.inferDefaultEstimate(rent);

    const record: PropertyInquiry = {
      id: randomBytes(8).toString('hex'),
      referenceCode,
      locale: dto.locale,
      propertyType: dto.propertyType,
      city: dto.city,
      postalCode: dto.postalCode || undefined,
      unitsCount: dto.unitsCount,
      estimatedAnnualRent: rent,
      timeframe: dto.timeframe || 'exploring',
      ownerName: dto.ownerName,
      email: dto.email,
      phone: dto.phone,
      preferredContactTime: dto.preferredContactTime || 'anytime',
      notes: dto.notes || undefined,
      status: 'received',
      priority: dto.unitsCount === '16-40' || dto.unitsCount === '40+' ? 'high' : 'normal',
      advisorDesk,
      indicativeOfferLowEur: estLow,
      indicativeOfferHighEur: estHigh,
      activityLog: [
        {
          at: submittedAt,
          actor: 'System',
          action: `Inquiry submitted (${dto.locale.toUpperCase()})`,
        },
      ],
      submittedAt,
      updatedAt: submittedAt,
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

  findFullByReferenceCode(referenceCode: string): PropertyInquiry {
    const normalized = referenceCode.trim().toUpperCase();
    const record = this.store.get(normalized);
    if (!record) {
      throw new NotFoundException(`No inquiry found for reference ${normalized}`);
    }
    return record;
  }

  findAll(filters?: {
    q?: string;
    status?: string;
    propertyType?: string;
    desk?: string;
  }): PropertyInquiry[] {
    const q = filters?.q?.trim().toLowerCase() || '';
    return Array.from(this.store.values())
      .filter((item) => {
        if (filters?.status && filters.status !== 'all' && item.status !== filters.status) {
          return false;
        }
        if (
          filters?.propertyType &&
          filters.propertyType !== 'all' &&
          item.propertyType !== filters.propertyType
        ) {
          return false;
        }
        if (filters?.desk && filters.desk !== 'all' && item.advisorDesk !== filters.desk) {
          return false;
        }
        if (q) {
          const hay = `${item.referenceCode} ${item.ownerName} ${item.email} ${item.city} ${item.postalCode ?? ''} ${item.advisorDesk} ${item.notes ?? ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
  }

  updateAdmin(
    referenceCode: string,
    patch: UpdateInquiryAdminInput,
    actor = 'Admin Desk',
  ): PropertyInquiry {
    const key = referenceCode.trim().toUpperCase();
    const existing = this.store.get(key);
    if (!existing) {
      throw new NotFoundException(`No inquiry found for reference ${key}`);
    }

    const now = new Date().toISOString();
    const changes: string[] = [];

    if (patch.status && patch.status !== existing.status) {
      changes.push(`Status: ${existing.status} → ${patch.status}`);
    }
    if (patch.priority && patch.priority !== existing.priority) {
      changes.push(`Priority: ${existing.priority} → ${patch.priority}`);
    }
    if (patch.advisorDesk && patch.advisorDesk !== existing.advisorDesk) {
      changes.push(`Desk: ${patch.advisorDesk}`);
    }
    if (
      (patch.indicativeOfferLowEur !== undefined &&
        patch.indicativeOfferLowEur !== existing.indicativeOfferLowEur) ||
      (patch.indicativeOfferHighEur !== undefined &&
        patch.indicativeOfferHighEur !== existing.indicativeOfferHighEur)
    ) {
      const low = patch.indicativeOfferLowEur ?? existing.indicativeOfferLowEur ?? 0;
      const high = patch.indicativeOfferHighEur ?? existing.indicativeOfferHighEur ?? 0;
      changes.push(`Indicative range updated: €${low.toLocaleString('en-US')} – €${high.toLocaleString('en-US')}`);
    }
    if (patch.internalNotes !== undefined && patch.internalNotes !== existing.internalNotes) {
      changes.push('Updated internal underwriting notes');
    }

    const updated: PropertyInquiry = {
      ...existing,
      status: patch.status ?? existing.status,
      priority: patch.priority ?? existing.priority,
      advisorDesk: patch.advisorDesk ?? existing.advisorDesk,
      indicativeOfferLowEur:
        patch.indicativeOfferLowEur !== undefined
          ? patch.indicativeOfferLowEur
          : existing.indicativeOfferLowEur,
      indicativeOfferHighEur:
        patch.indicativeOfferHighEur !== undefined
          ? patch.indicativeOfferHighEur
          : existing.indicativeOfferHighEur,
      internalNotes:
        patch.internalNotes !== undefined ? patch.internalNotes : existing.internalNotes,
      updatedAt: now,
      activityLog:
        changes.length > 0
          ? [{ at: now, actor, action: changes.join(' · ') }, ...existing.activityLog]
          : existing.activityLog,
    };

    this.store.set(key, updated);
    this.persist();
    return updated;
  }

  remove(referenceCode: string): { deleted: boolean; referenceCode: string } {
    const key = referenceCode.trim().toUpperCase();
    if (!this.store.has(key)) {
      throw new NotFoundException(`No inquiry found for reference ${key}`);
    }
    this.store.delete(key);
    this.persist();
    return { deleted: true, referenceCode: key };
  }

  getAnalytics() {
    const all = Array.from(this.store.values());
    const active = all.filter((i) => i.status !== 'archived');

    const byStatus: Record<InquiryStatus, number> = {
      received: 0,
      under_review: 0,
      indicative_offer_ready: 0,
      inspection_scheduled: 0,
      notary_closing: 0,
      archived: 0,
    };
    const byDesk: Record<string, number> = {};
    const byPropertyType: Record<string, number> = {};

    let pipelineVolumeEur = 0;
    let highPriorityCount = 0;

    for (const item of all) {
      if (INQUIRY_STATUSES.includes(item.status)) {
        byStatus[item.status] += 1;
      }
      byDesk[item.advisorDesk] = (byDesk[item.advisorDesk] || 0) + 1;
      byPropertyType[item.propertyType] = (byPropertyType[item.propertyType] || 0) + 1;

      if (item.status !== 'archived') {
        const mid =
          item.indicativeOfferLowEur && item.indicativeOfferHighEur
            ? (item.indicativeOfferLowEur + item.indicativeOfferHighEur) / 2
            : 0;
        pipelineVolumeEur += mid;
        if (item.priority === 'high') highPriorityCount += 1;
      }
    }

    const recentActivity = all
      .flatMap((item) =>
        (item.activityLog || []).map((entry) => ({
          referenceCode: item.referenceCode,
          city: item.city,
          ownerName: item.ownerName,
          ...entry,
        })),
      )
      .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
      .slice(0, 10);

    return {
      totalInquiries: all.length,
      activePipelineCount: active.length,
      highPriorityCount,
      offersOrClosingCount:
        byStatus.indicative_offer_ready +
        byStatus.inspection_scheduled +
        byStatus.notary_closing,
      estimatedPipelineVolumeEur: Math.round(pipelineVolumeEur),
      byStatus,
      byDesk,
      byPropertyType,
      recentActivity,
    };
  }

  exportCsv(filters?: { q?: string; status?: string; propertyType?: string; desk?: string }): string {
    const rows = this.findAll(filters);
    const escape = (val: unknown) => {
      const s = String(val ?? '').replace(/"/g, '""');
      return `"${s}"`;
    };
    const headers = [
      'Reference',
      'Status',
      'Priority',
      'Owner Name',
      'Email',
      'Phone',
      'City',
      'Postal Code',
      'Property Type',
      'Units',
      'Advisor Desk',
      'Offer Low (EUR)',
      'Offer High (EUR)',
      'Submitted At',
    ];
    const lines = [
      headers.map(escape).join(','),
      ...rows.map((r) =>
        [
          r.referenceCode,
          r.status,
          r.priority,
          r.ownerName,
          r.email,
          r.phone,
          r.city,
          r.postalCode || '',
          r.propertyType,
          r.unitsCount,
          r.advisorDesk,
          r.indicativeOfferLowEur ?? '',
          r.indicativeOfferHighEur ?? '',
          r.submittedAt,
        ]
          .map(escape)
          .join(','),
      ),
    ];
    return lines.join('\r\n');
  }

  getSummaryStats() {
    return {
      totalInquiriesProcessed: this.store.size,
      averageResponseHours: 48,
      brokerCommissionPercent: 0,
      sampleReferenceCodes: SEED_INQUIRIES.slice(0, 2).map((i) => i.referenceCode),
    };
  }
}
