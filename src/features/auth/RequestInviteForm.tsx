import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button, Collapse, Sending } from "../../shared/components/ui";
import {
  focusControl,
  focusFirstErrorAfterRender,
} from "../../shared/lib/focusFirstError";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { parseJoinRequestSource } from "./api/joinRequestSource";
import { AgeAttestation } from "./AgeAttestation";
import { RequestInviteAgreeRow } from "./RequestInviteAgreeRow";
import { RequestInviteCodeStep } from "./RequestInviteCodeStep";
import { JoinRequestCodeErrorText } from "./JoinRequestCodeErrorText";
import {
  RequestInviteAboutFields,
  RequestInviteFoundFields,
} from "./RequestInviteFields";
import { RequestInviteStepProgress } from "./RequestInviteStepProgress";
import { Under18Notice } from "./Under18Notice";
import {
  useRequestInviteCode,
  type RequestInviteCode,
} from "./useRequestInviteCode";
import {
  useRequestInviteDraft,
  type RequestInviteDraft,
  type RequestInvitePath,
  type RequestInviteStep,
} from "./useRequestInviteDraft";
import styles from "./auth.module.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const STEP_HEADING_KEYS: Record<RequestInviteStep, string> = {
  1: "auth:requestInvite.steps.about",
  2: "auth:requestInvite.steps.found",
  3: "auth:requestInvite.steps.guidelines",
};

const STEP_ORDER: readonly RequestInviteStep[] = [1, 2, 3];

const NO_ATTEMPTED_STEPS: Record<RequestInviteStep, boolean> = {
  1: false,
  2: false,
  3: false,
};

/** How the submission ended, so the page can confirm in the right words. */
export type RequestInviteOutcome = "sent" | "already";

export interface RequestInviteFormProps {
  first: string;
  setFirst: (value: string) => void;
  /** "member" asks for the member's email first and requires it. */
  path: RequestInvitePath;
  /** A saved draft to resume from: its step and its typed answers. The
   *  guidelines agreement and the 18+ box always start unticked. */
  initialDraft: RequestInviteDraft | null;
  /** Back on step 1 returns to the "do you know a member?" screen. */
  onBackToChooser: () => void;
  /**
   * `statusToken` is the applicant's one-and-only key to their own status, and
   * it exists solely inside the 201 this form just received. It is null on the
   * `"already"` (409) path, which creates no row and therefore mints no token.
   */
  onSent: (outcome: RequestInviteOutcome, statusToken: string | null) => void;
  /** Told when the code step opens and closes, so the page can fold away
   *  its intro while the applicant types the code. */
  onCodeStepChange?: (isCodeStep: boolean) => void;
}

/**
 * The form an applicant fills in to ask for an invite, in three steps: about
 * you, how you found us, and the guidelines. Sending it emails a 6-digit code
 * that confirms the address (SEC-10); the request is filed once the code is
 * checked, on the step that replaces the form. Answers are kept as a session
 * draft so a reload lands back on the same step.
 */
export function RequestInviteForm({
  first,
  setFirst,
  path,
  initialDraft,
  onBackToChooser,
  onSent,
  onCodeStepChange,
}: RequestInviteFormProps) {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  // Which CTA sent them here, read once from `?from=`. Unknown/absent → null, so
  // a hand-edited param never becomes a stored source.
  const source = parseJoinRequestSource(searchParams.get("from"));
  const { step, setStep, goToStep, hasStepChanged, stepHeadingRef } =
    useRequestInviteSteps(initialDraft?.step ?? 1);
  const [city, setCity] = useState(initialDraft?.city ?? "");
  const [email, setEmail] = useState(initialDraft?.email ?? "");
  const [heardFrom, setHeardFrom] = useState(initialDraft?.heardFrom ?? "");
  const [socialProfile, setSocialProfile] = useState(
    initialDraft?.socialProfile ?? "",
  );
  const [mutual, setMutual] = useState(initialDraft?.mutual ?? "");
  const [why, setWhy] = useState(initialDraft?.why ?? "");
  const [hasEmailBlurred, setHasEmailBlurred] = useState(false);
  const [hasMutualBlurred, setHasMutualBlurred] = useState(false);
  const [hasAgreed, setHasAgreed] = useState(false);
  const [is18, setIs18] = useState(false);
  const [isUnder18, setIsUnder18] = useState(false);
  // Flipped per step by a rejected Next. Until then, only the blur-driven
  // checks speak up, so nobody is scolded for fields they haven't reached yet.
  const [attemptedSteps, setAttemptedSteps] = useState(NO_ATTEMPTED_STEPS);
  const formRef = useRef<HTMLFormElement>(null);
  const clearDraft = useRequestInviteDraftAutosave(initialDraft, {
    path,
    step,
    first,
    city,
    email,
    heardFrom,
    socialProfile,
    mutual,
    why,
  });
  const isMemberPath = path === "member";
  const codeFlow = useRequestInviteCode({
    getFormVars: () => ({
      name: first.trim(),
      city: city.trim() || undefined,
      message: why.trim(),
      mutualMemberEmail: isMemberPath ? mutual.trim() : undefined,
      heardFrom: heardFrom.trim(),
      socialProfile: socialProfile.trim() || undefined,
      source: source ?? undefined,
    }),
    onSent: (outcome, statusToken) => {
      clearDraft();
      onSent(outcome, statusToken);
    },
    onUnder18: () => setIsUnder18(true),
  });

  const isCodeStep = codeFlow.sentTo !== null;
  useEffect(() => {
    onCodeStepChange?.(isCodeStep);
  }, [isCodeStep, onCodeStepChange]);

  const { isStepValid, aboutErrors, foundErrors } = checkRequestInviteSteps({
    first,
    email,
    mutual,
    heardFrom,
    why,
    hasAgreed,
    is18,
    isMemberPath,
    attemptedSteps,
    hasEmailBlurred,
    hasMutualBlurred,
  });
  const isSubmitting = codeFlow.isRequesting;
  const canSubmit = STEP_ORDER.every((each) => isStepValid[each]);

  const markAttempted = (attemptedStep: RequestInviteStep) =>
    setAttemptedSteps((previous) => ({ ...previous, [attemptedStep]: true }));

  const handleBack = () => {
    if (step === 1) onBackToChooser();
    else goToStep((step - 1) as RequestInviteStep);
  };

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (isSubmitting) return;
    // Next and submit are the same button, so Enter in any field moves on.
    // A rejected step reveals its errors and moves focus to the first one:
    // returning silently would leave a keyboard or screen-reader user with
    // no idea why nothing happened.
    if (step !== 3) {
      if (!isStepValid[step]) {
        markAttempted(step);
        focusFirstErrorAfterRender(formRef.current);
        return;
      }
      codeFlow.clearReturnedToForm();
      goToStep((step + 1) as RequestInviteStep);
      return;
    }
    if (!canSubmit) {
      // A resumed draft can reach step 3 with an earlier step incomplete.
      const firstInvalidStep =
        STEP_ORDER.find((each) => !isStepValid[each]) ?? 3;
      markAttempted(firstInvalidStep);
      setStep(firstInvalidStep);
      focusFirstErrorAfterRender(formRef.current);
      return;
    }
    await codeFlow.requestCode(email);
  }

  // Someone told us they're under 18: pause on the humane block.
  if (isUnder18) {
    return (
      <Under18Notice
        onBack={() => setIsUnder18(false)}
        backLabel={t("auth:requestInvite.under18BackLabel")}
      />
    );
  }

  // The code is on its way: the filled-in form waits one step back.
  if (isCodeStep) {
    return (
      <RequestInviteCodeStep flow={returningToStepOne(codeFlow, setStep)} />
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={(event) => void handleSubmit(event)}
      noValidate
      aria-labelledby="ri-step-heading"
    >
      <RequestInviteStepProgress step={step} />
      {/* The page already animates the form in, so the step animates only
          once the applicant moves between steps. */}
      <div key={step} className={hasStepChanged ? styles.screenIn : undefined}>
        <h2
          id="ri-step-heading"
          ref={stepHeadingRef}
          tabIndex={-1}
          aria-describedby="ri-step-progress"
          className={styles.stepHeading}
          data-screen-heading
        >
          {t(STEP_HEADING_KEYS[step])}
        </h2>
        {step === 1 && (
          <RequestInviteAboutFields
            isMemberPath={isMemberPath}
            {...aboutErrors}
            mutual={mutual}
            setMutual={setMutual}
            onMutualBlur={() => setHasMutualBlurred(true)}
            first={first}
            setFirst={setFirst}
            city={city}
            setCity={setCity}
            email={email}
            setEmail={setEmail}
            onEmailBlur={() => setHasEmailBlurred(true)}
            shouldFocusEmail={codeFlow.hasReturnedToForm}
          />
        )}
        {step === 2 && (
          <RequestInviteFoundFields
            {...foundErrors}
            heardFrom={heardFrom}
            setHeardFrom={setHeardFrom}
            socialProfile={socialProfile}
            setSocialProfile={setSocialProfile}
            why={why}
            setWhy={setWhy}
          />
        )}
        {step === 3 && (
          <RequestInviteGuidelinesFields
            hasAgreed={hasAgreed}
            onAgree={() => setHasAgreed(true)}
            is18={is18}
            setIs18={setIs18}
            hasAttempted={attemptedSteps[3]}
            onUnder18={() => {
              codeFlow.clearReturnedToForm();
              setIsUnder18(true);
            }}
          />
        )}
      </div>

      <RequestInviteStepNav
        isFinalStep={step === 3}
        isNextReady={step === 3 ? canSubmit : isStepValid[step]}
        isSubmitting={isSubmitting}
        onBack={handleBack}
      />
      {/* Stays mounted so the refusal is announced as it folds in. */}
      <div role="alert">
        <Collapse isOpen={codeFlow.requestFailure !== null}>
          {codeFlow.requestFailure ? (
            <p className={styles.fieldError}>
              <JoinRequestCodeErrorText failure={codeFlow.requestFailure} />
            </p>
          ) : null}
        </Collapse>
      </div>
    </form>
  );
}

/**
 * The code flow with "use a different email" landing on step 1, where the
 * email field lives and takes focus as it mounts.
 */
function returningToStepOne(
  codeFlow: RequestInviteCode,
  setStep: (step: RequestInviteStep) => void,
): RequestInviteCode {
  return {
    ...codeFlow,
    returnToForm: () => {
      // A check in flight keeps the code step open, so the step stays too.
      if (codeFlow.isVerifying) return;
      codeFlow.returnToForm();
      setStep(1);
    },
  };
}

/**
 * Which steps are complete, and the errors each field shows. A required field
 * speaks up only after a rejected Next on its step; a malformed email also
 * speaks up once its field loses focus.
 */
function checkRequestInviteSteps(answers: {
  first: string;
  email: string;
  mutual: string;
  heardFrom: string;
  why: string;
  hasAgreed: boolean;
  is18: boolean;
  isMemberPath: boolean;
  attemptedSteps: Record<RequestInviteStep, boolean>;
  hasEmailBlurred: boolean;
  hasMutualBlurred: boolean;
}) {
  const { attemptedSteps } = answers;
  const isFirstEmpty = answers.first.trim().length === 0;
  const isEmailEmpty = answers.email.trim().length === 0;
  const isEmailValid = EMAIL_RE.test(answers.email.trim());
  const isMutualEmpty = answers.mutual.trim().length === 0;
  const isMutualValid = EMAIL_RE.test(answers.mutual.trim());
  const isHeardFromEmpty = answers.heardFrom.trim().length === 0;
  const isWhyEmpty = answers.why.trim().length === 0;
  const isStepValid: Record<RequestInviteStep, boolean> = {
    1:
      !isFirstEmpty && isEmailValid && (!answers.isMemberPath || isMutualValid),
    2: !isHeardFromEmpty && !isWhyEmpty,
    3: answers.hasAgreed && answers.is18,
  };
  return {
    isStepValid,
    aboutErrors: {
      firstMissing: attemptedSteps[1] && isFirstEmpty,
      emailMissing: attemptedSteps[1] && isEmailEmpty,
      emailError:
        (answers.hasEmailBlurred || attemptedSteps[1]) &&
        !isEmailEmpty &&
        !isEmailValid,
      mutualMissing: attemptedSteps[1] && isMutualEmpty,
      mutualInvalid:
        (answers.hasMutualBlurred || attemptedSteps[1]) &&
        !isMutualEmpty &&
        !isMutualValid,
    },
    foundErrors: {
      heardFromMissing: attemptedSteps[2] && isHeardFromEmpty,
      whyMissing: attemptedSteps[2] && isWhyEmpty,
    },
  };
}

/**
 * The current step, plus a `goToStep` that also moves focus to the new step's
 * heading once it renders. Plain `setStep` changes the step without moving
 * focus, for callers that focus something else (a first error, the email).
 */
function useRequestInviteSteps(initialStep: RequestInviteStep) {
  const [step, setStep] = useState<RequestInviteStep>(initialStep);
  const [hasStepChanged, setHasStepChanged] = useState(false);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const shouldFocusStepHeadingRef = useRef(false);
  useEffect(() => {
    if (!shouldFocusStepHeadingRef.current) return;
    shouldFocusStepHeadingRef.current = false;
    focusControl(stepHeadingRef.current);
  }, [step]);
  const goToStep = (nextStep: RequestInviteStep) => {
    shouldFocusStepHeadingRef.current = true;
    setHasStepChanged(true);
    setStep(nextStep);
  };
  return { step, setStep, goToStep, hasStepChanged, stepHeadingRef };
}

/**
 * Saves the draft on every answer and step change, and hands back
 * `clearDraft`. Compared as text against what storage already holds: the
 * resumed draft when there is one (so a path chosen afresh on the chooser is
 * saved at once), else the form as it first rendered, so opening the form
 * without typing writes nothing.
 */
function useRequestInviteDraftAutosave(
  initialDraft: RequestInviteDraft | null,
  current: RequestInviteDraft,
) {
  const { saveDraft, clearDraft } = useRequestInviteDraft();
  const draftText = JSON.stringify(current);
  const lastSavedDraftTextRef = useRef(
    initialDraft ? JSON.stringify(initialDraft) : draftText,
  );
  useEffect(() => {
    if (draftText === lastSavedDraftTextRef.current) return;
    lastSavedDraftTextRef.current = draftText;
    saveDraft(JSON.parse(draftText) as RequestInviteDraft);
  }, [draftText, saveDraft]);
  return clearDraft;
}

/** Step 3: the guidelines agreement and the 18+ attestation. */
function RequestInviteGuidelinesFields({
  hasAgreed,
  onAgree,
  is18,
  setIs18,
  hasAttempted,
  onUnder18,
}: {
  hasAgreed: boolean;
  onAgree: () => void;
  is18: boolean;
  setIs18: (value: boolean) => void;
  hasAttempted: boolean;
  onUnder18: () => void;
}) {
  return (
    <>
      <RequestInviteAgreeRow
        agreed={hasAgreed}
        onAgree={onAgree}
        invalid={hasAttempted && !hasAgreed}
      />
      <AgeAttestation
        id="ri-age"
        invalid={hasAttempted && !is18}
        confirmed={is18}
        onConfirmedChange={setIs18}
        onUnder18={onUnder18}
      />
    </>
  );
}

/**
 * Back beside Next, or beside "Email me a code" on the last step. Both forward
 * buttons are the form's submit, so Enter in a field moves on too.
 */
function RequestInviteStepNav({
  isFinalStep,
  isNextReady,
  isSubmitting,
  onBack,
}: {
  isFinalStep: boolean;
  isNextReady: boolean;
  isSubmitting: boolean;
  onBack: () => void;
}) {
  const { t } = useTranslation();
  return (
    <div className={styles.stepNav}>
      <Button
        type="button"
        variant="ghost"
        className={`${styles.authBtn} ${styles.stepBack}`}
        onClick={onBack}
      >
        {t("auth:requestInvite.steps.back")}
      </Button>
      {/* `aria-disabled`: the control must stay focusable and clickable so an
          invalid step can answer with errors and focus. It still renders as
          dimmed, since Button.module.css styles `[aria-disabled="true"]`
          exactly like `:disabled`. */}
      <Button
        type="submit"
        className={styles.authBtn}
        aria-disabled={!isNextReady || isSubmitting}
        aria-busy={isFinalStep ? isSubmitting : undefined}
      >
        {!isFinalStep ? (
          t("auth:requestInvite.steps.next")
        ) : isSubmitting ? (
          <Sending label={t("auth:emailCode.requesting")} />
        ) : (
          t("auth:emailCode.requestCta")
        )}
      </Button>
    </div>
  );
}
