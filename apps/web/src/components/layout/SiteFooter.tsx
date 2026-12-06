import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import type { Dictionary } from '@/i18n/types';
import type { Locale } from '@/i18n/config';
import { HuurbakenLogo } from '@/components/brand/HuurbakenLogo';

interface SiteFooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function SiteFooter({ locale, dict }: SiteFooterProps) {
  return (
    <footer className="mt-auto border-t border-[#1D3E35] bg-[#132A24] text-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link href={`/${locale}`} aria-label="Huurbaken — Home" className="inline-flex">
              <HuurbakenLogo variant="dark" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#D8DDD9]">
              {dict.footer.tagline}
            </p>
            <div className="inline-flex items-center gap-2 rounded-md border border-[#C99A5E]/30 bg-[#1D3E35]/60 px-3 py-1.5 text-xs font-medium text-[#E9D7BC]">
              <span>NL / EN</span>
              <span aria-hidden="true">·</span>
              <span>Düsseldorf, Germany</span>
            </div>
          </div>

          {/* Company links */}
          <nav aria-label={dict.a11y.footerNav} className="lg:col-span-2 space-y-3">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.12em] text-[#C99A5E]">
              {dict.footer.companyHeading}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#D8DDD9]">
              <li>
                <Link href={`/${locale}`} className="transition-colors hover:text-white">
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about`} className="transition-colors hover:text-white">
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/brand`} className="transition-colors hover:text-white">
                  {dict.footer.brandLink}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/admin`} className="transition-colors hover:text-white">
                  {locale === 'nl' ? 'Admin Portaal' : 'Admin Portal'}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Acquisition links */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.12em] text-[#C99A5E]">
              {dict.footer.acquisitionsHeading}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#D8DDD9]">
              <li>
                <Link href={`/${locale}/what-we-buy`} className="transition-colors hover:text-white">
                  {dict.nav.whatWeBuy}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/process`} className="transition-colors hover:text-white">
                  {dict.nav.process}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/assistant`} className="transition-colors hover:text-white">
                  {dict.nav.assistant}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/contact#valuation-form`}
                  className="transition-colors hover:text-white"
                >
                  {dict.nav.cta}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/contact#status-lookup`}
                  className="transition-colors hover:text-white"
                >
                  {dict.lookup.heading}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.12em] text-[#C99A5E]">
              {dict.footer.contactHeading}
            </h2>
            <ul className="space-y-3 text-sm text-[#D8DDD9]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#C99A5E]" aria-hidden="true" />
                <span>{dict.footer.address}</span>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <Phone className="size-4 shrink-0 text-[#C99A5E]" aria-hidden="true" />
                <a href="tel:+492110004820" className="transition-colors hover:text-white">
                  {dict.footer.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-[#C99A5E]" aria-hidden="true" />
                <a
                  href={`mailto:${dict.footer.email}`}
                  className="transition-colors hover:text-white"
                >
                  {dict.footer.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-8">
          <div className="flex flex-col justify-between gap-4 text-xs leading-relaxed text-[#B9C5C0] md:flex-row md:items-center">
            <p>{dict.footer.copyright}</p>
            <p className="max-w-xl md:text-right">{dict.footer.testNotice}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
