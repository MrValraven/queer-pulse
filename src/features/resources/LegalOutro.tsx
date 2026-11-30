import { useAuth } from "../../app/providers/authContext";
import { routes } from "../../app/routeMap";
import { Button, Outro } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { JoinCta } from "../auth/JoinCta";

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
      {loggedIn ? (
        <Button to={routes.employerReviews} variant="primary" size="lg">
          {t("resources:legal.outro.memberCta")}
        </Button>
      ) : (
        <JoinCta source="legal" size="lg" hasNextStepLine />
      )}
    </Outro>
  );
}
