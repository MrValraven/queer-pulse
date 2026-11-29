import {
  FiAlertTriangle,
  FiInfo,
  FiRepeat,
  FiShield,
  FiSlash,
  FiXCircle,
} from "react-icons/fi";
import { sx } from "./myEvents.styles";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useMyEvents } from "./MyEventsContext";
import { ACCESS_LABEL_KEYS } from "./myEvents.data";
import { conflictFor } from "./myEvents.helpers";
import type { MyEvent } from "./myEvents.types";

/** Access + safety chips. */
export function AccessRow({ ev }: { ev: MyEvent }) {
  const { t } = useTranslation();
  const { toast } = useMyEvents();
  if (!ev.access?.length) return null;
  return (
    <div className={sx("ev-access")}>
      {ev.access.map((k) => {
        if (k === "content") {
          return (
            <button
              key={k}
              type="button"
              className={sx("acc-chip note clickable")}
              onClick={() =>
                toast(
                  ev.contentNote ||
                    t("myevents:access.contentNoteFallbackToast"),
                )
              }
            >
              <span className={sx("ad")} />
              {t("myevents:access.contentNote")}
            </button>
          );
        }
        if (k === "safer") {
          return (
            <button
              key={k}
              type="button"
              className={sx("acc-chip policy clickable")}
              onClick={() => toast(t("myevents:access.saferSpaceToast"))}
            >
              <span className={sx("ad")} />
              {t("myevents:access.saferSpacePolicy")}
            </button>
          );
        }
        const labelKey = ACCESS_LABEL_KEYS[k];
        if (!labelKey) return null;
        return (
          <span key={k} className={sx("acc-chip")}>
            <span className={sx("ad")} />
            {t(labelKey)}
          </span>
        );
      })}
    </div>
  );
}

/** "Plans changed" alert strip. */
export function AlertStrip({ ev }: { ev: MyEvent }) {
  const { t } = useTranslation();
  const { toast } = useMyEvents();
  if (!ev.changed) return null;
  return (
    <div className={sx("ev-alert")}>
      <FiInfo className={sx("ai")} aria-hidden />
      <span>
        <strong>{t("myevents:alert.plansChanged")}</strong> {ev.changed}{" "}
        <button
          type="button"
          onClick={() => toast(t("myevents:alert.seeWhatChangedToast"))}
        >
          {t("myevents:alert.seeWhatChanged")}
        </button>
      </span>
    </div>
  );
}

/** Same-time clash with another committed event. */
export function ConflictNote({ ev }: { ev: MyEvent }) {
  const { t } = useTranslation();
  const { events } = useMyEvents();
  const other = conflictFor(ev, events);
  if (!other) return null;
  return (
    <div className={sx("ev-conflict")}>
      <FiAlertTriangle aria-hidden />
      <span>
        <strong>
          {t("myevents:conflict.clashesWith", { title: other.title })}
        </strong>{" "}
        {t("myevents:conflict.body")}
      </span>
    </div>
  );
}

/** Cancelled / under review / blocked edge notes. */
export function EdgeNote({ ev }: { ev: MyEvent }) {
  const { t } = useTranslation();
  const { toast } = useMyEvents();
  if (ev.cancelled) {
    // The host reads that the event is off; everyone else reads who called it
    // off, and a member who held a place reads that it was released. The
    // card's own "Find similar" button is the way on, so the note stops here.
    const isHost = ev.category === "hosting";
    const hasReleasedPlace =
      ev.category === "going" || ev.category === "waitlisted";
    return (
      <div className={sx("ev-edge cancel")}>
        <FiXCircle aria-hidden />
        <span>
          <strong>
            {isHost
              ? t("myevents:edge.cancelledHostingTitle")
              : t("myevents:edge.cancelledTitle")}
          </strong>
          {hasReleasedPlace && <> {t("myevents:edge.cancelledBody")}</>}
        </span>
      </div>
    );
  }
  if (ev.review) {
    return (
      <div className={sx("ev-edge review")}>
        <FiShield aria-hidden />
        <span>
          <strong>{t("myevents:edge.reviewTitle")}</strong>{" "}
          {t("myevents:edge.reviewBody")}{" "}
          <button
            type="button"
            onClick={() => toast(t("myevents:edge.seeStatusToast"))}
          >
            {t("myevents:edge.seeStatus")}
          </button>
        </span>
      </div>
    );
  }
  if (ev.blocked) {
    return (
      <div className={sx("ev-edge block")}>
        <FiSlash aria-hidden />
        <span>{t("myevents:edge.blockedBody")}</span>
      </div>
    );
  }
  return null;
}

/**
 * Recurring-series line (MSG-16). `ev.series.dates` (a formatted upcoming-
 * dates list) is demo-only — the live card DTO carries only this event's own
 * position/cadence, not its siblings' schedules — so the click-toast falls
 * back to that position summary (`ev.series.more`, e.g. "3 of 8") when
 * `dates` is absent.
 */
export function SeriesLine({ ev }: { ev: MyEvent }) {
  const { t } = useTranslation();
  const { toast } = useMyEvents();
  if (!ev.series) return null;
  return (
    <button
      type="button"
      className={sx("ev-series")}
      onClick={() =>
        toast(
          ev.series?.dates
            ? t("myevents:series.upcomingDatesToast", {
                dates: ev.series.dates,
              })
            : t("myevents:series.positionToast", {
                label: ev.series?.label ?? "",
                position: ev.series?.more ?? "",
              }),
        )
      }
    >
      <FiRepeat aria-hidden />
      {ev.series.label}
      {ev.series.more ? ` · ${ev.series.more}` : ""}
    </button>
  );
}

/** Day-of run-of-show panel (only when the event is today). */
export function DayOfPanel({ ev, show }: { ev: MyEvent; show: boolean }) {
  const { t } = useTranslation();
  const dof = ev.dayof;
  if (!dof) return null;
  return (
    <div className={`${sx("dayof")} ${show ? sx("show") : ""}`}>
      {dof.run && (
        <div className={sx("dof-sec")}>
          <div className={sx("dof-h")}>{t("myevents:dayof.runOfShow")}</div>
          {dof.run.map((r) => (
            <div key={r[0]} className={sx("dof-row")}>
              <span className={sx("dof-t")}>{r[0]}</span>
              <span>{r[1]}</span>
            </div>
          ))}
        </div>
      )}
      {dof.bring && (
        <div className={sx("dof-sec")}>
          <div className={sx("dof-h")}>{t("myevents:dayof.whatToBring")}</div>
          <div className={sx("dof-tags")}>
            {dof.bring.map((b) => (
              <span key={b} className={sx("dof-tag")}>
                {b}
              </span>
            ))}
          </div>
        </div>
      )}
      {(dof.meet || dof.door) && (
        <div className={sx("dof-sec")}>
          <div className={sx("dof-h")}>{t("myevents:dayof.gettingIn")}</div>
          <div className={sx("dof-info")}>
            {dof.meet && (
              <>
                <strong>{t("myevents:dayof.meetingPoint")}</strong> {dof.meet}
                <br />
              </>
            )}
            {dof.door && (
              <>
                <strong>{t("myevents:dayof.doorCode")}</strong> {dof.door}{" "}
                <span style={{ color: "var(--ink-40)" }}>
                  {t("myevents:dayof.doorCodeNote")}
                </span>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
