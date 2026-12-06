import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { randomBytes } from 'node:crypto';
import { DatabaseService } from '../database/database.service';
import { CreateInquiryDto } from './dto/create-inquiry.dto';
import {
  INQUIRY_STATUSES,
  InquiryActivityEntry,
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

interface InquiryRow {
  id: string;
  reference_code: string;
  locale: 'nl' | 'en';
  property_type: PropertyInquiry['propertyType'];
  city: string;
  postal_code: string | null;
  units_count: PropertyInquiry['unitsCount'];
  estimated_annual_rent: PropertyInquiry['estimatedAnnualRent'];
  timeframe: PropertyInquiry['timeframe'];
  owner_name: string;
  email: string;
  phone: string;
  preferred_contact_time: PropertyInquiry['preferredContactTime'];
  notes: string | null;
  status: InquiryStatus;
  priority: InquiryPriority;
  advisor_desk: string;
  indicative_offer_low_eur: string | number | null;
  indicative_offer_high_eur: string | number | null;
  internal_notes: string | null;
  activity_log: InquiryActivityEntry[] | string;
  submitted_at: Date | string;
  updated_at: Date | string;
}

@Injectable()
export class InquiriesService {
  private readonly logger = new Logger(InquiriesService.name);
  // Used exclusively by unit tests when DATABASE_URL is intentionally unset
  private readonly memoryStore = new Map<string, PropertyInquiry>();

  constructor(private readonly db: DatabaseService) {}

  private mapRow(row: InquiryRow): PropertyInquiry {
    const log =
      typeof row.activity_log === 'string'
        ? (JSON.parse(row.activity_log) as InquiryActivityEntry[])
        : Array.isArray(row.activity_log)
          ? row.activity_log
          : [];

    return {
      id: row.id,
      referenceCode: row.reference_code,
      locale: row.locale,
      propertyType: row.property_type,
      city: row.city,
      postalCode: row.postal_code ?? undefined,
      unitsCount: row.units_count,
      estimatedAnnualRent: row.estimated_annual_rent,
      timeframe: row.timeframe,
      ownerName: row.owner_name,
      email: row.email,
      phone: row.phone,
      preferredContactTime: row.preferred_contact_time,
      notes: row.notes ?? undefined,
      status: row.status,
      priority: row.priority,
      advisorDesk: row.advisor_desk,
      indicativeOfferLowEur:
        row.indicative_offer_low_eur !== null
          ? Number(row.indicative_offer_low_eur)
          : undefined,
      indicativeOfferHighEur:
        row.indicative_offer_high_eur !== null
          ? Number(row.indicative_offer_high_eur)
          : undefined,
      internalNotes: row.internal_notes ?? undefined,
      activityLog: log,
      submittedAt: new Date(row.submitted_at).toISOString(),
      updatedAt: new Date(row.updated_at).toISOString(),
    };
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
    const num = 1000 + (randomBytes(2).readUInt16BE(0) % 8999);
    return `HB-${year}-${num}`;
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

  async create(dto: CreateInquiryDto) {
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

    const advisorDesk = this.resolveAdvisorDesk(dto.city);
    const submittedAt = new Date().toISOString();
    const rent = dto.estimatedAnnualRent || 'unknown';
    const [estLow, estHigh] = this.inferDefaultEstimate(rent);
    const priority: InquiryPriority =
      dto.unitsCount === '16-40' || dto.unitsCount === '40+' ? 'high' : 'normal';
    const initialLog: InquiryActivityEntry[] = [
      {
        at: submittedAt,
        actor: 'System',
        action: `Inquiry submitted (${dto.locale.toUpperCase()})`,
      },
    ];

    let referenceCode = this.generateReferenceCode();

    if (this.db.isConfigured()) {
      for (let attempt = 0; attempt < 5; attempt++) {
        try {
          const { rows } = await this.db.query<InquiryRow>(
            `INSERT INTO public.huurbaken_inquiries (
               reference_code, locale, property_type, city, postal_code, units_count,
               estimated_annual_rent, timeframe, owner_name, email, phone,
               preferred_contact_time, notes, status, priority, advisor_desk,
               indicative_offer_low_eur, indicative_offer_high_eur, activity_log,
               submitted_at, updated_at
             ) VALUES (
               $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,'received',$14,$15,$16,$17,$18::jsonb,$19,$19
             )
             RETURNING *`,
            [
              referenceCode,
              dto.locale,
              dto.propertyType,
              dto.city,
              dto.postalCode || null,
              dto.unitsCount,
              rent,
              dto.timeframe || 'exploring',
              dto.ownerName,
              dto.email,
              dto.phone,
              dto.preferredContactTime || 'anytime',
              dto.notes || null,
              priority,
              advisorDesk,
              estLow,
              estHigh,
              JSON.stringify(initialLog),
              submittedAt,
            ],
          );
          const created = this.mapRow(rows[0]);
          this.logger.log(
            `Persisted inquiry ${created.referenceCode} (${created.propertyType}, ${created.city})`,
          );
          return this.buildCreateResponse(created, dto.locale);
        } catch (err) {
          const pgCode = (err as { code?: string }).code;
          if (pgCode === '23505' && attempt < 4) {
            referenceCode = this.generateReferenceCode();
            continue;
          }
          throw err;
        }
      }
    }

    // Unit-test memory adapter when DATABASE_URL is unset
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
      priority,
      advisorDesk,
      indicativeOfferLowEur: estLow,
      indicativeOfferHighEur: estHigh,
      activityLog: initialLog,
      submittedAt,
      updatedAt: submittedAt,
    };
    this.memoryStore.set(referenceCode.toUpperCase(), record);
    return this.buildCreateResponse(record, dto.locale);
  }

  private buildCreateResponse(record: PropertyInquiry, locale: 'nl' | 'en') {
    return {
      referenceCode: record.referenceCode,
      status: record.status,
      advisorDesk: record.advisorDesk,
      estimatedResponseHours: 48,
      submittedAt: record.submittedAt,
      message:
        locale === 'nl'
          ? `Uw aanvraag (${record.referenceCode}) is ontvangen. Een aankoopadviseur van onze ${record.advisorDesk} neemt binnen 48 uur persoonlijk contact met u op.`
          : `Your inquiry (${record.referenceCode}) has been received. An acquisition specialist from our ${record.advisorDesk} will contact you personally within 48 hours.`,
    };
  }

  async findByReferenceCode(referenceCode: string): Promise<InquiryPublicStatus> {
    const record = await this.findFullByReferenceCode(referenceCode);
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

  async findFullByReferenceCode(referenceCode: string): Promise<PropertyInquiry> {
    const normalized = referenceCode.trim().toUpperCase();

    if (this.db.isConfigured()) {
      const { rows } = await this.db.query<InquiryRow>(
        'SELECT * FROM public.huurbaken_inquiries WHERE upper(reference_code) = $1 LIMIT 1',
        [normalized],
      );
      if (rows.length === 0) {
        throw new NotFoundException(`No inquiry found for reference ${normalized}`);
      }
      return this.mapRow(rows[0]);
    }

    const record = this.memoryStore.get(normalized);
    if (!record) {
      throw new NotFoundException(`No inquiry found for reference ${normalized}`);
    }
    return record;
  }

  async findAll(filters?: {
    q?: string;
    status?: string;
    propertyType?: string;
    desk?: string;
  }): Promise<PropertyInquiry[]> {
    let items: PropertyInquiry[];

    if (this.db.isConfigured()) {
      const conditions: string[] = [];
      const values: unknown[] = [];

      if (filters?.status && filters.status !== 'all') {
        values.push(filters.status);
        conditions.push(`status = $${values.length}`);
      }
      if (filters?.propertyType && filters.propertyType !== 'all') {
        values.push(filters.propertyType);
        conditions.push(`property_type = $${values.length}`);
      }
      if (filters?.desk && filters.desk !== 'all') {
        values.push(filters.desk);
        conditions.push(`advisor_desk = $${values.length}`);
      }
      if (filters?.q && filters.q.trim().length > 0) {
        values.push(`%${filters.q.trim()}%`);
        const idx = values.length;
        conditions.push(
          `(reference_code ILIKE $${idx} OR owner_name ILIKE $${idx} OR email ILIKE $${idx} OR city ILIKE $${idx} OR advisor_desk ILIKE $${idx})`,
        );
      }

      const whereClause =
        conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
      const { rows } = await this.db.query<InquiryRow>(
        `SELECT * FROM public.huurbaken_inquiries ${whereClause} ORDER BY submitted_at DESC`,
        values,
      );
      return rows.map((r) => this.mapRow(r));
    }

    items = Array.from(this.memoryStore.values());
    const q = filters?.q?.trim().toLowerCase() || '';
    return items
      .filter((item) => {
        if (filters?.status && filters.status !== 'all' && item.status !== filters.status)
          return false;
        if (
          filters?.propertyType &&
          filters.propertyType !== 'all' &&
          item.propertyType !== filters.propertyType
        )
          return false;
        if (filters?.desk && filters.desk !== 'all' && item.advisorDesk !== filters.desk)
          return false;
        if (q) {
          const hay =
            `${item.referenceCode} ${item.ownerName} ${item.email} ${item.city} ${item.advisorDesk}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
  }

  async updateAdmin(
    referenceCode: string,
    patch: UpdateInquiryAdminInput,
    actor = 'Acquisition Desk',
  ): Promise<PropertyInquiry> {
    const existing = await this.findFullByReferenceCode(referenceCode);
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
      changes.push(
        `Indicative range updated: €${low.toLocaleString('en-US')} – €${high.toLocaleString('en-US')}`,
      );
    }
    if (patch.internalNotes !== undefined && patch.internalNotes !== existing.internalNotes) {
      changes.push('Updated internal underwriting notes');
    }

    const nextLog =
      changes.length > 0
        ? [{ at: now, actor, action: changes.join(' · ') }, ...existing.activityLog]
        : existing.activityLog;

    const nextStatus = patch.status ?? existing.status;
    const nextPriority = patch.priority ?? existing.priority;
    const nextDesk = patch.advisorDesk ?? existing.advisorDesk;
    const nextLow =
      patch.indicativeOfferLowEur !== undefined
        ? patch.indicativeOfferLowEur
        : existing.indicativeOfferLowEur;
    const nextHigh =
      patch.indicativeOfferHighEur !== undefined
        ? patch.indicativeOfferHighEur
        : existing.indicativeOfferHighEur;
    const nextNotes =
      patch.internalNotes !== undefined ? patch.internalNotes : existing.internalNotes;

    if (this.db.isConfigured()) {
      const { rows } = await this.db.query<InquiryRow>(
        `UPDATE public.huurbaken_inquiries
         SET status = $2,
             priority = $3,
             advisor_desk = $4,
             indicative_offer_low_eur = $5,
             indicative_offer_high_eur = $6,
             internal_notes = $7,
             activity_log = $8::jsonb,
             updated_at = $9
         WHERE reference_code = $1
         RETURNING *`,
        [
          existing.referenceCode,
          nextStatus,
          nextPriority,
          nextDesk,
          nextLow ?? null,
          nextHigh ?? null,
          nextNotes ?? null,
          JSON.stringify(nextLog),
          now,
        ],
      );
      return this.mapRow(rows[0]);
    }

    const updated: PropertyInquiry = {
      ...existing,
      status: nextStatus,
      priority: nextPriority,
      advisorDesk: nextDesk,
      indicativeOfferLowEur: nextLow,
      indicativeOfferHighEur: nextHigh,
      internalNotes: nextNotes,
      activityLog: nextLog,
      updatedAt: now,
    };
    this.memoryStore.set(existing.referenceCode.toUpperCase(), updated);
    return updated;
  }

  async remove(referenceCode: string): Promise<{ deleted: boolean; referenceCode: string }> {
    const key = referenceCode.trim().toUpperCase();
    if (this.db.isConfigured()) {
      const result = await this.db.query(
        'DELETE FROM public.huurbaken_inquiries WHERE upper(reference_code) = $1',
        [key],
      );
      if (!result.rowCount) {
        throw new NotFoundException(`No inquiry found for reference ${key}`);
      }
      return { deleted: true, referenceCode: key };
    }

    if (!this.memoryStore.has(key)) {
      throw new NotFoundException(`No inquiry found for reference ${key}`);
    }
    this.memoryStore.delete(key);
    return { deleted: true, referenceCode: key };
  }

  async getAnalytics() {
    const all = await this.findAll();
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

  async exportCsv(filters?: {
    q?: string;
    status?: string;
    propertyType?: string;
    desk?: string;
  }): Promise<string> {
    const rows = await this.findAll(filters);
    const escape = (val: unknown) => `"${String(val ?? '').replace(/"/g, '""')}"`;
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
    return [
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
    ].join('\r\n');
  }

  async getSummaryStats() {
    if (this.db.isConfigured()) {
      const { rows } = await this.db.query<{ total: string }>(
        'SELECT count(*)::text AS total FROM public.huurbaken_inquiries',
      );
      return {
        totalInquiriesProcessed: Number(rows[0]?.total ?? 0),
        averageResponseHours: 48,
        brokerCommissionPercent: 0,
      };
    }
    return {
      totalInquiriesProcessed: this.memoryStore.size,
      averageResponseHours: 48,
      brokerCommissionPercent: 0,
    };
  }
}
