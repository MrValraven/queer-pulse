import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCheck,
  FiClock,
  FiLock,
  FiLogIn,
  FiMail,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { useAuth } from "../../../app/providers/authContext";
import { Button, ImageSlot, Tag, TagRow } from "../../../shared/components/ui";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type {
  AccessTier,
  CommunityType,
} from "../../communities/api/communities.api";
import {
  CARD_TAG_DISPLAY_CAP,
  COMMUNITY_TAG_LABEL_KEY,
} from "../../communities/communityTags.data";
import { EditableText } from "../landingEdit/EditableText";
import { useLandingEdit } from "../landingEdit/landingEditContext";
import { useLandingSlotProps } from "../landingEdit/useLandingSlotProps";
import type { CommunitySpotlightView } from "./communitySpotlightView";
import { Face, FaceStrip, FeatureChips } from "./FeaturedCommunityCardParts";
import spot from "./Communities.module.css";
import styles from "./FeaturedCommunityCard.module.css";

const ACCESS: Record<
  AccessTier,
  { labelKey: string; icon: IconType; open?: boolean }
> = {
  public: {
    labelKey: "homepage:communities.access.open",
    icon: FiLogIn,
    open: true,
  },
  request: { labelKey: "homepage:communities.access.request", icon: FiCheck },
  invite: { labelKey: "homepage:communities.access.invite", icon: FiMail },
  private: { labelKey: "homepage:communities.access.private", icon: FiLock },
};

const CATEGORY_LABEL_KEY: Record<CommunityType, string> = {
  social: "homepage:communities.category.social",
  arts: "homepage:communities.category.arts",
  activism: "homepage:communities.category.activism",
  support: "homepage:communities.category.support",
  sports: "homepage:communities.category.sports",
  professional: "homepage:communities.category.professional",
};

export function FeaturedCommunityCardItem({
  view,
  onHowItWorksClick,
}: {
  view: CommunitySpotlightView;
  onHowItWorksClick: () => void;
}) {
  const { t } = useTranslation();
  // Signed in, the card's action opens the community itself; the explainer
  // is for visitors who cannot get in yet. Mirrors `HousingExplainerCta`.
  const { loggedIn } = useAuth();
  // Inside the landing editor nothing on the card navigates or opens a
  // modal: a click only selects the card.
  const isEditing = useLandingEdit() !== null;
  const slotProps = useLandingSlotProps(view.key);
  const access = ACCESS[view.accessTier];
  const AccessIcon = access.icon;
  return (
    <article className={[spot.spot, styles.card].join(" ")} {...slotProps}>
      <div className={spot.spotMedia}>
        <span className={styles.badge}>
          {t(CATEGORY_LABEL_KEY[view.category])}
        </span>
        <ImageSlot
          className={spot.glimpse}
          tint={view.tint}
          src={view.coverUrl}
          alt={view.coverUrl ? view.name : ""}
          placeholder={view.name}
          radius={0}
          height="100%"
        />
      </div>

      <div className={spot.spotBody}>
        <h3 className={spot.spotName}>
          {isEditing ? (
            <span className={styles.nameLink}>{view.name}</span>
          ) : (
            <Link to={view.to} className={styles.nameLink}>
              {view.name}
            </Link>
          )}
        </h3>

        {(view.blurb || isEditing) && (
          <p className={spot.spotDesc}>
            <EditableText featureId={view.key} field="blurb">
              {view.blurb}
            </EditableText>
          </p>
        )}

        {view.tags && view.tags.length > 0 && (
          <TagRow>
            {view.tags.slice(0, CARD_TAG_DISPLAY_CAP).map((tagId) => (
              <Tag key={tagId}>
                {COMMUNITY_TAG_LABEL_KEY[tagId]
                  ? t(COMMUNITY_TAG_LABEL_KEY[tagId])
                  : tagId}
              </Tag>
            ))}
          </TagRow>
        )}

        <div className={spot.spotCols}>
          <div className={spot.spotMain}>
            {view.features.length > 0 && (
              <>
                <div className={spot.whhLab}>
                  {t("homepage:communities.spotlight.whatYouGet")}
                </div>
                <FeatureChips features={view.features} />
              </>
            )}
          </div>

          <div className={spot.spotSide}>
            {view.owner && (
              <span className={spot.host}>
                <span className={spot.avwrap}>
                  <Face face={view.owner} />
                </span>
                <Translation
                  i18nKey="homepage:communities.spotlight.keptByName"
                  values={{ name: view.owner.name }}
                  components={{ b: <b /> }}
                />
              </span>
            )}

            <div className={spot.cmeta}>
              <span
                className={[spot.mi, access.open && spot.miOpen]
                  .filter(Boolean)
                  .join(" ")}
              >
                <AccessIcon aria-hidden />
                {t(access.labelKey)}
              </span>
              <span className={spot.mi}>
                <FiClock aria-hidden />
                {t("homepage:communities.spotlight.sinceLabel", {
                  year: view.foundedYear,
                })}
              </span>
            </div>
          </div>
        </div>

        <div className={spot.spotFoot}>
          <div className={spot.roster}>
            <FaceStrip faces={view.faces} more={view.facesMore} />
            <span className={styles.memberCount}>
              {t("homepage:liveCommunities.memberCount", {
                count: view.memberCount,
              })}
            </span>
          </div>
          <div className={spot.actions}>
            {isEditing ? (
              <Button variant="primary" tabIndex={-1} aria-hidden>
                {t(
                  loggedIn
                    ? "homepage:communities.viewCommunityCta"
                    : "homepage:communities.howCommunitiesWorkCta",
                )}{" "}
                <FiArrowRight aria-hidden />
              </Button>
            ) : loggedIn ? (
              <Button variant="primary" to={view.to}>
                {t("homepage:communities.viewCommunityCta")}{" "}
                <FiArrowRight aria-hidden />
              </Button>
            ) : (
              <Button variant="primary" onClick={onHowItWorksClick}>
                {t("homepage:communities.howCommunitiesWorkCta")}{" "}
                <FiArrowRight aria-hidden />
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
