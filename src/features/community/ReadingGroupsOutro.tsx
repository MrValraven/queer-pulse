import { useAuth } from "../../app/providers/authContext";
import { routes } from "../../app/routeMap";
import { Button, Outro } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { JoinCta } from "../auth/JoinCta";

/**
 * The outro at the foot of the reading groups page. Request-invite is
 * guest-only, so members get a line and a button into communities instead.
 * It stays hidden while the session check runs, so a signed-in member never
 * sees the guest pitch flash.
 */
export function ReadingGroupsOutro() {
  const { t } = useTranslation();
  const { loggedIn, checking } = useAuth();

  if (checking) return null;

  return (
    <Outro
      title={
        <Translation
          i18nKey="community:readingGroups.outro.title"
          components={{ em: <em /> }}
        />
      }
      sub={
        loggedIn
          ? t("community:readingGroups.outro.memberSub")
          : t("community:readingGroups.outro.sub")
      }
    >
      {loggedIn ? (
        <Button to={routes.communities} variant="primary" size="lg">
          {t("community:readingGroups.outro.memberCta")}
        </Button>
      ) : (
        <JoinCta source="reading_groups" size="lg" hasNextStepLine />
      )}
    </Outro>
  );
}
