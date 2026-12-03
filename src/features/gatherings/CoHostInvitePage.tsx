import { Link, useNavigate, useParams } from "react-router-dom";
import { FiArrowLeft, FiUserPlus } from "react-icons/fi";
import { PageShell } from "../../shared/components/layout";
import { Button, EmptyState } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useToast } from "../../shared/components/feedback/useToast";
import { routes } from "../../app/routeMap";
import { useCohostInvite } from "./api/useCohostInvite";
import { useRespondCohostInvite } from "./api/useEventMutations";
import { manageGatheringPath } from "./data";
import { useEventSlugRedirect } from "./useEventSlugRedirect";
import { CoHostInviteDetails } from "./CoHostInviteDetails";
import {
  CoHostInviteEventCard,
  CoHostInviteFromCard,
} from "./CoHostInviteCards";
import styles from "./CoHostInvitePage.module.css";

const NOTIFICATIONS = routes.notifications;

export function CoHostInvitePage() {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const { inviteId } = useParams<{ inviteId: string }>();
  const { data: invite, isPending, isError } = useCohostInvite(inviteId);
  // An old link to a renamed event moves to its current slug.
  const isRedirecting = useEventSlugRedirect(invite?.event.slug);
  const respondInvite = useRespondCohostInvite();
  const isResponding = respondInvite.isPending;

  if (isPending || isRedirecting) {
    return (
      <PageShell>
        <div className={styles.page} />
      </PageShell>
    );
  }

  if (isError || !invite) {
    return (
      <PageShell>
        <div className={styles.page}>
          <EmptyState
            icon={<FiUserPlus aria-hidden />}
            title={t("gatherings:cohostInvite.notFoundTitle")}
            description={t("gatherings:cohostInvite.notFoundDescription")}
            action={{
              label: t("gatherings:cohostInvite.back"),
              to: NOTIFICATIONS,
            }}
          />
        </div>
      </PageShell>
    );
  }

  const hostName = invite.inviter.firstName;

  if (invite.status !== "pending") {
    return (
      <PageShell>
        <div className={styles.page}>
          <EmptyState
            icon={<FiUserPlus aria-hidden />}
            title={t("gatherings:cohostInvite.alreadyRespondedTitle")}
            description={
              invite.status === "accepted"
                ? t("gatherings:cohostInvite.alreadyAcceptedDescription", {
                    host: hostName,
                  })
                : t("gatherings:cohostInvite.alreadyDeclinedDescription", {
                    host: hostName,
                  })
            }
            action={{
              label: t("gatherings:cohostInvite.back"),
              to: NOTIFICATIONS,
            }}
          />
        </div>
      </PageShell>
    );
  }

  // The toast and the move happen once the server says yes. A refusal keeps
  // the member here: the hook shows the line named by the refusal's code.
  const accept = () => {
    if (!inviteId || isResponding) return;
    respondInvite.mutate(
      { id: inviteId, action: "accept" },
      {
        onSuccess: () => {
          showToast(
            t("gatherings:cohostInvite.acceptedToast", { host: hostName }),
            "success",
            3500,
          );
          void navigate(manageGatheringPath(invite.event.slug));
        },
      },
    );
  };
  const decline = () => {
    if (!inviteId || isResponding) return;
    respondInvite.mutate(
      { id: inviteId, action: "decline" },
      {
        onSuccess: () => {
          showToast(
            t("gatherings:cohostInvite.declinedToast", { host: hostName }),
            "info",
            3000,
          );
          void navigate(NOTIFICATIONS);
        },
      },
    );
  };

  return (
    <PageShell>
      <div className={styles.page}>
        <Link to={NOTIFICATIONS} className={styles.back}>
          <FiArrowLeft aria-hidden /> {t("gatherings:cohostInvite.back")}
        </Link>

        <div className={styles.hero}>
          <span className={styles.eyebrow}>
            {t("gatherings:cohostInvite.eyebrow")}
          </span>
          <h1 className={styles.h1}>
            <Translation
              i18nKey="gatherings:cohostInvite.title"
              values={{ host: hostName }}
              components={{ em: <em /> }}
            />
          </h1>
        </div>

        <CoHostInviteFromCard
          inviter={invite.inviter}
          replyByDate={invite.replyByDate}
        />

        <CoHostInviteEventCard event={invite.event} message={invite.message} />

        <CoHostInviteDetails
          role={invite.role}
          commitment={invite.commitment}
          host={hostName}
        />

        <div className={styles.actions}>
          <div className={styles.actionsRight}>
            <Button variant="ghost" onClick={decline} disabled={isResponding}>
              {t("gatherings:cohostInvite.declineCta")}
            </Button>
            <Button variant="primary" onClick={accept} disabled={isResponding}>
              {t("gatherings:cohostInvite.acceptCta", { host: hostName })}
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
