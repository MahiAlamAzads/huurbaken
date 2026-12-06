'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Phone, ArrowRight } from 'lucide-react';
import type { Dictionary } from '@/i18n/types';
import type { Locale } from '@/i18n/config';
import { HuurbakenLogo } from '@/components/brand/HuurbakenLogo';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

interface SiteHeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  const pathname = usePathname() || `/${locale}`;
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: `/${locale}`, label: dict.nav.home, exact: true },
    { href: `/${locale}/what-we-buy`, label: dict.nav.whatWeBuy },
    { href: `/${locale}/process`, label: dict.nav.process },
    { href: `/${locale}/assistant`, label: dict.nav.assistant },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  const getSwitchedPath = (targetLocale: Locale) => {
    const segments = pathname.split('/');
    if (segments[1] === 'nl' || segments[1] === 'en') {
      segments[1] = targetLocale;
      return segments.join('/') || `/${targetLocale}`;
    }
    return `/${targetLocale}${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
  };

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      data-m3-header
      className="m3-top-bar sticky top-0 z-40 w-full backdrop-blur-md"
    >
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-full bg-[#132A24] px-4 py-2.5 text-sm font-medium text-[#FAF9F6] shadow-lg"
      >
        {dict.a11y.skipToContent}
      </a>

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}`}
          aria-label="Huurbaken — Home"
          className="flex items-center rounded-full py-1 pr-2 transition-opacity hover:opacity-90"
        >
          <HuurbakenLogo variant="light" />
        </Link>

        {/* Material 3 Pill Navigation Bar */}
        <nav aria-label={dict.a11y.primaryNav} className="hidden items-center lg:flex">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href, item.exact);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'inline-flex h-10 items-center rounded-full px-4 text-sm font-medium transition-colors duration-200',
                      active
                        ? 'bg-[#E4EEE9] text-[#132A24]'
                        : 'text-[#4F5D59] hover:bg-[#ECEAE2]/80 hover:text-[#132A24]',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right utilities: Phone + Material 3 Segmented Locale Pill + Filled Pill CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:+492110004820"
            className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-[#4F5D59] transition-colors hover:bg-[#ECEAE2]/70 hover:text-[#132A24] xl:inline-flex tabular-nums"
          >
            <Phone className="size-3.5 text-[#B8864B]" aria-hidden="true" />
            <span>{dict.nav.phoneLabel}</span>
          </a>

          <div
            role="group"
            aria-label={dict.a11y.languageSwitcher}
            className="inline-flex items-center rounded-full bg-[#ECEAE2] p-0.5"
          >
            <Link
              href={getSwitchedPath('nl')}
              hrefLang="nl"
              lang="nl"
              aria-current={locale === 'nl' ? 'true' : undefined}
              className={cn(
                'inline-flex h-8 min-w-10 items-center justify-center rounded-full px-3 text-xs font-semibold tracking-wide transition-colors duration-200',
                locale === 'nl'
                  ? 'bg-[#132A24] text-[#FAF9F6] shadow-2xs'
                  : 'text-[#4F5D59] hover:text-[#132A24]',
              )}
            >
              NL
            </Link>
            <Link
              href={getSwitchedPath('en')}
              hrefLang="en"
              lang="en"
              aria-current={locale === 'en' ? 'true' : undefined}
              className={cn(
                'inline-flex h-8 min-w-10 items-center justify-center rounded-full px-3 text-xs font-semibold tracking-wide transition-colors duration-200',
                locale === 'en'
                  ? 'bg-[#132A24] text-[#FAF9F6] shadow-2xs'
                  : 'text-[#4F5D59] hover:text-[#132A24]',
              )}
            >
              EN
            </Link>
          </div>

          <Button
            size="lg"
            className="m3-pill-btn h-10 bg-[#132A24] px-5 text-sm font-medium text-[#FAF9F6] hover:bg-[#1D3E35]"
            render={<Link href={`/${locale}/contact#valuation-form`} />}
          >
            {dict.nav.cta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>

        {/* Mobile / Tablet controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <div
            role="group"
            aria-label={dict.a11y.languageSwitcher}
            className="inline-flex items-center rounded-full bg-[#ECEAE2] p-0.5"
          >
            <Link
              href={getSwitchedPath('nl')}
              hrefLang="nl"
              lang="nl"
              aria-current={locale === 'nl' ? 'true' : undefined}
              className={cn(
                'inline-flex h-8 min-w-9 items-center justify-center rounded-full px-2.5 text-xs font-semibold transition-colors',
                locale === 'nl'
                  ? 'bg-[#132A24] text-[#FAF9F6]'
                  : 'text-[#4F5D59] hover:text-[#132A24]',
              )}
            >
              NL
            </Link>
            <Link
              href={getSwitchedPath('en')}
              hrefLang="en"
              lang="en"
              aria-current={locale === 'en' ? 'true' : undefined}
              className={cn(
                'inline-flex h-8 min-w-9 items-center justify-center rounded-full px-2.5 text-xs font-semibold transition-colors',
                locale === 'en'
                  ? 'bg-[#132A24] text-[#FAF9F6]'
                  : 'text-[#4F5D59] hover:text-[#132A24]',
              )}
            >
              EN
            </Link>
          </div>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-lg"
                  className="size-10 rounded-full bg-[#ECEAE2]/70 text-[#132A24] hover:bg-[#ECEAE2]"
                  aria-label={dict.a11y.openMenu}
                />
              }
            >
              <Menu className="size-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[86vw] max-w-sm rounded-l-3xl bg-[#FAF9F6] p-0">
              <SheetHeader className="px-6 py-5 text-left">
                <SheetTitle>
                  <HuurbakenLogo variant="light" />
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-1 flex-col justify-between px-4 pb-6">
                <nav aria-label={dict.a11y.primaryNav}>
                  <ul className="flex flex-col gap-1">
                    {navItems.map((item) => {
                      const active = isActive(item.href, item.exact);
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            aria-current={active ? 'page' : undefined}
                            className={cn(
                              'flex min-h-12 items-center rounded-full px-5 text-base font-medium transition-colors',
                              active
                                ? 'bg-[#E4EEE9] text-[#132A24]'
                                : 'text-[#18201E] hover:bg-[#ECEAE2]/70',
                            )}
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                <div className="mt-8 space-y-3 border-t border-border/70 pt-6 px-2">
                  <a
                    href="tel:+492110004820"
                    className="flex min-h-12 items-center gap-2.5 rounded-full bg-[#F4F2EC] px-5 text-sm font-medium text-[#132A24] tabular-nums"
                  >
                    <Phone className="size-4 text-[#B8864B]" aria-hidden="true" />
                    <span>{dict.nav.phoneLabel}</span>
                  </a>

                  <Button
                    size="lg"
                    className="m3-pill-btn h-12 w-full bg-[#132A24] text-base font-medium text-[#FAF9F6] hover:bg-[#1D3E35]"
                    render={
                      <Link
                        href={`/${locale}/contact#valuation-form`}
                        onClick={() => setMobileOpen(false)}
                      />
                    }
                  >
                    {dict.nav.cta}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
