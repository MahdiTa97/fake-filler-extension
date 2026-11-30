/* eslint-disable no-use-before-define */
import { Locale, setLocale } from "src/common/i18n";
import { useEffect, useState } from "react";

export type ThemePreference = "system" | "dark" | "light";
export type LanguagePreference = "system" | "en" | "fa";

export interface UiPreferences {
  theme: ThemePreference;
  language: LanguagePreference;
}

const STORAGE_KEY = "uiPreferences";

const defaults: UiPreferences = {
  theme: "system",
  language: "system",
};

let preferences: UiPreferences = defaults;
let systemThemeListener: ((event: MediaQueryListEvent) => void) | null = null;
const preferenceListeners = new Set<() => void>();

export function onUiPreferencesChange(listener: () => void): () => void {
  preferenceListeners.add(listener);
  return () => {
    preferenceListeners.delete(listener);
  };
}

export function useResolvedTheme(): "dark" | "light" {
  const current = useUiPreferences();
  return resolveTheme(current.theme);
}

export function useUiPreferences(): UiPreferences {
  const [current, setCurrent] = useState<UiPreferences>(preferences);

  useEffect(() => onUiPreferencesChange(() => setCurrent(getUiPreferences())), []);

  return current;
}

export function getUiPreferences(): UiPreferences {
  return preferences;
}

export function resolveTheme(theme: ThemePreference): "dark" | "light" {
  if (theme === "dark" || theme === "light") {
    return theme;
  }

  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  return "dark";
}

export function applyTheme(theme: ThemePreference): void {
  if (typeof document === "undefined") {
    return;
  }

  const resolved = resolveTheme(theme);
  document.documentElement.setAttribute("data-theme", resolved);
  (document.documentElement.style as any).colorScheme = resolved;

  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) {
    themeColor.setAttribute("content", resolved === "light" ? "#f5f7fa" : "#0f172a");
  }
}

export function resolveLanguage(language: LanguagePreference): Locale {
  if (language === "en" || language === "fa") {
    return language;
  }

  const browserLanguage =
    typeof chrome !== "undefined" && chrome.i18n ? chrome.i18n.getUILanguage() : navigator.language;

  return browserLanguage && browserLanguage.toLowerCase().startsWith("fa") ? "fa" : "en";
}

function watchSystemTheme(theme: ThemePreference): void {
  if (typeof window === "undefined" || !window.matchMedia) {
    return;
  }

  const query = window.matchMedia("(prefers-color-scheme: light)");

  if (systemThemeListener) {
    if (query.removeEventListener) {
      query.removeEventListener("change", systemThemeListener);
    } else if (query.removeListener) {
      query.removeListener(systemThemeListener);
    }
    systemThemeListener = null;
  }

  if (theme !== "system") {
    return;
  }

  systemThemeListener = () => applyTheme("system");
  if (query.addEventListener) {
    query.addEventListener("change", systemThemeListener);
  } else if (query.addListener) {
    query.addListener(systemThemeListener);
  }
}

export function applyUiPreferences(next: UiPreferences): void {
  preferences = next;
  applyTheme(next.theme);
  watchSystemTheme(next.theme);
  setLocale(resolveLanguage(next.language));
  preferenceListeners.forEach((listener) => listener());
}

export function loadUiPreferences(): Promise<UiPreferences> {
  return new Promise((resolve) => {
    chrome.storage.local.get(STORAGE_KEY, (result) => {
      const stored = (result && result[STORAGE_KEY]) || {};
      const merged: UiPreferences = {
        theme: stored.theme === "light" || stored.theme === "dark" ? stored.theme : defaults.theme,
        language: stored.language === "en" || stored.language === "fa" ? stored.language : defaults.language,
      };

      applyUiPreferences(merged);
      resolve(merged);
    });
  });
}

export function saveUiPreferences(next: Partial<UiPreferences>): Promise<UiPreferences> {
  const merged: UiPreferences = { ...preferences, ...next };

  return new Promise((resolve) => {
    chrome.storage.local.set({ [STORAGE_KEY]: merged }, () => {
      applyUiPreferences(merged);
      resolve(merged);
    });
  });
}
