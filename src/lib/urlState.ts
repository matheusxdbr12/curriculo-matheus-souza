import { TAB_ORDER, type Lang, type TabId, type ThemeMode } from "../data/resumeData";

const STORAGE_MODE_KEY = "matheus_cv_mode_v2";
const STORAGE_LANG_KEY = "matheus_cv_lang_v2";

const VALID_MODES: readonly ThemeMode[] = ["hybrid", "mario", "zelda"];
const VALID_LANGS: readonly Lang[] = ["pt", "en"];

export interface InitialAppState {
  mode: ThemeMode;
  lang: Lang;
  tab: TabId;
}

/**
 * Resolve o estado inicial respeitando a prioridade:
 * 1. URL (?mode=...&lang=...#tab) para links direcionados a recrutadores
 * 2. localStorage (ultima preferencia do visitante)
 * 3. Padrao (hybrid, pt, start)
 */
export function resolveInitialState(): InitialAppState {
  if (typeof window === "undefined") {
    return { mode: "hybrid", lang: "pt", tab: "start" };
  }

  const params = new URLSearchParams(window.location.search);
  const rawMode = params.get("mode") as ThemeMode | null;
  const rawLang = params.get("lang") as Lang | null;
  const rawHash = window.location.hash.replace(/^#/, "") as TabId;

  let savedMode: ThemeMode | null = null;
  let savedLang: Lang | null = null;
  try {
    const sm = window.localStorage.getItem(STORAGE_MODE_KEY) as ThemeMode | null;
    const sl = window.localStorage.getItem(STORAGE_LANG_KEY) as Lang | null;
    if (sm && VALID_MODES.includes(sm)) savedMode = sm;
    if (sl && VALID_LANGS.includes(sl)) savedLang = sl;
  } catch {
    // ignore storage restrictions
  }

  const mode: ThemeMode =
    rawMode && VALID_MODES.includes(rawMode)
      ? rawMode
      : savedMode ?? "hybrid";

  const lang: Lang =
    rawLang && VALID_LANGS.includes(rawLang)
      ? rawLang
      : savedLang ?? "pt";

  const tab: TabId = TAB_ORDER.includes(rawHash) ? rawHash : "start";

  return { mode, lang, tab };
}

export function persistPreferences(mode: ThemeMode, lang: Lang): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_MODE_KEY, mode);
    window.localStorage.setItem(STORAGE_LANG_KEY, lang);
  } catch {
    // ignore
  }
}

export function syncUrlState(mode: ThemeMode, lang: Lang, tab: TabId): void {
  if (typeof window === "undefined") return;
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("mode", mode);
    url.searchParams.set("lang", lang);
    url.hash = tab;
    window.history.replaceState(null, "", url.toString());
  } catch {
    // ignore
  }
}

export function buildShareableUrl(mode: ThemeMode, lang: Lang, tab: TabId): string {
  if (typeof window === "undefined") {
    return `https://matheusxdbr12.github.io/curriculo-matheus-souza/?mode=${mode}&lang=${lang}#${tab}`;
  }
  const url = new URL(window.location.href);
  url.searchParams.set("mode", mode);
  url.searchParams.set("lang", lang);
  url.hash = tab;
  return url.toString();
}
