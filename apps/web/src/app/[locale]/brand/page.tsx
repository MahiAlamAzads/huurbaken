import React from 'react';
import type { Metadata } from 'next';
import { Download } from 'lucide-react';
import { isValidLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { HuurbakenLogo } from '@/components/brand/HuurbakenLogo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.meta.pages.brand.title,
    description: dict.meta.pages.brand.description,
  };
}

const BRAND_COLORS = [
  { name: 'Deep Pine (Primary)', hex: '#132A24', textLight: true, role: 'Primary actions, headings, dark anchor bands' },
  { name: 'Deep Forest (Hover)', hex: '#1D3E35', textLight: true, role: 'Interactive hover states' },
  { name: 'Architectural Brass', hex: '#B8864B', textLight: true, role: 'Logo beacon, editorial eyebrows, highlights' },
  { name: 'Warm Ochre Brass', hex: '#C99A5E', textLight: false, role: 'High-contrast accent on Deep Pine surfaces' },
  { name: 'Sand Mist', hex: '#F3ECE1', textLight: false, role: 'Subtle tint containers and badges' },
  { name: 'Warm Limestone', hex: '#FAF8F4', textLight: false, role: 'Main page canvas background' },
  { name: 'Architectural Mist', hex: '#F1EFE9', textLight: false, role: 'Alternating editorial sections' },
  { name: 'Charcoal Ink', hex: '#18201E', textLight: true, role: 'Primary body copy (>14:1 contrast)' },
  { name: 'Slate Stone', hex: '#53605C', textLight: true, role: 'Secondary labels & descriptions (>6:1 contrast)' },
  { name: 'Hairline Travertine', hex: '#E2DDD4', textLight: false, role: 'Structural dividers & card borders' },
  { name: 'Botanical Green', hex: '#1E6B4B', textLight: true, role: 'Confirmation & trust checkmarks' },
];

export default async function BrandPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : 'nl';
  const dict = getDictionary(typedLocale);

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8864B]">
            {dict.brandPage.eyebrow}
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-[#132A24] sm:text-5xl">
            {dict.brandPage.heading}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#53605C] sm:text-lg">
            {dict.brandPage.subtitle}
          </p>
        </div>

        {/* Logo Assets */}
        <div className="space-y-6">
          <h2 className="font-heading text-2xl font-semibold text-[#132A24]">
            {dict.brandPage.logosTitle}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Light lockup */}
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-white p-8">
              <div className="flex min-h-28 items-center justify-center rounded-xl bg-[#FAF8F4] p-6">
                <HuurbakenLogo variant="light" />
              </div>
              <div className="mt-5 flex items-center justify-between">
                <div>
                  <p className="font-heading text-sm font-semibold text-[#132A24]">Full Lockup — Light</p>
                  <p className="font-mono text-xs text-[#53605C]">huurbaken-logo-full.svg</p>
                </div>
                <a
                  href="/brand/huurbaken-logo-full.svg"
                  download
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-medium text-[#132A24] hover:bg-[#F3ECE1]"
                >
                  <Download className="size-3.5" aria-hidden="true" />
                  {dict.brandPage.downloadSvg}
                </a>
              </div>
            </div>

            {/* Dark lockup */}
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-white p-8">
              <div className="flex min-h-28 items-center justify-center rounded-xl bg-[#132A24] p-6">
                <HuurbakenLogo variant="dark" />
              </div>
              <div className="mt-5 flex items-center justify-between">
                <div>
                  <p className="font-heading text-sm font-semibold text-[#132A24]">Full Lockup — Dark</p>
                  <p className="font-mono text-xs text-[#53605C]">huurbaken-logo-full-dark.svg</p>
                </div>
                <a
                  href="/brand/huurbaken-logo-full-dark.svg"
                  download
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-medium text-[#132A24] hover:bg-[#F3ECE1]"
                >
                  <Download className="size-3.5" aria-hidden="true" />
                  {dict.brandPage.downloadSvg}
                </a>
              </div>
            </div>

            {/* Mark */}
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-white p-8">
              <div className="flex min-h-28 items-center justify-center rounded-xl bg-[#FAF8F4] p-6">
                <HuurbakenLogo variant="light" markOnly />
              </div>
              <div className="mt-5 flex items-center justify-between">
                <div>
                  <p className="font-heading text-sm font-semibold text-[#132A24]">Primary Symbol Mark</p>
                  <p className="font-mono text-xs text-[#53605C]">huurbaken-logo-mark.svg</p>
                </div>
                <a
                  href="/brand/huurbaken-logo-mark.svg"
                  download
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-medium text-[#132A24] hover:bg-[#F3ECE1]"
                >
                  <Download className="size-3.5" aria-hidden="true" />
                  {dict.brandPage.downloadSvg}
                </a>
              </div>
            </div>

            {/* Favicon */}
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-white p-8">
              <div className="flex min-h-28 items-center justify-center rounded-xl bg-[#F1EFE9] p-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/favicon.svg"
                  alt="Huurbaken Favicon"
                  width={56}
                  height={56}
                  className="size-14 rounded-xl shadow-sm"
                />
              </div>
              <div className="mt-5 flex items-center justify-between">
                <div>
                  <p className="font-heading text-sm font-semibold text-[#132A24]">Favicon (SVG)</p>
                  <p className="font-mono text-xs text-[#53605C]">favicon.svg</p>
                </div>
                <a
                  href="/brand/favicon.svg"
                  download
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-medium text-[#132A24] hover:bg-[#F3ECE1]"
                >
                  <Download className="size-3.5" aria-hidden="true" />
                  {dict.brandPage.downloadSvg}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Color Palette */}
        <div className="space-y-6">
          <h2 className="font-heading text-2xl font-semibold text-[#132A24]">
            {dict.brandPage.colorsTitle}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BRAND_COLORS.map((swatch) => (
              <div
                key={swatch.hex}
                className="overflow-hidden rounded-xl border border-border bg-white shadow-xs"
              >
                <div
                  className="flex h-20 items-end justify-between p-4"
                  style={{ backgroundColor: swatch.hex }}
                >
                  <span
                    className={`font-mono text-sm font-semibold ${
                      swatch.textLight ? 'text-[#FAF8F4]' : 'text-[#132A24]'
                    }`}
                  >
                    {swatch.hex}
                  </span>
                </div>
                <div className="p-4">
                  <p className="font-heading text-sm font-semibold text-[#132A24]">
                    {swatch.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#53605C]">{swatch.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Typography */}
        <div className="space-y-6">
          <h2 className="font-heading text-2xl font-semibold text-[#132A24]">
            {dict.brandPage.typographyTitle}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-border bg-white p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#B8864B]">Display & Headings</p>
              <p className="mt-3 font-heading text-3xl font-semibold text-[#132A24]">Google Sans</p>
              <p className="mt-2 text-xs text-[#53605C]">Weights 500, 600, 700 · Tight architectural tracking (-0.02em)</p>
            </div>
            <div className="rounded-2xl border border-border bg-white p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#B8864B]">Body & Interface</p>
              <p className="mt-3 font-sans text-3xl font-medium text-[#132A24]">Google Sans Text</p>
              <p className="mt-2 text-xs text-[#53605C]">Weights 400, 500, 700 · Optimized optical sizing for forms & editorial copy</p>
            </div>
            <div className="rounded-2xl border border-border bg-white p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#B8864B]">Metrics & Reference IDs</p>
              <p className="mt-3 font-mono text-3xl font-medium text-[#132A24] tabular-nums">HB-2026-1042</p>
              <p className="mt-2 text-xs text-[#53605C]">Google Sans Code · Tabular numerals for prices & inquiry codes</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
