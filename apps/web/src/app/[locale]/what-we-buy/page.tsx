import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Building, Building2, Check, Home, Store } from 'lucide-react';
import { isValidLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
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
      <section className="pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="m3-enter lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.06em] text-[#B8864B]">
                {dict.whatWeBuy.eyebrow}
              </p>
              <h1 className="mt-3 font-heading text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-[#132A24] sm:text-5xl">
                {dict.whatWeBuy.heading}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4F5D59] sm:text-lg">
                {dict.whatWeBuy.subheading}
              </p>
              <div className="mt-8">
                <Button
                  size="lg"
                  className="m3-pill-btn h-12 bg-[#132A24] px-7 text-sm font-medium text-[#FAF9F6] hover:bg-[#1D3E35]"
                  render={<Link href={`/${typedLocale}/contact#valuation-form`} />}
                >
                  {dict.nav.cta}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
            <div className="m3-enter-delay-1 lg:col-span-5">
              <figure className="group overflow-hidden rounded-[28px] bg-[#F4F2EC]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero-berlin.jpg"
                  alt={dict.whatWeBuy.heading}
                  width={1024}
                  height={640}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Asset Classes */}
      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {dict.whatWeBuy.categories.map((cat) => {
              const Icon = categoryIcons[cat.id];
              return (
                <article
                  key={cat.id}
                  className="m3-reveal m3-card m3-card-interactive flex flex-col justify-between p-7 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-[#E4EEE9] text-[#132A24]">
                        <Icon className="size-6" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-[#132A24] px-3.5 py-1.5 font-mono text-xs font-medium text-[#FAF9F6] tabular-nums">
                        {cat.range}
                      </span>
                    </div>
                    <h2 className="mt-6 font-heading text-2xl font-medium text-[#132A24]">
                      {cat.title}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-[#B8864B]" lang="de">
                      {cat.germanTerm}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#4F5D59]">
                      {cat.description}
                    </p>
                    <ul className="mt-6 space-y-2.5 border-t border-[#132A24]/8 pt-5">
                      {cat.bullets.map((b, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-[#18201E]">
                          <Check className="mt-0.5 size-4 shrink-0 text-[#1E6B4B]" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-2">
                    <Button
                      variant="secondary"
                      size="lg"
                      className="m3-pill-btn h-11 bg-[#E4EEE9] px-6 text-sm font-medium text-[#132A24] hover:bg-[#D7E6DF]"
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
      <section className="m3-section-auto py-12 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="m3-reveal m3-surface-low rounded-[32px] p-6 sm:p-10">
            <h2 className="font-heading text-2xl font-medium text-[#132A24] sm:text-3xl">
              {dict.whatWeBuy.criteriaTitle}
            </h2>
            <div className="mt-7 overflow-x-auto rounded-[24px] bg-white">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <caption className="sr-only">{dict.whatWeBuy.criteriaCaption}</caption>
                <thead>
                  <tr className="border-b border-[#132A24]/8 bg-[#FAF9F6]">
                    <th scope="col" className="px-6 py-4 font-heading text-xs font-medium uppercase tracking-wider text-[#4F5D59]">
                      {typedLocale === 'nl' ? 'Criterium' : 'Parameter'}
                    </th>
                    <th scope="col" className="px-6 py-4 font-heading text-xs font-medium uppercase tracking-wider text-[#132A24]">
                      {typedLocale === 'nl' ? 'Richtlijn' : 'Target Standard'}
                    </th>
                    <th scope="col" className="px-6 py-4 font-heading text-xs font-medium uppercase tracking-wider text-[#4F5D59]">
                      {typedLocale === 'nl' ? 'Toelichting' : 'Details'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#132A24]/8">
                  {dict.whatWeBuy.criteriaRows.map((row, idx) => (
                    <tr key={idx} className="transition-colors hover:bg-[#FAF9F6]">
                      <th scope="row" className="px-6 py-4 font-medium text-[#132A24]">
                        {row.criterion}
                      </th>
                      <td className="px-6 py-4 font-medium text-[#18201E]">{row.standard}</td>
                      <td className="px-6 py-4 text-[#4F5D59]">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBand locale={typedLocale} dict={dict.finalCta} />
    </>
  );
}
