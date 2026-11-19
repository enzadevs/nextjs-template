export const locales = ["en", "ru"] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = "en"

export const localeLabels: Record<Locale, string> = {
  en: "English",
  ru: "Русский",
}

// `value is Locale` is a type guard: after `if (isLocale(x))`, TS knows x is "en" | "ru"
export function isLocale(value: string | undefined): value is Locale {
  return locales.some((l) => l === value)
}
