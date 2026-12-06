import {
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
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
  engine: 'gemini-langchain';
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

  async getAgentStatus() {
    const geminiConfigured = Boolean(this.getApiKey());
    const properties = await this.propertiesService.findAll();
    return {
      status: geminiConfigured ? 'ready' : 'unconfigured',
      framework: 'LangChain + @langchain/google-genai',
      model: this.getModelName(),
      geminiConfigured,
      engine: 'gemini-langchain',
      catalogSize: properties.length,
      tools: [
        'search_houses',
        'get_house_details',
        'estimate_property_offer',
        'create_owner_inquiry',
        'check_inquiry_status',
      ],
    };
  }

  async listProperties(query: {
    city?: string;
    type?: string;
    maxPrice?: string;
    minYield?: string;
    locale?: string;
  }) {
    const locale: 'nl' | 'en' = query.locale === 'en' ? 'en' : 'nl';
    const validTypes = ['apartment', 'single_family', 'multi_family', 'mixed_use'] as const;
    const propertyType = validTypes.find((t) => t === query.type);

    const catalog = await this.propertiesService.findAll();
    const results = filterCatalogProperties(catalog, {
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
      'You are the Huurbaken AI Property Advisor for Huurbaken Immobilien GmbH — a German direct principal buyer of rented homes, apartments, multi-family buildings (Mehrfamilienhäuser), and mixed-use residential buildings headquartered in Düsseldorf.',
      langInstruction,
      'Always use your LangChain tools when the user asks to find houses or buildings, filter by city/budget/yield/type, inspect a property ID, estimate an indicative direct-purchase offer, check an inquiry reference code, or leave their contact details for a callback.',
      'Be concise, trustworthy, and transparent. Never invent property listings or reference statuses that were not returned by your tools.',
      'When a property owner is considering selling their rented property in Germany, offer to compute a non-binding indicative range (`estimate_property_offer`) or register their inquiry (`create_owner_inquiry`) once they share their name, email, phone number, and German city.',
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

    if (!apiKey) {
      throw new ServiceUnavailableException(
        'AI advisor is not configured (missing GEMINI_API_KEY).',
      );
    }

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
      this.logger.error(`Gemini LangChain error: ${(err as Error).message}`);
      throw new ServiceUnavailableException(
        locale === 'nl'
          ? 'De AI-adviseur is tijdelijk niet bereikbaar. Probeer het over enkele seconden opnieuw.'
          : 'The AI property advisor is temporarily unavailable. Please try again in a moment.',
      );
    }
  }

  async generateUnderwritingBrief(
    inquiry: PropertyInquiry,
    locale: 'nl' | 'en',
  ): Promise<{
    brief: string;
    engine: 'gemini-langchain';
    model: string;
    generatedAt: string;
  }> {
    const apiKey = this.getApiKey();
    const modelName = this.getModelName();

    if (!apiKey) {
      throw new ServiceUnavailableException(
        'AI underwriting service is not configured (missing GEMINI_API_KEY).',
      );
    }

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
    const brief = this.extractText(res.content);
    if (!brief) {
      throw new ServiceUnavailableException('Unable to generate AI underwriting memo.');
    }

    return {
      brief,
      engine: 'gemini-langchain',
      model: modelName,
      generatedAt: new Date().toISOString(),
    };
  }
}
