"use client";

import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";

export type ThemePref = "system" | "light" | "dark";

export const LIGHT_ONLY_PRODUCT_RE = /^\/(?:(?:en|fr|ar)\/)?products\/[^/]+/;

export function isLightOnlyProductPath(pathname: string): boolean {
  return LIGHT_ONLY_PRODUCT_RE.test(pathname);
}

const STORAGE_KEY = "estinad_theme";
const listeners = new Set<() => void>();

function readPref(): ThemePref {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === "light" || raw === "dark" || raw === "system") return raw;
  } catch {
    // Ignore storage read errors in restricted environments.
  }
  return "system";
}

function applyTheme(pref: ThemePref, pathname?: string) {
  const path = pathname ?? (typeof window !== "undefined" ? window.location.pathname : "");
  const forceLight = isLightOnlyProductPath(path);
  const dark =
    !forceLight &&
    (pref === "dark" ||
      (pref === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches));
  const root = document.documentElement;
  root.dataset.themePref = pref;
  root.dataset.theme = dark ? "dark" : "light";
}

function setThemePref(pref: ThemePref) {
  try {
    window.localStorage.setItem(STORAGE_KEY, pref);
  } catch {
    // Ignore storage write errors in restricted environments.
  }
  applyTheme(pref);
  listeners.forEach((cb) => cb());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const onMediaChange = () => {
    if (readPref() === "system") {
      applyTheme("system");
      cb();
    }
  };
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      applyTheme(readPref());
      cb();
    }
  };
  mq.addEventListener("change", onMediaChange);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    mq.removeEventListener("change", onMediaChange);
    window.removeEventListener("storage", onStorage);
  };
}

const getSnapshot = (): ThemePref => readPref();
const getServerSnapshot = (): ThemePref | null => null;

function SystemIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <rect x="2" y="2.75" width="12" height="8.5" rx="1.25" />
      <path d="M5.5 13.25h5M8 11.25v2" strokeLinecap="round" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <circle cx="8" cy="8" r="2.75" />
      <path d="M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5M3.58 3.58l1.06 1.06M11.36 11.36l1.06 1.06M12.42 3.58l-1.06 1.06M4.64 11.36l-1.06 1.06" strokeLinecap="round" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M13.25 9.85A5.5 5.5 0 0 1 6.15 2.75a5.5 5.5 0 1 0 7.1 7.1Z" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Vercel-style 3-way segmented theme selector (System · Light · Dark).
 * Defaults to "system" and persists choice across pages via localStorage.
 */
export function ThemeSwitch({
  labels,
}: {
  labels: { label: string; system: string; light: string; dark: string };
}) {
  const pathname = usePathname() ?? "";
  const pref = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const lightOnly = isLightOnlyProductPath(pathname);

  useEffect(() => {
    applyTheme(pref ?? readPref(), pathname);
  }, [pathname, pref]);

  // Product app pages stay strictly Light to match their real Light captures.
  if (lightOnly) return null;

  const options: Array<{ value: ThemePref; label: string; icon: React.ReactNode }> = [
    { value: "system", label: labels.system, icon: <SystemIcon /> },
    { value: "light", label: labels.light, icon: <SunIcon /> },
    { value: "dark", label: labels.dark, icon: <MoonIcon /> },
  ];

  return (
    <div
      role="radiogroup"
      aria-label={labels.label}
      className="inline-flex items-center rounded-full border border-line bg-canvas/80 p-0.5"
    >
      {options.map((opt) => {
        const checked = pref === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={opt.label}
            title={opt.label}
            onClick={() => setThemePref(opt.value)}
            className="inline-flex size-8 items-center justify-center rounded-full text-ink-3 transition-colors hover:text-ink aria-[checked=true]:bg-card aria-[checked=true]:text-ink aria-[checked=true]:shadow-xs"
          >
            {opt.icon}
          </button>
        );
      })}
    </div>
  );
}
