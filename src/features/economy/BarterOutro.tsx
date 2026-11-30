import { useAuth } from "../../app/providers/authContext";
import { routes } from "../../app/routeMap";
import { Button, Outro } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { JoinCta } from "../auth/JoinCta";

/**
 * The outro at the foot of the barter page. Request-invite is guest-only, so
 * members get a line and a button into mentorship instead. It stays hidden
 * while the session check runs, so a signed-in member never sees the guest
 * pitch flash.
 */
export function BarterOutro() {
  const { t } = useTranslation();
  const { loggedIn, checking } = useAuth();

  if (checking) return null;

  return (
    <Outro
      title={
        <Translation
          i18nKey="economy:barter.outro.title"
          components={{ em: <em /> }}
        />
      }
      sub={
        loggedIn
          ? t("economy:barter.outro.memberSub")
          : t("economy:barter.outro.sub")
      }
    >
      {loggedIn ? (
        <Button to={routes.mentorship} size="lg">
          {t("economy:barter.outro.memberCta")}
        </Button>
      ) : (
        <JoinCta source="barter" size="lg" hasNextStepLine />
      )}
    </Outro>
  );
}
