import React from 'react';
import type { Metadata } from 'next';
import { Sparkles, Wrench } from 'lucide-react';
import { isValidLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { Badge } from '@/components/ui/badge';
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
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <Badge className="bg-[#F3ECE1] text-[#132A24] hover:bg-[#F3ECE1] border border-[#B8864B]/30 px-3 py-1 text-xs font-semibold">
            <Sparkles className="mr-1.5 size-3.5 text-[#B8864B]" aria-hidden="true" />
            {dict.assistant.eyebrow}
          </Badge>
          <h1 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-[#132A24] sm:text-5xl">
            {dict.assistant.heading}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#53605C] sm:text-lg">
            {dict.assistant.subheading}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <HouseFinderChat locale={typedLocale} dict={dict.assistant} />
          </div>

          <aside className="space-y-4 lg:col-span-4">
            <div className="rounded-2xl border border-border bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B8864B]">
                <Wrench className="size-4" aria-hidden="true" />
                <span>{dict.assistant.badge}</span>
              </div>
              <div className="mt-4 space-y-4">
                {dict.assistant.capabilities.map((cap, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-border/80 bg-[#FAF8F4] p-4"
                  >
                    <h2 className="font-heading text-sm font-semibold text-[#132A24]">
                      {cap.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#53605C]">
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
