import { Injectable, Logger } from '@nestjs/common';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import {
  AIMessage,
  BaseMessage,
  HumanMessage,
  SystemMessage,
  ToolMessage,
} from '@langchain/core/messages';
import { InquiriesService } from '../inquiries/inquiries.service';
import type { PropertyInquiry } from '../inquiries/entities/inquiry.entity';
import { ChatAgentDto } from './dto/chat-agent.dto';
import {
  AgentToolArtifacts,
  createHuurbakenTools,
  filterCatalogProperties,
} from './agent.tools';
import { PropertiesService } from './properties.service';

const DEFAULT_GEMINI_MODEL = 'gemini-4-hydrogen';

export interface AgentChatResponse {
  reply: string;
  engine: 'gemini-langchain' | 'langchain-tools-fallback';
  model: string;
  geminiConfigured: boolean;
  toolsUsed: string[];
  properties: Array<{
    id: string;
    title: string;
    city: string;
    district: string;
    state: string;
    propertyType: string;
    units: number;
    livingAreaSqm: number;
    priceEur: number;
    annualNetRentEur: number;
    grossYieldPercent: number;
    yearBuilt: number;
    energyClass: string;
    occupancy: string;
    image: string;
    highlights: string[];
  }>;
  valuation?: AgentToolArtifacts['valuation'];
  createdInquiry?: AgentToolArtifacts['createdInquiry'];
  inquiryStatus?: AgentToolArtifacts['inquiryStatus'];
}

@Injectable()
export class AgentService {
  private readonly logger = new Logger(AgentService.name);

  constructor(
    private readonly inquiriesService: InquiriesService,
    private readonly propertiesService: PropertiesService,
  ) {}

  private getApiKey(): string | undefined {
    const key = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
    return key && key.trim().length > 0 ? key.trim() : undefined;
  }

  private getModelName(): string {
    return (process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL).trim();
  }

  getAgentStatus() {
    const geminiConfigured = Boolean(this.getApiKey());
    return {
      status: 'ready',
      framework: 'LangChain + @langchain/google-genai',
      model: this.getModelName(),
      geminiConfigured,
      engine: geminiConfigured ? 'gemini-langchain' : 'langchain-tools-fallback',
      catalogSize: this.propertiesService.findAll().length,
      tools: [
        'search_houses',
        'get_house_details',
        'estimate_property_offer',
        'create_owner_inquiry',
        'check_inquiry_status',
      ],
    };
  }

  async generateUnderwritingBrief(
    inquiry: PropertyInquiry,
    locale: 'nl' | 'en',
  ): Promise<{
    brief: string;
    engine: 'gemini-langchain' | 'template-fallback';
    model: string;
    generatedAt: string;
  }> {
    const apiKey = this.getApiKey();
    const modelName = this.getModelName();
    const generatedAt = new Date().toISOString();

    if (apiKey) {
      try {
        const llm = new ChatGoogleGenerativeAI({
          apiKey,
          model: modelName,
          temperature: 0.3,
          maxRetries: 1,
        });

        const prompt =
          locale === 'nl'
            ? `Schrijf een beknopte, zakelijke acquisitie-underwritingmemo in het Nederlands voor het Huurbaken aankoopteam in Düsseldorf over deze eigenaar-aanvraag:
- Referentie: ${inquiry.referenceCode}
- Eigenaar: ${inquiry.ownerName} (${inquiry.locale.toUpperCase()})
- Stad / PLZ: ${inquiry.city} ${inquiry.postalCode ?? ''}
- Type: ${inquiry.propertyType}, Eenheden: ${inquiry.unitsCount}
- Geschatte jaarhuur categorie: ${inquiry.estimatedAnnualRent}
- Huidige richtwaarde: €${inquiry.indicativeOfferLowEur ?? 'n.t.b.'} – €${inquiry.indicativeOfferHighEur ?? 'n.t.b.'}
- Tijdspad: ${inquiry.timeframe}
- Toelichting eigenaar: ${inquiry.notes ?? 'Geen'}
Geef 3 korte secties met bullets: (1) Acquisitie-oordeel & Duitse marktfactor, (2) 3 belangrijkste due-diligence vragen voor het eerste telefoongesprek, (3) Korte persoonlijke openingszin voor het terugbelgesprek.`
            : `Write a crisp executive acquisition underwriting memo in English for the Huurbaken Düsseldorf acquisition desk regarding this property owner lead:
- Reference: ${inquiry.referenceCode}
- Owner: ${inquiry.ownerName} (${inquiry.locale.toUpperCase()})
- City / PLZ: ${inquiry.city} ${inquiry.postalCode ?? ''}
- Asset Type: ${inquiry.propertyType}, Units: ${inquiry.unitsCount}
- Estimated annual rent tier: ${inquiry.estimatedAnnualRent}
- Current indicative range: €${inquiry.indicativeOfferLowEur ?? 'TBD'} – €${inquiry.indicativeOfferHighEur ?? 'TBD'}
- Horizon: ${inquiry.timeframe}
- Owner notes: ${inquiry.notes ?? 'None'}
Structure in 3 concise bulleted sections: (1) Deal Thesis & German Market Multiplier View, (2) Top 3 Due-Diligence Questions for First Call, (3) Recommended Personal Callback Opener.`;

        const res = (await llm.invoke([new HumanMessage(prompt)])) as AIMessage;
        const text = this.extractText(res.content);
        if (text) {
          return {
            brief: text,
            engine: 'gemini-langchain',
            model: modelName,
            generatedAt,
          };
        }
      } catch (err) {
        this.logger.warn(
          `Underwriting brief generation failed (${(err as Error).message}); using fallback.`,
        );
      }
    }

    const fallback =
      locale === 'nl'
        ? `**Acquisitie-oordeel (${inquiry.referenceCode})**\n- Doelobject in **${inquiry.city}** (${inquiry.propertyType}, ${inquiry.unitsCount} eenheden) past binnen het directe aankoopprofiel van **${inquiry.advisorDesk}**.\n\n**Belangrijkste vragen voor eerste gesprek**\n- Actuele jaarlijkse netto kaltmiete en eventuele indexatie/huurachterstanden opvragen.\n- Technische status (dak, verwarming, energieklasse/GEG) en recente investeringen checken.\n- Gewenste overdrachtsdatum bij de Duitse notaris en discretiewensen bevestigen.\n\n**Aanbevolen openingszin**\n- “Goedendag ${inquiry.ownerName}, u spreekt met de aankoopdesk van Huurbaken naar aanleiding van uw aanvraag ${inquiry.referenceCode} voor uw object in ${inquiry.city}...”`
        : `**Deal Thesis (${inquiry.referenceCode})**\n- Target asset in **${inquiry.city}** (${inquiry.propertyType}, ${inquiry.unitsCount} units) aligns directly with **${inquiry.advisorDesk}** principal acquisition criteria.\n\n**Top 3 Due-Diligence Questions**\n- Confirm current annual net cold rent (Jahreskaltmiete) and lease start dates.\n- Verify roof, heating system, and energy performance certificate (Energieausweis / GEG) status.\n- Align on preferred German notary closing timeline and tenant-discretion preferences.\n\n**Suggested Callback Opener**\n- “Hello ${inquiry.ownerName}, this is the Huurbaken acquisition desk calling regarding reference ${inquiry.referenceCode} for your rented property in ${inquiry.city}...”`;

    return {
      brief: fallback,
      engine: 'template-fallback',
      model: modelName,
      generatedAt,
    };
  }

  listProperties(query: {
    city?: string;
    type?: string;
    maxPrice?: string;
    minYield?: string;
    locale?: string;
  }) {
    const locale: 'nl' | 'en' = query.locale === 'en' ? 'en' : 'nl';
    const validTypes = ['apartment', 'single_family', 'multi_family', 'mixed_use'] as const;
    const propertyType = validTypes.find((t) => t === query.type);

    const results = filterCatalogProperties(this.propertiesService.findAll(), {
      cityOrRegion: query.city,
      propertyType,
      maxPriceEur: query.maxPrice ? Number(query.maxPrice) : undefined,
      minYieldPercent: query.minYield ? Number(query.minYield) : undefined,
    });

    return results.map((p) => ({
      ...p,
      title: p.title[locale],
      highlights: p.highlights[locale],
    }));
  }

  private buildSystemPrompt(locale: 'nl' | 'en'): string {
    const langInstruction =
      locale === 'nl'
        ? 'Respond in clear, natural, warm professional Dutch (Nederlands), unless the user switches to English.'
        : 'Respond in clear, natural, warm professional English, unless the user switches to Dutch.';

    return [
      'You are the Huurbaken AI Property Advisor for Huurbaken Immobilien GmbH — a fictional German direct buyer of rented homes, apartments, multi-family buildings (Mehrfamilienhäuser), and mixed-use buildings.',
      langInstruction,
      'Always use your LangChain tools when the user asks to find houses/properties, filter by city/budget/yield/type, inspect a property ID, estimate an indicative offer for selling a rented property, check an inquiry reference code (like HB-2026-1042), or submit their contact details for a callback.',
      'Be concise, helpful, and transparent. Clearly remind users that catalog houses and figures are illustrative test data.',
      'Never invent property listings that were not returned by `search_houses` or `get_house_details`.',
      'If a property owner expresses interest in selling their rented property in Germany, gently offer to either calculate an indicative range (`estimate_property_offer`) or submit their contact details (`create_owner_inquiry`) once they share their name, email, phone, and German city.',
    ].join('\n');
  }

  private extractText(content: AIMessage['content']): string {
    if (typeof content === 'string') return content.trim();
    if (Array.isArray(content)) {
      return content
        .map((part) => {
          if (typeof part === 'string') return part;
          if (part && typeof part === 'object' && 'text' in part && typeof part.text === 'string') {
            return part.text;
          }
          return '';
        })
        .join('')
        .trim();
    }
    return '';
  }

  private serializeProperties(
    items: AgentToolArtifacts['properties'],
    locale: 'nl' | 'en',
  ) {
    return items.map((p) => ({
      id: p.id,
      title: p.title[locale],
      city: p.city,
      district: p.district,
      state: p.state,
      propertyType: p.propertyType,
      units: p.units,
      livingAreaSqm: p.livingAreaSqm,
      priceEur: p.priceEur,
      annualNetRentEur: p.annualNetRentEur,
      grossYieldPercent: p.grossYieldPercent,
      yearBuilt: p.yearBuilt,
      energyClass: p.energyClass,
      occupancy: p.occupancy,
      image: p.image,
      highlights: p.highlights[locale],
    }));
  }

  async chat(dto: ChatAgentDto): Promise<AgentChatResponse> {
    const locale = dto.locale;
    const apiKey = this.getApiKey();
    const modelName = this.getModelName();

    const artifacts: AgentToolArtifacts = {
      properties: [],
      toolsUsed: [],
    };
    const tools = createHuurbakenTools(
      this.inquiriesService,
      () => this.propertiesService.findAll(),
      artifacts,
      locale,
    );

    if (apiKey) {
      try {
        const llm = new ChatGoogleGenerativeAI({
          apiKey,
          model: modelName,
          temperature: 0.25,
          maxRetries: 1,
        });

        const modelWithTools = llm.bindTools(tools);
        const toolMap = new Map<string, (typeof tools)[number]>(
          tools.map((t) => [t.name, t]),
        );

        const messages: BaseMessage[] = [
          new SystemMessage(this.buildSystemPrompt(locale)),
          ...(dto.history ?? []).slice(-10).map((item) =>
            item.role === 'user'
              ? new HumanMessage(item.content)
              : new AIMessage(item.content),
          ),
          new HumanMessage(dto.message),
        ];

        let aiMessage = (await modelWithTools.invoke(messages)) as AIMessage;
        let iterations = 0;

        while (
          Array.isArray(aiMessage.tool_calls) &&
          aiMessage.tool_calls.length > 0 &&
          iterations < 4
        ) {
          iterations++;
          messages.push(aiMessage);

          for (const tc of aiMessage.tool_calls) {
            const selectedTool = toolMap.get(tc.name);
            let toolOutput: string;

            if (!selectedTool) {
              toolOutput = JSON.stringify({ error: `Unknown tool: ${tc.name}` });
            } else {
              try {
                const rawResult = await (
                  selectedTool as { invoke: (args: unknown) => Promise<unknown> }
                ).invoke(tc.args ?? {});
                toolOutput =
                  typeof rawResult === 'string'
                    ? rawResult
                    : JSON.stringify(rawResult);
              } catch (toolErr) {
                toolOutput = JSON.stringify({
                  error: (toolErr as Error).message,
                });
              }
            }

            messages.push(
              new ToolMessage({
                tool_call_id: tc.id || `${tc.name}-${iterations}`,
                name: tc.name,
                content: toolOutput,
              }),
            );
          }

          aiMessage = (await modelWithTools.invoke(messages)) as AIMessage;
        }

        const reply =
          this.extractText(aiMessage.content) ||
          (locale === 'nl'
            ? 'Ik heb de relevante gegevens voor u opgezocht. Bekijk de resultaten hieronder.'
            : 'I retrieved the matching details for you below.');

        return {
          reply,
          engine: 'gemini-langchain',
          model: modelName,
          geminiConfigured: true,
          toolsUsed: Array.from(new Set(artifacts.toolsUsed)),
          properties: this.serializeProperties(artifacts.properties, locale),
          valuation: artifacts.valuation,
          createdInquiry: artifacts.createdInquiry,
          inquiryStatus: artifacts.inquiryStatus,
        };
      } catch (err) {
        this.logger.warn(
          `Gemini LangChain invocation failed (${(err as Error).message}); falling back to LangChain tool router.`,
        );
      }
    }

    // Transparent LangChain tool-calling fallback when GEMINI_API_KEY is not configured yet
    return this.runLangChainToolFallback(dto, tools, artifacts, Boolean(apiKey), modelName);
  }

  private async runLangChainToolFallback(
    dto: ChatAgentDto,
    tools: ReturnType<typeof createHuurbakenTools>,
    artifacts: AgentToolArtifacts,
    geminiConfigured: boolean,
    modelName: string,
  ): Promise<AgentChatResponse> {
    const text = dto.message;
    const lower = text.toLowerCase();
    const locale = dto.locale;
    const toolMap = new Map<string, (typeof tools)[number]>(
      tools.map((t) => [t.name, t]),
    );
    const invokeTool = async (name: string, args: Record<string, unknown>) => {
      const target = toolMap.get(name) as
        | { invoke: (input: Record<string, unknown>) => Promise<string> }
        | undefined;
      return target ? target.invoke(args) : null;
    };

    // 1. Inquiry reference code lookup (e.g. HB-2026-1042)
    const refMatch = text.match(/HB-\d{4}-\d{4}/i);
    if (refMatch) {
      await invokeTool('check_inquiry_status', { referenceCode: refMatch[0].toUpperCase() });
      const status = artifacts.inquiryStatus;
      const reply = status
        ? locale === 'nl'
          ? `Ik heb uw aanvraag **${status.referenceCode}** gevonden. Deze staat momenteel op status **${status.status}** bij onze **${status.advisorDesk}** (${status.city}, ${status.unitsCount} eenheden).`
          : `I found inquiry **${status.referenceCode}**. Its current status is **${status.status}** with our **${status.advisorDesk}** (${status.city}, ${status.unitsCount} units).`
        : locale === 'nl'
          ? `Ik kon geen aanvraag vinden met referentie **${refMatch[0].toUpperCase()}**. Probeer bijvoorbeeld \`HB-2026-1042\` of \`HB-2026-1089\`.`
          : `I couldn’t find an inquiry with reference **${refMatch[0].toUpperCase()}**. Try sample codes \`HB-2026-1042\` or \`HB-2026-1089\`.`;

      return {
        reply,
        engine: 'langchain-tools-fallback',
        model: modelName,
        geminiConfigured,
        toolsUsed: Array.from(new Set(artifacts.toolsUsed)),
        properties: [],
        inquiryStatus: artifacts.inquiryStatus,
      };
    }

    // 2. Specific property ID lookup (e.g. HB-PROP-01)
    const propIdMatch = text.match(/HB-PROP-\d{2}/i);
    if (propIdMatch) {
      await invokeTool('get_house_details', { propertyId: propIdMatch[0].toUpperCase() });
      const prop = artifacts.properties[0];
      const reply = prop
        ? locale === 'nl'
          ? `Hier zijn de volledige gegevens voor **${prop.title.nl}** (${prop.city}-${prop.district}) — ${prop.units} eenheden, ${prop.livingAreaSqm} m², bruto rendement **${prop.grossYieldPercent}%**.`
          : `Here are the full details for **${prop.title.en}** (${prop.city}-${prop.district}) — ${prop.units} units, ${prop.livingAreaSqm} sqm, gross yield **${prop.grossYieldPercent}%**.`
        : locale === 'nl'
          ? `Geen pand gevonden met ID ${propIdMatch[0].toUpperCase()}.`
          : `No property found with ID ${propIdMatch[0].toUpperCase()}.`;

      return {
        reply,
        engine: 'langchain-tools-fallback',
        model: modelName,
        geminiConfigured,
        toolsUsed: Array.from(new Set(artifacts.toolsUsed)),
        properties: this.serializeProperties(artifacts.properties, locale),
      };
    }

    // 3. Valuation / Offer Estimate intent
    if (/(schat|waarde|bod|worth|estimate|valuation|offer|verkoop mijn|sell my)/i.test(lower)) {
      const cityCandidates = [
        'Düsseldorf',
        'Köln',
        'Cologne',
        'Keulen',
        'Essen',
        'Münster',
        'Berlin',
        'Berlijn',
        'Hamburg',
        'München',
        'Munich',
        'Frankfurt',
        'Leipzig',
        'Osnabrück',
      ];
      const detectedCity =
        cityCandidates.find((c) => lower.includes(c.toLowerCase())) || 'Düsseldorf';

      const unitsMatch = lower.match(/(\d+)\s*(unit|eenhed|appartement|woning|flat)/i);
      const units = unitsMatch ? Math.max(1, Number(unitsMatch[1])) : 6;

      const rentMatch = lower.match(/€?\s*(\d{2,3})[.,]?(\d{3})\s*(?:per\s*jaar|\/yr|rent|huur|kaltmiete)?/i);
      const rentKMatch = lower.match(/€?\s*(\d{2,3})\s*k\b/i);
      const annualNetRentEur = rentMatch
        ? Number(`${rentMatch[1]}${rentMatch[2]}`)
        : rentKMatch
          ? Number(rentKMatch[1]) * 1000
          : units * 9600;

      const propertyType: 'apartment' | 'single_family' | 'multi_family' | 'mixed_use' =
        /(winkel|mixed|retail|geschäft)/i.test(lower)
          ? 'mixed_use'
          : /(appartement|apartment|flat)/i.test(lower) && units === 1
            ? 'apartment'
            : /(eengezins|single|huis|house|home)/i.test(lower) && units === 1
              ? 'single_family'
              : 'multi_family';

      const condition: 'good' | 'average' | 'needs_renovation' =
        /(renovat|onderhoud|oud|old|upgrade)/i.test(lower)
          ? 'needs_renovation'
          : /(nieuw|good|goed|modern|gerenoveerd)/i.test(lower)
            ? 'good'
            : 'average';

      await invokeTool('estimate_property_offer', {
        city: detectedCity,
        propertyType,
        units,
        annualNetRentEur,
        condition,
      });

      const v = artifacts.valuation!;
      const fmt = (n: number) => `€${n.toLocaleString('en-US')}`;
      const reply =
        locale === 'nl'
          ? `Op basis van uw opgave in **${v.city}** (${v.units} eenheden, geschatte jaarhuur ${fmt(v.annualNetRentEur)}) ligt onze vrijblijvende richtwaarde tussen **${fmt(v.estimatedOfferLowEur)} en ${fmt(v.estimatedOfferHighEur)}** (${v.multiplierLow}x – ${v.multiplierHigh}x jaarhuur). Wilt u een definitief bod binnen 48 uur? Klik hieronder om uw gegevens direct bij onze ${v.advisorDesk} achter te laten.`
          : `Based on your property in **${v.city}** (${v.units} units, estimated annual net rent ${fmt(v.annualNetRentEur)}), our indicative non-binding range is **${fmt(v.estimatedOfferLowEur)} – ${fmt(v.estimatedOfferHighEur)}** (${v.multiplierLow}x – ${v.multiplierHigh}x annual net rent). Leave your contact details via the form below and our ${v.advisorDesk} will call you within 48 hours.`;

      return {
        reply,
        engine: 'langchain-tools-fallback',
        model: modelName,
        geminiConfigured,
        toolsUsed: Array.from(new Set(artifacts.toolsUsed)),
        properties: [],
        valuation: v,
      };
    }

    // 4. Default: Search Houses via LangChain `search_houses` tool
    const searchArgs: Record<string, unknown> = {};

    const cityMap: Array<[RegExp, string]> = [
      [/d[uü]sseldorf/i, 'Düsseldorf'],
      [/k[oö]ln|cologne|keulen/i, 'Köln'],
      [/essen/i, 'Essen'],
      [/m[uü]nster/i, 'Münster'],
      [/berlin|berlijn/i, 'Berlin'],
      [/hamburg/i, 'Hamburg'],
      [/m[uü]nchen|munich/i, 'München'],
      [/frankfurt/i, 'Frankfurt'],
      [/leipzig/i, 'Leipzig'],
      [/osnabr[uü]ck/i, 'Osnabrück'],
      [/\bnrw\b|noordrijn|north rhine/i, 'NRW'],
    ];
    for (const [regex, cityName] of cityMap) {
      if (regex.test(lower)) {
        searchArgs.cityOrRegion = cityName;
        break;
      }
    }

    if (/(meergezins|multi[- ]?family|mehrfamilien|complex|block)/i.test(lower)) {
      searchArgs.propertyType = 'multi_family';
    } else if (/(winkel|mixed[- ]?use|retail|gesch[aä]ft)/i.test(lower)) {
      searchArgs.propertyType = 'mixed_use';
    } else if (/(appartement|apartment|flat|condo)/i.test(lower)) {
      searchArgs.propertyType = 'apartment';
    } else if (/(eengezins|single[- ]?family|rijtjes|family home|twee-onder-een-kap)/i.test(lower)) {
      searchArgs.propertyType = 'single_family';
    }

    // Parse budget caps like "under €1M", "onder 500k", "max 2.5m", "under 400000"
    const millionMatch = lower.match(/(?:under|onder|max|below|tot|<)\s*€?\s*(\d+(?:[.,]\d+)?)\s*m\b/i);
    const kMatch = lower.match(/(?:under|onder|max|below|tot|<)\s*€?\s*(\d+(?:[.,]\d+)?)\s*k\b/i);
    const rawEurMatch = lower.match(/(?:under|onder|max|below|tot|<)\s*€?\s*(\d{3})[.,]?(\d{3})\b/i);
    if (millionMatch) {
      searchArgs.maxPriceEur = Number(millionMatch[1].replace(',', '.')) * 1_000_000;
    } else if (kMatch) {
      searchArgs.maxPriceEur = Number(kMatch[1].replace(',', '.')) * 1_000;
    } else if (rawEurMatch) {
      searchArgs.maxPriceEur = Number(`${rawEurMatch[1]}${rawEurMatch[2]}`);
    }

    const yieldMatch = lower.match(/(\d+(?:[.,]\d+)?)\s*%/);
    if (yieldMatch) {
      searchArgs.minYieldPercent = Number(yieldMatch[1].replace(',', '.'));
    }

    await invokeTool('search_houses', searchArgs);

    const foundCount = artifacts.properties.length;
    const reply =
      foundCount > 0
        ? locale === 'nl'
          ? `Ik heb **${foundCount} verhuurde panden** in Duitsland gevonden die aansluiten bij uw vraag. Bekijk de testobjecten hieronder — u kunt doorklikken om direct contact op te nemen of vragen naar een vrijblijvende waardeschatting voor uw eigen woning.`
          : `I found **${foundCount} rented German properties** matching your search. Explore the illustrative listings below — or ask me to filter further by city, budget, yield, or estimate an offer for your own property.`
        : locale === 'nl'
          ? `Ik vond geen exacte match voor al uw filters tegelijk. Probeer een breder budget of vraag bijvoorbeeld naar **Düsseldorf**, **NRW**, **Berlijn** of **meergezinswoningen met minimaal 5% rendement**.`
          : `No listings matched every filter simultaneously. Try widening your budget or asking for **Düsseldorf**, **NRW**, **Berlin**, or **multi-family buildings with 5%+ yield**.`;

    return {
      reply,
      engine: 'langchain-tools-fallback',
      model: modelName,
      geminiConfigured,
      toolsUsed: Array.from(new Set(artifacts.toolsUsed)),
      properties: this.serializeProperties(artifacts.properties, locale),
    };
  }
}
