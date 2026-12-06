import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight,
  Building,
  Building2,
  Check,
  Home,
  Landmark,
  MapPin,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { isValidLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PropertyInquiryForm } from '@/components/forms/PropertyInquiryForm';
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
    title: dict.meta.pages.home.title,
    description: dict.meta.pages.home.description,
  };
}

const categoryIcons = {
  apartment: Building,
  single_family: Home,
  multi_family: Building2,
  mixed_use: Store,
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : 'nl';
  const dict = getDictionary(typedLocale);

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-border/80 bg-[#FAF8F4] pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B8864B]/30 bg-[#F3ECE1] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#132A24]">
                <Landmark className="size-3.5 text-[#B8864B]" aria-hidden="true" />
                <span>{dict.hero.eyebrow}</span>
              </div>

              <h1 className="mt-5 font-heading text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#132A24] sm:text-5xl lg:text-[3.35rem]">
                {dict.hero.title}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#53605C] sm:text-lg">
                {dict.hero.subtitle}
              </p>

              <ul className="mt-6 space-y-2.5">
                {dict.hero.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm font-medium text-[#18201E]">
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[#132A24] text-[#FAF8F4]">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  size="lg"
                  className="h-12 rounded-lg bg-[#132A24] px-6 text-base font-medium text-[#FAF8F4] hover:bg-[#1D3E35]"
                  render={<a href="#valuation-form" />}
                >
                  {dict.hero.primaryCta}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 rounded-lg border-[#132A24]/25 bg-white px-6 text-base font-medium text-[#132A24] hover:bg-[#F3ECE1]"
                  render={<Link href={`/${typedLocale}/process`} />}
                >
                  {dict.hero.secondaryCta}
                </Button>
              </div>
            </div>

            {/* Hero Architectural Photograph (LCP Candidate) */}
            <div className="lg:col-span-6">
              <figure className="relative overflow-hidden rounded-2xl border border-border bg-[#132A24] shadow-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/residential-brick.jpg"
                  alt={dict.hero.imageAlt}
                  width={1024}
                  height={685}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#132A24]/75 via-[#132A24]/10 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <div className="inline-flex items-center gap-2 rounded-md bg-[#132A24]/90 px-3 py-1.5 text-xs font-medium text-[#E9D7BC] backdrop-blur-sm">
                    <ShieldCheck className="size-3.5 text-[#C99A5E]" aria-hidden="true" />
                    <span>{dict.hero.trustPill}</span>
                  </div>
                  <p className="mt-2 text-xs text-[#FAF8F4]/90 sm:text-sm">
                    {dict.hero.imageCaption}
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST METRICS STRIP */}
      <section className="border-b border-border bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {dict.metrics.items.map((metric, idx) => (
              <div
                key={idx}
                className="border-l-2 border-[#B8864B]/60 pl-4"
              >
                <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-[#53605C]">
                  {metric.label}
                </dt>
                <dd className="mt-1 font-heading text-2xl font-semibold text-[#132A24] sm:text-3xl tabular-nums">
                  {metric.value}
                </dd>
                <p className="mt-1 text-xs leading-relaxed text-[#53605C]">
                  {metric.detail}
                </p>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-xs text-[#53605C]/80">
            {dict.metrics.disclaimer}
          </p>
        </div>
      </section>

      {/* PRIMARY CONVERSION SECTION — DIRECT OFFER FORM */}
      <section
        id="valuation-form"
        className="bg-[#F1EFE9]/75 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <PropertyInquiryForm locale={typedLocale} dict={dict.form} />
        </div>
      </section>

      {/* WHAT WE BUY */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8864B]">
                {dict.whatWeBuy.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-3xl font-semibold text-[#132A24] sm:text-4xl">
                {dict.whatWeBuy.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#53605C]">
                {dict.whatWeBuy.subheading}
              </p>
            </div>
            <Link
              href={`/${typedLocale}/what-we-buy`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#132A24] underline decoration-[#B8864B] decoration-2 underline-offset-4 transition-colors hover:text-[#1D3E35]"
            >
              <span>{dict.whatWeBuy.ctaLink}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {dict.whatWeBuy.categories.map((cat) => {
              const Icon = categoryIcons[cat.id];
              return (
                <Card
                  key={cat.id}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-white p-0 shadow-xs ring-0 transition-shadow hover:shadow-md"
                >
                  <div>
                    <CardHeader className="p-6 pb-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#F3ECE1] text-[#132A24]">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <Badge
                          variant="secondary"
                          className="bg-[#F1EFE9] font-mono text-xs font-medium text-[#132A24] tabular-nums"
                        >
                          {cat.range}
                        </Badge>
                      </div>
                      <CardTitle className="mt-4 font-heading text-lg font-semibold text-[#132A24]">
                        {cat.title}
                      </CardTitle>
                      <p className="text-xs font-medium text-[#B8864B]" lang="de">
                        {cat.germanTerm}
                      </p>
                    </CardHeader>
                    <CardContent className="px-6 pb-6">
                      <p className="text-sm leading-relaxed text-[#53605C]">
                        {cat.description}
                      </p>
                      <ul className="mt-4 space-y-2 border-t border-border/70 pt-4">
                        {cat.bullets.map((bullet, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-[#18201E]">
                            <Check className="mt-0.5 size-3.5 shrink-0 text-[#1E6B4B]" aria-hidden="true" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </div>
                  <div className="border-t border-border/70 px-6 py-4">
                    <Link
                      href={`/${typedLocale}/contact?type=${cat.id}#valuation-form`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#132A24] hover:text-[#B8864B]"
                    >
                      <span>{dict.nav.cta}</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-STEP PROCESS */}
      <section className="border-y border-border bg-[#F1EFE9] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8864B]">
              {dict.process.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold text-[#132A24] sm:text-4xl">
              {dict.process.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#53605C]">
              {dict.process.subheading}
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {dict.process.steps.map((step) => (
              <li
                key={step.number}
                className="flex flex-col rounded-2xl border border-border bg-white p-6 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-semibold text-[#B8864B] tabular-nums">
                    {step.number}
                  </span>
                  <span className="rounded-full bg-[#F3ECE1] px-2.5 py-1 text-xs font-medium text-[#132A24]">
                    {step.duration}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-[#132A24]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#53605C]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* COMPARISON TABLE (SEMANTIC & ACCESSIBLE) */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8864B]">
              {dict.comparison.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold text-[#132A24] sm:text-4xl">
              {dict.comparison.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-[#53605C]">
              {dict.comparison.subheading}
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-border bg-white shadow-xs">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <caption className="sr-only">{dict.comparison.caption}</caption>
              <thead>
                <tr className="border-b border-border bg-[#FAF8F4]">
                  <th scope="col" className="px-6 py-4 font-heading text-xs font-semibold uppercase tracking-wider text-[#53605C]">
                    {dict.comparison.colFeature}
                  </th>
                  <th scope="col" className="bg-[#132A24] px-6 py-4 font-heading text-sm font-semibold text-[#FAF8F4]">
                    {dict.comparison.colHuurbaken}
                  </th>
                  <th scope="col" className="px-6 py-4 font-heading text-xs font-semibold uppercase tracking-wider text-[#53605C]">
                    {dict.comparison.colTraditional}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {dict.comparison.rows.map((row, i) => (
                  <tr key={i} className="hover:bg-[#FAF8F4]/50">
                    <th scope="row" className="px-6 py-4 font-medium text-[#132A24]">
                      {row.feature}
                    </th>
                    <td className="bg-[#F3ECE1]/45 px-6 py-4 font-medium text-[#132A24]">
                      <span className="inline-flex items-start gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-[#1E6B4B]" aria-hidden="true" />
                        <span>{row.huurbaken}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[#53605C]">
                      {row.traditional}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* GERMANY REGIONS + ARCHITECTURAL IMAGERY */}
      <section className="border-y border-border bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8864B]">
                {dict.regions.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-3xl font-semibold text-[#132A24] sm:text-4xl">
                {dict.regions.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#53605C]">
                {dict.regions.subheading}
              </p>

              <ul className="mt-8 divide-y divide-border rounded-2xl border border-border bg-[#FAF8F4]">
                {dict.regions.areas.map((area, idx) => (
                  <li key={idx} className="flex items-start gap-3.5 p-4 sm:p-5">
                    <MapPin className="mt-1 size-4 shrink-0 text-[#B8864B]" aria-hidden="true" />
                    <div>
                      <h3 className="font-heading text-sm font-semibold text-[#132A24]">
                        {area.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[#18201E]">{area.cities}</p>
                      <p className="mt-1 text-xs text-[#53605C]">{area.focus}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <figure className="overflow-hidden rounded-2xl border border-border bg-[#FAF8F4] shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/boulevard-berlin.jpg"
                  alt={dict.regions.imageAlt}
                  width={1024}
                  height={683}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </figure>

              <div className="rounded-2xl border border-[#132A24]/15 bg-[#132A24] p-6 text-[#FAF8F4]">
                <h3 className="font-heading text-lg font-semibold text-[#FAF8F4]">
                  {dict.process.tenantProtectionTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D8DDD9]">
                  {dict.process.tenantProtectionBody}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OWNER STORIES (ILLUSTRATIVE TEST DATA) */}
      <section className="bg-[#FAF8F4] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8864B]">
              {dict.stories.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold text-[#132A24] sm:text-4xl">
              {dict.stories.heading}
            </h2>
            <p className="mt-2 text-xs text-[#53605C]">{dict.stories.disclaimer}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {dict.stories.items.map((story, idx) => (
              <figure
                key={idx}
                className="flex flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-xs"
              >
                <blockquote className="text-sm leading-relaxed text-[#18201E]">
                  “{story.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-border/80 pt-4">
                  <p className="font-heading text-sm font-semibold text-[#132A24]">
                    {story.owner}
                  </p>
                  <p className="mt-0.5 text-xs text-[#53605C]">{story.asset}</p>
                  <span className="mt-2 inline-block rounded-full bg-[#F3ECE1] px-2.5 py-0.5 text-xs font-medium text-[#132A24]">
                    {story.timeline}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection dict={dict.faq} />

      {/* FINAL CTA */}
      <FinalCtaBand locale={typedLocale} dict={dict.finalCta} primaryHref="#valuation-form" />
    </>
  );
}
