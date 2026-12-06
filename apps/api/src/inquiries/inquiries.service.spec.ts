import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseService } from '../database/database.service';
import { InquiriesService } from './inquiries.service';

describe('InquiriesService', () => {
  it('creates an inquiry, assigns a regional desk, and supports reference lookup', async () => {
    const service = new InquiriesService(new DatabaseService());
    const created = await service.create({
      locale: 'nl',
      propertyType: 'multi_family',
      city: 'Düsseldorf',
      postalCode: '40213',
      unitsCount: '6-15',
      estimatedAnnualRent: '75k_200k',
      timeframe: '3_months',
      ownerName: 'Jan de Vries',
      email: 'jan@huurbaken.de',
      phone: '+31 6 12345678',
      preferredContactTime: 'morning',
      notes: '9 rented units in Bilk',
      consentPrivacy: true,
    });

    assert.match(created.referenceCode, /^HB-\d{4}-\d{4}$/);
    assert.equal(created.status, 'received');
    assert.equal(created.advisorDesk, 'NRW & Rhine-Ruhr Desk');

    const lookedUp = await service.findByReferenceCode(created.referenceCode);
    assert.equal(lookedUp.city, 'Düsseldorf');
    assert.equal(lookedUp.propertyType, 'multi_family');
  });

  it('silently filters honeypot spam without storing', async () => {
    const service = new InquiriesService(new DatabaseService());
    const before = (await service.getSummaryStats()).totalInquiriesProcessed;

    const result = await service.create({
      locale: 'en',
      propertyType: 'apartment',
      city: 'Berlin',
      unitsCount: '1',
      ownerName: 'Bot User',
      email: 'bot@invalid.tld',
      phone: '+49 123456789',
      consentPrivacy: true,
      website: 'https://spam.invalid',
    });

    assert.match(result.referenceCode, /-0000$/);
    const after = (await service.getSummaryStats()).totalInquiriesProcessed;
    assert.equal(after, before);
  });
});
