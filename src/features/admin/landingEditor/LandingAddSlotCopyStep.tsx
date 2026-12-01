import { useState, type FormEvent } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Avatar, Button, Collapse } from "../../../shared/components/ui";
import { useToast } from "../../../shared/components/feedback/useToast";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import {
  initialsFromName,
  leadingInitials,
} from "../../../shared/lib/initials";
import { AdminLandingCopyFields } from "../AdminLandingCopyFields";
import {
  buildLandingCopy,
  emptyLandingCopyValue,
  isLandingCopyValid,
  isPersonSection,
  type LandingCopyFieldsValue,
} from "../adminLandingCopyFields.utils";
import { resolveLandingErrorText } from "../api/landingErrors";
import type {
  AdminEligibleEntityDTO,
  LandingSection,
} from "../api/landingFeatures.api";
import { useCreateLandingFeature } from "../api/useLandingFeatures";
import styles from "./LandingAddSlotPopover.module.css";

export interface LandingAddSlotCopyStepProps {
  section: LandingSection;
  option: AdminEligibleEntityDTO;
  /** Id for the step heading, which names the popover. */
  headingId: string;
  onBack: () => void;
  onAdded: (featureId: string) => void;
}

/**
 * The copy step of the add popover: the copy the homepage needs for the
 * picked entity, checked before the request (`isLandingCopyValid`). A
 * refusal names its reason under the fields; success toasts and hands the
 * new slot's id back.
 */
export function LandingAddSlotCopyStep({
  section,
  option,
  headingId,
  onBack,
  onAdded,
}: LandingAddSlotCopyStepProps) {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const createFeature = useCreateLandingFeature();
  const [copyValue, setCopyValue] = useState<LandingCopyFieldsValue>(
    emptyLandingCopyValue,
  );
  // The text stays while the note folds away, so the box never empties.
  const [errorText, setErrorText] = useState("");
  const [isErrorShown, setIsErrorShown] = useState(false);
  const isCopyValid = isLandingCopyValid(section, copyValue);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isCopyValid) return;
    setIsErrorShown(false);
    try {
      const created = await createFeature.mutateAsync({
        section,
        targetId: option.targetId,
        copy: buildLandingCopy(section, copyValue),
      });
      showToast(t("admin:landing.picker.addedToast"), "success");
      onAdded(created.id);
    } catch (error) {
      setErrorText(resolveLandingErrorText(error, t));
      setIsErrorShown(true);
    }
  }

  return (
    <form className={styles.copyStep} onSubmit={(event) => void submit(event)}>
      <div className={styles.copyHead}>
        <Avatar
          initials={
            isPersonSection(section)
              ? initialsFromName(option.name)
              : leadingInitials(option.name)
          }
          src={option.avatarUrl ?? undefined}
          size={36}
        />
        <p id={headingId} className={styles.copyHeading}>
          {t("admin:landing.add.copyHeading", { name: option.name })}
        </p>
      </div>
      <AdminLandingCopyFields
        section={section}
        value={copyValue}
        onChange={(patch) =>
          setCopyValue((current) => ({ ...current, ...patch }))
        }
      />
      <Collapse isOpen={isErrorShown}>
        <p role="alert" className={styles.error}>
          {errorText}
        </p>
      </Collapse>
      <div className={styles.actions}>
        <Button type="button" variant="ghost" size="sm" onClick={onBack}>
          <FiArrowLeft aria-hidden />
          {t("admin:landing.add.backCta")}
        </Button>
        <Button
          type="submit"
          variant="primary"
          size="sm"
          disabled={!isCopyValid || createFeature.isPending}
        >
          {t("admin:landing.picker.submitCta")}
        </Button>
      </div>
    </form>
  );
}
