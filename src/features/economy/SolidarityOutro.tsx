import { useAuth } from "../../app/providers/authContext";
import { routes } from "../../app/routeMap";
import { Button, Outro } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { requestInvitePath } from "../auth/api/joinRequestSource";

/**
 * The outro at the foot of the solidarity page. Request-invite is
 * guest-only, so members get a line and a button into wellbeing instead. It
 * stays hidden while the session check runs, so a signed-in member never
 * sees the guest pitch flash.
 */
export function SolidarityOutro() {
  const { t } = useTranslation();
  const { loggedIn, checking } = useAuth();

  if (checking) return null;

  return (
    <Outro
      title={
        <Translation
          i18nKey="economy:solidarity.outro.title"
          components={{ em: <em /> }}
        />
      }
      sub={
        loggedIn
          ? t("economy:solidarity.outro.memberSub")
          : t("economy:solidarity.outro.sub")
      }
    >
      <Button
        to={loggedIn ? routes.wellbeing : requestInvitePath("solidarity")}
        variant="primary"
        size="lg"
      >
        {loggedIn
          ? t("economy:solidarity.outro.memberCta")
          : t("economy:solidarity.outro.cta")}
      </Button>
    </Outro>
  );
}
