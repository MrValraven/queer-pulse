import { useAuth } from "../../app/providers/authContext";
import { routes } from "../../app/routeMap";
import { Button, Outro } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { requestInvitePath } from "../auth/api/joinRequestSource";

/**
 * The outro at the foot of the status page. Request-invite is guest-only, so
 * members get a line and a button into the changelog instead, where they can
 * read what has been fixed and shipped. It stays hidden while the session
 * check runs, so a signed-in member never sees the guest pitch flash.
 */
export function StatusOutro() {
  const { t } = useTranslation();
  const { loggedIn, checking } = useAuth();

  if (checking) return null;

  return (
    <Outro
      title={
        <>
          {t("system:status.outro.line1")}
          <br />
          <Translation
            i18nKey="system:status.outro.line2"
            components={{ em: <em /> }}
          />
        </>
      }
      sub={
        loggedIn
          ? t("system:status.outro.memberSub")
          : t("system:status.outro.sub")
      }
    >
      <Button
        size="lg"
        to={loggedIn ? routes.changelog : requestInvitePath("status")}
      >
        {loggedIn
          ? t("system:status.outro.memberCta")
          : t("system:status.outro.cta")}
      </Button>
    </Outro>
  );
}
