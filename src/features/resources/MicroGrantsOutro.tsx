import { useAuth } from "../../app/providers/authContext";
import { routes } from "../../app/routeMap";
import { Button, Outro } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { JoinCta } from "../auth/JoinCta";

/**
 * The outro at the foot of the micro-grants page. Request-invite is guest-only, so
 * members get a line and a button into the skill exchange instead. It stays hidden
 * while the session check runs, so a signed-in member never sees the guest
 * pitch flash.
 */
export function MicroGrantsOutro() {
  const { t } = useTranslation();
  const { loggedIn, checking } = useAuth();

  if (checking) return null;

  return (
    <Outro
      title={
        <Translation
          i18nKey="resources:microGrants.outro.title"
          components={{ em: <em /> }}
        />
      }
      sub={
        loggedIn
          ? t("resources:microGrants.outro.memberSub")
          : t("resources:microGrants.outro.sub")
      }
    >
      {loggedIn ? (
        <Button to={routes.barter} variant="primary" size="lg">
          {t("resources:microGrants.outro.memberCta")}
        </Button>
      ) : (
        <JoinCta source="micro_grants" size="lg" hasNextStepLine />
      )}
    </Outro>
  );
}
