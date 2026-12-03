import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { Tag, TagRow } from "../../../shared/components/ui";
import { cx } from "../../../shared/lib/cx";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { useAuth } from "../../../app/providers/authContext";
import { JoinCta } from "../../auth/JoinCta";
import { EditableText } from "../landingEdit/EditableText";
import { useLandingEdit } from "../landingEdit/landingEditContext";
import type { SpotlightView } from "./spotlightView";
import styles from "./FacesMosaic.module.css";

function formatCounter(position: number) {
  return String(position).padStart(2, "0");
}

/**
 * One member: who they are first (name, role and neighbourhood, a few of
 * their own tags), then their words, set upright in the body face so it reads
 * like someone talking to you. Every slide shares one grid cell, so the tile
 * never jumps. In edit mode the role line and the quote become editable, and
 * the role line shows even when empty so a subtitle can be added.
 */
function MosaicQuoteSlide({
  view,
  isActive,
}: {
  view: SpotlightView;
  isActive: boolean;
}) {
  const { t } = useTranslation();
  const { loggedIn: isLoggedIn } = useAuth();
  const isEditing = useLandingEdit() !== null;
  const firstName = view.name.split(" ")[0] ?? view.name;
  const roleLine =
    view.role && (view.hood ? `${view.role} · ${view.hood}` : view.role);
  const nameHeading = (
    <h3 className={styles.name}>
      {view.name}
      {view.pronouns && (
        <span className={styles.pronouns}> ({view.pronouns})</span>
      )}
    </h3>
  );
  return (
    <figure
      className={cx(styles.quoteSlide, isActive && styles.layerActive)}
      aria-hidden={!isActive}
      inert={!isActive}
    >
      <figcaption className={styles.signature}>
        <div className={styles.nameRow}>
          {isLoggedIn ? (
            <Link to={view.to} className={styles.nameLink}>
              {nameHeading}
            </Link>
          ) : (
            nameHeading
          )}
          {view.verified && (
            <span
              className={styles.verifiedMark}
              title={t("homepage:discovery.verifiedBadge")}
            >
              <FiCheck aria-hidden />
              <span className={styles.visuallyHidden}>
                {t("homepage:discovery.verifiedBadge")}
              </span>
            </span>
          )}
        </div>
        {(roleLine || isEditing) && (
          <EditableText featureId={view.featureId} field="subtitle">
            <p className={styles.role}>{roleLine}</p>
          </EditableText>
        )}
        {view.tags.length > 0 && (
          <TagRow className={styles.tags}>
            {view.tags.slice(0, 3).map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </TagRow>
        )}
      </figcaption>
      <blockquote className={styles.quote}>
        <EditableText featureId={view.featureId} field="quote">
          <p>{view.quote}</p>
        </EditableText>
      </blockquote>
      {isLoggedIn ? (
        <Link to={view.to} className={styles.profileLink}>
          {t("homepage:discovery.viewProfile")}
          <FiArrowRight aria-hidden />
        </Link>
      ) : (
        <div className={styles.joinAction}>
          <JoinCta
            source="homepage_faces"
            labelValues={{ name: firstName }}
            size="md"
          />
        </div>
      )}
    </figure>
  );
}

/** The featured member's words: a label, a counter and one slide per member. */
export function MosaicQuote({
  views,
  activeIndex,
}: {
  views: SpotlightView[];
  activeIndex: number;
}) {
  const { t } = useTranslation();
  return (
    <div className={styles.quoteTile}>
      <div className={styles.quoteTop}>
        <span className={styles.featuredLabel}>
          {t("homepage:discovery.featuredMember")}
        </span>
        {views.length > 1 && (
          <span className={styles.counter} aria-hidden>
            {formatCounter(activeIndex + 1)}
            <span className={styles.counterTotal}>
              {" "}
              / {formatCounter(views.length)}
            </span>
          </span>
        )}
      </div>
      <div className={styles.quoteStack}>
        {views.map((view, index) => (
          <MosaicQuoteSlide
            key={view.key}
            view={view}
            isActive={index === activeIndex}
          />
        ))}
      </div>
    </div>
  );
}
