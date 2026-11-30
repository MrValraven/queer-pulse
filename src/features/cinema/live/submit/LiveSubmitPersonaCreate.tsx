import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { FiUserPlus } from "react-icons/fi";
import { routes } from "../../../../app/routeMap";
import { Button, Collapse } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { useSubprofiles } from "../../../subprofiles/api/useSubprofiles";
import { MAX_SUBPROFILES } from "../../../subprofiles/mySubprofiles.data";
import { NewSideModal } from "../../../subprofiles/NewSideModal";
import {
  CINEMA_SUBMISSION_PERSONA_KINDS,
  isCinemaSubmissionPersonaKind,
} from "../../api/cinema.types";
import styles from "./LiveSubmitPersonaCreate.module.css";

/**
 * Under the persona picker, for a member with no film or video persona yet:
 * "Create a persona" opens the create wizard limited to the film and video
 * crafts, the way Studio does for artist personas. The wizard stays on this
 * page (the form keeps its answers) and the new persona is credited right
 * away. With every persona slot taken, a create would be refused, so the
 * prompt sends them to their personas to make room instead.
 */
export function LiveSubmitPersonaCreate({
  onCreated,
}: {
  onCreated: (personaId: string) => void;
}) {
  const { t } = useTranslation();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const personas = useSubprofiles();
  const ownedPersonas = personas.data ?? [];
  const hasFilmPersona = ownedPersonas.some((persona) =>
    isCinemaSubmissionPersonaKind(persona.kind),
  );
  const isAtPersonaCap = ownedPersonas.length >= MAX_SUBPROFILES;
  const isPromptShown = personas.isSuccess && !hasFilmPersona;

  return (
    <>
      <Collapse isOpen={isPromptShown}>
        <div className={styles.prompt}>
          <span className={styles.icon} aria-hidden="true">
            <FiUserPlus />
          </span>
          <p className={styles.text}>
            {isAtPersonaCap
              ? t("cinema:live.submit.field.persona.create.atCapBody", {
                  max: MAX_SUBPROFILES,
                })
              : t("cinema:live.submit.field.persona.create.body")}
          </p>
          {isAtPersonaCap ? (
            <Button variant="ghost" size="sm" to={routes.subprofilesDashboard}>
              {t("cinema:live.submit.field.persona.create.dashboardCta")}
            </Button>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsCreateOpen(true)}
            >
              {t("cinema:live.submit.field.persona.create.cta")}
            </Button>
          )}
        </div>
      </Collapse>
      <AnimatePresence>
        {isCreateOpen && (
          <NewSideModal
            key="cinema-create-persona"
            allowedKinds={CINEMA_SUBMISSION_PERSONA_KINDS}
            craftStepSub={t("cinema:live.submit.field.persona.create.modalSub")}
            onClose={() => setIsCreateOpen(false)}
            onCreated={onCreated}
          />
        )}
      </AnimatePresence>
    </>
  );
}
