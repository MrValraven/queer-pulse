import { useAuth } from "../../app/providers/authContext";
import { routes } from "../../app/routeMap";
import { Button, Outro } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { JoinCta } from "../auth/JoinCta";

/**
 * The outro at the foot of the about page. Request-invite is guest-only, and
 * the guest title is itself an invitation, so members get their own title, a
 * line and a button into the feed instead. It stays hidden while the session
 * check runs, so a signed-in member never sees the guest pitch flash.
 */
export function AboutOutro() {
  const { t } = useTranslation();
  const { loggedIn, checking } = useAuth();

  if (checking) return null;

  return (
    <Outro
      title={
        <Translation
          i18nKey={
            loggedIn
              ? "marketing:about.outro.memberTitle"
              : "marketing:about.outro.title"
          }
          components={{ em: <em /> }}
        />
      }
      sub={
        loggedIn
          ? t("marketing:about.outro.memberSub")
          : t("marketing:about.outro.sub")
      }
    >
      {loggedIn ? (
        <Button size="lg" to={routes.feed}>
          {t("marketing:about.outro.memberCta")}
        </Button>
      ) : (
        <JoinCta source="about" size="lg" hasNextStepLine />
      )}
    </Outro>
  );
}
