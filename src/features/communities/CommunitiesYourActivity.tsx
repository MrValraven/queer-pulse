import { Collapse } from "../../shared/components/ui";
import { useSimulatedLoad } from "../../shared/hooks";
import { CommunitiesHomeDigest } from "./CommunitiesHomeDigest";
import { CommunitiesHomeSidebar } from "./CommunitiesHomeSidebar";
import {
  CommunitiesHomeLivePulse,
  CommunitiesHomePulse,
} from "./CommunitiesHomeFeed";
import type { CommunitiesHomeData } from "./useCommunitiesHomeData";
import styles from "./CommunitiesHomePage.module.css";

/**
 * What follows the `/communities` directory for a viewer with memberships:
 * the weekly digest, then the cross-community pulse beside the
 * upcoming-events rail, so the week's numbers sit with the week's posts.
 * Suggestions live in the directory's own "Suggested for you" band above.
 * It folds open with the "Your communities" band above the directory.
 *
 * `homeData.live` is the mode switch, as in the band: live reads the digest,
 * demo reads the mock registry. In live mode the digest block waits for the
 * week: it folds in once the digest lands and stays away while it is in
 * flight or after it failed (the pulse carries that failure).
 */
export function CommunitiesYourActivity({
  homeData,
  isShown,
}: {
  homeData: CommunitiesHomeData;
  isShown: boolean;
}) {
  // A demo-prototype device: the mock pulse has nothing to wait for, so the
  // half-second placeholder stands in for a fetch. Live mode has a real one.
  const isSimulatedLoading = useSimulatedLoad(500);
  const { demo, live } = homeData;
  const upcomingCounts = live?.upcoming ?? [];
  const hasSidebar = demo.upcoming.length > 0 || upcomingCounts.length > 0;
  const digest = live ? live.digest : demo.digest;

  return (
    <Collapse isOpen={isShown}>
      <div className={styles.belowGrid}>
        <Collapse isOpen={digest !== null}>
          {digest && <CommunitiesHomeDigest digest={digest} />}
        </Collapse>
        {/* The rail only exists when it has something in it, so the column
            drops and the feed takes the full width. */}
        <div
          className={[styles.layout, !hasSidebar && styles.layoutFull]
            .filter(Boolean)
            .join(" ")}
        >
          <div>
            {live ? (
              <CommunitiesHomeLivePulse
                isLoading={live.isLoading}
                isError={live.isError}
                onRetry={live.refetch}
                excerpts={live.pulse}
              />
            ) : (
              <CommunitiesHomePulse
                loading={isSimulatedLoading}
                pulse={demo.pulse}
              />
            )}
          </div>

          {hasSidebar && (
            <CommunitiesHomeSidebar
              upcoming={demo.upcoming}
              upcomingCounts={upcomingCounts}
            />
          )}
        </div>
      </div>
    </Collapse>
  );
}
