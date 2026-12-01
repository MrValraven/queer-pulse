import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  catalogs,
  enNamespaceLoaders,
  isLazyNamespace,
  loadNamespace,
} from "../../shared/i18n/catalogs";
import { parseKey, resolveEntry } from "../../shared/i18n/translate";
import {
  STORAGE_KEY,
  detectLanguage,
  intlLocale,
} from "../../shared/i18n/locale";
import { safeStorage } from "../../shared/storage/safeStorage";
import { writePushLang } from "../../pushLang";
import {
  LANGUAGES,
  type Catalog,
  type Language,
  type Namespace,
  type TFunction,
  type TranslateOptions,
} from "../../shared/i18n/types";
import { logWarn } from "../../shared/observability/logger";
import { I18nContext, type TranslateInFunction } from "./i18nContext";

const EMPTY_LOADED_NAMESPACES: Partial<Record<Namespace, Catalog>> = {};

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(detectLanguage);

  // Non-shell namespaces load lazily for BOTH languages now (EN mirrors PT;
  // see catalogs/index.ts). The resolved catalogs live here, per language, so
  // resolving one bumps a real dependency of `t` and re-renders consumers with
  // the now-available strings.
  const [loadedNamespaces, setLoadedNamespaces] = useState<
    Record<Language, Partial<Record<Namespace, Catalog>>>
  >({ en: EMPTY_LOADED_NAMESPACES, pt: EMPTY_LOADED_NAMESPACES });

  // Namespaces whose chunk failed to load, per language. A pending non-EN
  // namespace renders blank rather than borrowing English (that mixed a PT
  // header with an EN homepage body); only once its chunk has actually failed
  // does `t` fall back to EN, so a dead chunk never leaves the page empty.
  const [failedNamespaces, setFailedNamespaces] = useState<
    Record<Language, Partial<Record<Namespace, true>>>
  >({ en: {}, pt: {} });

  // Namespaces requested during render but not yet fetched, keyed by language.
  // `t` runs mid-render (in consumers), so it only queues work here and
  // schedules `drainPendingNamespaces` on a microtask, which runs once the
  // current render work has yielded. The drain cannot wait for this provider's
  // own commit: a lazily mounted route renders its consumers without the
  // provider ever re-rendering, so a commit-bound drain left their namespace
  // queued forever (blank PT headings on a cold load). `requestedNamespaces`
  // dedupes so a given language/namespace pair is fetched at most once
  // regardless of re-renders.
  const pendingNamespaces = useRef<Record<Language, Set<Namespace>>>({
    en: new Set(),
    pt: new Set(),
  });
  const requestedNamespaces = useRef<Record<Language, Set<Namespace>>>({
    en: new Set(),
    pt: new Set(),
  });
  const isDrainScheduled = useRef(false);

  // True once the provider has unmounted. A catalog chunk can still resolve
  // after that, and React's setState reads `window.event` to pick an update
  // lane, so a late resolution after a test file's jsdom window is torn down
  // threw "window is not defined". Late resolutions skip their state update.
  // Reset on mount so StrictMode's simulated unmount and remount keeps it false.
  const isUnmounted = useRef(false);
  useEffect(() => {
    isUnmounted.current = false;
    return () => {
      isUnmounted.current = true;
    };
  }, []);

  // Fetch every queued namespace; each resolution records the catalog, which
  // re-renders consumers with the now-available strings. Reads only refs and
  // state setters, so its identity is stable.
  const drainPendingNamespaces = useCallback(() => {
    isDrainScheduled.current = false;
    for (const namespaceLanguage of LANGUAGES) {
      const queue = pendingNamespaces.current[namespaceLanguage];
      if (queue.size === 0) continue;
      const toLoad = [...queue];
      queue.clear();
      for (const namespace of toLoad) {
        loadNamespace(namespaceLanguage, namespace)
          .then((catalog) => {
            if (isUnmounted.current) return;
            setLoadedNamespaces((previous) =>
              previous[namespaceLanguage][namespace] === catalog
                ? previous
                : {
                    ...previous,
                    [namespaceLanguage]: {
                      ...previous[namespaceLanguage],
                      [namespace]: catalog,
                    },
                  },
            );
          })
          .catch((error) => {
            requestedNamespaces.current[namespaceLanguage].delete(namespace);
            if (!isUnmounted.current) {
              setFailedNamespaces((previous) =>
                previous[namespaceLanguage][namespace]
                  ? previous
                  : {
                      ...previous,
                      [namespaceLanguage]: {
                        ...previous[namespaceLanguage],
                        [namespace]: true,
                      },
                    },
              );
            }
            logWarn("i18n: failed to load namespace", {
              namespace,
              language: namespaceLanguage,
              error,
            });
          });
      }
    }
  }, []);

  useEffect(() => {
    safeStorage.set(STORAGE_KEY, language);
    document.documentElement.lang = language;
    // Mirror the active language into IndexedDB for the service worker's push
    // handler (see pushLang.ts). It runs on boot (initial state) and every
    // switch, same as the localStorage write above. Best-effort/fire-and-
    // forget: a failure here must never block rendering or the language
    // switch it's piggybacking on.
    void writePushLang(language);
  }, [language]);

  const setLanguage = useCallback(
    (next: Language) => setLanguageState(next),
    [],
  );

  /**
   * Resolve the currently-loaded catalog for `language`/`namespace`: the real
   * one if it's a shell namespace or has already loaded, `undefined` if it's
   * lazy and still pending. Queues a fetch for a still-pending namespace
   * (deduped) so the caller never has to remember to.
   */
  const catalogForQueueing = useCallback(
    (
      namespaceLanguage: Language,
      namespace: Namespace,
    ): Catalog | undefined => {
      if (!isLazyNamespace(namespaceLanguage, namespace)) {
        return catalogs[namespaceLanguage][namespace];
      }
      const loaded = loadedNamespaces[namespaceLanguage][namespace];
      if (loaded !== undefined) return loaded;
      if (!requestedNamespaces.current[namespaceLanguage].has(namespace)) {
        requestedNamespaces.current[namespaceLanguage].add(namespace);
        pendingNamespaces.current[namespaceLanguage].add(namespace);
        if (!isDrainScheduled.current) {
          isDrainScheduled.current = true;
          queueMicrotask(drainPendingNamespaces);
        }
      }
      return undefined;
    },
    [loadedNamespaces, drainPendingNamespaces],
  );

  const t = useCallback<TFunction>(
    (key: string, options?: TranslateOptions) => {
      const { namespace, path } = parseKey(key);
      const ns = namespace as Namespace;

      // Resolve against the active language first, queueing its chunk if it
      // hasn't arrived yet.
      const activeCatalog = catalogForQueueing(language, ns);
      const active = resolveEntry(
        activeCatalog,
        path,
        intlLocale(language),
        options,
      );
      if (active !== undefined) return active;

      // One language at a time: while the active language's chunk is still in
      // flight, render nothing for this key. That covers the English stand-in a
      // non-EN language would show and the raw key EN would show. The chunk's arrival
      // re-renders consumers with the real string. A failed chunk is no longer
      // pending and falls through below. For EN only a lazy namespace can be
      // pending; a key with no catalog at all (free text containing a colon)
      // is a genuine miss and still takes the raw-key path.
      const isActivePending =
        activeCatalog === undefined &&
        failedNamespaces[language][ns] !== true &&
        (language !== "en" || isLazyNamespace("en", ns));
      if (isActivePending) return "";

      // EN is the universal fallback. Queue it too; this is the fix that
      // makes lazy EN safe: a PT (or any non-EN) miss now kicks off BOTH the
      // active namespace's fetch AND its EN fallback's fetch in the same
      // pass, instead of assuming EN is already synchronously bundled.
      const enCatalog =
        language === "en" ? activeCatalog : catalogForQueueing("en", ns);
      const fallback = resolveEntry(enCatalog, path, "en", options);
      if (fallback !== undefined) return fallback;

      logWarn("i18n: missing translation key", { key, language });
      return key;
    },
    [language, catalogForQueueing, failedNamespaces],
  );

  // A key in a named language (a PT glossary card on an EN site). It reuses
  // the same on-demand queue, so that language's namespace loads only when a
  // caller actually asks for it; no EN stand-in, the caller falls back.
  const translateIn = useCallback<TranslateInFunction>(
    (targetLanguage, key, options) => {
      const { namespace, path } = parseKey(key);
      const catalog = catalogForQueueing(
        targetLanguage,
        namespace as Namespace,
      );
      return resolveEntry(catalog, path, intlLocale(targetLanguage), options);
    },
    [catalogForQueueing],
  );

  // Background-prefetch every lazy EN namespace once, after first paint. EN is
  // the fallback for every key in every language, so warming it in idle time
  // (it waits for idle time so initial render stays fast, which keeps it
  // out of the entry chunk) means the common case is that EN is already resident by the time a
  // route actually needs it, closing the one-render raw-key-flash window the
  // `t()` queue-on-demand path alone would otherwise leave on a very first,
  // very fast navigation. `requestIdleCallback` isn't in Safari; the
  // `setTimeout` fallback still runs after the current paint.
  useEffect(() => {
    // Returns a function that cancels the scheduled callback, so an unmount
    // before idle time leaves no warmup behind.
    const scheduleIdle: (callback: () => void) => () => void =
      typeof window.requestIdleCallback === "function"
        ? (callback) => {
            const handle = window.requestIdleCallback(callback);
            return () => window.cancelIdleCallback(handle);
          }
        : (callback) => {
            const handle = window.setTimeout(callback, 1);
            return () => window.clearTimeout(handle);
          };

    const cancelWarmup = scheduleIdle(() => {
      for (const namespace of Object.keys(enNamespaceLoaders) as Namespace[]) {
        if (
          // Frozen changelog history (~320 KiB): only the Changelog page reads
          // it, so it loads there on demand and stays out of the idle warmup.
          namespace === "changelogArchive" ||
          loadedNamespaces.en[namespace] !== undefined ||
          requestedNamespaces.current.en.has(namespace)
        ) {
          continue;
        }
        requestedNamespaces.current.en.add(namespace);
        loadNamespace("en", namespace)
          .then((catalog) => {
            if (isUnmounted.current) return;
            setLoadedNamespaces((previous) =>
              previous.en[namespace] === catalog
                ? previous
                : { ...previous, en: { ...previous.en, [namespace]: catalog } },
            );
          })
          .catch((error) => {
            requestedNamespaces.current.en.delete(namespace);
            logWarn("i18n: failed to prefetch EN namespace", {
              namespace,
              error,
            });
          });
      }
    });
    return cancelWarmup;
    // Runs once per mount as a background warmup. The idle callback reads
    // `loadedNamespaces`/`requestedNamespaces` for their current values, so
    // neither is listed as a dependency.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo(
    () => ({ language, setLanguage, t, translateIn }),
    [language, setLanguage, t, translateIn],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
