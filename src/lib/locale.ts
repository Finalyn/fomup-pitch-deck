import { useSyncExternalStore } from "react";

// The deck exists in two editions: the original English one and a Japanese one.
// The choice lives outside React so the gate (rendered in the root shell) and
// the deck (rendered in the route) always agree without a provider around both.

export type Locale = "en" | "ja";

const KEY = "fomup.deck.locale.v1";
const listeners = new Set<() => void>();
let current: Locale | undefined;

// Order matters: a link sent as ?lang=ja must win over whatever the visitor
// picked last time, and a stored choice must win over the browser language.
function detect(): Locale {
  try {
    const param = new URLSearchParams(window.location.search).get("lang")?.toLowerCase();
    if (param === "ja" || param === "jp") return "ja";
    if (param === "en") return "en";
    const saved = window.localStorage.getItem(KEY);
    if (saved === "ja" || saved === "en") return saved;
  } catch {
    /* blocked storage: fall through to the browser language */
  }
  return window.navigator.language?.toLowerCase().startsWith("ja") ? "ja" : "en";
}

function getSnapshot(): Locale {
  if (!current) current = detect();
  return current;
}

// The static page is rendered once, in English. Hydration starts from the same
// answer and React switches right after, so the markup never mismatches.
function getServerSnapshot(): Locale {
  return "en";
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setLocale(next: Locale) {
  if (next === getSnapshot()) return;
  current = next;
  try {
    window.localStorage.setItem(KEY, next);
  } catch {
    /* nothing to do, the choice simply lasts for this visit */
  }
  // Keeps the address shareable: what is in the bar opens in the same language.
  try {
    const url = new URL(window.location.href);
    if (next === "ja") url.searchParams.set("lang", "ja");
    else url.searchParams.delete("lang");
    window.history.replaceState(window.history.state, "", url);
  } catch {
    /* an odd embedding context, the switch itself still works */
  }
  listeners.forEach((listener) => listener());
}

export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
