import { useEffect, useId, useRef, useState } from "react";
import { FiLink, FiX } from "react-icons/fi";
import { Button, Collapse, Modal } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_CREDIT_ROLES,
  CINEMA_LIMITS,
  type AdminCinemaCredit,
  type AdminCinemaTitle,
  type CinemaCreditBody,
  type CinemaCreditRole,
  type CinemaPersonaRef,
} from "../../../cinema/api/cinema.types";
import {
  CINEMA_CREDIT_ROLE_LABEL_KEY,
  cinemaFailureLine,
} from "../cinemaAdmin.model";
import { CinemaAdminPersonaPicker } from "../CinemaAdminPersonaPicker";
import {
  useAddCinemaAdminCredit,
  useUpdateCinemaAdminCredit,
} from "../hooks/useCinemaAdminCreditMutations";
import css from "./CinemaAdminFilmParts.module.css";

/** The fields that changed on an existing credit; a new persona id (or null
 *  to unlink) is sent only when the link moved. */
function creditPatchOf(
  credit: AdminCinemaCredit,
  body: CinemaCreditBody,
): Partial<CinemaCreditBody> {
  const patch: Partial<CinemaCreditBody> = {};
  if (body.role !== credit.role) patch.role = body.role;
  if (body.displayName !== credit.displayName)
    patch.displayName = body.displayName;
  if ((body.personaId ?? null) !== (credit.persona?.id ?? null))
    patch.personaId = body.personaId ?? null;
  return patch;
}

/** Add a credit (credit null) or edit one: role, the name shown on the film,
 *  and an optional persona link whose owners hear about it. */
export function CinemaAdminCreditDialog({
  title,
  credit,
  onClose,
}: {
  title: AdminCinemaTitle;
  credit: AdminCinemaCredit | null;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const roleId = useId();
  const add = useAddCinemaAdminCredit(title.id);
  const update = useUpdateCinemaAdminCredit(title.id);
  const [role, setRole] = useState<CinemaCreditRole>(
    credit?.role ?? "director",
  );
  const [displayName, setDisplayName] = useState(credit?.displayName ?? "");
  const [persona, setPersona] = useState<CinemaPersonaRef | null>(
    credit?.persona ?? null,
  );
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [isNameMissing, setIsNameMissing] = useState(false);
  const [saveError, setSaveError] = useState<unknown>(null);
  const isSaving = add.isPending || update.isPending;
  const { formRef, focusFirstInvalid } = useFirstInvalidFocus();
  // Owners hear about a link only when it is new on this save.
  const isPersonaNewlyLinked =
    persona !== null && persona.id !== (credit?.persona?.id ?? null);

  function link(picked: CinemaPersonaRef) {
    setPersona(picked);
    if (displayName.trim() === "") setDisplayName(picked.name);
    setIsPickerOpen(false);
  }

  function save() {
    if (isSaving) return;
    const trimmedName = displayName.trim();
    setIsNameMissing(trimmedName === "");
    if (trimmedName === "") {
      focusFirstInvalid();
      return;
    }
    const body: CinemaCreditBody = {
      role,
      displayName: trimmedName,
      personaId: persona?.id ?? null,
    };
    const handlers = { onSuccess: onClose, onError: setSaveError };
    setSaveError(null);
    if (credit === null) {
      add.mutate(body, handlers);
      return;
    }
    const patch = creditPatchOf(credit, body);
    if (Object.keys(patch).length === 0) {
      onClose();
      return;
    }
    update.mutate({ creditId: credit.id, body: patch }, handlers);
  }

  const failureLine = cinemaFailureLine(
    t,
    "admin:cinema.creditDialog.saveFailed",
    saveError,
  );

  return (
    <Modal
      title={t(
        credit
          ? "admin:cinema.creditDialog.editTitle"
          : "admin:cinema.creditDialog.addTitle",
      )}
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            {t("admin:common.cancel")}
          </Button>
          <Button
            variant="primary"
            aria-disabled={isSaving || undefined}
            aria-busy={isSaving || undefined}
            onClick={save}
          >
            {t("admin:cinema.creditDialog.saveCta")}
          </Button>
        </>
      }
    >
      <form
        ref={formRef}
        className={css.dialogForm}
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          save();
        }}
      >
        <label htmlFor={roleId} className={css.fieldLabel}>
          {t("admin:cinema.creditDialog.role")}
        </label>
        <select
          id={roleId}
          className={css.textInput}
          value={role}
          onChange={(event) => setRole(event.target.value as CinemaCreditRole)}
        >
          {CINEMA_CREDIT_ROLES.map((option) => (
            <option key={option} value={option}>
              {t(CINEMA_CREDIT_ROLE_LABEL_KEY[option])}
            </option>
          ))}
        </select>
        <DisplayNameField
          value={displayName}
          isMissing={isNameMissing}
          onChange={setDisplayName}
        />
        <Collapse isOpen={persona !== null}>
          <div className={css.linkRow}>
            <p className={css.chosen}>
              {t("admin:cinema.creditDialog.linkedTo", {
                name: persona?.name ?? "",
              })}
            </p>
            <Button variant="ghost" size="sm" onClick={() => setPersona(null)}>
              <FiX aria-hidden /> {t("admin:cinema.creditDialog.unlinkPersona")}
            </Button>
          </div>
        </Collapse>
        <div className={css.linkRow}>
          <Button
            variant="quiet"
            size="sm"
            aria-expanded={isPickerOpen}
            onClick={() => setIsPickerOpen((isOpen) => !isOpen)}
          >
            <FiLink aria-hidden /> {t("admin:cinema.creditDialog.linkPersona")}
          </Button>
        </div>
        <Collapse isOpen={isPickerOpen}>
          <CinemaAdminPersonaPicker
            kind={null}
            label={t("admin:cinema.personaPicker.searchLabel")}
            excludeIds={persona ? [persona.id] : []}
            onPick={link}
          />
        </Collapse>
        <Collapse isOpen={isPersonaNewlyLinked}>
          <p className={css.fieldHint}>
            {t("admin:cinema.creditDialog.ownersNotified")}
          </p>
        </Collapse>
        <Collapse isOpen={failureLine !== null}>
          <p className={css.error} role="alert">
            {failureLine}
          </p>
        </Collapse>
      </form>
    </Modal>
  );
}

/** Moves focus to the first field marked invalid once a failed check has
 *  rendered its errors. */
function useFirstInvalidFocus() {
  const formRef = useRef<HTMLFormElement>(null);
  const [focusRequest, setFocusRequest] = useState(0);
  useEffect(() => {
    if (focusRequest === 0) return;
    formRef.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?.focus();
  }, [focusRequest]);
  return {
    formRef,
    focusFirstInvalid: () => setFocusRequest((request) => request + 1),
  };
}

/** The name shown on the film, 1 to 120 characters. */
function DisplayNameField({
  value,
  isMissing,
  onChange,
}: {
  value: string;
  isMissing: boolean;
  onChange: (value: string) => void;
}) {
  const { t } = useTranslation();
  const fieldId = useId();
  const errorId = `${fieldId}-error`;
  return (
    <>
      <label htmlFor={fieldId} className={css.fieldLabel}>
        {t("admin:cinema.creditDialog.displayName")}
      </label>
      <input
        id={fieldId}
        className={css.textInput}
        value={value}
        maxLength={CINEMA_LIMITS.creditDisplayNameMax}
        aria-invalid={isMissing || undefined}
        aria-describedby={isMissing ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      <Collapse isOpen={isMissing}>
        <p id={errorId} className={css.error}>
          {t("admin:cinema.creditDialog.displayNameRequired")}
        </p>
      </Collapse>
    </>
  );
}
