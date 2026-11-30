import { useAuth } from "../../app/providers/authContext";
import { routes } from "../../app/routeMap";
import { Button, Outro } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { requestInvitePath } from "../auth/api/joinRequestSource";

/**
 * The outro at the foot of the legal rights page. Request-invite is guest-only, so
 * members get a line and a button into employer reviews instead. It stays hidden
 * while the session check runs, so a signed-in member never sees the guest
 * pitch flash.
 */
export function LegalOutro() {
  const { t } = useTranslation();
  const { loggedIn, checking } = useAuth();

  if (checking) return null;

  return (
    <Outro
      title={
        <Translation
          i18nKey="resources:legal.outro.title"
          components={{ em: <em /> }}
        />
      }
      sub={
        loggedIn
          ? t("resources:legal.outro.memberSub")
          : t("resources:legal.outro.sub")
      }
    >
      <Button
        to={loggedIn ? routes.employerReviews : requestInvitePath("legal")}
        variant="primary"
        size="lg"
      >
        {loggedIn
          ? t("resources:legal.outro.memberCta")
          : t("resources:legal.outro.requestInviteCta")}
      </Button>
    </Outro>
  );
}
