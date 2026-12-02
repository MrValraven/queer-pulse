import { useState } from "react";
import { Button, Collapse } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { Person } from "../../shared/api/refs";
import type { MyTeamStatus } from "./api/volunteering.api";
import { useTeamAnswer, type TeamAnswer } from "./api/useTeamInvites";
import { teamInviteErrorMessage } from "./volunteerTeamInviteError";
import styles from "./VolunteerOpportunityPage.module.css";

/**
 * SEC-112. The viewer's own place on this opportunity's team, on its detail
 * page:
 *
 *  - an invitee sees Accept and Decline (a team invite notification lands
 *    here), and is named in "Who's already in" only after accepting;
 *  - an accepted teammate sees "Leave team", which takes their name off;
 *  - the poster sees who they invited and has not answered yet, a list no
 *    other viewer is sent.
 *
 * Renders nothing for everyone else. The detail refetches after an answer, so
 * the card follows the server's `myTeamStatus`.
 */
export function VolunteerTeamStatusCard({
  slug,
  myTeamStatus,
  pendingTeam,
}: {
  slug: string;
  myTeamStatus: MyTeamStatus;
  pendingTeam: Person[];
}) {
  const { t } = useTranslation();
  const answer = useTeamAnswer();
  const [error, setError] = useState<string | null>(null);
  const hasPending = pendingTeam.length > 0;

  const respond = (choice: TeamAnswer) => {
    setError(null);
    answer.mutate(
      { slug, answer: choice },
      { onError: (failure) => setError(teamInviteErrorMessage(failure, t)) },
    );
  };

  return (
    <Collapse isOpen={myTeamStatus !== null || hasPending}>
      <section className={styles.teamStatus}>
        {myTeamStatus === "invited" && (
          <>
            <p className={styles.teamStatusText}>
              {t("marketing:volunteerTeam.status.invited")}
            </p>
            <div className={styles.teamStatusActions}>
              <Button
                variant="primary"
                size="sm"
                onClick={() => respond("accept")}
                aria-busy={answer.isPending}
                disabled={answer.isPending}
              >
                {t("marketing:volunteerTeam.actions.accept")}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => respond("decline")}
                disabled={answer.isPending}
              >
                {t("marketing:volunteerTeam.actions.decline")}
              </Button>
            </div>
          </>
        )}
        {myTeamStatus === "accepted" && (
          <>
            <p className={styles.teamStatusText}>
              {t("marketing:volunteerTeam.status.accepted")}
            </p>
            <div className={styles.teamStatusActions}>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => respond("leave")}
                aria-busy={answer.isPending}
                disabled={answer.isPending}
              >
                {t("marketing:volunteerTeam.actions.leave")}
              </Button>
            </div>
          </>
        )}
        {hasPending && (
          <p className={styles.teamStatusText}>
            {t("marketing:volunteerTeam.status.pendingForPoster", {
              names: pendingTeam.map((person) => person.name).join(", "),
              count: pendingTeam.length,
            })}
          </p>
        )}
        <Collapse isOpen={error !== null}>
          <p role="alert" className={styles.teamStatusText}>
            {error}
          </p>
        </Collapse>
      </section>
    </Collapse>
  );
}
