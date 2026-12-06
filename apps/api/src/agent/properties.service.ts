import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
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

@Injectable()
export class PropertiesService {
  private readonly logger = new Logger(PropertiesService.name);
  private readonly storageFile: string;
  private readonly store = new Map<string, CatalogProperty>();

  constructor() {
    const isServerless = Boolean(
      process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME,
    );
    this.storageFile = isServerless
      ? path.join(os.tmpdir(), 'huurbaken-properties.json')
      : path.join(process.cwd(), 'data', 'properties.json');
    this.hydrate();
  }

  private hydrate() {
    for (const prop of GERMAN_PROPERTIES_CATALOG) {
      this.store.set(prop.id.toUpperCase(), { ...prop });
    }
    try {
      if (fs.existsSync(this.storageFile)) {
        const raw = fs.readFileSync(this.storageFile, 'utf8');
        const parsed = JSON.parse(raw) as CatalogProperty[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.store.clear();
          for (const item of parsed) {
            if (item?.id) this.store.set(item.id.toUpperCase(), item);
          }
        }
      }
    } catch (err) {
      this.logger.warn(
        `Unable to load property cache: ${(err as Error).message}`,
      );
    }
  }

  private persist() {
    try {
      const dir = path.dirname(this.storageFile);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(
        this.storageFile,
        JSON.stringify(Array.from(this.store.values()), null, 2),
        'utf8',
      );
    } catch (err) {
      this.logger.warn(
        `Unable to persist property cache: ${(err as Error).message}`,
      );
    }
  }

  findAll(): CatalogProperty[] {
    return Array.from(this.store.values());
  }

  findById(id: string): CatalogProperty | undefined {
    return this.store.get(id.trim().toUpperCase());
  }

  create(input: CreatePropertyInput): CatalogProperty {
    const nextNum = this.store.size + 1;
    let id = `HB-PROP-${String(nextNum).padStart(2, '0')}`;
    let bump = nextNum;
    while (this.store.has(id)) {
      bump += 1;
      id = `HB-PROP-${String(bump).padStart(2, '0')}`;
    }

    const grossYieldPercent =
      input.priceEur > 0
        ? Number(((input.annualNetRentEur / input.priceEur) * 100).toFixed(1))
        : 0;

    const record: CatalogProperty = {
      id,
      title: {
        nl: input.titleNl.trim(),
        en: input.titleEn.trim(),
      },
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
      occupancy: input.occupancy?.trim() || '100% rented',
      image: input.image || '/images/residential-brick.jpg',
      highlights: {
        nl:
          input.highlightsNl && input.highlightsNl.length > 0
            ? input.highlightsNl
            : ['Toegevoegd via Huurbaken Admin Panel', 'Directe verhuurde overname'],
        en:
          input.highlightsEn && input.highlightsEn.length > 0
            ? input.highlightsEn
            : ['Added via Huurbaken Admin Panel', 'Direct tenanted acquisition'],
      },
    };

    this.store.set(record.id, record);
    this.persist();
    this.logger.log(`Created catalog property ${record.id} in ${record.city}`);
    return record;
  }

  update(id: string, patch: UpdatePropertyInput): CatalogProperty {
    const key = id.trim().toUpperCase();
    const existing = this.store.get(key);
    if (!existing) {
      throw new NotFoundException(`Property ${key} not found`);
    }

    const priceEur = patch.priceEur ?? existing.priceEur;
    const annualNetRentEur = patch.annualNetRentEur ?? existing.annualNetRentEur;
    const grossYieldPercent =
      priceEur > 0
        ? Number(((annualNetRentEur / priceEur) * 100).toFixed(1))
        : existing.grossYieldPercent;

    const updated: CatalogProperty = {
      ...existing,
      priceEur,
      annualNetRentEur,
      grossYieldPercent,
      occupancy: patch.occupancy ?? existing.occupancy,
      energyClass: patch.energyClass ?? existing.energyClass,
      units: patch.units ?? existing.units,
    };

    this.store.set(key, updated);
    this.persist();
    return updated;
  }

  remove(id: string): { deleted: boolean; id: string } {
    const key = id.trim().toUpperCase();
    if (!this.store.has(key)) {
      throw new NotFoundException(`Property ${key} not found`);
    }
    this.store.delete(key);
    this.persist();
    return { deleted: true, id: key };
  }
}
