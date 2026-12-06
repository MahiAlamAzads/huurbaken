import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isValidLocale, LOCALES, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { LocaleHtmlSync } from '@/components/layout/LocaleHtmlSync';
import { FloatingAssistantWidget } from '@/components/chat/FloatingAssistantWidget';
import { ScrollMotionEnhancer } from '@/components/motion/ScrollMotionEnhancer';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.meta.defaultTitle,
    description: dict.meta.defaultDescription,
    alternates: {
      languages: {
        nl: '/nl',
        en: '/en',
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const typedLocale: Locale = locale;
  const dict = getDictionary(typedLocale);

  return (
    <>
      <LocaleHtmlSync locale={typedLocale} />
      <ScrollMotionEnhancer />
      <SiteHeader locale={typedLocale} dict={dict} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter locale={typedLocale} dict={dict} />
      <FloatingAssistantWidget locale={typedLocale} dict={dict.assistant} />
    </>
  );
}
