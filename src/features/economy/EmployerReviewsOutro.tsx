import { useAuth } from "../../app/providers/authContext";
import { routes } from "../../app/routeMap";
import { Button, Outro } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { JoinCta } from "../auth/JoinCta";

/**
 * The outro at the foot of the employer reviews page. Request-invite is
 * guest-only, so members get a line and a button into the job board
 * instead. It stays hidden while the session check runs, so a signed-in
 * member never sees the guest pitch flash.
 */
export function EmployerReviewsOutro() {
  const { t } = useTranslation();
  const { loggedIn, checking } = useAuth();

  if (checking) return null;

  return (
    <Outro
      title={
        <Translation
          i18nKey="economy:employerReviews.outro.title"
          components={{ em: <em /> }}
        />
      }
      sub={
        loggedIn
          ? t("economy:employerReviews.outro.memberSub")
          : t("economy:employerReviews.outro.sub")
      }
    >
      {loggedIn ? (
        <Button to={routes.jobs} variant="primary" size="lg">
          {t("economy:employerReviews.outro.memberCta")}
        </Button>
      ) : (
        <JoinCta source="employer_reviews" size="lg" hasNextStepLine />
      )}
    </Outro>
  );
}
