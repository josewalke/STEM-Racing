import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { LOCALE_LABEL, type Locale } from "./types";

const STORAGE_KEY = "stem-racing-locale";

type LocaleContextValue = {
  locale: Locale;
  pendingLocale: Locale | null;
  transitioning: boolean;
  setLocale: (locale: Locale) => void;
  applyPendingLocale: () => void;
  finishLocaleTransition: () => void;
  toggleLocale: () => void;
  label: string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function readStoredLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "es") return stored;
  } catch {
    /* ignore */
  }
  return "es";
}

function persist(locale: Locale) {
  try {
    localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    /* ignore */
  }
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() =>
    typeof window === "undefined" ? "es" : readStoredLocale(),
  );
  const [pendingLocale, setPendingLocale] = useState<Locale | null>(null);
  const pendingRef = useRef<Locale | null>(null);

  useEffect(() => {
    pendingRef.current = pendingLocale;
  }, [pendingLocale]);

  const applyLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    persist(next);
  }, []);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale || pendingRef.current) return;
      setPendingLocale(next);
    },
    [locale],
  );

  const applyPendingLocale = useCallback(() => {
    const pending = pendingRef.current;
    if (pending) applyLocale(pending);
  }, [applyLocale]);

  const finishLocaleTransition = useCallback(() => {
    setPendingLocale(null);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "es" ? "en" : "es");
  }, [locale, setLocale]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo(
    () => ({
      locale,
      pendingLocale,
      transitioning: pendingLocale !== null,
      setLocale,
      applyPendingLocale,
      finishLocaleTransition,
      toggleLocale,
      label: LOCALE_LABEL[locale],
    }),
    [
      locale,
      pendingLocale,
      setLocale,
      applyPendingLocale,
      finishLocaleTransition,
      toggleLocale,
    ],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
