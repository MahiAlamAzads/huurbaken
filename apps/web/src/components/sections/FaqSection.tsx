import React from 'react';
import type { Dictionary } from '@/i18n/types';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export function FaqSection({ dict }: { dict: Dictionary['faq'] }) {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8864B]">
            {dict.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-semibold text-[#132A24] sm:text-4xl">
            {dict.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[#53605C]">
            {dict.subheading}
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-white px-5 py-2 shadow-xs sm:px-8">
          <Accordion className="divide-y divide-border">
            {dict.items.map((item, idx) => (
              <AccordionItem key={idx} value={`faq-${idx}`} className="border-0 py-1">
                <AccordionTrigger className="min-h-14 py-4 text-left font-heading text-base font-medium text-[#132A24] hover:no-underline hover:text-[#1D3E35]">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-[#53605C]">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
