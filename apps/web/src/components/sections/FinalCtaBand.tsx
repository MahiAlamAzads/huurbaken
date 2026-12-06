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
    <section className="m3-section-auto py-14 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="m3-reveal rounded-[32px] bg-[#132A24] px-7 py-12 text-[#FAF9F6] sm:px-14 sm:py-16 lg:px-18">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.06em] text-[#C99A5E]">
                {dict.eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-3xl font-medium tracking-[-0.025em] text-[#FAF9F6] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]">
                {dict.heading}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#D6DDD9]">
                {dict.subtitle}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <Button
                size="lg"
                className="m3-pill-btn h-12 bg-[#FAF9F6] px-7 text-sm font-medium text-[#132A24] hover:bg-[#F3ECE1]"
                render={<Link href={primaryHref ?? `/${locale}/contact#valuation-form`} />}
              >
                {dict.primaryButton}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="m3-pill-btn h-12 border-white/25 bg-transparent px-7 text-sm font-medium text-[#FAF9F6] hover:bg-white/10 hover:text-white"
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
