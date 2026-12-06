import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Building, Building2, Check, Home, Store } from 'lucide-react';
import { isValidLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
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
    title: dict.meta.pages.whatWeBuy.title,
    description: dict.meta.pages.whatWeBuy.description,
  };
}

const categoryIcons = {
  apartment: Building,
  single_family: Home,
  multi_family: Building2,
  mixed_use: Store,
};

export default async function WhatWeBuyPage({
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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8864B]">
                {dict.whatWeBuy.eyebrow}
              </p>
              <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-[#132A24] sm:text-5xl">
                {dict.whatWeBuy.heading}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#53605C] sm:text-lg">
                {dict.whatWeBuy.subheading}
              </p>
              <div className="mt-7">
                <Button
                  size="lg"
                  className="h-12 rounded-lg bg-[#132A24] px-6 text-base font-medium text-[#FAF8F4] hover:bg-[#1D3E35]"
                  render={<Link href={`/${typedLocale}/contact#valuation-form`} />}
                >
                  {dict.nav.cta}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <figure className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero-berlin.jpg"
                  alt={dict.whatWeBuy.heading}
                  width={1024}
                  height={640}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Asset Classes */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {dict.whatWeBuy.categories.map((cat) => {
              const Icon = categoryIcons[cat.id];
              return (
                <article
                  key={cat.id}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-white p-7 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex size-12 items-center justify-center rounded-xl bg-[#F3ECE1] text-[#132A24]">
                        <Icon className="size-6" aria-hidden="true" />
                      </span>
                      <Badge className="bg-[#132A24] text-[#FAF8F4] hover:bg-[#132A24] font-mono text-xs tabular-nums">
                        {cat.range}
                      </Badge>
                    </div>
                    <h2 className="mt-5 font-heading text-2xl font-semibold text-[#132A24]">
                      {cat.title}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-[#B8864B]" lang="de">
                      {cat.germanTerm}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#53605C]">
                      {cat.description}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-border/80 pt-5">
                      {cat.bullets.map((b, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-[#18201E]">
                          <Check className="mt-0.5 size-4 shrink-0 text-[#1E6B4B]" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <Button
                      variant="outline"
                      size="lg"
                      className="h-11 border-[#132A24]/25 text-sm font-medium text-[#132A24] hover:bg-[#F3ECE1]"
                      render={<Link href={`/${typedLocale}/contact?type=${cat.id}#valuation-form`} />}
                    >
                      {dict.hero.primaryCta}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Acquisition Criteria Table */}
      <section className="border-t border-border bg-[#F1EFE9] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-[#132A24]">
            {dict.whatWeBuy.criteriaTitle}
          </h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-white shadow-xs">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <caption className="sr-only">{dict.whatWeBuy.criteriaCaption}</caption>
              <thead>
                <tr className="border-b border-border bg-[#FAF8F4]">
                  <th scope="col" className="px-6 py-4 font-heading text-xs font-semibold uppercase tracking-wider text-[#53605C]">
                    {typedLocale === 'nl' ? 'Criterium' : 'Parameter'}
                  </th>
                  <th scope="col" className="px-6 py-4 font-heading text-xs font-semibold uppercase tracking-wider text-[#132A24]">
                    {typedLocale === 'nl' ? 'Richtlijn' : 'Target Standard'}
                  </th>
                  <th scope="col" className="px-6 py-4 font-heading text-xs font-semibold uppercase tracking-wider text-[#53605C]">
                    {typedLocale === 'nl' ? 'Toelichting' : 'Details'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {dict.whatWeBuy.criteriaRows.map((row, idx) => (
                  <tr key={idx}>
                    <th scope="row" className="px-6 py-4 font-semibold text-[#132A24]">
                      {row.criterion}
                    </th>
                    <td className="px-6 py-4 font-medium text-[#18201E]">{row.standard}</td>
                    <td className="px-6 py-4 text-[#53605C]">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FinalCtaBand locale={typedLocale} dict={dict.finalCta} />
    </>
  );
}
