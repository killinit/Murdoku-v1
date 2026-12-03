export type Language = 'en' | 'es' | 'fr' | 'de' | 'pl' | 'ja' | 'it';

export interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
}
