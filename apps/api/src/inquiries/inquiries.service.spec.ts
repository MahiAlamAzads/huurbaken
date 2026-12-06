import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { InquiriesService } from './inquiries.service';

describe('InquiriesService', () => {
  it('creates an inquiry, assigns a regional desk, and supports reference lookup', () => {
    const service = new InquiriesService();
    const created = service.create({
      locale: 'nl',
      propertyType: 'multi_family',
      city: 'Düsseldorf',
      postalCode: '40213',
      unitsCount: '6-15',
      estimatedAnnualRent: '75k_200k',
      timeframe: '3_months',
      ownerName: 'Jan de Vries',
      email: 'jan@example.com',
      phone: '+31 6 12345678',
      preferredContactTime: 'morning',
      notes: 'Test submission',
      consentPrivacy: true,
    });

    assert.match(created.referenceCode, /^HB-\d{4}-\d{4}$/);
    assert.equal(created.status, 'received');
    assert.equal(created.advisorDesk, 'NRW & Rhine-Ruhr Desk');

    const lookedUp = service.findByReferenceCode(created.referenceCode);
    assert.equal(lookedUp.city, 'Düsseldorf');
    assert.equal(lookedUp.propertyType, 'multi_family');
  });

  it('silently filters honeypot spam without storing', () => {
    const service = new InquiriesService();
    const before = service.getSummaryStats().totalInquiriesProcessed;

    const result = service.create({
      locale: 'en',
      propertyType: 'apartment',
      city: 'Berlin',
      unitsCount: '1',
      ownerName: 'Bot User',
      email: 'bot@example.com',
      phone: '+49 123456789',
      consentPrivacy: true,
      website: 'https://spam.invalid',
    });

    assert.match(result.referenceCode, /-0000$/);
    const after = service.getSummaryStats().totalInquiriesProcessed;
    assert.equal(after, before);
  });
});
