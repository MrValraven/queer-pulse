import { lazy, Suspense, useEffect } from "react";
import { useConsent } from "../../../app/providers/useConsent";
import { useTranslation } from "../../i18n/useTranslation";
import { ErrorBoundary } from "../feedback/ErrorBoundary";
import { useToast } from "../feedback/useToast";

// The preference center (and the storage inventory it discloses) is only needed
// once someone opens it, so it stays out of the entry chunk. A failed chunk
// fetch is first handled by the `vite:preloadError` reload listener in
// `main.tsx`. That listener calls preventDefault, so the import then resolves
// to `undefined`; the guard below turns that into a thrown error the local
// boundary catches, instead of a TypeError that reaches the app-level crash
// screen.
const ConsentPreferences = lazy(() =>
  import("./ConsentPreferences").then((module) => {
    if (!module?.ConsentPreferences) {
      throw new Error("The consent preferences chunk failed to load");
    }
    return { default: module.ConsentPreferences };
  }),
);

interface ConsentPreferencesLoadFailureProps {
  onClose: () => void;
}

/** Fallback for a preference center that could not load: closes the panel and
 *  tells the member why nothing opened, so the Preferences button never feels
 *  dead. Renders nothing itself. */
function ConsentPreferencesLoadFailure({
  onClose,
}: ConsentPreferencesLoadFailureProps) {
  const { t } = useTranslation();
  const { showToast } = useToast();

  useEffect(() => {
    showToast(t("shared:consent.preferences.loadError"), "error");
    onClose();
    // Runs once per failure: the boundary unmounts this fallback as soon as
    // the panel is closed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}

/**
 * Mounts the preference-center modal. Lives here (rendered in App.tsx next to
 * ConsentBanner, inside I18nProvider) rather than inside ConsentProvider
 * itself, because ConsentProvider sits above I18nProvider in the provider
 * tree — a modal rendered directly from there couldn't call useTranslation().
 */
export function ConsentPreferencesGate() {
  const { prefsOpen, consent, setConsent, closePreferences } = useConsent();
  if (!prefsOpen) return null;

  return (
    <ErrorBoundary
      level="route"
      fallback={() => (
        <ConsentPreferencesLoadFailure onClose={closePreferences} />
      )}
    >
      <Suspense fallback={null}>
        <ConsentPreferences
          consent={consent}
          onSave={(next) => {
            setConsent(next, "preference_center");
            closePreferences();
          }}
          onClose={closePreferences}
        />
      </Suspense>
    </ErrorBoundary>
  );
}
