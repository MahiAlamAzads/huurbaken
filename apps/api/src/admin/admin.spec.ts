import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { signAdminToken, verifyAdminToken } from './admin.auth';
import { InquiriesService } from '../inquiries/inquiries.service';
import { PropertiesService } from '../agent/properties.service';

describe('Admin Module (Auth, Pipeline Updates, Catalog Sync)', () => {
  it('signs and verifies HMAC admin session tokens', () => {
    const token = signAdminToken({
      email: 'admin@huurbaken.example',
      name: 'Lukas Lindemann',
      role: 'acquisition_director',
      exp: Date.now() + 60_000,
    });
    const verified = verifyAdminToken(token);
    assert.ok(verified);
    assert.equal(verified?.email, 'admin@huurbaken.example');
    assert.equal(verifyAdminToken(`${token}tampered`), null);
  });

  it('updates inquiry status, offer range, and appends audit activity log', () => {
    const inquiries = new InquiriesService();
    const updated = inquiries.updateAdmin(
      'HB-2026-1042',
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
    assert.ok(updated.activityLog[0].actor === 'Lukas Lindemann');

    const analytics = inquiries.getAnalytics();
    assert.ok(analytics.totalInquiries >= 6);
    assert.ok(analytics.estimatedPipelineVolumeEur > 0);
  });

  it('adds and removes catalog properties dynamically with automatic gross yield calculation', () => {
    const props = new PropertiesService();
    const before = props.findAll().length;
    const created = props.create({
      titleNl: 'Test pand Bonn',
      titleEn: 'Test property Bonn',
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
    assert.equal(props.findAll().length, before + 1);

    props.remove(created.id);
    assert.equal(props.findAll().length, before);
  });
});
