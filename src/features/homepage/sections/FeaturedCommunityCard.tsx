import type { CommunitySpotlightView } from "./communitySpotlightView";
import { FeaturedCommunityCardItem } from "./FeaturedCommunityCardItem";
import { useHowCommunitiesWorkModal } from "../../marketing/useHowCommunitiesWorkModal";
import styles from "./FeaturedCommunityCard.module.css";

/**
 * The live-mode featured-community card, the community analog of
 * `FeaturedSpotlightCard`. Renders each curated community as a rich standalone
 * card (cover, category, blurb, "what you get" chips, owner, access + founding
 * year, roster faces + count) from real data, degrading gracefully where the
 * live feed has nothing to show. Reuses the demo `.spot*` styling so it reads as
 * the same card family the demo showcase uses.
 */
export function FeaturedCommunityCard({
  items,
  fill,
}: {
  items: CommunitySpotlightView[];
  fill?: boolean;
}) {
  const { openModal, modalElement } = useHowCommunitiesWorkModal();
  if (items.length === 0) return null;
  return (
    <div
      className={[styles.list, fill && styles.listFill]
        .filter(Boolean)
        .join(" ")}
    >
      {items.map((view) => (
        <FeaturedCommunityCardItem
          key={view.key}
          view={view}
          onHowItWorksClick={openModal}
        />
      ))}
      {modalElement}
    </div>
  );
}
