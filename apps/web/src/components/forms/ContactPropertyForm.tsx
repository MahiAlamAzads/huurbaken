'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import type { Dictionary } from '@/i18n/types';
import type { Locale } from '@/i18n/config';
import type { PropertyTypeValue } from '@/lib/api';
import { PropertyInquiryForm } from './PropertyInquiryForm';

const VALID_TYPES: PropertyTypeValue[] = [
  'apartment',
  'single_family',
  'multi_family',
  'mixed_use',
  'portfolio',
];

export function ContactPropertyForm({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary['form'];
}) {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get('type');
  const initialPropertyType: PropertyTypeValue = VALID_TYPES.includes(
    typeParam as PropertyTypeValue,
  )
    ? (typeParam as PropertyTypeValue)
    : 'multi_family';

  return (
    <PropertyInquiryForm
      key={initialPropertyType}
      locale={locale}
      dict={dict}
      initialPropertyType={initialPropertyType}
      compact
    />
  );
}
