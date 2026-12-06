import React from 'react';
import type { Metadata } from 'next';
import { Clock, Globe2, Landmark, MapPin, ShieldCheck } from 'lucide-react';
import { isValidLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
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
    title: dict.meta.pages.about.title,
    description: dict.meta.pages.about.description,
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : 'nl';
  const dict = getDictionary(typedLocale);
  const pillarIcons = [Landmark, ShieldCheck, Globe2];

  return (
    <>
      <section className="pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="m3-enter lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.06em] text-[#B8864B]">
                {dict.about.eyebrow}
              </p>
              <h1 className="mt-3 font-heading text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-[#132A24] sm:text-5xl">
                {dict.about.heading}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4F5D59] sm:text-lg">
                {dict.about.lead}
              </p>
            </div>
            <div className="m3-enter-delay-1 lg:col-span-5">
              <figure className="group overflow-hidden rounded-[28px] bg-[#F4F2EC]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/berlin-housing.jpg"
                  alt={dict.about.heading}
                  width={1024}
                  height={761}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="m3-reveal lg:col-span-7 space-y-5">
              <h2 className="font-heading text-3xl font-medium text-[#132A24]">
                {dict.about.storyTitle}
              </h2>
              {dict.about.storyParagraphs.map((para, i) => (
                <p key={i} className="text-base leading-relaxed text-[#4F5D59]">
                  {para}
                </p>
              ))}
            </div>

            <div className="lg:col-span-5 space-y-4">
              {dict.about.pillars.map((pillar, idx) => {
                const Icon = pillarIcons[idx] ?? Landmark;
                return (
                  <div key={idx} className="m3-reveal m3-card p-6">
                    <div className="flex items-start gap-4">
                      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#E4EEE9] text-[#132A24]">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-heading text-base font-medium text-[#132A24]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#4F5D59]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="m3-section-auto py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="m3-reveal m3-surface-low rounded-[32px] p-6 sm:p-10 lg:p-14">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl font-medium text-[#132A24]">
                {dict.about.teamTitle}
              </h2>
              <p className="mt-2 text-sm text-[#4F5D59]">{dict.about.teamNote}</p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {dict.about.team.map((member, idx) => {
                const initials = member.name
                  .split(' ')
                  .filter((p) => !p.endsWith('.'))
                  .map((p) => p[0])
                  .slice(0, 2)
                  .join('');
                return (
                  <article
                    key={idx}
                    className="m3-reveal m3-card m3-card-interactive p-6"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        aria-hidden="true"
                        className="inline-flex size-12 items-center justify-center rounded-full bg-[#132A24] font-heading text-sm font-medium text-[#FAF9F6]"
                      >
                        {initials}
                      </span>
                      <span className="rounded-full bg-[#E4EEE9] px-3 py-1 font-mono text-xs font-medium text-[#132A24]">
                        {member.languages}
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-medium text-[#132A24]">
                      {member.name}
                    </h3>
                    <p className="text-xs font-medium text-[#B8864B]">{member.role}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#4F5D59]">{member.bio}</p>
                  </article>
                );
              })}
            </div>

            <div className="m3-reveal mt-8 rounded-[24px] bg-white p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-center">
                <div>
                  <h3 className="font-heading text-xl font-medium text-[#132A24]">
                    {dict.about.officeTitle}
                  </h3>
                  <address className="mt-3 not-italic text-sm leading-relaxed text-[#4F5D59]">
                    {dict.about.officeAddress.map((line, i) => (
                      <div key={i} className={i === 0 ? 'font-medium text-[#18201E]' : ''}>
                        {line}
                      </div>
                    ))}
                  </address>
                </div>
                <div className="space-y-3 border-t border-[#132A24]/8 pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-8">
                  <p className="flex items-center gap-2.5 text-sm font-medium text-[#132A24]">
                    <Clock className="size-4 text-[#B8864B]" aria-hidden="true" />
                    <span>{dict.about.officeHours}</span>
                  </p>
                  <p className="flex items-start gap-2.5 text-sm text-[#4F5D59]">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-[#B8864B]" aria-hidden="true" />
                    <span>{dict.about.officeDeskNote}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBand locale={typedLocale} dict={dict.finalCta} />
    </>
  );
}
