import type { Language } from '../context/LanguageContext';
import { SUPPORTED_LANGUAGES } from './route';

export type LocalizedText = Partial<Record<Language, string>> & {
  en?: string;
  tr?: string;
};

/** Languages in which every given text is really translated, so the page does not fall back to English. */
export function translatedLanguages(...texts: LocalizedText[]): Language[] {
  return SUPPORTED_LANGUAGES.filter((language) => texts.every((text) => Boolean(text[language])));
}

export function localizedText(value: LocalizedText, language: Language): string {
  return value[language] ?? value.en ?? value.tr ?? '';
}
