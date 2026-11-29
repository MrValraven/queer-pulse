import { useId } from "react";
import {
  Button,
  Collapse,
  FadeIn,
  SkeletonBlock,
} from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import {
  CommunitiesQuickLinks,
  CommunitiesQuickLinksSkeleton,
} from "./CommunitiesQuickLinks";
import { CommunitiesTodosRow } from "./CommunitiesTodosRow";
import type { CommunitiesHomeData } from "./useCommunitiesHomeData";
import styles from "./CommunitiesYourBand.module.css";

/**
 * The "Your communities" band between the `/communities` header and the
 * directory: a heading with the count and "Show only my communities", a
 * strip of quick links back into each community, then the moderator to-dos
 * as one compact row. The full cards live in the directory below, and the
 * weekly digest sits with the pulse after it.
 *
 * While the membership map resolves the band holds its heading and strip as
 * placeholders at their final height, so the real content swaps in place and
 * the directory below never moves. It folds away only for a viewer who turns
 * out to belong to no community.
 *
 * `homeData.live` is the mode switch: an object in live mode (fed by
 * `GET /me/communities/digest`) and `null` in demo mode, where every block
 * reads the mock registry.
 */
export function CommunitiesYourBand({
  homeData,
  isResolving,
  isShown,
  onShowOnlyJoined,
}: {
  homeData: CommunitiesHomeData;
  /** The membership map is still in flight: the band shows placeholders. */
  isResolving: boolean;
  /** The map landed with at least one top-level community. */
  isShown: boolean;
  onShowOnlyJoined: () => void;
}) {
  const { t } = useTranslation();
  const headingId = useId();
  const { myCommunities } = homeData;

  return (
    <Collapse isOpen={isResolving || isShown}>
      <section
        className={styles.band}
        aria-labelledby={isResolving ? undefined : headingId}
        aria-busy={isResolving ? true : undefined}
      >
        <div className={styles.headRow}>
          {isResolving ? (
            <SkeletonBlock className={styles.headingSkeleton} />
          ) : (
            <FadeIn as="h2" id={headingId} className={styles.heading}>
              {t("communities:yourBand.heading", {
                count: myCommunities.length,
              })}
            </FadeIn>
          )}
          <Button variant="quiet" size="sm" onClick={onShowOnlyJoined}>
            {t("communities:yourBand.showOnly")}
          </Button>
        </div>

        {isResolving ? (
          <CommunitiesQuickLinksSkeleton />
        ) : (
          <FadeIn>
            <CommunitiesQuickLinks communities={myCommunities} />
          </FadeIn>
        )}

        {/* Moderation to-dos (PRD-144). Each count links into the
            mod-console pane that clears it, and a viewer who staffs nothing
            gets no row in any state. It stays mounted while the map
            resolves (folded, since no role is known yet), so it opens with
            the fold animation once it has something to say. */}
        <CommunitiesTodosRow homeData={homeData} />
      </section>
    </Collapse>
  );
}
