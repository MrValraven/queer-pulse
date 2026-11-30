import { useAuth } from "../../app/providers/authContext";
import { routes } from "../../app/routeMap";
import { Button, Outro } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { requestInvitePath } from "../auth/api/joinRequestSource";

/**
 * The outro at the foot of the Queer 101 page. Request-invite is guest-only,
 * so members get their own line and keep only the button into communities.
 * It stays hidden while the session check runs, so a signed-in member never
 * sees the guest pitch flash.
 */
export function Queer101Outro() {
  const { t } = useTranslation();
  const { loggedIn, checking } = useAuth();

  if (checking) return null;

  return (
    <Outro
      title={
        <Translation
          i18nKey="resources:queer101.outro.title"
          components={{ em: <em /> }}
        />
      }
      sub={
        loggedIn
          ? t("resources:queer101.outro.memberSub")
          : t("resources:queer101.outro.sub")
      }
    >
      {!loggedIn && (
        <Button to={requestInvitePath("queer_101")} variant="primary" size="lg">
          {t("resources:queer101.outro.joinCta")}
        </Button>
      )}
      <Button
        to={routes.communities}
        variant={loggedIn ? "primary" : "ghost-dark"}
        size="lg"
      >
        {t("resources:queer101.outro.exploreCta")}
      </Button>
    </Outro>
  );
}
