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
      <section className="border-b border-border bg-[#FAF8F4] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8864B]">
            {dict.process.eyebrow}
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-[#132A24] sm:text-5xl">
            {dict.process.heading}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#53605C] sm:text-lg">
            {dict.process.subheading}
          </p>
        </div>
      </section>

      {/* Detailed Step Timeline */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ol className="space-y-6">
            {dict.process.steps.map((step) => (
              <li
                key={step.number}
                className="grid grid-cols-1 gap-4 rounded-2xl border border-border bg-white p-6 shadow-xs sm:grid-cols-12 sm:items-center sm:p-8"
              >
                <div className="flex items-center gap-4 sm:col-span-3">
                  <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#132A24] font-mono text-xl font-semibold text-[#C99A5E] tabular-nums">
                    {step.number}
                  </span>
                  <span className="rounded-full bg-[#F3ECE1] px-3 py-1 text-xs font-medium text-[#132A24]">
                    {step.duration}
                  </span>
                </div>
                <div className="sm:col-span-9">
                  <h2 className="font-heading text-xl font-semibold text-[#132A24]">
                    {step.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#53605C] sm:text-base">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 text-center">
            <Button
              size="lg"
              className="h-12 rounded-lg bg-[#132A24] px-7 text-base font-medium text-[#FAF8F4] hover:bg-[#1D3E35]"
              render={<Link href={`/${typedLocale}/contact#valuation-form`} />}
            >
              {dict.hero.primaryCta}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* Tenant Protection & Document Checklist */}
      <section className="border-y border-border bg-[#F1EFE9] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Tenant protection */}
            <div className="rounded-2xl bg-[#132A24] p-8 text-[#FAF8F4] sm:p-10">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-white/10 text-[#C99A5E]">
                <ShieldCheck className="size-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-heading text-2xl font-semibold text-[#FAF8F4]">
                {dict.process.tenantProtectionTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#D8DDD9] sm:text-base">
                {dict.process.tenantProtectionBody}
              </p>
              <ul className="mt-6 space-y-3 border-t border-white/15 pt-6">
                {dict.process.tenantProtectionPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#FAF8F4]">
                    <Check className="mt-0.5 size-4 shrink-0 text-[#C99A5E]" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Documents checklist */}
            <div className="rounded-2xl border border-border bg-white p-8 sm:p-10">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-[#F3ECE1] text-[#132A24]">
                <FileText className="size-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-heading text-2xl font-semibold text-[#132A24]">
                {dict.process.documentsTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#53605C] sm:text-base">
                {dict.process.documentsIntro}
              </p>
              <ul className="mt-6 space-y-3 border-t border-border pt-6">
                {dict.process.documentsList.map((doc, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#18201E]">
                    <Check className="mt-0.5 size-4 shrink-0 text-[#1E6B4B]" aria-hidden="true" />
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
