import {
  FadeIn,
  EmptyState,
  LoadErrorState,
  SkeletonAvatar,
  SkeletonLine,
} from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import {
  HubExcerptCard,
  HubPulseCard,
  type HubExcerpt,
  type HubPost,
} from "./HubPulseCard";
import styles from "./CommunitiesHomePage.module.css";

type PulseItem = {
  post: HubPost["post"];
  communityName: string;
  communitySlug: string;
};

/** `hasAuthor` mirrors the card the skeleton stands in for: the demo card
 *  carries an author avatar and name, the live digest card carries neither
 *  (the endpoint sends no author), so its placeholder must not promise one. */
function PulseSkeleton({ hasAuthor = true }: { hasAuthor?: boolean }) {
  return (
    <>
      {Array.from({ length: 4 }).map((_, i) => (
        <div className={styles.pulseCard} key={i}>
          <SkeletonLine width="30%" height={11} style={{ marginBottom: 14 }} />
          {hasAuthor ? (
            <div style={{ display: "flex", gap: 11, alignItems: "center" }}>
              <SkeletonAvatar size={36} />
              <SkeletonLine width="40%" height={12} />
            </div>
          ) : (
            <SkeletonLine width="22%" height={11} />
          )}
          <SkeletonLine height={12} style={{ margin: "14px 0 6px" }} />
          <SkeletonLine width="80%" height={12} />
        </div>
      ))}
    </>
  );
}

export function CommunitiesHomePulse({
  loading,
  pulse,
}: {
  loading: boolean;
  pulse: PulseItem[];
}) {
  const { t } = useTranslation();
  return (
    <>
      <h2 className={styles.feedLbl}>{t("communities:hub.pulse.label")}</h2>
      {loading ? (
        <PulseSkeleton />
      ) : pulse.length === 0 ? (
        <EmptyState
          compact
          title={t("communities:hub.pulse.empty.title")}
          description={t("communities:hub.pulse.empty.description")}
        />
      ) : (
        pulse.map((item, i) => (
          <FadeIn key={item.post.id} delay={Math.min(i, 8) * 55}>
            <HubPulseCard item={item} />
          </FadeIn>
        ))
      )}
    </>
  );
}

/**
 * The live cross-community pulse: post excerpts from
 * `GET /me/communities/digest`, one request for every community you belong to.
 *
 * Three distinct states, because collapsing them is the bug this replaced. A
 * failed digest shows `LoadErrorState` with a retry, because the quiet
 * "nothing happening" copy would report an outage as calm. The empty
 * state is only reached once the request has succeeded and genuinely returned
 * no posts in the last seven days, which for a real member of quiet
 * communities is true.
 */
export function CommunitiesHomeLivePulse({
  isLoading,
  isError,
  onRetry,
  excerpts,
}: {
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  excerpts: HubExcerpt[];
}) {
  const { t } = useTranslation();
  return (
    <>
      <h2 className={styles.feedLbl}>{t("communities:hub.pulse.label")}</h2>
      {isLoading ? (
        <PulseSkeleton hasAuthor={false} />
      ) : isError ? (
        <LoadErrorState compact onRetry={onRetry} />
      ) : excerpts.length === 0 ? (
        <EmptyState
          compact
          title={t("communities:hub.pulse.empty.title")}
          description={t("communities:hub.pulse.empty.description")}
        />
      ) : (
        excerpts.map((item, index) => (
          <FadeIn key={item.postId} delay={Math.min(index, 8) * 55}>
            <HubExcerptCard item={item} />
          </FadeIn>
        ))
      )}
    </>
  );
}
