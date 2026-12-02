import type { AdminTone } from "./ui";
import type { JoinRequestView } from "./api/useJoinRequests";

/**
 * The status chip of a closed join request: its catalog key and tone. A
 * `superseded` request (SEC-157) was closed by the applicant's confirmed
 * filing with no staff decision, so it reads as its own status and gets no
 * review actions.
 */
export function joinRequestStatusChip(status: JoinRequestView["status"]): {
  labelKey: string;
  tone: AdminTone;
} {
  switch (status) {
    case "approved":
      return { labelKey: "admin:members.verify.status.approved", tone: "jade" };
    case "superseded":
      return {
        labelKey: "admin:joinRequests.status.superseded",
        tone: "ghost",
      };
    default:
      return {
        labelKey: "admin:members.verify.status.declined",
        tone: "ghost",
      };
  }
}
