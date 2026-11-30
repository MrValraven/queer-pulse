import { useAuth } from "../../app/providers/authContext";
import { routes } from "../../app/routeMap";
import { Button, Outro } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { JoinCta } from "../auth/JoinCta";

/**
 * The outro at the foot of the family building page. Request-invite is
 * guest-only, so members get a line and a button into the forum instead, where
 * they can ask people building families of their own. It stays hidden while
 * the session check runs, so a signed-in member never sees the guest pitch
 * flash.
 */
export function FamilyOutro() {
  const { t } = useTranslation();
  const { loggedIn, checking } = useAuth();

  if (checking) return null;

  return (
    <Outro
      title={
        <Translation
          i18nKey="community:family.outro.title"
          components={{ em: <em /> }}
        />
      }
      sub={
        loggedIn
          ? t("community:family.outro.memberSub")
          : t("community:family.outro.sub")
      }
    >
      {loggedIn ? (
        <Button to={routes.forum} variant="primary" size="lg">
          {t("community:family.outro.memberCta")}
        </Button>
      ) : (
        <JoinCta source="family" size="lg" hasNextStepLine />
      )}
    </Outro>
  );
}
