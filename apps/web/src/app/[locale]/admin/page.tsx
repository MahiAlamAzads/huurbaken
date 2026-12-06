import React from 'react';
import type { Metadata } from 'next';
import { isValidLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { AdminDashboard } from '@/components/admin/AdminDashboard';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return {
    title:
      locale === 'nl'
        ? 'Acquisitie Admin Portaal | Huurbaken'
        : 'Acquisition Admin Portal | Huurbaken',
    description:
      locale === 'nl'
        ? 'Huurbaken Acquisitie Admin: lead-pipeline, aanvragenbeheer, Duitse vastgoedcatalogus en Gemini AI underwriting.'
        : 'Huurbaken Acquisition Admin: lead pipeline, deal underwriting, German property catalog management, and Gemini AI console.',
    robots: { index: false, follow: false },
  };
}

export default async function AdminPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : 'nl';
  const dict = getDictionary(typedLocale);

  return <AdminDashboard locale={typedLocale} assistantDict={dict.assistant} />;
}
