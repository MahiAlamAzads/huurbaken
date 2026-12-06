import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight,
  Building,
  Building2,
  Check,
  Home,
  MapPin,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { isValidLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { Button } from '@/components/ui/button';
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
      {/* HERO — Material 3 Editorial Split */}
      <section className="pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="m3-enter lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.06em] text-[#B8864B]">
                {dict.hero.eyebrow}
              </p>

              <h1 className="mt-4 font-heading text-[2.35rem] font-medium leading-[1.06] tracking-[-0.03em] text-[#132A24] sm:text-5xl lg:text-[3.5rem]">
                {dict.hero.title}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4F5D59] sm:text-lg">
                {dict.hero.subtitle}
              </p>

              <ul className="mt-7 space-y-3">
                {dict.hero.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm font-medium text-[#18201E]"
                  >
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[#E4EEE9] text-[#132A24]">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  size="lg"
                  className="m3-pill-btn h-12 bg-[#132A24] px-7 text-sm font-medium text-[#FAF9F6] hover:bg-[#1D3E35]"
                  render={<a href="#valuation-form" />}
                >
                  {dict.hero.primaryCta}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  className="m3-pill-btn h-12 bg-[#E4EEE9] px-7 text-sm font-medium text-[#132A24] hover:bg-[#D7E6DF]"
                  render={<Link href={`/${typedLocale}/process`} />}
                >
                  {dict.hero.secondaryCta}
                </Button>
              </div>
            </div>

            {/* Hero Architectural Photograph (LCP) */}
            <div className="m3-enter-delay-1 lg:col-span-6">
              <figure className="group relative overflow-hidden rounded-[28px] bg-[#132A24]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/residential-brick.jpg"
                  alt={dict.hero.imageAlt}
                  width={1024}
                  height={685}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#132A24]/75 via-[#132A24]/5 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF9F6]/92 px-3.5 py-1.5 text-xs font-medium text-[#132A24] backdrop-blur-sm">
                    <ShieldCheck className="size-3.5 text-[#1E6B4B]" aria-hidden="true" />
                    <span>{dict.hero.trustPill}</span>
                  </div>
                  <p className="mt-2.5 text-xs text-[#FAF9F6]/90 sm:text-sm">
                    {dict.hero.imageCaption}
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Material 3 Tonal Metrics Band */}
          <div className="m3-enter-delay-2 m3-surface-low mt-14 rounded-[28px] p-6 sm:p-8 lg:mt-18 lg:p-10">
            <dl className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {dict.metrics.items.map((metric, idx) => (
                <div key={idx} className="space-y-1">
                  <dd className="font-heading text-3xl font-medium tracking-[-0.025em] text-[#132A24] sm:text-[2.1rem] tabular-nums">
                    {metric.value}
                  </dd>
                  <dt className="text-sm font-medium text-[#18201E]">{metric.label}</dt>
                  <p className="text-xs leading-relaxed text-[#4F5D59]">{metric.detail}</p>
                </div>
              ))}
            </dl>
            <p className="mt-6 border-t border-[#132A24]/8 pt-4 text-xs text-[#4F5D59]">
              {dict.metrics.disclaimer}
            </p>
          </div>
        </div>
      </section>

      {/* PRIMARY LEAD CAPTURE — DIRECT OFFER FORM */}
      <section id="valuation-form" className="py-12 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="m3-reveal">
            <PropertyInquiryForm locale={typedLocale} dict={dict.form} />
          </div>
        </div>
      </section>

      {/* WHAT WE BUY — Material 3 Tonal Surface Cards */}
      <section className="m3-section-auto py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="m3-reveal flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.06em] text-[#B8864B]">
                {dict.whatWeBuy.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-3xl font-medium tracking-[-0.025em] text-[#132A24] sm:text-4xl">
                {dict.whatWeBuy.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4F5D59]">
                {dict.whatWeBuy.subheading}
              </p>
            </div>
            <Link
              href={`/${typedLocale}/what-we-buy`}
              className="m3-pill-btn inline-flex h-10 items-center gap-1.5 bg-[#E4EEE9] px-5 text-sm font-medium text-[#132A24] hover:bg-[#D7E6DF]"
            >
              <span>{dict.whatWeBuy.ctaLink}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {dict.whatWeBuy.categories.map((cat) => {
              const Icon = categoryIcons[cat.id];
              return (
                <article
                  key={cat.id}
                  className="m3-reveal m3-card m3-card-interactive flex flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-[#E4EEE9] text-[#132A24]">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-[#F4F2EC] px-3 py-1 font-mono text-xs font-medium text-[#132A24] tabular-nums">
                        {cat.range}
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-medium text-[#132A24]">
                      {cat.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#B8864B]" lang="de">
                      {cat.germanTerm}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#4F5D59]">
                      {cat.description}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-[#132A24]/8 pt-4">
                      {cat.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-[#18201E]">
                          <Check className="mt-0.5 size-3.5 shrink-0 text-[#1E6B4B]" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      href={`/${typedLocale}/contact?type=${cat.id}#valuation-form`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#132A24] transition-colors hover:text-[#1D3E35]"
                    >
                      <span>{dict.nav.cta}</span>
                      <ArrowRight className="size-4 text-[#B8864B]" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-STEP PROCESS — Tonal Material 3 Band */}
      <section className="m3-section-auto py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="m3-reveal m3-surface-low rounded-[32px] p-6 sm:p-10 lg:p-14">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.06em] text-[#B8864B]">
                {dict.process.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-3xl font-medium tracking-[-0.025em] text-[#132A24] sm:text-4xl">
                {dict.process.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4F5D59]">
                {dict.process.subheading}
              </p>
            </div>

            <ol className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {dict.process.steps.map((step) => (
                <li
                  key={step.number}
                  className="m3-reveal m3-card m3-card-interactive flex flex-col p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#E4EEE9] font-mono text-sm font-semibold text-[#132A24] tabular-nums">
                      {step.number}
                    </span>
                    <span className="rounded-full bg-[#F4F2EC] px-3 py-1 text-xs font-medium text-[#4F5D59]">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-medium text-[#132A24]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4F5D59]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="m3-section-auto py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="m3-reveal max-w-2xl">
            <p className="text-xs font-medium tracking-[0.06em] text-[#B8864B]">
              {dict.comparison.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-medium tracking-[-0.025em] text-[#132A24] sm:text-4xl">
              {dict.comparison.heading}
            </h2>
            <p className="mt-3 text-base text-[#4F5D59]">
              {dict.comparison.subheading}
            </p>
          </div>

          <div className="m3-reveal mt-10 overflow-x-auto rounded-[28px] border border-[#132A24]/8 bg-white">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <caption className="sr-only">{dict.comparison.caption}</caption>
              <thead>
                <tr className="border-b border-[#132A24]/8 bg-[#F4F2EC]">
                  <th scope="col" className="px-6 py-4 font-heading text-xs font-medium uppercase tracking-wider text-[#4F5D59]">
                    {dict.comparison.colFeature}
                  </th>
                  <th scope="col" className="bg-[#132A24] px-6 py-4 font-heading text-sm font-medium text-[#FAF9F6]">
                    {dict.comparison.colHuurbaken}
                  </th>
                  <th scope="col" className="px-6 py-4 font-heading text-xs font-medium uppercase tracking-wider text-[#4F5D59]">
                    {dict.comparison.colTraditional}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#132A24]/8">
                {dict.comparison.rows.map((row, i) => (
                  <tr key={i} className="transition-colors hover:bg-[#FAF9F6]">
                    <th scope="row" className="px-6 py-4 font-medium text-[#132A24]">
                      {row.feature}
                    </th>
                    <td className="bg-[#E4EEE9]/45 px-6 py-4 font-medium text-[#132A24]">
                      <span className="inline-flex items-start gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-[#1E6B4B]" aria-hidden="true" />
                        <span>{row.huurbaken}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[#4F5D59]">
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
      <section className="m3-section-auto py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="m3-reveal lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.06em] text-[#B8864B]">
                {dict.regions.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-3xl font-medium tracking-[-0.025em] text-[#132A24] sm:text-4xl">
                {dict.regions.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4F5D59]">
                {dict.regions.subheading}
              </p>

              <ul className="m3-surface-low mt-8 divide-y divide-[#132A24]/8 rounded-[28px]">
                {dict.regions.areas.map((area, idx) => (
                  <li key={idx} className="flex items-start gap-3.5 p-4 sm:p-5">
                    <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-[#B8864B]">
                      <MapPin className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading text-sm font-medium text-[#132A24]">
                        {area.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[#18201E]">{area.cities}</p>
                      <p className="mt-1 text-xs text-[#4F5D59]">{area.focus}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="m3-reveal lg:col-span-6 space-y-5">
              <figure className="group overflow-hidden rounded-[28px] bg-[#F4F2EC]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/boulevard-berlin.jpg"
                  alt={dict.regions.imageAlt}
                  width={1024}
                  height={683}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </figure>

              <div className="rounded-[28px] bg-[#132A24] p-7 text-[#FAF9F6]">
                <h3 className="font-heading text-lg font-medium text-[#FAF9F6]">
                  {dict.process.tenantProtectionTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D6DDD9]">
                  {dict.process.tenantProtectionBody}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OWNER EXPERIENCES */}
      <section className="m3-section-auto py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="m3-reveal max-w-2xl">
            <p className="text-xs font-medium tracking-[0.06em] text-[#B8864B]">
              {dict.stories.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-medium tracking-[-0.025em] text-[#132A24] sm:text-4xl">
              {dict.stories.heading}
            </h2>
            <p className="mt-2 text-xs text-[#4F5D59]">{dict.stories.disclaimer}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {dict.stories.items.map((story, idx) => (
              <figure
                key={idx}
                className="m3-reveal m3-card m3-card-interactive flex flex-col justify-between p-7"
              >
                <blockquote className="text-sm leading-relaxed text-[#18201E]">
                  “{story.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-[#132A24]/8 pt-4">
                  <p className="font-heading text-sm font-medium text-[#132A24]">
                    {story.owner}
                  </p>
                  <p className="mt-0.5 text-xs text-[#4F5D59]">{story.asset}</p>
                  <span className="mt-3 inline-block rounded-full bg-[#E4EEE9] px-3 py-1 text-xs font-medium text-[#132A24]">
                    {story.timeline}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <FaqSection dict={dict.faq} />
      <FinalCtaBand locale={typedLocale} dict={dict.finalCta} primaryHref="#valuation-form" />
    </>
  );
}
