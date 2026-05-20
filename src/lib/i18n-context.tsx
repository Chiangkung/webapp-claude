"use client";

/**
 * Simple bilingual (Thai / English) context.
 *
 * Why custom instead of next-intl?
 * - Single page, no URL routing per language → next-intl is overkill
 * - One translation function `t(th, en)` keeps content collocated with components
 * - Persists choice in localStorage so users don't have to re-toggle
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "th" | "en";

type I18nContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  /** Returns the right string for the current language. */
  t: (th: string, en: string) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

const STORAGE_KEY = "claude-guide-lang";
const DEFAULT_LANG: Lang = "th";

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Start with default to avoid SSR mismatch; sync from localStorage on mount.
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "th" || stored === "en") {
      setLangState(stored);
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    // Update <html lang> so screen readers + browsers know.
    document.documentElement.lang = next;
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "th" ? "en" : "th");
  }, [lang, setLang]);

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang,
      t: (th: string, en: string) => (lang === "th" ? th : en),
    }),
    [lang, setLang, toggleLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useLanguage(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useLanguage must be used inside <LanguageProvider>");
  }
  return ctx;
}
