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

  if (pathname.endsWith('/assistant') || pathname.includes('/admin')) {
    return null;
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {open && (
        <section
          aria-label={dict.widgetTitle}
          className="m3-enter mb-3 w-[calc(100vw-2rem)] max-w-[430px] overflow-hidden rounded-[28px] border border-[#132A24]/12 bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between bg-[#132A24] px-5 py-3.5 text-[#FAF9F6]">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-white/12 text-[#C99A5E]">
                <Sparkles className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-heading text-sm font-medium leading-tight text-[#FAF9F6]">
                  {dict.widgetTitle}
                </h2>
                <p className="text-[11px] text-[#D6DDD9]">{dict.widgetSubtitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Link
                href={`/${locale}/assistant`}
                onClick={() => setOpen(false)}
                aria-label={dict.fullPageLink}
                className="inline-flex size-8 items-center justify-center rounded-full text-[#D6DDD9] transition-colors hover:bg-white/10 hover:text-white"
              >
                <Maximize2 className="size-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={dict.widgetCloseLabel}
                className="inline-flex size-8 items-center justify-center rounded-full text-[#D6DDD9] transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <HouseFinderChat locale={locale} dict={dict} compact />
        </section>
      )}

      {/* Material 3 Extended FAB */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? dict.widgetCloseLabel : dict.widgetOpenLabel}
        className="m3-pill-btn ml-auto flex min-h-14 items-center gap-2.5 bg-[#132A24] px-5 py-3.5 text-sm font-medium text-[#FAF9F6] shadow-lg hover:bg-[#1D3E35] hover:shadow-xl"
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
