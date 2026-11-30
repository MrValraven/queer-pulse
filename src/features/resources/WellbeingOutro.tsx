import { useAuth } from "../../app/providers/authContext";
import { routes } from "../../app/routeMap";
import { Button, Outro } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { requestInvitePath } from "../auth/api/joinRequestSource";

/**
 * The outro at the foot of the wellbeing page. Request-invite is guest-only, so
 * members get a line and a button into the sliding-scale practitioner directory instead. It stays hidden
 * while the session check runs, so a signed-in member never sees the guest
 * pitch flash.
 */
export function WellbeingOutro() {
  const { t } = useTranslation();
  const { loggedIn, checking } = useAuth();

  if (checking) return null;

  return (
    <Outro
      title={
        <Translation
          i18nKey="resources:wellbeing.outro.title"
          components={{ em: <em /> }}
        />
      }
      sub={
        loggedIn
          ? t("resources:wellbeing.outro.memberSub")
          : t("resources:wellbeing.outro.sub")
      }
    >
      <Button
        to={loggedIn ? routes.solidarity : requestInvitePath("wellbeing")}
        variant="primary"
        size="lg"
      >
        {loggedIn
          ? t("resources:wellbeing.outro.memberCta")
          : t("resources:wellbeing.outro.cta")}
      </Button>
    </Outro>
  );
}
