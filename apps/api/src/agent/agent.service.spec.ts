import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { InquiriesService } from '../inquiries/inquiries.service';
import { PropertiesService } from './properties.service';
import { AgentService } from './agent.service';

describe('AgentService (Gemini + LangChain Tool Calling)', () => {
  it('finds matching German houses using the search_houses LangChain tool', async () => {
    const inquiries = new InquiriesService();
    const properties = new PropertiesService();
    const agent = new AgentService(inquiries, properties);

    const res = await agent.chat({
      locale: 'en',
      message: 'Find rented homes in Düsseldorf under €1M',
    });

    assert.ok(res.toolsUsed.includes('search_houses'));
    assert.ok(res.properties.length >= 1);
    assert.ok(res.properties.every((p) => p.city === 'Düsseldorf' && p.priceEur <= 1_000_000));
  });

  it('estimates an indicative offer using the estimate_property_offer LangChain tool', async () => {
    const inquiries = new InquiriesService();
    const properties = new PropertiesService();
    const agent = new AgentService(inquiries, properties);

    const res = await agent.chat({
      locale: 'nl',
      message: 'Schat de waarde van mijn pand met 8 eenheden in Keulen',
    });

    assert.ok(res.toolsUsed.includes('estimate_property_offer'));
    assert.ok(res.valuation);
    assert.ok(res.valuation!.estimatedOfferHighEur > res.valuation!.estimatedOfferLowEur);
  });

  it('looks up seeded inquiry references using check_inquiry_status LangChain tool', async () => {
    const inquiries = new InquiriesService();
    const properties = new PropertiesService();
    const agent = new AgentService(inquiries, properties);

    const res = await agent.chat({
      locale: 'en',
      message: 'Check status of HB-2026-1042',
    });

    assert.ok(res.toolsUsed.includes('check_inquiry_status'));
    assert.equal(res.inquiryStatus?.referenceCode, 'HB-2026-1042');
    assert.equal(res.inquiryStatus?.city, 'Düsseldorf');
  });
});
