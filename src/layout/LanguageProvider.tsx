"use client";

import {
  Suspense,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  type LanguageCode,
} from "@/lib/i18n/languages";
import {
  applyGoogleTranslate,
  ensureGoogleTranslateScript,
  readStoredLanguage,
  subscribeStoredLanguage,
  watchTranslateBanner,
} from "@/lib/i18n/google-translate";

const INCLUDED = LANGUAGES.map((l) => l.code).join(",");

type LanguageContextValue = {
  lang: LanguageCode;
  setLanguage: (code: LanguageCode) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getServerLanguage(): LanguageCode {
  return DEFAULT_LANGUAGE;
}

function scheduleIdle(fn: () => void): () => void {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(fn, { timeout: 2500 });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(fn, 1200);
  return () => window.clearTimeout(id);
}

/** Address of the last full page load. Outside the component, which can remount. */
let loadedPath: string | undefined;

/**
 * Google only translates what is on the page when it loads, so in another
 * language a link click ends with a normal page load. Kept separate because the
 * address is only known at runtime on project pages, so it needs <Suspense>.
 */
function ReloadOnNavigation() {
  const pathname = usePathname();

  useEffect(() => {
    loadedPath ??= pathname;
    if (pathname !== loadedPath && readStoredLanguage() !== DEFAULT_LANGUAGE) {
      window.location.reload();
    }
  }, [pathname]);

  return null;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeStoredLanguage,
    readStoredLanguage,
    getServerLanguage
  );
  const langRef = useRef<LanguageCode>(lang);
  const loadPromise = useRef<Promise<void> | null>(null);
  const stopWatchRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  const loadWidget = useCallback((): Promise<void> => {
    if (loadPromise.current) return loadPromise.current;

    if (!stopWatchRef.current) {
      stopWatchRef.current = watchTranslateBanner();
    }

    loadPromise.current = ensureGoogleTranslateScript(INCLUDED);
    return loadPromise.current;
  }, []);

  // Boot Translate after idle only when a non-English language is stored.
  useEffect(() => {
    const stored = readStoredLanguage();
    if (stored === DEFAULT_LANGUAGE) {
      return () => {
        stopWatchRef.current?.();
        stopWatchRef.current = null;
      };
    }

    let cancelIdle: (() => void) | undefined;
    const hydrateId = window.setTimeout(() => {
      cancelIdle = scheduleIdle(() => {
        void loadWidget().then(() => applyGoogleTranslate(stored));
      });
    }, 0);

    return () => {
      window.clearTimeout(hydrateId);
      cancelIdle?.();
      stopWatchRef.current?.();
      stopWatchRef.current = null;
    };
  }, [loadWidget]);

  const setLanguage = useCallback(
    (code: LanguageCode) => {
      langRef.current = code;

      if (code === DEFAULT_LANGUAGE && !loadPromise.current) {
        // Persist + emit via applyGoogleTranslate; no widget needed for English.
        applyGoogleTranslate(code);
        return;
      }

      void loadWidget().then(() => {
        applyGoogleTranslate(langRef.current);
      });
    },
    [loadWidget]
  );

  const value = useMemo(() => ({ lang, setLanguage }), [lang, setLanguage]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
      <Suspense fallback={null}>
        <ReloadOnNavigation />
      </Suspense>
      {/* Google's own language list. Hidden; our language button controls it. */}
      <div id="google_translate_element" aria-hidden="true" inert />
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
