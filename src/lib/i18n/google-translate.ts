import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  type LanguageCode,
  isLanguageCode,
} from "@/lib/i18n/languages";

const GOOGTRANS_COOKIE = "googtrans";
const languageListeners = new Set<() => void>();

/** Subscribe to the language stored in localStorage or the googtrans cookie. */
export function subscribeStoredLanguage(listener: () => void): () => void {
  languageListeners.add(listener);

  const onStorage = (event: StorageEvent) => {
    if (event.key !== null && event.key !== LANGUAGE_STORAGE_KEY) return;
    listener();
  };
  window.addEventListener("storage", onStorage);

  return () => {
    languageListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function emitStoredLanguage(): void {
  languageListeners.forEach((listener) => listener());
}

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement: new (
          options: {
            pageLanguage: string;
            includedLanguages: string;
            autoDisplay: boolean;
            layout?: number;
          },
          elementId: string
        ) => void;
      };
    };
  }
}

function cookieDomain(): string {
  if (typeof window === "undefined") return "";
  const host = window.location.hostname;
  if (host === "localhost" || /^\d+\.\d+\.\d+\.\d+$/.test(host)) return "";
  return `;domain=.${host.replace(/^www\./, "")}`;
}

export function readStoredLanguage(): LanguageCode {
  if (typeof window === "undefined") return DEFAULT_LANGUAGE;

  try {
    const fromStorage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (isLanguageCode(fromStorage)) return fromStorage;
  } catch {
    /* ignore */
  }

  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]+\/([^;]+)/);
  if (match && isLanguageCode(match[1])) return match[1];

  return DEFAULT_LANGUAGE;
}

export function persistLanguage(code: LanguageCode): void {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
  } catch {
    /* ignore */
  }

  const domain = cookieDomain();
  if (code === DEFAULT_LANGUAGE) {
    document.cookie = `${GOOGTRANS_COOKIE}=;path=/${domain};expires=Thu, 01 Jan 1970 00:00:00 GMT`;
    document.cookie = `${GOOGTRANS_COOKIE}=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT`;
    emitStoredLanguage();
    return;
  }

  const value = `/en/${code}`;
  document.cookie = `${GOOGTRANS_COOKIE}=${value};path=/${domain};max-age=31536000`;
  document.cookie = `${GOOGTRANS_COOKIE}=${value};path=/;max-age=31536000`;
  emitStoredLanguage();
}

function getCombo(): HTMLSelectElement | null {
  return document.querySelector<HTMLSelectElement>(".goog-te-combo");
}

const BANNER_SELECTORS = [
  ".goog-te-banner-frame",
  "iframe.goog-te-banner-frame",
  ".VIpgJd-ZVi9od-ORHb-OEVmcd",
  "iframe.VIpgJd-ZVi9od-ORHb-OEVmcd",
  "iframe.skiptranslate",
  "body > .skiptranslate",
].join(", ");

function hideBannerEl(el: HTMLElement): void {
  el.style.setProperty("display", "none", "important");
  el.style.setProperty("visibility", "hidden", "important");
  el.style.setProperty("opacity", "0", "important");
  el.style.setProperty("height", "0", "important");
  el.style.setProperty("max-height", "0", "important");
  el.style.setProperty("width", "0", "important");
  el.style.setProperty("pointer-events", "none", "important");
  el.setAttribute("aria-hidden", "true");
}

/** Undo the banner offset Google injects as inline body styles. */
export function clearTranslateOffset(): void {
  document.body.style.setProperty("top", "0px", "important");
  document.body.style.setProperty("position", "static", "important");
  document.body.style.setProperty("margin-top", "0px", "important");
  document.documentElement.style.setProperty("margin-top", "0px", "important");
  document.documentElement.style.setProperty("top", "0px", "important");

  document.querySelectorAll<HTMLElement>(BANNER_SELECTORS).forEach(hideBannerEl);
}

/** Keep watching for late-injected banner iframes only (not every style tweak). */
export function watchTranslateBanner(): () => void {
  clearTranslateOffset();

  const hideIfBanner = (node: Node) => {
    if (!(node instanceof HTMLElement)) return;

    if (
      node.matches?.(BANNER_SELECTORS) ||
      node.classList?.contains("VIpgJd-ZVi9od-ORHb-OEVmcd") ||
      (node.tagName === "IFRAME" && node.classList.contains("skiptranslate"))
    ) {
      hideBannerEl(node);
      clearTranslateOffset();
    }
    node.querySelectorAll?.(BANNER_SELECTORS).forEach((el) =>
      hideBannerEl(el as HTMLElement)
    );
  };

  const observer = new MutationObserver((mutations) => {
    let touched = false;
    for (const m of mutations) {
      m.addedNodes.forEach((node) => {
        hideIfBanner(node);
        touched = true;
      });
      if (
        m.type === "attributes" &&
        m.target instanceof HTMLElement &&
        (m.target === document.body || m.target === document.documentElement)
      ) {
        touched = true;
      }
    }
    if (touched) clearTranslateOffset();
  });
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["style", "class"],
  });

  // Google often applies body.top a tick after the iframe mounts.
  const interval = window.setInterval(clearTranslateOffset, 500);
  window.setTimeout(() => window.clearInterval(interval), 8000);

  return () => {
    observer.disconnect();
    window.clearInterval(interval);
  };
}

function setComboValue(combo: HTMLSelectElement, value: string): void {
  combo.value = value;
  combo.dispatchEvent(new Event("change"));
}

/** True once Google has actually rendered the page in `code`. */
function isTranslationApplied(code: LanguageCode): boolean {
  const html = document.documentElement;
  const translated =
    html.classList.contains("translated-ltr") ||
    html.classList.contains("translated-rtl");
  if (code === DEFAULT_LANGUAGE) return !translated;
  return translated && html.lang === code;
}

/** Google leaves <html lang="auto"> after restoring the original; put "en" back. */
function restoreDocumentLanguage(): void {
  const fix = () => {
    const html = document.documentElement;
    if (!html.classList.contains("translated-ltr") && !html.classList.contains("translated-rtl")) {
      html.lang = DEFAULT_LANGUAGE;
    }
  };
  fix();
  window.setTimeout(fix, 300);
  window.setTimeout(fix, 1000);
}

let applyRun = 0;

/**
 * Apply a language through the hidden Google Translate select (no full reload).
 * Right after the widget mounts its options are still loading and Google ignores
 * a change event, so wait for the option, then check the page really switched
 * and retry a few times if it didn't.
 */
export function applyGoogleTranslate(code: LanguageCode): void {
  persistLanguage(code);
  const run = ++applyRun;

  if (!getCombo()) {
    clearTranslateOffset();
    return;
  }

  let attempt = 0;
  let checks = 0;
  const MAX_ATTEMPTS = 8;

  const tryApply = () => {
    if (run !== applyRun) return; // a newer language choice took over
    if (isTranslationApplied(code)) {
      clearTranslateOffset();
      if (code === DEFAULT_LANGUAGE) restoreDocumentLanguage();
      return;
    }
    // After a change, check quickly a few times before sending it again.
    if (attempt > 0 && checks > 0 && checks < 4) {
      checks++;
      window.setTimeout(tryApply, 300);
      return;
    }
    if (attempt++ >= MAX_ATTEMPTS) return;

    const combo = getCombo();
    const hasOption =
      !!combo && Array.from(combo.options).some((o) => o.value === code);
    if (combo && hasOption) {
      if (combo.value === code) {
        // Same value would not fire a real change: reset first.
        combo.value = "";
        combo.dispatchEvent(new Event("change"));
      }
      setComboValue(combo, code);
      window.setTimeout(clearTranslateOffset, 40);
      checks = 1;
    }
    window.setTimeout(tryApply, hasOption ? 300 : 250);
  };

  tryApply();
}

let scriptLoading = false;

export function ensureGoogleTranslateScript(
  includedLanguages: string
): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();

  if (window.google?.translate?.TranslateElement) {
    initTranslateElement(includedLanguages);
    return Promise.resolve();
  }

  if (scriptLoading) {
    return new Promise((resolve) => {
      const start = Date.now();
      const tick = () => {
        if (window.google?.translate?.TranslateElement) {
          initTranslateElement(includedLanguages);
          resolve();
          return;
        }
        if (Date.now() - start > 10000) {
          resolve();
          return;
        }
        window.setTimeout(tick, 50);
      };
      tick();
    });
  }

  scriptLoading = true;

  return new Promise((resolve) => {
    window.googleTranslateElementInit = () => {
      initTranslateElement(includedLanguages);
      resolve();
    };

    const existing = document.getElementById("google-translate-script");
    if (existing) return;

    const script = document.createElement("script");
    script.id = "google-translate-script";
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    script.onerror = () => resolve();
    document.body.appendChild(script);
  });
}

function initTranslateElement(includedLanguages: string): void {
  if (!window.google?.translate?.TranslateElement) return;
  if (document.getElementById("google_translate_element")?.childElementCount) {
    return;
  }

  new window.google.translate.TranslateElement(
    {
      pageLanguage: "en",
      includedLanguages,
      autoDisplay: false,
    },
    "google_translate_element"
  );

  // Keep the widget operable via JS only — never keyboard-focusable under aria-hidden.
  const host = document.getElementById("google_translate_element");
  host?.setAttribute("inert", "");
  host?.setAttribute("aria-hidden", "true");
  const combo = getCombo();
  if (combo) {
    combo.tabIndex = -1;
    combo.setAttribute("aria-hidden", "true");
  }
}
