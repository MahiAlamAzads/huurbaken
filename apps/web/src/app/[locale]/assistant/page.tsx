import React from 'react';
import type { Metadata } from 'next';
import { Wrench } from 'lucide-react';
import { isValidLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { HouseFinderChat } from '@/components/chat/HouseFinderChat';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.meta.pages.assistant.title,
    description: dict.meta.pages.assistant.description,
  };
}

export default async function AssistantPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : 'nl';
  const dict = getDictionary(typedLocale);

  return (
    <section className="py-12 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="m3-enter max-w-3xl">
          <p className="text-xs font-medium tracking-[0.06em] text-[#B8864B]">
            {dict.assistant.eyebrow}
          </p>
          <h1 className="mt-3 font-heading text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-[#132A24] sm:text-5xl">
            {dict.assistant.heading}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#4F5D59] sm:text-lg">
            {dict.assistant.subheading}
          </p>
        </div>

        <div className="m3-enter-delay-1 mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <HouseFinderChat locale={typedLocale} dict={dict.assistant} />
          </div>

          <aside className="space-y-4 lg:col-span-4">
            <div className="m3-surface-low rounded-[28px] p-6">
              <div className="flex items-center gap-2 text-xs font-medium tracking-[0.05em] text-[#132A24]">
                <Wrench className="size-4 text-[#B8864B]" aria-hidden="true" />
                <span>{dict.assistant.badge}</span>
              </div>
              <div className="mt-4 space-y-3">
                {dict.assistant.capabilities.map((cap, idx) => (
                  <div key={idx} className="rounded-2xl bg-white p-4">
                    <h2 className="font-heading text-sm font-medium text-[#132A24]">
                      {cap.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#4F5D59]">
                      {cap.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
