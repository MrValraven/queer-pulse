import { FiArrowRight } from "react-icons/fi";
import { useAuth } from "../../app/providers/authContext";
import { routes } from "../../app/routeMap";
import { Button, Outro } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { JoinCta } from "../auth/JoinCta";

/**
 * The outro at the foot of the arriving page. Request-invite is guest-only,
 * so members get a line and a button into events instead, the quickest way
 * to meet people in person after a move. It stays hidden while the session
 * check runs, so a signed-in member never sees the guest pitch flash.
 */
export function ArrivingOutro() {
  const { t } = useTranslation();
  const { loggedIn, checking } = useAuth();

  if (checking) return null;

  return (
    <Outro
      title={
        <Translation
          i18nKey="marketing:arriving.outro.title"
          components={{ em: <em /> }}
        />
      }
      sub={
        loggedIn
          ? t("marketing:arriving.outro.memberSub")
          : t("marketing:arriving.outro.sub")
      }
    >
      {loggedIn ? (
        <Button to={routes.events} variant="primary" size="lg">
          {t("marketing:arriving.outro.memberCta")} <FiArrowRight aria-hidden />
        </Button>
      ) : (
        <JoinCta source="arriving" size="lg" hasArrow hasNextStepLine />
      )}
    </Outro>
  );
}
