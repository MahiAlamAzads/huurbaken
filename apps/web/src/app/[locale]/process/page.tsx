import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Check, FileText, ShieldCheck } from 'lucide-react';
import { isValidLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { Button } from '@/components/ui/button';
import { FaqSection } from '@/components/sections/FaqSection';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.meta.pages.process.title,
    description: dict.meta.pages.process.description,
  };
}

export default async function ProcessPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : 'nl';
  const dict = getDictionary(typedLocale);

  return (
    <>
      {/* Material 3 Editorial Header */}
      <section className="pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="m3-enter max-w-3xl">
            <p className="text-xs font-medium tracking-[0.06em] text-[#B8864B]">
              {dict.process.eyebrow}
            </p>
            <h1 className="mt-3 font-heading text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-[#132A24] sm:text-5xl">
              {dict.process.heading}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4F5D59] sm:text-lg">
              {dict.process.subheading}
            </p>
          </div>
        </div>
      </section>

      {/* Clean Material 3 Step Timeline */}
      <section className="pb-16 sm:pb-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ol className="space-y-4">
            {dict.process.steps.map((step) => (
              <li
                key={step.number}
                className="m3-reveal m3-card m3-card-interactive grid grid-cols-1 gap-5 p-6 sm:grid-cols-12 sm:items-start sm:p-8"
              >
                <div className="flex items-center gap-3.5 sm:col-span-4">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#E4EEE9] font-mono text-base font-semibold text-[#132A24] tabular-nums">
                    {step.number}
                  </span>
                  <span className="rounded-full bg-[#F4F2EC] px-3.5 py-1.5 text-xs font-medium text-[#4F5D59]">
                    {step.duration}
                  </span>
                </div>
                <div className="sm:col-span-8">
                  <h2 className="font-heading text-xl font-medium text-[#132A24]">
                    {step.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4F5D59] sm:text-base">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="m3-reveal mt-10">
            <Button
              size="lg"
              className="m3-pill-btn h-12 bg-[#132A24] px-7 text-sm font-medium text-[#FAF9F6] hover:bg-[#1D3E35]"
              render={<Link href={`/${typedLocale}/contact#valuation-form`} />}
            >
              {dict.hero.primaryCta}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* Tenant Protection & Document Checklist — Material 3 Tonal Split */}
      <section className="m3-section-auto py-8 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="m3-reveal rounded-[32px] bg-[#132A24] p-8 text-[#FAF9F6] sm:p-11">
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-white/10 text-[#C99A5E]">
                <ShieldCheck className="size-6" aria-hidden="true" />
              </span>
              <h2 className="mt-6 font-heading text-2xl font-medium text-[#FAF9F6] sm:text-3xl">
                {dict.process.tenantProtectionTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#D6DDD9] sm:text-base">
                {dict.process.tenantProtectionBody}
              </p>
              <ul className="mt-7 space-y-3.5 border-t border-white/12 pt-6">
                {dict.process.tenantProtectionPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[#FAF9F6]">
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-white/12 text-[#C99A5E]">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="m3-reveal m3-surface-low rounded-[32px] p-8 sm:p-11">
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-[#E4EEE9] text-[#132A24]">
                <FileText className="size-6" aria-hidden="true" />
              </span>
              <h2 className="mt-6 font-heading text-2xl font-medium text-[#132A24] sm:text-3xl">
                {dict.process.documentsTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4F5D59] sm:text-base">
                {dict.process.documentsIntro}
              </p>
              <ul className="mt-7 space-y-3.5 border-t border-[#132A24]/10 pt-6">
                {dict.process.documentsList.map((doc, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[#18201E]">
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-white text-[#1E6B4B]">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <FaqSection dict={dict.faq} />
      <FinalCtaBand locale={typedLocale} dict={dict.finalCta} />
    </>
  );
}
