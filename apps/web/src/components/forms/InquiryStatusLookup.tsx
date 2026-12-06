'use client';

import React, { useState } from 'react';
import { Search, CheckCircle2, AlertCircle } from 'lucide-react';
import type { Dictionary } from '@/i18n/types';
import { lookupInquiryStatus, type InquiryStatusResponse } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

interface InquiryStatusLookupProps {
  dict: Dictionary['lookup'];
  locale: 'nl' | 'en';
}

export function InquiryStatusLookup({ dict, locale }: InquiryStatusLookupProps) {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<InquiryStatusResponse | null>(null);

  const runLookup = async (targetCode: string) => {
    const trimmed = targetCode.trim();
    if (!trimmed) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await lookupInquiryStatus(trimmed);
      setResult(data);
    } catch {
      setError(dict.notFound);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runLookup(code);
  };

  return (
    <div
      id="status-lookup"
      className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="font-heading text-xl font-semibold text-[#132A24]">
        {dict.heading}
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-[#53605C]">
        {dict.description}
      </p>

      <search className="mt-5">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1 space-y-1.5">
            <Label htmlFor="hb-ref-lookup" className="text-sm font-medium text-[#18201E]">
              {dict.inputLabel}
            </Label>
            <Input
              id="hb-ref-lookup"
              name="referenceCode"
              type="text"
              autoCorrect="off"
              autoCapitalize="characters"
              spellCheck={false}
              enterKeyHint="search"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={dict.inputPlaceholder}
              className="h-12 border-[#7A766E] bg-white font-mono text-base uppercase text-[#18201E]"
            />
          </div>
          <Button
            type="submit"
            size="lg"
            disabled={loading || !code.trim()}
            className="h-12 rounded-lg bg-[#132A24] px-5 text-sm font-medium text-[#FAF8F4] hover:bg-[#1D3E35]"
          >
            <Search className="size-4" aria-hidden="true" />
            {loading ? dict.searching : dict.button}
          </Button>
        </form>
      </search>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#53605C]">
        <span>{dict.sampleHint}</span>
        {['HB-2026-1042', 'HB-2026-1089'].map((sample) => (
          <button
            key={sample}
            type="button"
            onClick={() => {
              setCode(sample);
              runLookup(sample);
            }}
            className="rounded-md border border-border bg-[#FAF8F4] px-2.5 py-1 font-mono text-xs font-medium text-[#132A24] transition-colors hover:border-[#B8864B] hover:bg-[#F3ECE1]"
          >
            {sample}
          </button>
        ))}
      </div>

      {error && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2 rounded-xl border border-[#B42318]/25 bg-[#B42318]/6 p-4 text-sm text-[#B42318]"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 rounded-xl border border-[#1E6B4B]/25 bg-[#FAF8F4] p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-base font-semibold text-[#132A24] tabular-nums">
              {result.referenceCode}
            </span>
            <Badge className="bg-[#1E6B4B]/12 text-[#1E6B4B] hover:bg-[#1E6B4B]/12 border-0 font-medium">
              <CheckCircle2 className="mr-1.5 size-3.5" aria-hidden="true" />
              {dict.statusLabels[result.status]}
            </Badge>
          </div>
          <dl className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-xs text-[#53605C]">{dict.fields.location}</dt>
              <dd className="mt-0.5 font-medium text-[#132A24]">
                {result.city} ({result.unitsCount})
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#53605C]">{dict.fields.desk}</dt>
              <dd className="mt-0.5 font-medium text-[#132A24]">{result.advisorDesk}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#53605C]">{dict.fields.submitted}</dt>
              <dd className="mt-0.5 font-medium text-[#132A24] tabular-nums">
                {new Date(result.submittedAt).toLocaleDateString(
                  locale === 'nl' ? 'nl-NL' : 'en-GB',
                  { year: 'numeric', month: 'short', day: 'numeric' },
                )}
              </dd>
            </div>
          </dl>
        </div>
      )}
    </div>
  );
}
