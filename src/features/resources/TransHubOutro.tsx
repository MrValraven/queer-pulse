import { useAuth } from "../../app/providers/authContext";
import { routes } from "../../app/routeMap";
import { Button, Outro } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { requestInvitePath } from "../auth/api/joinRequestSource";

/**
 * The outro at the foot of the Trans Hub page. Request-invite is guest-only, so
 * members get a line and a button into peer support instead. It stays hidden
 * while the session check runs, so a signed-in member never sees the guest
 * pitch flash.
 */
export function TransHubOutro() {
  const { t } = useTranslation();
  const { loggedIn, checking } = useAuth();

  if (checking) return null;

  return (
    <Outro
      title={
        <Translation
          i18nKey="resources:transHub.outro.title"
          components={{ em: <em /> }}
        />
      }
      sub={
        loggedIn
          ? t("resources:transHub.outro.memberSub")
          : t("resources:transHub.outro.sub")
      }
    >
      <Button
        to={loggedIn ? routes.peerSupport : requestInvitePath("trans_hub")}
        variant="primary"
        size="lg"
      >
        {loggedIn
          ? t("resources:transHub.outro.memberCta")
          : t("resources:transHub.outro.cta")}
      </Button>
    </Outro>
  );
}
