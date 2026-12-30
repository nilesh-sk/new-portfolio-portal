export type LanguageCode = "en" | "de" | "es" | "fr" | "ja";

export type LanguageOption = {
  code: LanguageCode;
  /** Short label shown in the header trigger */
  short: string;
  label: string;
  /** Unicode regional-indicator flag */
  flag: string;
};

export const LANGUAGES: readonly LanguageOption[] = [
  { code: "en", short: "EN", label: "English", flag: "🇺🇸" },
  { code: "de", short: "DE", label: "German", flag: "🇩🇪" },
  { code: "es", short: "ES", label: "Spanish", flag: "🇪🇸" },
  { code: "fr", short: "FR", label: "French", flag: "🇫🇷" },
  { code: "ja", short: "JA", label: "Japanese", flag: "🇯🇵" },
] as const;

export const DEFAULT_LANGUAGE: LanguageCode = "en";
export const LANGUAGE_STORAGE_KEY = "mp-lang";

export function isLanguageCode(value: string | null | undefined): value is LanguageCode {
  return LANGUAGES.some((l) => l.code === value);
}

export function getLanguage(code: LanguageCode): LanguageOption {
  return LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];
}
