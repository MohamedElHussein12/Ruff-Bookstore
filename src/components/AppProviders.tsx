"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  translations,
  type Language,
  type TranslationContent,
} from "@/data/translations";

export type Theme = "light" | "dark";

interface AppContextValue {
  language: Language;
  dir: "rtl" | "ltr";
  theme: Theme;
  mounted: boolean;
  t: TranslationContent;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const LANGUAGE_STORAGE_KEY = "ruff-lang";
const THEME_STORAGE_KEY = "ruff-theme";

const AppContext = createContext<AppContextValue | undefined>(undefined);

function applyLanguageToDocument(lang: Language) {
  const dir = lang === "ar" ? "rtl" : "ltr";
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;
}

function applyThemeToDocument(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("ar");
  const [theme, setThemeState] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      const initialLang: Language =
        savedLang === "en" || savedLang === "ar" ? savedLang : "ar";

      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      const initialTheme: Theme =
        savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light";

      setLanguageState(initialLang);
      setThemeState(initialTheme);
      applyLanguageToDocument(initialLang);
      applyThemeToDocument(initialTheme);
    } catch {
      applyLanguageToDocument("ar");
      applyThemeToDocument("light");
    } finally {
      setMounted(true);
    }
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    applyLanguageToDocument(lang);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors (e.g., restricted browsing contexts)
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const next: Language = prev === "ar" ? "en" : "ar";
      applyLanguageToDocument(next);
      try {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
      } catch {
        // Ignore storage access errors
      }
      return next;
    });
  }, []);

  const setTheme = useCallback((nextTheme: Theme) => {
    setThemeState(nextTheme);
    applyThemeToDocument(nextTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === "light" ? "dark" : "light";
      applyThemeToDocument(next);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage access errors
      }
      return next;
    });
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      language,
      dir: language === "ar" ? "rtl" : "ltr",
      theme,
      mounted,
      t: translations[language],
      setLanguage,
      toggleLanguage,
      setTheme,
      toggleTheme,
    }),
    [language, theme, mounted, setLanguage, toggleLanguage, setTheme, toggleTheme]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProviders component.");
  }
  return context;
}
