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
    <section className="m3-section-auto py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="m3-reveal max-w-2xl">
          <p className="text-xs font-medium tracking-[0.06em] text-[#B8864B]">
            {dict.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-medium tracking-[-0.025em] text-[#132A24] sm:text-4xl">
            {dict.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4F5D59]">
            {dict.subheading}
          </p>
        </div>

        <div className="m3-reveal m3-surface-low mt-10 rounded-[28px] px-5 py-2 sm:px-8 sm:py-3">
          <Accordion className="divide-y divide-[#132A24]/10">
            {dict.items.map((item, idx) => (
              <AccordionItem key={idx} value={`faq-${idx}`} className="border-0 py-1">
                <AccordionTrigger className="min-h-14 py-4 text-left font-heading text-base font-medium text-[#132A24] transition-colors hover:no-underline hover:text-[#1D3E35]">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-[#4F5D59]">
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
