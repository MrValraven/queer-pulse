import { useCallback, useRef, useState } from "react";
import type { UseQueryResult } from "@tanstack/react-query";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import { routes } from "../../../app/routeMap";
import { Button, Collapse, FadeIn } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { PageMeta } from "../../../shared/seo";
import type { CinemaTerms } from "../api/cinema.types";
import { useCinemaOpenCall } from "../api/useCinemaOpenCalls";
import {
  useCinemaSubmissionTerms,
  useCreateCinemaSubmission,
} from "../api/useCinemaSubmissions";
import {
  cinemaErrorMessageKeyOf,
  isCinemaErrorCode,
} from "../cinemaErrors.data";
import { CinemaShell } from "../CinemaShell";
import { CinemaSubmitHeader } from "../CinemaSubmitHeader";
import { CinemaSubmitStepper } from "../CinemaSubmitStepper";
import submitStyles from "../CinemaSubmitPage.module.css";
import { LIVE_SUBMIT_STEPS } from "./submit/liveSubmit.data";
import {
  liveSubmitBlockerKey,
  toCreateSubmissionBody,
  useLiveFilmUpload,
  useLiveSubmitForm,
  type LiveSubmitForm,
} from "./submit/liveSubmitForm";
import styles from "./submit/LiveSubmit.module.css";
import { LiveSubmitAside } from "./submit/LiveSubmitAside";
import { LiveSubmitCallBanner } from "./submit/LiveSubmitCallBanner";
import { LiveSubmitDone } from "./submit/LiveSubmitDone";
import { LiveSubmitPersonaGate } from "./submit/LiveSubmitPersonaGate";
import { LiveSubmitReview } from "./submit/LiveSubmitReview";
import { LiveSubmitStepCaptions } from "./submit/LiveSubmitStepCaptions";
import { LiveSubmitStepFilm } from "./submit/LiveSubmitStepFilm";
import { LiveSubmitStepRights } from "./submit/LiveSubmitStepRights";
import { useBlockedField } from "./submit/useBlockedField";
import { useSubmitPersonaGate } from "./submit/useSubmitPersonaGate";

const REVIEW_STEP = LIVE_SUBMIT_STEPS.length - 1;
const NEXT_LABEL_KEYS = [
  "cinema:live.submit.nextCta.captions",
  "cinema:submit.nav.next.rights",
  "cinema:submit.nav.next.review",
];

/** The line above the nav: what stops the step, or why the send failed. */
function SubmitAlert({
  blockerKey,
  error,
}: {
  blockerKey: string | null;
  error: Error | null;
}) {
  const { t } = useTranslation();
  if (blockerKey) return <div role="alert">{t(blockerKey)}</div>;
  if (!error) return null;
  if (isCinemaErrorCode(error, "cinema_terms_version_outdated")) {
    return <div role="alert">{t("cinema:live.submit.error.termsChanged")}</div>;
  }
  const copy = cinemaErrorMessageKeyOf(error);
  return (
    <div role="alert">
      {t(copy.key, copy.values)}
      {isCinemaErrorCode(error, "cinema_submission_limit") && (
        <Link to={routes.cinemaSubmitMine} className={styles.alertLink}>
          {t("cinema:live.submit.done.mySubmissionsCta")}
        </Link>
      )}
    </div>
  );
}

/** The alert line in its Collapse. While the line folds away it keeps the last
 * text it showed, so the fold never empties out mid-animation. */
function SubmitAlertSlot({
  blockerKey,
  error,
}: {
  blockerKey: string | null;
  error: Error | null;
}) {
  const isShown = blockerKey !== null || error !== null;
  const [heldAlert, setHeldAlert] = useState({ blockerKey, error });
  const isHeldStale =
    heldAlert.blockerKey !== blockerKey || heldAlert.error !== error;
  // Adjusting state during render: React re-renders at once with the new text.
  if (isShown && isHeldStale) setHeldAlert({ blockerKey, error });
  const shownAlert = isShown ? { blockerKey, error } : heldAlert;
  return (
    <Collapse isOpen={isShown}>
      <div className={styles.alertLine}>
        <SubmitAlert
          blockerKey={shownAlert.blockerKey}
          error={shownAlert.error}
        />
      </div>
    </Collapse>
  );
}

interface WizardNavProps {
  step: number;
  isSending: boolean;
  /** Submit waits for the agreement and for a `?call=` read in flight. */
  isSubmitReady: boolean;
  onBack: () => void;
  onNext: () => void;
}

/** Cancel or Back, then Next or Submit. Submit stays disabled while a send is
 * in flight, the agreement has not loaded or the open call is still loading. */
function WizardNav({
  step,
  isSending,
  isSubmitReady,
  onBack,
  onNext,
}: WizardNavProps) {
  const { t } = useTranslation();
  const isReview = step === REVIEW_STEP;
  const submitLabelKey = isSending
    ? "cinema:live.submit.sendingLabel"
    : "cinema:live.submit.submitCta";
  return (
    <div className={styles.formNav}>
      <Button variant="ghost" onClick={onBack}>
        {step === 0 ? (
          t("cinema:live.submit.cancelCta")
        ) : (
          <>
            <FiArrowLeft aria-hidden /> {t("cinema:submit.nav.back")}
          </>
        )}
      </Button>
      <Button
        onClick={onNext}
        disabled={isReview && (isSending || !isSubmitReady)}
      >
        {t(isReview ? submitLabelKey : (NEXT_LABEL_KEYS[step] ?? ""))}{" "}
        <FiArrowRight aria-hidden />
      </Button>
    </div>
  );
}

interface WizardStepProps {
  step: number;
  form: LiveSubmitForm;
  blockerKey: string | null;
  terms: UseQueryResult<CinemaTerms>;
  onEdit: (step: number) => void;
}

/** The current step's form block. */
function WizardStep({
  step,
  form,
  blockerKey,
  terms,
  onEdit,
}: WizardStepProps) {
  if (step === 0)
    return <LiveSubmitStepFilm form={form} blockerKey={blockerKey} />;
  if (step === 1)
    return <LiveSubmitStepCaptions form={form} blockerKey={blockerKey} />;
  if (step === 2)
    return <LiveSubmitStepRights form={form} blockerKey={blockerKey} />;
  return <LiveSubmitReview draft={form.draft} terms={terms} onEdit={onEdit} />;
}

/**
 * The live submit wizard: the film, captions, rights, then review with the
 * screening agreement verbatim from the server. `?call=<slug>` attaches an open
 * call while it is open. The persona gate stands in for the wizard until the
 * member owns a film or video persona. The draft lives in memory only and
 * survives every failed send; a failure names its cause above the nav.
 * Nothing here is priced.
 */
export function LiveCinemaSubmitPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { reducedMotion } = useMotionPrefs();
  const [searchParams, setSearchParams] = useSearchParams();
  const callSlug = searchParams.get("call")?.trim() || null;
  const call = useCinemaOpenCall(callSlug);
  const terms = useCinemaSubmissionTerms();
  const submission = useCreateCinemaSubmission();
  const form = useLiveSubmitForm();
  const filmUpload = useLiveFilmUpload();
  const { draft } = form;
  const personaGate = useSubmitPersonaGate(form);
  const [step, setStep] = useState(0);
  const [reached, setReached] = useState(0);
  const [isBlockerShown, setIsBlockerShown] = useState(false);
  const [isDone, setIsDone] = useState(false);
  // Bumped by each blocked Next or Submit; useBlockedField then focuses the
  // first invalid field once the step has rendered.
  const [focusRequest, setFocusRequest] = useState(0);
  // Guards the gap between a click and the pending render, so a double click
  // sends one POST.
  const isSendingRef = useRef(false);

  const openCallId = callSlug && call.data?.isOpen ? call.data.id : null;
  const blockerKey = isBlockerShown
    ? liveSubmitBlockerKey(step, draft, new Date())
    : null;
  const submitError = step === REVIEW_STEP ? submission.error : null;
  const isCallPending = callSlug !== null && call.isPending;
  useBlockedField(blockerKey, draft.contentNotes, focusRequest);

  const scrollUp = () =>
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  const showStep = (nextStep: number) => {
    setStep(nextStep);
    setReached((current) => Math.max(current, nextStep));
    setIsBlockerShown(false);
  };
  const goTo = (nextStep: number) => {
    showStep(nextStep);
    scrollUp();
  };
  // Focus does the scrolling here, so the page does not also jump to the top.
  const showBlocker = () => {
    setIsBlockerShown(true);
    setFocusRequest((current) => current + 1);
  };
  const removeCall = useCallback(
    () =>
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current);
          next.delete("call");
          return next;
        },
        { replace: true },
      ),
    [setSearchParams],
  );

  const send = () => {
    const now = new Date();
    const blockedStep = LIVE_SUBMIT_STEPS.findIndex(
      (_step, index) => liveSubmitBlockerKey(index, draft, now) !== null,
    );
    if (blockedStep !== -1) {
      showStep(blockedStep);
      showBlocker();
      return;
    }
    if (!terms.data || isCallPending || isSendingRef.current) return;
    isSendingRef.current = true;
    const body = toCreateSubmissionBody(draft, {
      termsVersion: terms.data.version,
      openCallId,
    });
    submission.mutate(body, {
      onSuccess: (created) => {
        filmUpload.begin(created.id, draft);
        setIsDone(true);
        scrollUp();
      },
      onError: (error) => {
        if (isCinemaErrorCode(error, "cinema_terms_version_outdated"))
          void terms.refetch();
        if (isCinemaErrorCode(error, "cinema_open_call_closed")) removeCall();
      },
      onSettled: () => {
        isSendingRef.current = false;
      },
    });
  };

  const next = () => {
    if (step === REVIEW_STEP) {
      send();
      return;
    }
    if (liveSubmitBlockerKey(step, draft, new Date()) !== null) {
      showBlocker();
      return;
    }
    goTo(step + 1);
  };

  const startAnother = () => {
    form.reset();
    submission.reset();
    setStep(0);
    setReached(0);
    setIsBlockerShown(false);
    setIsDone(false);
    scrollUp();
  };

  return (
    <CinemaShell>
      <PageMeta
        title={t("cinema:live.submit.metaTitle")}
        description={t("cinema:live.submit.metaDescription")}
        noIndex
      />
      <div className={submitStyles.surface}>
        <CinemaSubmitHeader subKey="cinema:live.submit.headerSub" />
        <section className={submitStyles.subBody}>
          <div className={`wrap ${submitStyles.sbInner}`}>
            {isDone ? (
              <LiveSubmitDone
                onAnother={startAnother}
                uploadSubmissionId={filmUpload.submissionId}
              />
            ) : personaGate.gateStatus !== null ? (
              <LiveSubmitPersonaGate
                status={personaGate.gateStatus}
                isAtPersonaCap={personaGate.isAtPersonaCap}
                isRetrying={personaGate.isRetrying}
                onRetry={personaGate.retry}
                onCreated={personaGate.creditCreatedPersona}
              />
            ) : (
              <>
                <FadeIn>
                  <LiveSubmitCallBanner
                    slug={callSlug}
                    call={call}
                    onRemove={removeCall}
                  />
                  <CinemaSubmitStepper
                    steps={LIVE_SUBMIT_STEPS}
                    step={step}
                    reached={reached}
                    onGo={goTo}
                  />
                  <FadeIn key={step}>
                    <WizardStep
                      step={step}
                      form={form}
                      blockerKey={blockerKey}
                      terms={terms}
                      onEdit={goTo}
                    />
                  </FadeIn>
                  <SubmitAlertSlot
                    blockerKey={blockerKey}
                    error={submitError}
                  />
                  <WizardNav
                    step={step}
                    isSending={submission.isPending}
                    isSubmitReady={terms.data !== undefined && !isCallPending}
                    onBack={
                      step === 0
                        ? () => void navigate(routes.cinema)
                        : () => goTo(step - 1)
                    }
                    onNext={next}
                  />
                </FadeIn>
                <LiveSubmitAside />
              </>
            )}
          </div>
        </section>
      </div>
    </CinemaShell>
  );
}
