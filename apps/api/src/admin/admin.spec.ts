import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  hashAdminPassword,
  signAdminToken,
  verifyAdminCredentials,
  verifyAdminToken,
} from './admin.auth';
import { DatabaseService } from '../database/database.service';
import { InquiriesService } from '../inquiries/inquiries.service';
import { PropertiesService } from '../agent/properties.service';

describe('Admin Module (Scrypt Auth, HMAC Sessions, Pipeline & Catalog CRUD)', () => {
  it('verifies scrypt-hashed admin credentials and signs/verifies HMAC session tokens', () => {
    process.env.ADMIN_EMAIL = 'director@huurbaken.de';
    process.env.ADMIN_PASSWORD_HASH = hashAdminPassword('StrongProdPass!2026', 'a1b2c3d4e5f6');
    process.env.ADMIN_SECRET = 'unit-test-hmac-secret-32-bytes-minimum-length';

    const verified = verifyAdminCredentials('director@huurbaken.de', 'StrongProdPass!2026');
    assert.equal(verified.email, 'director@huurbaken.de');

    assert.throws(() => verifyAdminCredentials('director@huurbaken.de', 'WrongPass'));

    const token = signAdminToken({
      email: verified.email,
      name: verified.name,
      role: 'acquisition_director',
      exp: Date.now() + 60_000,
    });
    const decoded = verifyAdminToken(token);
    assert.equal(decoded?.email, 'director@huurbaken.de');
    assert.equal(verifyAdminToken(`${token}x`), null);
  });

  it('updates inquiry status, offer range, and appends audit activity log', async () => {
    const db = new DatabaseService();
    const inquiries = new InquiriesService(db);
    const created = await inquiries.create({
      locale: 'nl',
      propertyType: 'multi_family',
      city: 'Düsseldorf',
      unitsCount: '6-15',
      ownerName: 'Hendrik van der Berg',
      email: 'h.vanderberg@huurbaken.de',
      phone: '+31 6 12345678',
      consentPrivacy: true,
    });

    const updated = await inquiries.updateAdmin(
      created.referenceCode,
      {
        status: 'indicative_offer_ready',
        priority: 'high',
        indicativeOfferLowEur: 1500000,
        indicativeOfferHighEur: 1700000,
      },
      'Lukas Lindemann',
    );
    assert.equal(updated.status, 'indicative_offer_ready');
    assert.equal(updated.indicativeOfferLowEur, 1500000);
    assert.equal(updated.activityLog[0].actor, 'Lukas Lindemann');

    const analytics = await inquiries.getAnalytics();
    assert.equal(analytics.totalInquiries, 1);
    assert.ok(analytics.estimatedPipelineVolumeEur > 0);
  });

  it('adds and removes catalog properties with automatic gross yield calculation', async () => {
    const props = new PropertiesService(new DatabaseService());
    const before = (await props.findAll()).length;
    const created = await props.create({
      titleNl: 'Verhuurde meergezinswoning Bonn',
      titleEn: 'Tenanted Multi-Family Building Bonn',
      city: 'Bonn',
      district: 'Südstadt',
      state: 'North Rhine-Westphalia (NRW)',
      propertyType: 'multi_family',
      units: 6,
      livingAreaSqm: 480,
      priceEur: 1000000,
      annualNetRentEur: 55000,
      yearBuilt: 1924,
      energyClass: 'C',
    });
    assert.equal(created.grossYieldPercent, 5.5);
    assert.equal((await props.findAll()).length, before + 1);

    await props.remove(created.id);
    assert.equal((await props.findAll()).length, before);
  });
});
