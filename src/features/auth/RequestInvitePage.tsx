import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMail, FiUserPlus } from "react-icons/fi";
import { AuthLayout } from "./AuthLayout";
import { routes } from "../../app/routeMap";
import { Collapse } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { usePlatformStatus } from "../../shared/api/usePlatformStatus";
import { focusControl } from "../../shared/lib/focusFirstError";
import { PlatformClosedNotice } from "./PlatformClosedNotice";
import { RequestInviteChooser } from "./RequestInviteChooser";
import {
  RequestInviteForm,
  type RequestInviteOutcome,
} from "./RequestInviteForm";
import { RequestInviteMemberPath } from "./RequestInviteMemberPath";
import { RequestInviteSent } from "./RequestInviteSent";
import { readRequestInviteName } from "./requestInviteLocationState";
import {
  readRequestInviteDraft,
  useRequestInviteDraft,
  type RequestInvitePath,
} from "./useRequestInviteDraft";
import styles from "./auth.module.css";

/** Which part of the request flow is showing below the intro. */
type RequestInviteScreen = "chooser" | "memberPath" | "form";

export function RequestInvitePage() {
  const { t } = useTranslation();
  const location = useLocation();
  // A saved draft skips the chooser and reopens the form on its own path and
  // step. Read once, on arrival; later screens read storage afresh.
  const { draft: savedDraft } = useRequestInviteDraft();
  // A name the homepage passed in router state fills the form, unless the
  // draft already holds one.
  const [first, setFirst] = useState(
    () => savedDraft?.first || readRequestInviteName(location.state),
  );
  const [screen, setScreen] = useState<RequestInviteScreen>(
    savedDraft ? "form" : "chooser",
  );
  const [path, setPath] = useState<RequestInvitePath>(
    savedDraft?.path ?? "guest",
  );
  const [formDraft, setFormDraft] = useState(savedDraft);
  const screenRef = useRef<HTMLDivElement>(null);
  const shouldFocusScreenHeadingRef = useRef(false);
  // null until submitted; "already" when the backend told us (409) we have it.
  const [outcome, setOutcome] = useState<RequestInviteOutcome | null>(null);
  // The applicant's status token, held only for as long as this screen lives —
  // the durable copy is written to storage by the mutation. Null on the 409
  // path, where no new request (and so no token) was created.
  const [statusToken, setStatusToken] = useState<string | null>(null);
  const [isCodeStep, setIsCodeStep] = useState(false);

  // Pre-emptive closed state, read BEFORE the form is filled in. Fails open by
  // construction: outside demo mode there is no `initialData`, so while the
  // query is loading or if it errors `platformStatus` is `undefined` here,
  // `joinRequestsClosed` stays `false`, and the page renders the form exactly
  // as it does today — a briefly-unreachable status endpoint must never block
  // a legitimate request.
  const { data: platformStatus } = usePlatformStatus();
  const joinRequestsClosed = platformStatus?.joinRequestsOpen === false;
  // SEC-10: every request is confirmed with an emailed code, so while the
  // email codes are switched off no request can be filed. Fails open the same
  // way: only an explicit `false` from the backend shows the notice.
  const emailCodesOff = platformStatus?.emailCodeSignIn === false;
  // New accounts closed (lockdown included) means a member's invite cannot be
  // redeemed, so the member path offers asking us instead. Fails open too.
  const isRegistrationClosed = platformStatus?.registrationOpen === false;

  // Each screen change moves focus to the new screen's heading, so a
  // screen-reader user hears where they landed. Not on arrival.
  useEffect(() => {
    if (!shouldFocusScreenHeadingRef.current) return;
    shouldFocusScreenHeadingRef.current = false;
    focusControl(
      screenRef.current?.querySelector<HTMLElement>("[data-screen-heading]"),
    );
  }, [screen]);

  const changeScreen = (nextScreen: RequestInviteScreen) => {
    shouldFocusScreenHeadingRef.current = true;
    setScreen(nextScreen);
  };

  // The form picks up whatever was typed before going back to the chooser.
  const openForm = (nextPath: RequestInvitePath) => {
    setFormDraft(readRequestInviteDraft());
    setPath(nextPath);
    changeScreen("form");
  };

  if (outcome) {
    return (
      <RequestInviteSent
        first={first}
        outcome={outcome}
        statusToken={statusToken}
      />
    );
  }

  return (
    <AuthLayout wide>
      <div className={styles.eyebrow}>{t("auth:requestInvite.eyebrow")}</div>
      <h1>
        <Translation
          i18nKey="auth:requestInvite.title"
          components={{ em: <em /> }}
        />
      </h1>
      {/* The intro belongs to the chooser and to the closed and codes-off
          notices. The member path and the form steps fold it away so their
          controls stay near the top, and so does the code step, which names
          the address and what to do with the code. With codes off the intro
          points at the one way in that still works, a member's invite. */}
      <Collapse
        isOpen={
          !isCodeStep &&
          (joinRequestsClosed || emailCodesOff || screen === "chooser")
        }
      >
        <p className={styles.sub}>
          {t(
            emailCodesOff && !joinRequestsClosed
              ? "auth:requestInvite.codesOffSub"
              : "auth:requestInvite.sub",
          )}
        </p>
      </Collapse>

      {joinRequestsClosed ? (
        // There is no point collecting a submission that will be rejected —
        // show the closed state instead of the form, not alongside it.
        <PlatformClosedNotice
          icon={FiUserPlus}
          title={t("auth:requestInvite.closed.title")}
          body={
            platformStatus?.registrationClosedMessage ||
            t("auth:requestInvite.closed.body")
          }
        />
      ) : emailCodesOff ? (
        <PlatformClosedNotice
          icon={FiMail}
          title={t("auth:requestInvite.codesOff.title")}
          body={t("auth:requestInvite.codesOff.body")}
        />
      ) : (
        <div
          key={screen}
          ref={screenRef}
          className={
            screen === "chooser"
              ? styles.screenIn
              : `${styles.screenIn} ${styles.screenAfterTitle}`
          }
        >
          {screen === "chooser" ? (
            <RequestInviteChooser
              first={first}
              onKnowMember={() => changeScreen("memberPath")}
              onNotYet={() => openForm("guest")}
            />
          ) : screen === "memberPath" ? (
            <RequestInviteMemberPath
              isInvitesPaused={isRegistrationClosed}
              onAskUs={() => openForm("member")}
              onBack={() => changeScreen("chooser")}
            />
          ) : (
            <RequestInviteForm
              first={first}
              setFirst={setFirst}
              path={path}
              initialDraft={formDraft}
              onBackToChooser={() => changeScreen("chooser")}
              onCodeStepChange={setIsCodeStep}
              onSent={(nextOutcome, nextStatusToken) => {
                setStatusToken(nextStatusToken);
                setOutcome(nextOutcome);
              }}
            />
          )}
        </div>
      )}

      {/* DES-170: the type, colour and weight of these links are `.footer a`
          in auth.module.css, so they carry no inline style. */}
      <div className={styles.footer}>
        <Link to={routes.signIn}>{t("auth:requestInvite.alreadyMember")}</Link>
        {/* The only in-app way back to the status page for someone who kept
            their reference code but lost the link that carried it, and whose
            browser storage has since been cleared. Without it that applicant
            would have to know the URL by heart. */}
        <Link to={routes.joinRequestStatus}>
          {t("auth:requestInvite.checkStatusLink")}
        </Link>
        {/* PRD-306. The single most valuable place for this link: someone
            already holding a code is one submit away from asking for an
            invite that already exists. */}
        {/* The member path screen already leads with an "I have an invite
            code" button, so this repeats it there. */}
        <Collapse isOpen={screen !== "memberPath"}>
          <Link to={routes.enterInviteCode}>
            {t("auth:common.haveAnInviteCode")}
          </Link>
        </Collapse>
      </div>
    </AuthLayout>
  );
}
