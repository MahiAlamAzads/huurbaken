import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import {
  CatalogProperty,
  GERMAN_PROPERTIES_CATALOG,
} from './data/properties.catalog';

export interface CreatePropertyInput {
  titleNl: string;
  titleEn: string;
  city: string;
  district: string;
  state: string;
  propertyType: CatalogProperty['propertyType'];
  units: number;
  livingAreaSqm: number;
  priceEur: number;
  annualNetRentEur: number;
  yearBuilt: number;
  energyClass: CatalogProperty['energyClass'];
  occupancy?: string;
  image?: string;
  highlightsNl?: string[];
  highlightsEn?: string[];
}

export interface UpdatePropertyInput {
  priceEur?: number;
  annualNetRentEur?: number;
  occupancy?: string;
  energyClass?: CatalogProperty['energyClass'];
  units?: number;
}

interface PropertyRow {
  id: string;
  title_nl: string;
  title_en: string;
  city: string;
  district: string;
  state: string;
  property_type: CatalogProperty['propertyType'];
  units: number;
  living_area_sqm: number;
  price_eur: string | number;
  annual_net_rent_eur: string | number;
  gross_yield_percent: string | number;
  year_built: number;
  energy_class: CatalogProperty['energyClass'];
  occupancy: string;
  image: string;
  highlights_nl: string[];
  highlights_en: string[];
}

@Injectable()
export class PropertiesService {
  private readonly logger = new Logger(PropertiesService.name);
  // Used exclusively by unit tests when DATABASE_URL is unset
  private readonly memoryStore = new Map<string, CatalogProperty>();

  constructor(private readonly db: DatabaseService) {
    if (!this.db.isConfigured()) {
      for (const prop of GERMAN_PROPERTIES_CATALOG) {
        this.memoryStore.set(prop.id.toUpperCase(), { ...prop });
      }
    }
  }

  private mapRow(row: PropertyRow): CatalogProperty {
    return {
      id: row.id,
      title: { nl: row.title_nl, en: row.title_en },
      city: row.city,
      district: row.district,
      state: row.state,
      propertyType: row.property_type,
      units: Number(row.units),
      livingAreaSqm: Number(row.living_area_sqm),
      priceEur: Number(row.price_eur),
      annualNetRentEur: Number(row.annual_net_rent_eur),
      grossYieldPercent: Number(row.gross_yield_percent),
      yearBuilt: Number(row.year_built),
      energyClass: row.energy_class,
      occupancy: row.occupancy,
      image: row.image,
      highlights: {
        nl: Array.isArray(row.highlights_nl) ? row.highlights_nl : [],
        en: Array.isArray(row.highlights_en) ? row.highlights_en : [],
      },
    };
  }

  async findAll(): Promise<CatalogProperty[]> {
    if (this.db.isConfigured()) {
      const { rows } = await this.db.query<PropertyRow>(
        'SELECT * FROM public.huurbaken_properties ORDER BY id ASC',
      );
      return rows.map((r) => this.mapRow(r));
    }
    return Array.from(this.memoryStore.values());
  }

  async findById(id: string): Promise<CatalogProperty | undefined> {
    const key = id.trim().toUpperCase();
    if (this.db.isConfigured()) {
      const { rows } = await this.db.query<PropertyRow>(
        'SELECT * FROM public.huurbaken_properties WHERE upper(id) = $1 LIMIT 1',
        [key],
      );
      return rows[0] ? this.mapRow(rows[0]) : undefined;
    }
    return this.memoryStore.get(key);
  }

  async create(input: CreatePropertyInput): Promise<CatalogProperty> {
    const all = await this.findAll();
    const existingIds = new Set(all.map((p) => p.id.toUpperCase()));
    let num = all.length + 1;
    let id = `HB-PROP-${String(num).padStart(2, '0')}`;
    while (existingIds.has(id)) {
      num += 1;
      id = `HB-PROP-${String(num).padStart(2, '0')}`;
    }

    const grossYieldPercent =
      input.priceEur > 0
        ? Number(((input.annualNetRentEur / input.priceEur) * 100).toFixed(1))
        : 0;

    const highlightsNl =
      input.highlightsNl && input.highlightsNl.length > 0
        ? input.highlightsNl
        : ['Volledig verhuurd woonobject', 'Directe overdracht zonder courtage'];
    const highlightsEn =
      input.highlightsEn && input.highlightsEn.length > 0
        ? input.highlightsEn
        : ['Stabilized tenanted residential asset', 'Direct transfer with zero brokerage fee'];

    const occupancy = input.occupancy?.trim() || '100% rented';
    const image = input.image || '/images/residential-brick.jpg';

    if (this.db.isConfigured()) {
      const { rows } = await this.db.query<PropertyRow>(
        `INSERT INTO public.huurbaken_properties (
           id, title_nl, title_en, city, district, state, property_type,
           units, living_area_sqm, price_eur, annual_net_rent_eur, gross_yield_percent,
           year_built, energy_class, occupancy, image, highlights_nl, highlights_en
         ) VALUES (
           $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18
         ) RETURNING *`,
        [
          id,
          input.titleNl.trim(),
          input.titleEn.trim(),
          input.city.trim(),
          input.district.trim(),
          input.state.trim(),
          input.propertyType,
          input.units,
          input.livingAreaSqm,
          input.priceEur,
          input.annualNetRentEur,
          grossYieldPercent,
          input.yearBuilt,
          input.energyClass,
          occupancy,
          image,
          highlightsNl,
          highlightsEn,
        ],
      );
      this.logger.log(`Persisted property ${id} in ${input.city}`);
      return this.mapRow(rows[0]);
    }

    const record: CatalogProperty = {
      id,
      title: { nl: input.titleNl.trim(), en: input.titleEn.trim() },
      city: input.city.trim(),
      district: input.district.trim(),
      state: input.state.trim(),
      propertyType: input.propertyType,
      units: input.units,
      livingAreaSqm: input.livingAreaSqm,
      priceEur: input.priceEur,
      annualNetRentEur: input.annualNetRentEur,
      grossYieldPercent,
      yearBuilt: input.yearBuilt,
      energyClass: input.energyClass,
      occupancy,
      image,
      highlights: { nl: highlightsNl, en: highlightsEn },
    };
    this.memoryStore.set(id, record);
    return record;
  }

  async update(id: string, patch: UpdatePropertyInput): Promise<CatalogProperty> {
    const existing = await this.findById(id);
    if (!existing) {
      throw new NotFoundException(`Property ${id} not found`);
    }

    const priceEur = patch.priceEur ?? existing.priceEur;
    const annualNetRentEur = patch.annualNetRentEur ?? existing.annualNetRentEur;
    const grossYieldPercent =
      priceEur > 0
        ? Number(((annualNetRentEur / priceEur) * 100).toFixed(1))
        : existing.grossYieldPercent;
    const occupancy = patch.occupancy ?? existing.occupancy;
    const energyClass = patch.energyClass ?? existing.energyClass;
    const units = patch.units ?? existing.units;

    if (this.db.isConfigured()) {
      const { rows } = await this.db.query<PropertyRow>(
        `UPDATE public.huurbaken_properties
         SET price_eur = $2,
             annual_net_rent_eur = $3,
             gross_yield_percent = $4,
             occupancy = $5,
             energy_class = $6,
             units = $7,
             updated_at = now()
         WHERE id = $1
         RETURNING *`,
        [existing.id, priceEur, annualNetRentEur, grossYieldPercent, occupancy, energyClass, units],
      );
      return this.mapRow(rows[0]);
    }

    const updated: CatalogProperty = {
      ...existing,
      priceEur,
      annualNetRentEur,
      grossYieldPercent,
      occupancy,
      energyClass,
      units,
    };
    this.memoryStore.set(existing.id, updated);
    return updated;
  }

  async remove(id: string): Promise<{ deleted: boolean; id: string }> {
    const key = id.trim().toUpperCase();
    if (this.db.isConfigured()) {
      const result = await this.db.query(
        'DELETE FROM public.huurbaken_properties WHERE upper(id) = $1',
        [key],
      );
      if (!result.rowCount) {
        throw new NotFoundException(`Property ${key} not found`);
      }
      return { deleted: true, id: key };
    }

    if (!this.memoryStore.has(key)) {
      throw new NotFoundException(`Property ${key} not found`);
    }
    this.memoryStore.delete(key);
    return { deleted: true, id: key };
  }
}
