import { useAuth } from "../../app/providers/authContext";
import { routes } from "../../app/routeMap";
import { Button, Outro } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { requestInvitePath } from "../auth/api/joinRequestSource";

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
      <Button
        to={loggedIn ? routes.communities : requestInvitePath("reading_groups")}
        variant="primary"
        size="lg"
      >
        {loggedIn
          ? t("community:readingGroups.outro.memberCta")
          : t("community:readingGroups.outro.cta")}
      </Button>
    </Outro>
  );
}
