"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type Locale = "en" | "ru";

type LanguageContextValue = {
  locale: Locale;
  isRu: boolean;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  pick: (english: string, russian: string) => string;
};

const STORAGE_KEY = "streetwear-club-locale-v1";
const DEFAULT_LOCALE: Locale = "ru";

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readSavedLocale(): Locale {
  if (typeof window === "undefined") {
    return DEFAULT_LOCALE;
  }

  return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "ru";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLocaleState(readSavedLocale());
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }

    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((current) => (current === "ru" ? "en" : "ru"));
  }, []);

  const pick = useCallback(
    (english: string, russian: string) => (locale === "ru" ? russian : english),
    [locale],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      isRu: locale === "ru",
      setLocale,
      toggleLocale,
      pick,
    }),
    [locale, setLocale, toggleLocale, pick],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}
