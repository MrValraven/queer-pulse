import { useState } from "react";
import { Button, FadeIn } from "../../shared/components/ui";
import { useToast } from "../../shared/components/feedback/useToast";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { formatDate } from "../../shared/lib/date";
import { memberRefToPerson } from "../../shared/api/refs";
import {
  AdminChip,
  AdminAvatar,
  AdminRowActions,
  type AdminTone,
  type AvatarTone,
} from "./ui";
import { useResolveEditSuggestion } from "./api/useResolveEditSuggestion";
import {
  isOverridableSuggestionField,
  type EditSuggestionDTO,
  type EditSuggestionField,
  type EditSuggestionStatus,
} from "./api/editSuggestions.api";
import { EditSuggestionOverrideField } from "./EditSuggestionOverrideField";
import { useStaffCapabilities } from "./staffCapabilities/useStaffCapabilities";
import { useStaffActionErrorToast } from "./useStaffActionErrorToast";
import styles from "./EditSuggestions.module.css";

const STATUS_TONE: Record<EditSuggestionStatus, AdminTone> = {
  pending: "amber",
  accepted: "jade",
  dismissed: "ghost",
};

const FIELD_TONE: Record<EditSuggestionField, AdminTone> = {
  hours: "plum",
  address: "plum",
  phone: "plum",
  website: "plum",
  description: "plum",
  attributes: "plum",
  other: "ghost",
};

export function EditSuggestionRows({
  suggestions,
  onResolved,
}: {
  suggestions: EditSuggestionDTO[];
  onResolved: (id: string, status: EditSuggestionStatus) => void;
}) {
  const { t } = useTranslation();
  if (suggestions.length === 0) {
    return (
      <p className={styles.emptyLine}>{t("admin:editSuggestions.empty")}</p>
    );
  }
  return (
    <ul className={styles.rows}>
      {suggestions.map((suggestion, index) => (
        <FadeIn key={suggestion.id} delay={Math.min(index, 8) * 50} as="li">
          <EditSuggestionRow suggestion={suggestion} onResolved={onResolved} />
        </FadeIn>
      ))}
    </ul>
  );
}

function EditSuggestionRow({
  suggestion,
  onResolved,
}: {
  suggestion: EditSuggestionDTO;
  onResolved: (id: string, status: EditSuggestionStatus) => void;
}) {
  const { t, language } = useTranslation();
  const { showToast } = useToast();
  const showStaffActionError = useStaffActionErrorToast();
  const resolve = useResolveEditSuggestion();
  const { canOverrideEditSuggestion } = useStaffCapabilities();
  const [overrideValue, setOverrideValue] = useState("");
  const submitter = memberRefToPerson(suggestion.submittedBy);
  const isPending = suggestion.status === "pending";
  // SEC-143: a typed replacement is the Admin-only listing write, so the
  // field shows to admins alone, and only where a column takes the value.
  const isOverrideShown =
    isPending &&
    canOverrideEditSuggestion &&
    isOverridableSuggestionField(suggestion.field);

  function decide(status: "accepted" | "dismissed") {
    resolve.mutate(
      {
        suggestion,
        status,
        value: isOverrideShown ? overrideValue : undefined,
      },
      {
        onError: (error) =>
          showStaffActionError(t("admin:editSuggestions.toast.failed"), error),
        onSuccess: () => {
          onResolved(suggestion.id, status);
          showToast(
            t(`admin:editSuggestions.toast.${status}`, {
              name: suggestion.listingName,
            }),
            "success",
          );
        },
      },
    );
  }

  return (
    <div className={styles.row}>
      <div className={styles.rowMain}>
        <div className={styles.rowTop}>
          <span className={styles.rowName}>{suggestion.listingName}</span>
          <AdminChip tone={FIELD_TONE[suggestion.field]}>
            {t(`admin:editSuggestions.field.${suggestion.field}`)}
          </AdminChip>
          <AdminChip tone={STATUS_TONE[suggestion.status]} dot>
            {t(`admin:editSuggestions.status.${suggestion.status}`)}
          </AdminChip>
        </div>
        <div className={styles.rowMeta}>
          {suggestion.listingRef} · {formatDate(suggestion.createdAt, language)}
        </div>
        <p className={styles.rowMessage}>{suggestion.message}</p>
        <div className={styles.rowSubmitter}>
          <AdminAvatar
            initials={submitter?.initials ?? "?"}
            // `Person.tint` is `AvatarTint` (a different, wider palette type);
            // `tintForSlug` (its only source) only ever produces coral/plum/jade,
            // which is also a subset of AdminAvatar's `AvatarTone`.
            tone={(submitter?.tint as AvatarTone | undefined) ?? "anon"}
            size="sm"
            src={submitter?.avatarUrl ?? undefined}
          />
          <span>
            {t("admin:editSuggestions.submittedBy", {
              name:
                submitter?.name ?? t("admin:editSuggestions.unknownSubmitter"),
            })}
          </span>
        </div>
        {isOverrideShown && (
          <EditSuggestionOverrideField
            value={overrideValue}
            proposedValue={suggestion.proposedValue ?? null}
            isDisabled={resolve.isPending}
            onChange={setOverrideValue}
          />
        )}
      </div>
      {isPending && (
        <AdminRowActions className={styles.rowActions}>
          <Button
            variant="jade"
            size="sm"
            onClick={() => decide("accepted")}
            disabled={resolve.isPending}
          >
            {t("admin:editSuggestions.acceptCta")}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => decide("dismissed")}
            disabled={resolve.isPending}
          >
            {t("admin:editSuggestions.dismissCta")}
          </Button>
        </AdminRowActions>
      )}
    </div>
  );
}
