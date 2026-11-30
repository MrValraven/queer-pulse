import { useAuth } from "../../app/providers/authContext";
import { routes } from "../../app/routeMap";
import { Button, Outro } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { requestInvitePath } from "../auth/api/joinRequestSource";

/**
 * The outro at the foot of the partners page. Request-invite is guest-only,
 * so members get the partnership contact form instead, which answers the
 * title's question. It stays hidden while the session check runs, so a
 * signed-in member never sees the guest pitch flash.
 */
export function PartnersOutro() {
  const { t } = useTranslation();
  const { loggedIn, checking } = useAuth();

  if (checking) return null;

  return (
    <Outro
      title={
        <Translation
          i18nKey="marketing:partners.outro.title"
          components={{ em: <em /> }}
        />
      }
      sub={
        loggedIn
          ? t("marketing:partners.outro.memberSub")
          : t("marketing:partners.outro.sub")
      }
    >
      <Button
        size="lg"
        to={
          loggedIn
            ? `${routes.contact}?topic=partnership`
            : requestInvitePath("partners")
        }
      >
        {loggedIn
          ? t("marketing:partners.outro.memberCta")
          : t("common:cta.requestInvite")}
      </Button>
    </Outro>
  );
}
