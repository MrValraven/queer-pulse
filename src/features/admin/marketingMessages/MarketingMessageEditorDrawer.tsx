import { useId, useState, type ReactNode } from "react";
import { AnimatePresence } from "motion/react";
import { Button, Collapse, ConfirmDialog } from "../../../shared/components/ui";
import { useToast } from "../../../shared/components/feedback/useToast";
import { intlLocale } from "../../../shared/i18n/locale";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { AdminDrawer } from "../ui";
import type { MarketingMessageDTO } from "../api/marketingMessages.api";
import type { MarketingMessageErrorField } from "../api/marketingMessageErrors";
import {
  useCreateMarketingMessage,
  useUpdateMarketingMessage,
} from "../api/useAdminMarketingMessages";
import {
  MarketingMessageEditorFields,
  type MarketingMessageFocusField,
  type MarketingMessageFocusRequest,
} from "./MarketingMessageEditorFields";
import {
  clientRefusalOf,
  formValueOf,
  isFormValueChanged,
  overLimitRefusalsOf,
  payloadOf,
  type MarketingMessageFormValue,
} from "./marketingMessageEditor.utils";
import {
  refusalFromClient,
  refusalFromServer,
  refusalText,
  type MarketingMessageEditorRefusal,
} from "./marketingMessageRefusals";
import styles from "./AdminMarketingMessages.module.css";

const KEY = "admin:marketingMessages.editor";

/**
 * The Add / Edit drawer. A text past its limit is named under its field as
 * it is typed. Save checks the same rules the server enforces, then shows a
 * refusal under the field it names (and focuses that field) or, when it
 * names no single field, in the sticky actions area above the buttons.
 * Closing with unsaved changes asks first.
 */
export function MarketingMessageEditorDrawer({
  message,
  focusField,
  onClose,
}: {
  /** The message being edited, or `null` to add a new one. */
  message: MarketingMessageDTO | null;
  focusField: MarketingMessageFocusField;
  onClose: () => void;
}) {
  const { t, language } = useTranslation();
  const locale = intlLocale(language);
  const { showToast } = useToast();
  const formErrorId = useId();
  const createMessage = useCreateMarketingMessage();
  const updateMessage = useUpdateMarketingMessage();
  const [initialValue] = useState(() => formValueOf(message));
  const [value, setValue] = useState<MarketingMessageFormValue>(initialValue);
  const [refusal, setRefusal] = useState<MarketingMessageEditorRefusal | null>(
    null,
  );
  const [focusRequest, setFocusRequest] =
    useState<MarketingMessageFocusRequest>({
      field: focusField,
      requestNumber: 0,
    });
  const [isConfirmingDiscard, setIsConfirmingDiscard] = useState(false);
  const isEditing = message !== null;
  const isSaving = createMessage.isPending || updateMessage.isPending;
  const isChanged = isFormValueChanged(initialValue, value);
  const isSaveBlocked = isSaving || (isEditing && !isChanged);
  const title = t(isEditing ? `${KEY}.editTitle` : `${KEY}.addTitle`);

  function requestClose() {
    if (isSaving) return;
    if (isChanged) setIsConfirmingDiscard(true);
    else onClose();
  }

  function showRefusal(nextRefusal: MarketingMessageEditorRefusal) {
    setRefusal(nextRefusal);
    const { field } = nextRefusal;
    if (field) {
      setFocusRequest((current) => ({
        field,
        requestNumber: current.requestNumber + 1,
      }));
    }
  }

  function save() {
    if (isSaveBlocked) return;
    const clientRefusal = clientRefusalOf(value);
    if (clientRefusal) {
      showRefusal(refusalFromClient(clientRefusal));
      return;
    }
    setRefusal(null);
    const payload = payloadOf(value);
    const onError = (error: unknown) => showRefusal(refusalFromServer(error));
    if (message) {
      updateMessage.mutate(
        { id: message.id, patch: payload },
        {
          onSuccess: () => {
            showToast(t(`${KEY}.savedToast`), "success");
            onClose();
          },
          onError,
        },
      );
      return;
    }
    createMessage.mutate(payload, {
      onSuccess: () => {
        showToast(t(`${KEY}.addedToast`), "success");
        onClose();
      },
      onError,
    });
  }

  // Over-limit lines show while typing; a Save refusal for a field wins.
  const fieldErrors: Partial<Record<MarketingMessageErrorField, ReactNode>> =
    {};
  for (const overLimit of overLimitRefusalsOf(value)) {
    if (overLimit.field) {
      fieldErrors[overLimit.field] = refusalText(
        refusalFromClient(overLimit),
        t,
        locale,
      );
    }
  }
  if (refusal?.field) {
    fieldErrors[refusal.field] = refusalText(refusal, t, locale);
  }
  const formRefusalText =
    refusal && !refusal.field ? refusalText(refusal, t, locale) : null;
  // The foot line folds away over a few frames after the refusal clears, so
  // the last text stays until the fold ends (as `FormField` keeps its error).
  // Deriving state during render is React's pattern for a previous value.
  const [lastFormRefusalText, setLastFormRefusalText] = useState<string | null>(
    null,
  );
  if (formRefusalText && formRefusalText !== lastFormRefusalText) {
    setLastFormRefusalText(formRefusalText);
  }

  return (
    <AdminDrawer
      label={title}
      onClose={requestClose}
      head={<h2 className={styles.drawerTitle}>{title}</h2>}
      foot={
        <div className={styles.drawerFootStack}>
          <Collapse isOpen={formRefusalText !== null}>
            <p
              id={formRefusalText ? formErrorId : undefined}
              className={styles.formRefusal}
              role={formRefusalText ? "alert" : undefined}
            >
              {formRefusalText ?? lastFormRefusalText}
            </p>
          </Collapse>
          <div className={styles.drawerActions}>
            <Button variant="ghost" onClick={requestClose} disabled={isSaving}>
              {t(`${KEY}.cancel`)}
            </Button>
            <Button
              variant="primary"
              onClick={save}
              aria-disabled={isSaveBlocked || undefined}
              aria-busy={isSaving || undefined}
            >
              {isSaving
                ? t(`${KEY}.saving`)
                : t(isEditing ? `${KEY}.saveChanges` : `${KEY}.addMessage`)}
            </Button>
          </div>
        </div>
      }
    >
      <MarketingMessageEditorFields
        value={value}
        onChange={(patch) => {
          setValue((current) => ({ ...current, ...patch }));
          setRefusal(null);
        }}
        fieldErrors={fieldErrors}
        focusRequest={focusRequest}
        bodiesErrorId={
          refusal?.isAboutBothTexts && formRefusalText ? formErrorId : null
        }
        isDisabled={isSaving}
      />
      <AnimatePresence>
        {isConfirmingDiscard && (
          <ConfirmDialog
            open
            tone="destructive"
            title={t(`${KEY}.discard.title`)}
            description={t(`${KEY}.discard.body`)}
            confirmLabel={t(`${KEY}.discard.confirm`)}
            cancelLabel={t(`${KEY}.discard.keepEditing`)}
            onClose={() => setIsConfirmingDiscard(false)}
            onConfirm={onClose}
          />
        )}
      </AnimatePresence>
    </AdminDrawer>
  );
}
