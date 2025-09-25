'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

type Translations = { [key: string]: string | Translations };

interface LanguageContextType {
  language: string;
  setLanguage: (language: string) => void;
  translations: Translations;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const defaultLanguage = 'en';
const availableLanguages = ['en', 'hi', 'te', 'bn'];

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<string>(defaultLanguage);
  const [translations, setTranslations] = useState<Translations>({});

  const setLanguage = useCallback((lang: string) => {
    if (availableLanguages.includes(lang)) {
      setLanguageState(lang);
      if (typeof window !== 'undefined') {
        localStorage.setItem('language', lang);
      }
    }
  }, []);

  useEffect(() => {
    const savedLanguage = typeof window !== 'undefined' ? localStorage.getItem('language') : null;
    if (savedLanguage && availableLanguages.includes(savedLanguage)) {
      setLanguageState(savedLanguage);
    }
  }, []);

  useEffect(() => {
    async function loadTranslations() {
      try {
        const response = await fetch(`/locales/${language}.json`);
        if (!response.ok) {
          throw new Error(`Failed to load ${language}.json`);
        }
        const data = await response.json();
        setTranslations(data);
      } catch (error) {
        console.error('Error loading translations:', error);
        // Fallback to English if the selected language fails to load
        if (language !== defaultLanguage) {
          setLanguage(defaultLanguage);
        }
      }
    }
    loadTranslations();
  }, [language, setLanguage]);

  const t = useCallback((key: string): string => {
    const keys = key.split('.');
    let value: string | Translations | undefined = translations;
    for (const k of keys) {
      if (typeof value === 'object' && value !== null) {
        value = value[k];
      } else {
        return key; // Key not found
      }
    }
    return typeof value === 'string' ? value : key;
  }, [translations]);

  const value = {
    language,
    setLanguage,
    translations,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
}
