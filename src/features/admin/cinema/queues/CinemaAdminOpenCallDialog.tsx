import { useId, useRef, useState, type ReactNode } from "react";
import { FiPlus, FiX } from "react-icons/fi";
import {
  Button,
  Collapse,
  Modal,
  Select,
} from "../../../../shared/components/ui";
import { useFormat } from "../../../../shared/i18n/format";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import {
  CINEMA_HUB_TIMEZONE,
  CINEMA_LIMITS,
  CINEMA_OPEN_CALL_TYPES,
  type AdminCinemaOpenCall,
  type CinemaOpenCallBody,
  type CinemaOpenCallType,
} from "../../../cinema/api/cinema.types";
import {
  CINEMA_OPEN_CALL_TYPE_LABEL_KEY,
  cinemaFailureLine,
} from "../cinemaAdmin.model";
import {
  useCreateCinemaAdminOpenCall,
  useUpdateCinemaAdminOpenCall,
} from "../hooks/useCinemaAdminOpenCalls";
import css from "./CinemaAdminQueues.module.css";

/** One details row while it is edited. `rowKey` keeps a row's inputs in place
 *  when another row above it is removed. */
interface DetailDraft {
  rowKey: number;
  label: string;
  value: string;
}

interface DetailState {
  rows: DetailDraft[];
  nextRowKey: number;
}

interface OpenCallFieldValues {
  title: string;
  slug: string;
  callType: CinemaOpenCallType;
  brief: string;
  deadlineLocal: string;
}

type OpenCallFieldErrors = Partial<
  Record<"title" | "brief" | "deadline", string>
>;

/** The error a changed field clears, or null when the field has none. */
function errorFieldOf(
  field: keyof OpenCallFieldValues,
): keyof OpenCallFieldErrors | null {
  if (field === "title") return "title";
  if (field === "brief") return "brief";
  if (field === "deadlineLocal") return "deadline";
  return null;
}

/** A `datetime-local` value is the staff member's own wall-clock time, and
 *  `new Date(value)` reads it in their zone, so the ISO string names the
 *  instant they meant. */
function isoOfLocalInput(value: string): string | null {
  if (value === "") return null;
  const instant = new Date(value);
  return Number.isNaN(instant.getTime()) ? null : instant.toISOString();
}

function localInputOf(iso: string): string {
  const instant = new Date(iso);
  if (Number.isNaN(instant.getTime())) return "";
  const twoDigits = (unit: number) => String(unit).padStart(2, "0");
  const day = `${instant.getFullYear()}-${twoDigits(instant.getMonth() + 1)}-${twoDigits(instant.getDate())}`;
  return `${day}T${twoDigits(instant.getHours())}:${twoDigits(instant.getMinutes())}`;
}

/** A line that folds open under a field and keeps its last text while it
 *  folds shut, so the words do not vanish before the fold finishes. */
function FoldedLine({
  message,
  id,
  role,
  className = css.error,
}: {
  message: string | null;
  id?: string;
  role?: "alert";
  className?: string;
}) {
  const [shownMessage, setShownMessage] = useState(message ?? "");
  if (message !== null && message !== shownMessage) setShownMessage(message);
  return (
    <Collapse isOpen={message !== null}>
      <p id={id} className={className} role={role}>
        {shownMessage}
      </p>
    </Collapse>
  );
}

function OpenCallFields({
  values,
  errors,
  savedSlug,
  onChange,
}: {
  values: OpenCallFieldValues;
  errors: OpenCallFieldErrors;
  /** The address an edited open call has now; null for a new one. */
  savedSlug: string | null;
  onChange: <Field extends keyof OpenCallFieldValues>(
    field: Field,
    value: OpenCallFieldValues[Field],
  ) => void;
}) {
  const { t } = useTranslation();
  const formatters = useFormat();
  const titleId = useId();
  const slugId = useId();
  const typeId = useId();
  const typeLabelId = useId();
  const briefId = useId();
  const deadlineId = useId();
  const deadlineInstant = isoOfLocalInput(values.deadlineLocal);
  const lisbonText =
    deadlineInstant === null
      ? ""
      : formatters.date(new Date(deadlineInstant), {
          dateStyle: "medium",
          timeStyle: "short",
          timeZone: CINEMA_HUB_TIMEZONE,
        });
  const fieldError = (errorKey: string | undefined): ReactNode => (
    <FoldedLine message={errorKey ? t(errorKey) : null} />
  );
  const isSlugCleared = savedSlug !== null && values.slug.trim() === "";
  return (
    <>
      <label htmlFor={titleId} className={css.fieldLabel}>
        {t("admin:cinema.openCalls.titleLabel")}
      </label>
      <input
        id={titleId}
        type="text"
        className={css.textInput}
        value={values.title}
        maxLength={CINEMA_LIMITS.openCallTitleMax}
        aria-invalid={errors.title ? true : undefined}
        onChange={(event) => onChange("title", event.target.value)}
      />
      {fieldError(errors.title)}
      <label htmlFor={slugId} className={css.fieldLabel}>
        {t("admin:cinema.openCalls.slug")}
      </label>
      <input
        id={slugId}
        type="text"
        className={css.textInput}
        value={values.slug}
        maxLength={CINEMA_LIMITS.slugMax}
        onChange={(event) => onChange("slug", event.target.value)}
      />
      <FoldedLine
        className={css.fieldHint}
        message={
          isSlugCleared
            ? t("admin:cinema.openCalls.slugKept", { slug: savedSlug })
            : null
        }
      />
      <span id={typeLabelId} className={css.fieldLabel}>
        {t("admin:cinema.openCalls.type")}
      </span>
      <Select
        id={typeId}
        labelledBy={typeLabelId}
        searchable={false}
        value={values.callType}
        options={CINEMA_OPEN_CALL_TYPES.map((callType) => ({
          value: callType,
          label: t(CINEMA_OPEN_CALL_TYPE_LABEL_KEY[callType]),
        }))}
        onChange={(next) => {
          const chosen = CINEMA_OPEN_CALL_TYPES.find((type) => type === next);
          if (chosen) onChange("callType", chosen);
        }}
      />
      <label htmlFor={briefId} className={css.fieldLabel}>
        {t("admin:cinema.openCalls.brief")}
      </label>
      <textarea
        id={briefId}
        className={css.textarea}
        rows={6}
        value={values.brief}
        maxLength={CINEMA_LIMITS.openCallBriefMax}
        aria-invalid={errors.brief ? true : undefined}
        onChange={(event) => onChange("brief", event.target.value)}
      />
      {fieldError(errors.brief)}
      <label htmlFor={deadlineId} className={css.fieldLabel}>
        {t("admin:cinema.openCalls.deadline")}
      </label>
      <input
        id={deadlineId}
        type="datetime-local"
        className={css.textInput}
        value={values.deadlineLocal}
        aria-invalid={errors.deadline ? true : undefined}
        onChange={(event) => onChange("deadlineLocal", event.target.value)}
      />
      {fieldError(errors.deadline)}
      <FoldedLine
        className={css.fieldHint}
        message={
          deadlineInstant === null
            ? null
            : t("admin:cinema.openCalls.deadlineLisbon", { date: lisbonText })
        }
      />
    </>
  );
}

function OpenCallDetailRows({
  rows,
  incompleteRowKeys,
  onChange,
  onAdd,
  onRemove,
}: {
  rows: DetailDraft[];
  /** Rows with exactly one of label and value filled. */
  incompleteRowKeys: number[];
  onChange: (rowKey: number, field: "label" | "value", text: string) => void;
  onAdd: () => void;
  onRemove: (rowKey: number) => void;
}) {
  const { t } = useTranslation();
  const headingId = useId();
  const errorIdBase = useId();
  const isFull = rows.length >= CINEMA_LIMITS.openCallDetailsMax;
  return (
    <>
      <span id={headingId} className={css.fieldLabel}>
        {t("admin:cinema.openCalls.details")}
      </span>
      <ul className={css.detailList} aria-labelledby={headingId}>
        {rows.map((row, index) => {
          const number = index + 1;
          const isIncomplete = incompleteRowKeys.includes(row.rowKey);
          const errorId = `${errorIdBase}-${row.rowKey}`;
          return (
            <li key={row.rowKey} className={css.detailRow}>
              <input
                type="text"
                className={css.textInput}
                aria-label={t("admin:cinema.openCalls.detailLabelRow", {
                  number,
                })}
                aria-invalid={
                  isIncomplete && row.label.trim() === "" ? true : undefined
                }
                aria-describedby={isIncomplete ? errorId : undefined}
                placeholder={t("admin:cinema.openCalls.detailLabel")}
                value={row.label}
                maxLength={CINEMA_LIMITS.openCallDetailLabelMax}
                onChange={(event) =>
                  onChange(row.rowKey, "label", event.target.value)
                }
              />
              <input
                type="text"
                className={css.textInput}
                aria-label={t("admin:cinema.openCalls.detailValueRow", {
                  number,
                })}
                aria-invalid={
                  isIncomplete && row.value.trim() === "" ? true : undefined
                }
                aria-describedby={isIncomplete ? errorId : undefined}
                placeholder={t("admin:cinema.openCalls.detailValue")}
                value={row.value}
                maxLength={CINEMA_LIMITS.openCallDetailValueMax}
                onChange={(event) =>
                  onChange(row.rowKey, "value", event.target.value)
                }
              />
              <Button
                variant="ghost"
                size="sm"
                aria-label={t("admin:cinema.openCalls.removeDetailRow", {
                  number,
                })}
                onClick={() => onRemove(row.rowKey)}
              >
                <FiX aria-hidden />
              </Button>
              <div className={css.detailError}>
                <FoldedLine
                  id={errorId}
                  message={
                    isIncomplete
                      ? t("admin:cinema.openCalls.detailIncomplete")
                      : null
                  }
                />
              </div>
            </li>
          );
        })}
      </ul>
      <div className={css.detailAdd}>
        <Button
          variant="ghost"
          size="sm"
          aria-disabled={isFull || undefined}
          onClick={() => {
            if (!isFull) onAdd();
          }}
        >
          <FiPlus aria-hidden /> {t("admin:cinema.openCalls.addDetail")}
        </Button>
      </div>
      <FoldedLine
        className={css.fieldHint}
        message={isFull ? t("admin:cinema.openCalls.detailsFull") : null}
      />
    </>
  );
}

/** Create (openCall null) or edit an open call. There is no fee field: an
 *  open call states its terms in the brief and the details rows. The deadline
 *  is typed in the staff member's own time and sent as an ISO instant, with a
 *  line that shows the same moment in Lisbon time. */
export function CinemaAdminOpenCallDialog({
  openCall,
  onClose,
}: {
  openCall: AdminCinemaOpenCall | null;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const create = useCreateCinemaAdminOpenCall();
  const update = useUpdateCinemaAdminOpenCall();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<OpenCallFieldValues>({
    title: openCall?.title ?? "",
    slug: openCall?.slug ?? "",
    callType: openCall?.callType ?? CINEMA_OPEN_CALL_TYPES[0],
    brief: openCall?.brief ?? "",
    deadlineLocal: openCall ? localInputOf(openCall.deadlineAt) : "",
  });
  const [detailState, setDetailState] = useState<DetailState>(() => ({
    rows: (openCall?.details ?? []).map((detail, index) => ({
      rowKey: index,
      ...detail,
    })),
    nextRowKey: openCall?.details.length ?? 0,
  }));
  const detailRows = detailState.rows;
  const [errors, setErrors] = useState<OpenCallFieldErrors>({});
  const [incompleteRowKeys, setIncompleteRowKeys] = useState<number[]>([]);
  const [saveFailureLine, setSaveFailureLine] = useState<string | null>(null);
  const isSaving = create.isPending || update.isPending;

  function submit() {
    if (isSaving) return;
    const deadlineAt = isoOfLocalInput(values.deadlineLocal);
    const nextErrors: OpenCallFieldErrors = {};
    if (!values.title.trim())
      nextErrors.title = "admin:cinema.openCalls.titleRequired";
    if (!values.brief.trim())
      nextErrors.brief = "admin:cinema.openCalls.briefRequired";
    if (deadlineAt === null)
      nextErrors.deadline = "admin:cinema.openCalls.deadlineRequired";
    setErrors(nextErrors);
    // A row with only one of label and value filled blocks the save; a row
    // with neither is dropped.
    const nextIncompleteKeys = detailRows
      .filter((row) => (row.label.trim() === "") !== (row.value.trim() === ""))
      .map((row) => row.rowKey);
    setIncompleteRowKeys(nextIncompleteKeys);
    if (
      Object.keys(nextErrors).length > 0 ||
      nextIncompleteKeys.length > 0 ||
      deadlineAt === null
    ) {
      requestAnimationFrame(() =>
        formRef.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus(),
      );
      return;
    }
    const trimmedSlug = values.slug.trim();
    const body: CinemaOpenCallBody = {
      title: values.title.trim(),
      callType: values.callType,
      brief: values.brief.trim(),
      deadlineAt,
      // Rows that are blank in both fields are not sent.
      details: detailRows
        .map((row) => ({ label: row.label.trim(), value: row.value.trim() }))
        .filter((detail) => detail.label !== "" && detail.value !== ""),
      ...(trimmedSlug !== "" && trimmedSlug !== openCall?.slug
        ? { slug: trimmedSlug }
        : {}),
    };
    setSaveFailureLine(null);
    const handlers = {
      onSuccess: () => onClose(),
      onError: (cause: unknown) =>
        setSaveFailureLine(
          cinemaFailureLine(t, "admin:cinema.openCalls.saveFailed", cause),
        ),
    };
    if (openCall) update.mutate({ openCallId: openCall.id, body }, handlers);
    else create.mutate(body, handlers);
  }

  return (
    <Modal
      title={t(
        openCall
          ? "admin:cinema.openCalls.dialogTitleEdit"
          : "admin:cinema.openCalls.dialogTitleNew",
      )}
      onClose={onClose}
      wide
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            {t("admin:common.cancel")}
          </Button>
          <Button
            variant="primary"
            aria-disabled={isSaving || undefined}
            aria-busy={isSaving || undefined}
            onClick={submit}
          >
            {t("admin:cinema.openCalls.saveCta")}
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
          submit();
        }}
      >
        <OpenCallFields
          values={values}
          errors={errors}
          savedSlug={openCall?.slug ?? null}
          onChange={(field, value) => {
            setValues((previous) => ({ ...previous, [field]: value }));
            const errorField = errorFieldOf(field);
            if (errorField)
              setErrors((previous) => ({
                ...previous,
                [errorField]: undefined,
              }));
          }}
        />
        <OpenCallDetailRows
          rows={detailRows}
          incompleteRowKeys={incompleteRowKeys}
          onChange={(rowKey, field, text) => {
            setIncompleteRowKeys((previous) =>
              previous.filter((key) => key !== rowKey),
            );
            setDetailState((previous) => ({
              ...previous,
              rows: previous.rows.map((row) =>
                row.rowKey === rowKey ? { ...row, [field]: text } : row,
              ),
            }));
          }}
          onAdd={() =>
            setDetailState((previous) => ({
              rows: [
                ...previous.rows,
                { rowKey: previous.nextRowKey, label: "", value: "" },
              ],
              nextRowKey: previous.nextRowKey + 1,
            }))
          }
          onRemove={(rowKey) => {
            setIncompleteRowKeys((previous) =>
              previous.filter((key) => key !== rowKey),
            );
            setDetailState((previous) => ({
              ...previous,
              rows: previous.rows.filter((row) => row.rowKey !== rowKey),
            }));
          }}
        />
        <FoldedLine message={saveFailureLine} role="alert" />
      </form>
    </Modal>
  );
}
