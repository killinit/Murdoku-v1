import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, I18nContextType } from './types';
import { en } from './translations/en';
import { pl } from './translations/pl';
import { es } from './translations/es';
import { fr } from './translations/fr';
import { de } from './translations/de';
import { ja } from './translations/ja';
import { it } from './translations/it';

export const TRANSLATIONS_MAP: Record<Language, any> = {
  en,
  pl,
  es,
  fr,
  de,
  ja,
  it
};

export function getNestedTranslation(
  translations: Record<string, any>,
  lang: Language,
  keyPath: string,
  params?: Record<string, string | number>
): string {
  if (!keyPath) return '';

  const langDict = translations[lang] || translations['en'] || {};
  
  let val: any = langDict;
  const parts = keyPath.split('.');
  
  for (const part of parts) {
    if (val && typeof val === 'object' && part in val) {
      val = val[part];
    } else {
      val = undefined;
      break;
    }
  }

  // Fallback 1: check flat key in current lang
  if (typeof val !== 'string' && keyPath in langDict && typeof langDict[keyPath] === 'string') {
    val = langDict[keyPath];
  }

  // Fallback 2: check English fallback nested
  if (typeof val !== 'string' && lang !== 'en') {
    const enDict = translations['en'] || {};
    let enVal: any = enDict;
    for (const part of parts) {
      if (enVal && typeof enVal === 'object' && part in enVal) {
        enVal = enVal[part];
      } else {
        enVal = undefined;
        break;
      }
    }
    if (typeof enVal === 'string') {
      val = enVal;
    } else if (keyPath in enDict && typeof enDict[keyPath] === 'string') {
      val = enDict[keyPath];
    }
  }

  // If still not a string, return keyPath or last part
  if (typeof val !== 'string') {
    return keyPath;
  }

  // Handle parameter interpolation: e.g. "Victim found in {room}"
  if (params) {
    Object.entries(params).forEach(([pKey, pVal]) => {
      val = val.replace(new RegExp(`\\{${pKey}\\}`, 'g'), String(pVal));
    });
  }

  return val;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export interface I18nProviderProps {
  children: React.ReactNode;
  initialLanguage?: Language;
  onLanguageChange?: (lang: Language) => void;
}

export const I18nProvider: React.FC<I18nProviderProps> = ({
  children,
  initialLanguage = 'pl',
  onLanguageChange
}) => {
  const [language, setLanguageState] = useState<Language>(initialLanguage);

  useEffect(() => {
    if (initialLanguage && initialLanguage !== language) {
      setLanguageState(initialLanguage);
    }
  }, [initialLanguage]);

  const setLanguage = (newLang: Language) => {
    setLanguageState(newLang);
    if (onLanguageChange) {
      onLanguageChange(newLang);
    }
  };

  const t = (key: string, params?: Record<string, string | number>): string => {
    return getNestedTranslation(TRANSLATIONS_MAP, language, key, params);
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export function useTranslation(): I18nContextType {
  const context = useContext(I18nContext);
  if (!context) {
    return {
      language: 'pl',
      setLanguage: () => {},
      t: (key: string, params?: Record<string, string | number>) =>
        getNestedTranslation(TRANSLATIONS_MAP, 'pl', key, params)
    };
  }
  return context;
}
