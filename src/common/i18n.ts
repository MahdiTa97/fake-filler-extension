/* eslint-disable no-use-before-define */
import en from "src/locales/en";
import fa from "src/locales/fa";

export type Locale = "en" | "fa";
export type MessageKey = keyof typeof en;
export type MessageParams = Record<string, string | number>;

const dictionaries: Record<Locale, Record<MessageKey, string>> = { en, fa };

let activeLocale: Locale = "en";
const listeners = new Set<() => void>();

export function getLocale(): Locale {
  return activeLocale;
}

export function setLocale(locale: Locale): void {
  if (locale === activeLocale) {
    applyDocumentLocale();
    return;
  }

  activeLocale = locale;
  applyDocumentLocale();
  listeners.forEach((listener) => listener());
}

export function onLocaleChange(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function applyDocumentLocale(): void {
  if (typeof document === "undefined") {
    return;
  }

  document.documentElement.lang = activeLocale;
  document.documentElement.dir = activeLocale === "fa" ? "rtl" : "ltr";
}

export function t(key: MessageKey, params?: MessageParams): string {
  const dictionary = dictionaries[activeLocale] || dictionaries.en;
  let message = dictionary[key] || dictionaries.en[key] || key;

  if (params) {
    Object.keys(params).forEach((name) => {
      message = message.split(`{${name}}`).join(String(params[name]));
    });
  }

  return message;
}

export function formatNumber(value: number, options?: Intl.NumberFormatOptions): string {
  try {
    return new Intl.NumberFormat(activeLocale === "fa" ? "fa-IR" : "en-US", options).format(value);
  } catch (error) {
    return String(value);
  }
}

export function formatDate(value: Date | string, options?: Intl.DateTimeFormatOptions): string {
  let date: Date;

  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const parts = value.split("-").map((part) => parseInt(part, 10));
    date = new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0);
  } else {
    date = typeof value === "string" ? new Date(value) : value;
  }

  try {
    const locale = activeLocale === "fa" ? "fa-IR" : "en-US";
    const formatOptions: any = activeLocale === "fa" ? { calendar: "persian", ...options } : { ...options };
    return new Intl.DateTimeFormat(locale, formatOptions).format(date);
  } catch (error) {
    return date.toISOString().slice(0, 10);
  }
}

export function formatWeekday(value: Date | string): string {
  return formatDate(value, { weekday: "long" });
}
