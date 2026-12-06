import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { isValidLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { PropertyInquiryForm } from '@/components/forms/PropertyInquiryForm';
import { ContactPropertyForm } from '@/components/forms/ContactPropertyForm';
import { InquiryStatusLookup } from '@/components/forms/InquiryStatusLookup';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.meta.pages.contact.title,
    description: dict.meta.pages.contact.description,
  };
}

export default async function ContactPage({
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
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8864B]">
            {dict.nav.contact}
          </p>
          <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight text-[#132A24] sm:text-5xl">
            {dict.form.heading}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#53605C] sm:text-lg">
            {dict.form.subheading}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Primary Lead Capture Form */}
          <div id="valuation-form" className="lg:col-span-8">
            <Suspense
              fallback={
                <PropertyInquiryForm locale={typedLocale} dict={dict.form} compact />
              }
            >
              <ContactPropertyForm locale={typedLocale} dict={dict.form} />
            </Suspense>
          </div>

          {/* Direct Contact Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl bg-[#132A24] p-6 text-[#FAF8F4] sm:p-7">
              <h2 className="font-heading text-xl font-semibold text-[#FAF8F4]">
                {dict.footer.contactHeading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#D8DDD9]">
                {dict.about.officeDeskNote}
              </p>

              <ul className="mt-6 space-y-4 border-t border-white/15 pt-6 text-sm">
                <li className="flex items-center gap-3 tabular-nums">
                  <Phone className="size-4 shrink-0 text-[#C99A5E]" aria-hidden="true" />
                  <a href="tel:+492110004820" className="font-medium hover:underline">
                    {dict.footer.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="size-4 shrink-0 text-[#C99A5E]" aria-hidden="true" />
                  <a href={`mailto:${dict.footer.email}`} className="font-medium hover:underline">
                    {dict.footer.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-[#C99A5E]" aria-hidden="true" />
                  <span className="text-[#D8DDD9]">{dict.footer.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="size-4 shrink-0 text-[#C99A5E]" aria-hidden="true" />
                  <span className="text-[#D8DDD9]">{dict.about.officeHours}</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-white p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-[#1E6B4B]" aria-hidden="true" />
                <div>
                  <h3 className="font-heading text-base font-semibold text-[#132A24]">
                    {dict.process.tenantProtectionTitle}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#53605C]">
                    {dict.process.tenantProtectionBody}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Live NestJS Reference Lookup */}
        <div className="mt-12 max-w-4xl">
          <InquiryStatusLookup dict={dict.lookup} locale={typedLocale} />
        </div>
      </div>
    </section>
  );
}
