import { useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { FiArrowLeft, FiFilm } from "react-icons/fi";
import { routes } from "../../../../app/routeMap";
import {
  Button,
  FadeIn,
  LoadErrorState,
  Spinner,
} from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { MAX_SUBPROFILES } from "../../../subprofiles/mySubprofiles.data";
import { NewSideModal } from "../../../subprofiles/NewSideModal";
import { CINEMA_SUBMISSION_PERSONA_KINDS } from "../../api/cinema.types";
import styles from "./LiveSubmitPersonaGate.module.css";

/** What stands in for the wizard: the personas read in flight, the read
 * failed, or the member owns no film or video persona. */
export type LiveSubmitPersonaGateStatus = "loading" | "error" | "none";

interface LiveSubmitPersonaGateProps {
  status: LiveSubmitPersonaGateStatus;
  isAtPersonaCap: boolean;
  isRetrying: boolean;
  onRetry: () => void;
  /** A persona was created here; the wizard opens with it credited. */
  onCreated: (personaId: string) => void;
}

/**
 * In place of the submit wizard until the member owns a film or video persona,
 * since every film is credited to one. While the personas load it holds a
 * quiet spinner, so the wizard never shows first; a failed read names the
 * cause with a retry. "Create a persona" opens the create wizard limited to
 * the film and video crafts and stays on this page. With every persona slot
 * taken, a create would be refused, so the button leads to their personas.
 */
export function LiveSubmitPersonaGate({
  status,
  isAtPersonaCap,
  isRetrying,
  onRetry,
  onCreated,
}: LiveSubmitPersonaGateProps) {
  const { t } = useTranslation();
  return (
    <FadeIn key={status} className={styles.frame}>
      {status === "loading" && (
        <div className={styles.loading} role="status">
          <Spinner className={styles.spinner} />
          <span>{t("cinema:live.submit.personaGate.loading")}</span>
        </div>
      )}
      {status === "error" && (
        <LoadErrorState
          headingLevel={2}
          className={styles.panel}
          title={t("cinema:live.submit.personaGate.errorTitle")}
          description={t("cinema:live.submit.personaGate.errorBody")}
          onRetry={onRetry}
          isRetrying={isRetrying}
        />
      )}
      {status === "none" && (
        <PersonaGatePanel
          isAtPersonaCap={isAtPersonaCap}
          onCreated={onCreated}
        />
      )}
    </FadeIn>
  );
}

/** The heading, the crafts a film can credit, and the way to a persona. */
function PersonaGatePanel({
  isAtPersonaCap,
  onCreated,
}: Pick<LiveSubmitPersonaGateProps, "isAtPersonaCap" | "onCreated">) {
  const { t } = useTranslation();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  // Held until the create wizard has finished closing, so the gate gives way
  // to the form after the dialog's exit instead of cutting it short.
  const createdPersonaIdRef = useRef<string | null>(null);
  const handOverCreatedPersona = () => {
    const createdPersonaId = createdPersonaIdRef.current;
    if (createdPersonaId === null) return;
    createdPersonaIdRef.current = null;
    onCreated(createdPersonaId);
  };

  return (
    <section
      className={styles.panel}
      aria-labelledby="live-submit-persona-gate"
    >
      <span className={styles.icon} aria-hidden="true">
        <FiFilm />
      </span>
      <h2 id="live-submit-persona-gate" className={styles.heading}>
        {t("cinema:live.submit.personaGate.heading")}
      </h2>
      <p className={styles.body}>
        {isAtPersonaCap
          ? t("cinema:live.submit.personaGate.atCapBody", {
              max: MAX_SUBPROFILES,
            })
          : t("cinema:live.submit.personaGate.body")}
      </p>
      <div className={styles.actions}>
        {isAtPersonaCap ? (
          <Button to={routes.subprofilesDashboard}>
            {t("cinema:live.submit.personaGate.dashboardCta")}
          </Button>
        ) : (
          <Button onClick={() => setIsCreateOpen(true)}>
            {t("cinema:live.submit.personaGate.createCta")}
          </Button>
        )}
        <Button variant="ghost" to={routes.cinema}>
          <FiArrowLeft aria-hidden />{" "}
          {t("cinema:live.submit.personaGate.backCta")}
        </Button>
      </div>
      <AnimatePresence onExitComplete={handOverCreatedPersona}>
        {isCreateOpen && (
          <NewSideModal
            key="cinema-create-persona"
            allowedKinds={CINEMA_SUBMISSION_PERSONA_KINDS}
            craftStepSub={t("cinema:live.submit.personaGate.modalSub")}
            onClose={() => setIsCreateOpen(false)}
            onCreated={(personaId) => {
              createdPersonaIdRef.current = personaId;
            }}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
