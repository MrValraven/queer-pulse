import { useState } from "react";
import { Link } from "react-router-dom";
import { Button, Collapse } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { memberRefToPerson } from "../../shared/api/refs";
import type { VolunteerTeamInviteDTO } from "./api/volunteering.api";
import { useMyTeamInvites, useTeamAnswer } from "./api/useTeamInvites";
import { teamInviteErrorMessage } from "./volunteerTeamInviteError";
import { volunteerOpportunityPath } from "./volunteerPaths";
import s from "./VolunteerPage.module.css";

/**
 * SEC-112. The invitee's side of a team invite: every opportunity whose poster
 * named the viewer on its team and that still waits on their answer, each with
 * Accept and Decline. Mounted on `/about/volunteer` for a signed-in member
 * only, beside `VolunteerContributionCard`, since
 * `GET /volunteering/me/team-invites` sits behind `ActiveMemberGuard`.
 *
 * Folds in only when there is at least one invite, so the page grows no empty
 * panel. An answered invite leaves the list once the read refreshes.
 */
export function VolunteerTeamInvitesCard() {
  const { t } = useTranslation();
  const { data: invites = [] } = useMyTeamInvites();
  const heading = t("marketing:volunteerTeam.invites.title");

  return (
    <Collapse isOpen={invites.length > 0}>
      <section className={s.teamInvites} aria-label={heading}>
        <h2 className={s.contributionTitle}>{heading}</h2>
        <p className={s.contributionNote}>
          {t("marketing:volunteerTeam.invites.note")}
        </p>
        <ul className={s.teamInviteList}>
          {invites.map((invite) => (
            <TeamInviteRow key={invite.slug} invite={invite} />
          ))}
        </ul>
      </section>
    </Collapse>
  );
}

function TeamInviteRow({ invite }: { invite: VolunteerTeamInviteDTO }) {
  const { t } = useTranslation();
  const answer = useTeamAnswer();
  const [error, setError] = useState<string | null>(null);
  const poster = memberRefToPerson(invite.poster, t);

  const respond = (choice: "accept" | "decline") => {
    setError(null);
    answer.mutate(
      { slug: invite.slug, answer: choice },
      { onError: (failure) => setError(teamInviteErrorMessage(failure, t)) },
    );
  };

  return (
    <li className={s.teamInviteRow}>
      <div>
        <Link
          to={volunteerOpportunityPath(invite.slug)}
          className={s.teamInviteRole}
        >
          {t("marketing:volunteerTeam.invites.roleAtOrg", {
            role: invite.role,
            org: invite.org,
          })}
        </Link>
        {poster && (
          <p className={s.contributionNote}>
            {t("marketing:volunteerTeam.invites.invitedBy", {
              name: poster.name,
            })}
          </p>
        )}
      </div>
      <div className={s.teamInviteActions}>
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
      <Collapse isOpen={error !== null} className={s.teamInviteError}>
        <p role="alert" className={s.contributionNote}>
          {error}
        </p>
      </Collapse>
    </li>
  );
}
