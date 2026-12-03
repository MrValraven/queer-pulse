import { Link } from "react-router-dom";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { type DirectoryPlace } from "./directoryPlaces";
import { routes } from "../../app/routeMap";
import { useDirectorySource } from "./api/useDirectorySource";
import { TINT } from "./directoryAsideTint";
import { DirectoryUpcoming } from "./DirectoryUpcoming";
import s from "./DirectorySpacePage.module.css";

interface Props {
  place: DirectoryPlace;
  preview: boolean;
}

/** Two small, independently-conditional aside cards: "what's happening here"
 * for a place with upcoming gatherings, and a "members here lately" roster
 * when the directory source has one (`membersHereLately`, demo only). Grouped
 * in one file since neither is big enough to warrant its own
 * (see component-decomposition's "several small components per file" allowance).
 *
 * Upcoming gatherings lead: a night already booked at this venue can change a
 * plan, which is more than a roster of who dropped by can do. */
export function DirectoryAsideExtras({ place, preview }: Props) {
  const { t } = useTranslation();
  const source = useDirectorySource();
  const membersHereLately = source.membersHereLately(place.slug);

  return (
    <>
      {place.upcoming && place.upcoming.length > 0 && (
        <div className={s.sideCard}>
          <h4>
            {t(
              place.upcoming.every((event) => event.role === "runBy")
                ? "marketing:directory.detail.upcomingRunBy"
                : "marketing:directory.detail.upcomingHere",
            )}
          </h4>
          <DirectoryUpcoming
            upcoming={place.upcoming}
            placeName={place.name}
            preview={preview}
          />
        </div>
      )}

      {/* "Members here lately" is a fabricated demo roster (directorySpace.data)
          with no per-place backing from the API. The live adapter answers an
          empty list, so real business pages never display invented
          visitors. */}
      {membersHereLately.length > 0 && (
        <div className={s.sideCard}>
          <h4>{t("marketing:directory.detail.membersHereLately")}</h4>
          <div className={s.whoHere}>
            {membersHereLately.map((member) => (
              <div key={member.initials} className={s.whoRow}>
                <span className={[s.whoAv, TINT[member.tint]].join(" ")}>
                  {member.initials}
                </span>
                <Link to={routes.members}>{member.name}</Link>
                <span className={s.whoWhen}>{t(member.whenKey)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
