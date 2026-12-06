import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Dictionary } from '@/i18n/types';
import type { Locale } from '@/i18n/config';
import { Button } from '@/components/ui/button';

export function FinalCtaBand({
  locale,
  dict,
  primaryHref,
}: {
  locale: Locale;
  dict: Dictionary['finalCta'];
  primaryHref?: string;
}) {
  return (
    <section className="py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#132A24] px-6 py-12 text-[#FAF8F4] shadow-md sm:px-12 sm:py-16 lg:px-16">
          {/* Subtle architectural brass accent corner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[#C99A5E]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#C99A5E] via-[#C99A5E]/40 to-transparent"
          />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C99A5E]">
                {dict.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-[#FAF8F4] sm:text-4xl">
                {dict.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#D8DDD9]">
                {dict.subtitle}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <Button
                size="lg"
                className="h-12 rounded-lg bg-[#C99A5E] px-6 text-base font-medium text-[#132A24] hover:bg-[#D7AE76]"
                render={<Link href={primaryHref ?? `/${locale}/contact#valuation-form`} />}
              >
                {dict.primaryButton}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-12 rounded-lg border-white/25 bg-transparent px-6 text-base font-medium text-[#FAF8F4] hover:bg-white/10 hover:text-white"
                render={<Link href={`/${locale}/process`} />}
              >
                {dict.secondaryButton}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
