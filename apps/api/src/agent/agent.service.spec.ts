import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseService } from '../database/database.service';
import { InquiriesService } from '../inquiries/inquiries.service';
import { PropertiesService } from './properties.service';
import { createHuurbakenTools, computeOfferEstimate } from './agent.tools';

describe('Agent LangChain Tools', () => {
  it('filters German properties accurately via the search_houses LangChain tool', async () => {
    const db = new DatabaseService();
    const inquiries = new InquiriesService(db);
    const properties = new PropertiesService(db);
    const artifacts = { properties: [], toolsUsed: [] as string[] };
    const tools = createHuurbakenTools(inquiries, () => properties.findAll(), artifacts, 'en');
    const searchTool = tools.find((t) => t.name === 'search_houses') as {
      invoke: (args: Record<string, unknown>) => Promise<string>;
    };

    const raw = await searchTool.invoke({ cityOrRegion: 'Düsseldorf', maxPriceEur: 1_000_000 });
    const parsed = JSON.parse(raw);

    assert.ok(artifacts.toolsUsed.includes('search_houses'));
    assert.ok(parsed.totalFound >= 1);
    assert.ok(
      parsed.properties.every(
        (p: { city: string; priceEur: number }) => p.city === 'Düsseldorf' && p.priceEur <= 1_000_000,
      ),
    );
  });

  it('computes realistic German rent-multiplier offer ranges', () => {
    const est = computeOfferEstimate({
      city: 'Köln',
      propertyType: 'multi_family',
      units: 8,
      annualNetRentEur: 75000,
      condition: 'good',
    });
    assert.ok(est.estimatedOfferHighEur > est.estimatedOfferLowEur);
    assert.equal(est.advisorDesk, 'NRW & Rhine-Ruhr Desk');
  });
});
