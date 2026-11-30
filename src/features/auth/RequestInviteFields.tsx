import { useEffect, useRef } from "react";
import { FormField } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./auth.module.css";
import { RequestInviteSocialField } from "./RequestInviteSocialField";

export interface RequestInviteAboutFieldsProps {
  /** Shows the member's email first, and only on the member path. */
  isMemberPath: boolean;
  /**
   * The email of the member the applicant knows. Required on the member path,
   * sent as its own structured `mutualMemberEmail` field so a reviewer can
   * match it directly, apart from the free-text `message`.
   */
  mutual: string;
  setMutual: (value: string) => void;
  /** Required-but-empty member email, only ever true after a Next attempt. */
  mutualMissing: boolean;
  /** Non-empty but malformed member email. */
  mutualInvalid: boolean;
  onMutualBlur: () => void;
  first: string;
  setFirst: (value: string) => void;
  /** Required-but-empty name, only ever true after a Next attempt. */
  firstMissing: boolean;
  city: string;
  setCity: (value: string) => void;
  email: string;
  setEmail: (value: string) => void;
  /** Malformed email. Mutually exclusive with `emailMissing`. */
  emailError: boolean;
  /** Required-but-empty email, only ever true after a Next attempt. */
  emailMissing: boolean;
  onEmailBlur: () => void;
  /** Focus the email field as the step mounts: set when the applicant comes
   *  back from the code step to change the address (WCAG 2.4.3). */
  shouldFocusEmail?: boolean;
}

/**
 * Step 1, "About you". Name and city are sent with the request; the email is
 * where the confirmation code goes, and the request is filed under that
 * address once the code checks out (SEC-10).
 */
export function RequestInviteAboutFields({
  isMemberPath,
  mutual,
  setMutual,
  mutualMissing,
  mutualInvalid,
  onMutualBlur,
  first,
  setFirst,
  firstMissing,
  city,
  setCity,
  email,
  setEmail,
  emailError,
  emailMissing,
  onEmailBlur,
  shouldFocusEmail = false,
}: RequestInviteAboutFieldsProps) {
  const { t } = useTranslation();
  const emailRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (shouldFocusEmail) emailRef.current?.focus();
    // Mount only: the step swap mounts fresh fields, then the applicant steers.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <>
      {isMemberPath && (
        <FormField
          label={t("auth:requestInvite.field.mutualRequired.label")}
          required
          helper={t("auth:requestInvite.field.mutual.helper")}
          error={
            mutualMissing
              ? t("auth:requestInvite.field.mutualRequired.errorMissing")
              : mutualInvalid
                ? t("auth:requestInvite.field.mutualRequired.errorInvalid")
                : undefined
          }
        >
          <input
            id="ri-mutual"
            type="email"
            inputMode="email"
            autoComplete="off"
            placeholder={t("auth:requestInvite.field.mutual.placeholder")}
            value={mutual}
            onChange={(event) => setMutual(event.target.value)}
            onBlur={onMutualBlur}
            aria-invalid={mutualMissing || mutualInvalid}
          />
        </FormField>
      )}

      <div className={styles.twoCol}>
        <FormField
          label={t("auth:requestInvite.field.name.label")}
          required
          error={
            firstMissing ? t("auth:requestInvite.field.name.error") : undefined
          }
        >
          <input
            id="ri-first"
            type="text"
            placeholder={t("auth:requestInvite.field.name.placeholder")}
            autoComplete="given-name"
            value={first}
            onChange={(event) => setFirst(event.target.value)}
          />
        </FormField>
        <FormField label={t("auth:requestInvite.field.city.label")}>
          <input
            id="ri-city"
            type="text"
            placeholder={t("auth:requestInvite.field.city.placeholder")}
            autoComplete="address-level2"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          />
        </FormField>
      </div>

      <FormField
        label={t("auth:requestInvite.field.email.label")}
        required
        error={
          emailMissing
            ? t("auth:requestInvite.field.email.errorRequired")
            : emailError
              ? t("auth:requestInvite.field.email.error")
              : undefined
        }
      >
        <input
          ref={emailRef}
          id="ri-email"
          type="email"
          placeholder={t("auth:requestInvite.field.email.placeholder")}
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          onBlur={onEmailBlur}
          aria-invalid={emailError || emailMissing}
        />
      </FormField>
    </>
  );
}

export interface RequestInviteFoundFieldsProps {
  /** Where the applicant heard about QueerPulse. Required free text, sent as
   *  `heardFrom` so reviewers can see how people find the platform. */
  heardFrom: string;
  setHeardFrom: (value: string) => void;
  /** Required-but-empty "heard from", only ever true after a Next attempt. */
  heardFromMissing: boolean;
  socialProfile: string;
  setSocialProfile: (value: string) => void;
  why: string;
  setWhy: (value: string) => void;
  /** Required-but-empty "why", only ever true after a Next attempt. */
  whyMissing: boolean;
}

/** Step 2, "How you found us": where they heard, a social profile, and why. */
export function RequestInviteFoundFields({
  heardFrom,
  setHeardFrom,
  heardFromMissing,
  socialProfile,
  setSocialProfile,
  why,
  setWhy,
  whyMissing,
}: RequestInviteFoundFieldsProps) {
  const { t } = useTranslation();
  return (
    <>
      <FormField
        label={t("auth:requestInvite.field.heardFrom.label")}
        required
        error={
          heardFromMissing
            ? t("auth:requestInvite.field.heardFrom.error")
            : undefined
        }
      >
        <input
          id="ri-heard-from"
          type="text"
          maxLength={200}
          autoComplete="off"
          placeholder={t("auth:requestInvite.field.heardFrom.placeholder")}
          value={heardFrom}
          onChange={(event) => setHeardFrom(event.target.value)}
          aria-invalid={heardFromMissing}
        />
      </FormField>
      <RequestInviteSocialField
        socialProfile={socialProfile}
        setSocialProfile={setSocialProfile}
      />

      <FormField
        label={t("auth:requestInvite.field.why.label")}
        required
        labelAside={`${why.length}/400`}
        error={whyMissing ? t("auth:requestInvite.field.why.error") : undefined}
      >
        <textarea
          id="ri-why"
          maxLength={400}
          placeholder={t("auth:requestInvite.field.why.placeholder")}
          value={why}
          onChange={(event) => setWhy(event.target.value)}
        />
      </FormField>
    </>
  );
}
