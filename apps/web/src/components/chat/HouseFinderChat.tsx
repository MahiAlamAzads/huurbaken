'use client';

import React, { useId, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  MapPin,
  SendHorizontal,
  Sparkles,
  Wrench,
  AlertCircle,
} from 'lucide-react';
import type { Dictionary } from '@/i18n/types';
import type { Locale } from '@/i18n/config';
import {
  sendAgentChatMessage,
  type AgentChatResponse,
  type AgentPropertyCard,
  type AgentValuationEstimate,
} from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  toolsUsed?: string[];
  properties?: AgentPropertyCard[];
  valuation?: AgentValuationEstimate;
  createdInquiry?: AgentChatResponse['createdInquiry'];
  inquiryStatus?: AgentChatResponse['inquiryStatus'];
  engine?: AgentChatResponse['engine'];
  model?: string;
}

interface HouseFinderChatProps {
  locale: Locale;
  dict: Dictionary['assistant'];
  compact?: boolean;
}

function formatEur(amount: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === 'nl' ? 'nl-NL' : 'en-IE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Safely renders simple **bold** and `code` tokens without dangerouslySetInnerHTML.
 */
function FormattedMessageText({ text }: { text: string }) {
  const paragraphs = text.split(/\n+/);
  return (
    <div className="space-y-2">
      {paragraphs.map((para, pIdx) => {
        const tokens = para.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
        return (
          <p key={pIdx} className="leading-relaxed">
            {tokens.map((tok, tIdx) => {
              if (tok.startsWith('**') && tok.endsWith('**')) {
                return (
                  <strong key={tIdx} className="font-semibold text-[#132A24]">
                    {tok.slice(2, -2)}
                  </strong>
                );
              }
              if (tok.startsWith('`') && tok.endsWith('`')) {
                return (
                  <code
                    key={tIdx}
                    className="rounded bg-[#F1EFE9] px-1.5 py-0.5 font-mono text-xs font-medium text-[#132A24]"
                  >
                    {tok.slice(1, -1)}
                  </code>
                );
              }
              return <React.Fragment key={tIdx}>{tok}</React.Fragment>;
            })}
          </p>
        );
      })}
    </div>
  );
}

export function HouseFinderChat({
  locale,
  dict,
  compact = false,
}: HouseFinderChatProps) {
  const inputId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const msgCounterRef = useRef(0);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: dict.welcome,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    });
  };

  const submitMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    msgCounterRef.current += 1;
    const userMsg: ChatMessage = {
      id: `user-${msgCounterRef.current}`,
      role: 'user',
      content: trimmed,
    };

    const history = messages
      .filter((m) => m.id !== 'welcome')
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setError(null);
    setLoading(true);
    scrollToBottom();

    try {
      const response = await sendAgentChatMessage({
        locale,
        message: trimmed,
        history,
      });

      msgCounterRef.current += 1;
      const assistantMsg: ChatMessage = {
        id: `assistant-${msgCounterRef.current}`,
        role: 'assistant',
        content: response.reply,
        toolsUsed: response.toolsUsed,
        properties: response.properties,
        valuation: response.valuation,
        createdInquiry: response.createdInquiry,
        inquiryStatus: response.inquiryStatus,
        engine: response.engine,
        model: response.model,
      };
      setMessages((prev) => [...prev, assistantMsg]);
      scrollToBottom();
    } catch (err) {
      setError(
        err instanceof Error && err.message ? err.message : dict.errorFallback,
      );
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    submitMessage(input);
  };

  // IME-safe Enter-to-submit (handles Safari keyCode 229 fallback per Modern Web Guidance)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (e.nativeEvent.isComposing || e.keyCode === 229) {
        return;
      }
      formRef.current?.requestSubmit();
    }
  };

  return (
    <div
      className={cn(
        'flex flex-col overflow-hidden bg-white',
        compact
          ? 'h-[540px] max-h-[75vh]'
          : 'min-h-[600px] rounded-[28px] border border-[#132A24]/8 shadow-xs',
      )}
    >
      {/* Transcript area */}
      <div
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        className={cn(
          'flex-1 space-y-5 overflow-y-auto bg-[#FAF8F4]/70 p-4 sm:p-6',
          !compact && 'max-h-[640px]',
        )}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              'flex flex-col gap-2',
              msg.role === 'user' ? 'items-end' : 'items-start',
            )}
          >
            <div
              className={cn(
                'max-w-[92%] rounded-2xl px-4 py-3 text-sm sm:max-w-[82%]',
                msg.role === 'user'
                  ? 'bg-[#132A24] text-[#FAF8F4]'
                  : 'border border-border bg-white text-[#18201E] shadow-2xs',
              )}
            >
              {msg.role === 'assistant' ? (
                <FormattedMessageText text={msg.content} />
              ) : (
                <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              )}

              {/* Tool-calling transparency badges */}
              {msg.toolsUsed && msg.toolsUsed.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-border/70 pt-2.5">
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#53605C]">
                    <Wrench className="size-3 text-[#B8864B]" aria-hidden="true" />
                    {dict.toolsLabel}:
                  </span>
                  {msg.toolsUsed.map((toolName) => (
                    <Badge
                      key={toolName}
                      variant="secondary"
                      className="bg-[#F3ECE1] font-mono text-[11px] font-medium text-[#132A24]"
                    >
                      {toolName}
                    </Badge>
                  ))}
                  {msg.engine === 'gemini-langchain' && msg.model && (
                    <Badge
                      variant="secondary"
                      className="bg-[#1E6B4B]/12 font-mono text-[11px] font-medium text-[#1E6B4B]"
                    >
                      {msg.model}
                    </Badge>
                  )}
                </div>
              )}
            </div>

            {/* Inline Valuation Estimate Card */}
            {msg.valuation && (
              <div className="w-full max-w-xl rounded-2xl border border-[#B8864B]/35 bg-white p-5 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B8864B]">
                  <Calculator className="size-4" aria-hidden="true" />
                  <span>{dict.valuationTitle}</span>
                </div>
                <p className="mt-2 font-heading text-2xl font-semibold text-[#132A24] tabular-nums">
                  {formatEur(msg.valuation.estimatedOfferLowEur, locale)} –{' '}
                  {formatEur(msg.valuation.estimatedOfferHighEur, locale)}
                </p>
                <dl className="mt-3 grid grid-cols-2 gap-3 rounded-xl bg-[#FAF8F4] p-3 text-xs sm:grid-cols-3">
                  <div>
                    <dt className="text-[#53605C]">{dict.valuationMultiplier}</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-[#132A24] tabular-nums">
                      {msg.valuation.multiplierLow}x – {msg.valuation.multiplierHigh}x
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#53605C]">{dict.rentPerYearLabel}</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-[#132A24] tabular-nums">
                      {formatEur(msg.valuation.annualNetRentEur, locale)}
                    </dd>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <dt className="text-[#53605C]">Desk</dt>
                    <dd className="mt-0.5 font-semibold text-[#132A24]">
                      {msg.valuation.advisorDesk}
                    </dd>
                  </div>
                </dl>
                <div className="mt-4">
                  <Button
                    size="sm"
                    className="h-9 bg-[#132A24] text-xs font-medium text-[#FAF8F4] hover:bg-[#1D3E35]"
                    render={
                      <Link
                        href={`/${locale}/contact?type=${msg.valuation.propertyType}#valuation-form`}
                      />
                    }
                  >
                    {dict.valuationCta}
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            )}

            {/* Inline Created Inquiry / Status Confirmation */}
            {(msg.createdInquiry || msg.inquiryStatus) && (
              <div className="w-full max-w-lg rounded-2xl border border-[#1E6B4B]/30 bg-white p-4 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[#132A24] tabular-nums">
                    <CheckCircle2 className="size-4 text-[#1E6B4B]" aria-hidden="true" />
                    {msg.createdInquiry?.referenceCode || msg.inquiryStatus?.referenceCode}
                  </span>
                  <Badge className="bg-[#1E6B4B]/12 text-[#1E6B4B] hover:bg-[#1E6B4B]/12 border-0 text-xs">
                    {msg.createdInquiry?.status || msg.inquiryStatus?.status}
                  </Badge>
                </div>
                <p className="mt-1.5 text-xs text-[#53605C]">
                  {msg.createdInquiry?.advisorDesk || msg.inquiryStatus?.advisorDesk}
                  {msg.inquiryStatus ? ` · ${msg.inquiryStatus.city} (${msg.inquiryStatus.unitsCount})` : ''}
                </p>
              </div>
            )}

            {/* Inline Matching German Property Cards */}
            {msg.properties && msg.properties.length > 0 && (
              <div
                className={cn(
                  'grid w-full gap-3 pt-1',
                  compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2',
                )}
              >
                {msg.properties.map((prop) => (
                  <article
                    key={prop.id}
                    className="overflow-hidden rounded-xl border border-border bg-white shadow-2xs transition-shadow hover:shadow-md"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#132A24]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={prop.image}
                        alt={prop.title}
                        width={640}
                        height={360}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover"
                      />
                      <span className="absolute top-2.5 left-2.5 rounded-md bg-[#132A24]/90 px-2 py-0.5 font-mono text-[11px] font-medium text-[#E9D7BC]">
                        {prop.id}
                      </span>
                      <span className="absolute top-2.5 right-2.5 rounded-md bg-white/95 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#1E6B4B] tabular-nums">
                        {prop.grossYieldPercent.toFixed(1)}% {dict.yieldLabel.toLowerCase()}
                      </span>
                    </div>

                    <div className="p-4">
                      <p className="flex items-center gap-1 text-xs text-[#53605C]">
                        <MapPin className="size-3.5 text-[#B8864B]" aria-hidden="true" />
                        <span>
                          {prop.city} · {prop.district}
                        </span>
                      </p>
                      <h3 className="mt-1 font-heading text-sm font-semibold leading-snug text-[#132A24]">
                        {prop.title}
                      </h3>

                      <div className="mt-3 flex items-baseline justify-between border-y border-border/70 py-2.5">
                        <span className="font-heading text-base font-semibold text-[#132A24] tabular-nums">
                          {formatEur(prop.priceEur, locale)}
                        </span>
                        <span className="font-mono text-xs text-[#53605C] tabular-nums">
                          {prop.units} {dict.unitsLabel} · {prop.livingAreaSqm} m² · {dict.energyLabel} {prop.energyClass}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <span className="text-xs text-[#53605C] tabular-nums">
                          {dict.rentPerYearLabel}:{' '}
                          <strong className="font-medium text-[#18201E]">
                            {formatEur(prop.annualNetRentEur, locale)}
                          </strong>
                        </span>
                        <Link
                          href={`/${locale}/contact?type=${prop.propertyType}#valuation-form`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#132A24] underline decoration-[#B8864B] underline-offset-4 hover:text-[#1D3E35]"
                        >
                          <Building2 className="size-3.5" aria-hidden="true" />
                          <span>{dict.inquirePropertyCta}</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs font-medium text-[#53605C]">
            <Sparkles className="size-4 animate-pulse text-[#B8864B]" aria-hidden="true" />
            <span>{dict.thinking}</span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-[#B42318]/25 bg-[#B42318]/8 p-3 text-xs text-[#B42318]"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Starter prompt chips (visible when conversation just started) */}
      {messages.length <= 1 && (
        <div className="border-t border-border/80 bg-[#FAF8F4] px-4 py-3 sm:px-6">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#53605C]">
            {dict.starterLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {dict.starterPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={loading}
                onClick={() => submitMessage(prompt)}
                className="rounded-lg border border-border bg-white px-3 py-1.5 text-left text-xs font-medium text-[#132A24] transition-colors hover:border-[#B8864B] hover:bg-[#F3ECE1]"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Composer form with IME-safe Enter-to-submit */}
      <form
        ref={formRef}
        onSubmit={handleFormSubmit}
        className="border-t border-border bg-white p-3 sm:p-4"
      >
        <label htmlFor={inputId} className="visually-hidden">
          {dict.inputLabel}
        </label>
        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            id={inputId}
            name="message"
            rows={compact ? 1 : 2}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            enterKeyHint="send"
            placeholder={dict.inputPlaceholder}
            className="max-h-32 min-h-12 flex-1 resize-none rounded-xl border border-[#7A766E] bg-white px-3.5 py-2.5 text-base text-[#18201E] placeholder:text-[#76736C] focus-visible:border-[#132A24]"
          />
          <Button
            type="submit"
            size="lg"
            disabled={loading || !input.trim()}
            className="m3-pill-btn h-12 shrink-0 bg-[#132A24] px-5 text-sm font-medium text-[#FAF9F6] hover:bg-[#1D3E35]"
          >
            <SendHorizontal className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">{dict.sendButton}</span>
          </Button>
        </div>
      </form>
    </div>
  );
}
