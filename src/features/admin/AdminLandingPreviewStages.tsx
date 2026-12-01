import type { ReactNode } from "react";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { cx } from "../../shared/lib/cx";
import type { useLandingFeaturesPublic } from "../homepage/api/useLandingFeatures";
import { ChangemakerGrid } from "../homepage/sections/ChangemakerGrid";
import { landingCommunityToView } from "../homepage/sections/communitySpotlightView";
import { FacesMosaic } from "../homepage/sections/FacesMosaic";
import { FeaturedCommunityCard } from "../homepage/sections/FeaturedCommunityCard";
import {
  memberFeatureToSpotlightView,
  type SpotlightView,
} from "../homepage/sections/spotlightView";
import liveStyles from "../homepage/sections/LiveSections.module.css";
import type { LandingFeatureVM } from "./api/landingFeatures.adapters";
import type {
  LandingChangemakerFeatureDTO,
  LandingSection,
} from "./api/landingFeatures.api";
import {
  bySlug,
  previewChangemakerDTOs,
  previewCommunityDTOs,
  previewGatheringDTOs,
  previewMemberDTOs,
  previewStoryDTOs,
  type CommunityPreviewSplit,
} from "./api/landingPreview.adapters";
import {
  GatheringStage,
  PendingPreviewList,
  PreviewEmptyState,
  StoryStage,
} from "./AdminLandingPreviewFeeds";

/**
 * Picks the homepage section the preview renders for one editor section, and
 * hands it to `children` with whether it has anything in it (an empty
 * section shows the empty state and no editing hint). Every stage reuses the
 * homepage's own components.
 */
export function PreviewStage({
  section,
  features,
  publicFeed,
  activeFeatureId,
  onSelectFeature,
  children,
}: {
  section: LandingSection;
  features: LandingFeatureVM[];
  publicFeed: ReturnType<typeof useLandingFeaturesPublic>;
  activeFeatureId: string | null;
  onSelectFeature: (featureId: string) => void;
  children: (body: { stage: ReactNode; hasContent: boolean }) => ReactNode;
}) {
  let stage: ReactNode;
  let hasContent: boolean;
  if (section === "member") {
    const views = previewMemberDTOs(features, bySlug(publicFeed.members)).map(
      memberFeatureToSpotlightView,
    );
    hasContent = views.length > 0;
    stage = (
      <MemberStage
        views={views}
        activeFeatureId={activeFeatureId}
        onSelectFeature={onSelectFeature}
      />
    );
  } else if (section === "community") {
    const split = previewCommunityDTOs(
      features,
      bySlug(publicFeed.communities),
    );
    hasContent = split.enriched.length + split.pending.length > 0;
    stage = <CommunityStage split={split} />;
  } else if (section === "gathering") {
    const split = previewGatheringDTOs(features, bySlug(publicFeed.gatherings));
    hasContent = split.enriched.length + split.pending.length > 0;
    stage = <GatheringStage split={split} />;
  } else if (section === "story") {
    const split = previewStoryDTOs(features, bySlug(publicFeed.stories));
    hasContent = split.enriched.length + split.pending.length > 0;
    stage = <StoryStage split={split} />;
  } else {
    const items = previewChangemakerDTOs(
      features,
      bySlug(publicFeed.changemakers),
    );
    hasContent = items.length > 0;
    stage = <ChangemakerStage items={items} />;
  }
  return children({
    stage: hasContent ? stage : <PreviewEmptyState />,
    hasContent,
  });
}

/**
 * The same mosaic the public homepage renders, held on the selected slot: the
 * rail picks the featured member, and picking a face in the mosaic selects
 * that member's slot in the rail. Rotation stays off while editing.
 */
function MemberStage({
  views,
  activeFeatureId,
  onSelectFeature,
}: {
  views: SpotlightView[];
  activeFeatureId: string | null;
  onSelectFeature: (featureId: string) => void;
}) {
  const { t } = useTranslation();
  // A hidden slot has no face here; the empty key keeps the mosaic still on
  // its first member, and a click on any face (that one included) selects it.
  const activeKey =
    views.find((view) => view.featureId === activeFeatureId)?.key ?? "";
  const selectByKey = (key: string) => {
    const featureId = views.find((view) => view.key === key)?.featureId;
    if (featureId) onSelectFeature(featureId);
  };
  return (
    <section className={liveStyles.section} data-landing-member-stage="">
      <FacesMosaic
        views={views}
        eyebrow={t("homepage:liveDiscovery.eyebrow")}
        activeKey={activeKey}
        onActiveKeyChange={selectByKey}
      />
    </section>
  );
}

/** The homepage section heading (eyebrow, title, sub), light on plum. */
function StageHead({
  eyebrowKey,
  titleKey,
  subKey,
  isLight = false,
}: {
  eyebrowKey: string;
  titleKey: string;
  subKey: string;
  isLight?: boolean;
}) {
  const { t } = useTranslation();
  return (
    <div className={liveStyles.head}>
      <div className={liveStyles.headText}>
        <div
          className={cx(liveStyles.eyebrow, isLight && liveStyles.eyebrowLight)}
        >
          {t(eyebrowKey)}
        </div>
        <h2 className={cx(liveStyles.title, isLight && liveStyles.titleLight)}>
          <Translation i18nKey={titleKey} components={{ em: <em /> }} />
        </h2>
        <p className={cx(liveStyles.sub, isLight && liveStyles.subLight)}>
          {t(subKey)}
        </p>
      </div>
    </div>
  );
}

function CommunityStage({ split }: { split: CommunityPreviewSplit }) {
  return (
    <section className={liveStyles.section}>
      <div className="wrap">
        <StageHead
          eyebrowKey="homepage:communities.eyebrow"
          titleKey="homepage:communities.title"
          subKey="homepage:liveCommunities.sub"
        />
        <FeaturedCommunityCard
          items={split.enriched.map(landingCommunityToView)}
        />
        <PendingPreviewList items={split.pending} />
      </div>
    </section>
  );
}

function ChangemakerStage({
  items,
}: {
  items: LandingChangemakerFeatureDTO[];
}) {
  return (
    <section className={cx(liveStyles.section, liveStyles.sectionPlum)}>
      <div className="wrap">
        <StageHead
          eyebrowKey="homepage:changeMakers.eyebrow"
          titleKey="homepage:changeMakers.title"
          subKey="homepage:changeMakers.sub"
          isLight
        />
        <ChangemakerGrid items={items} />
      </div>
    </section>
  );
}
