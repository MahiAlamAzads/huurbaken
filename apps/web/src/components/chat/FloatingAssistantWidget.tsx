'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Maximize2, MessageSquare, Sparkles, X } from 'lucide-react';
import type { Dictionary } from '@/i18n/types';
import type { Locale } from '@/i18n/config';
import { HouseFinderChat } from './HouseFinderChat';

interface FloatingAssistantWidgetProps {
  locale: Locale;
  dict: Dictionary['assistant'];
}

export function FloatingAssistantWidget({
  locale,
  dict,
}: FloatingAssistantWidgetProps) {
  const pathname = usePathname() || '';
  const [open, setOpen] = useState(false);

  // Hide floating widget on the dedicated full-page assistant or admin routes
  if (pathname.endsWith('/assistant') || pathname.includes('/admin')) {
    return null;
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {open && (
        <section
          aria-label={dict.widgetTitle}
          className="mb-3 w-[calc(100vw-2rem)] max-w-[440px] overflow-hidden rounded-2xl border border-[#132A24]/15 bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between bg-[#132A24] px-4 py-3 text-[#FAF8F4]">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#C99A5E]/20 text-[#C99A5E]">
                <Sparkles className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-heading text-sm font-semibold leading-tight text-[#FAF8F4]">
                  {dict.widgetTitle}
                </h2>
                <p className="text-[11px] text-[#D8DDD9]">{dict.widgetSubtitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Link
                href={`/${locale}/assistant`}
                onClick={() => setOpen(false)}
                aria-label={dict.fullPageLink}
                className="inline-flex size-8 items-center justify-center rounded-lg text-[#D8DDD9] transition-colors hover:bg-white/10 hover:text-white"
              >
                <Maximize2 className="size-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={dict.widgetCloseLabel}
                className="inline-flex size-8 items-center justify-center rounded-lg text-[#D8DDD9] transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <HouseFinderChat locale={locale} dict={dict} compact />
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? dict.widgetCloseLabel : dict.widgetOpenLabel}
        className="ml-auto flex min-h-12 items-center gap-2.5 rounded-full border border-[#C99A5E]/40 bg-[#132A24] px-5 py-3 text-sm font-medium text-[#FAF8F4] shadow-lg transition-all hover:bg-[#1D3E35] hover:shadow-xl"
      >
        {open ? (
          <X className="size-4 text-[#C99A5E]" aria-hidden="true" />
        ) : (
          <MessageSquare className="size-4 text-[#C99A5E]" aria-hidden="true" />
        )}
        <span>{dict.widgetTitle}</span>
      </button>
    </div>
  );
}
