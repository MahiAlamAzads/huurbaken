import type { Locale } from './config';
import type { Dictionary } from './types';
import { nlDictionary } from './dictionaries/nl';
import { enDictionary } from './dictionaries/en';

const dictionaries: Record<Locale, Dictionary> = {
  nl: nlDictionary,
  en: enDictionary,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.nl;
}
