import type { Ref } from "react";
import { FiArrowRight, FiCheck, FiMapPin } from "react-icons/fi";
import {
  type AvatarTint,
  Button,
  Tag,
  TagRow,
} from "../../../shared/components/ui";
import { cx } from "../../../shared/lib/cx";
import { useFallbackImage } from "../../../shared/lib/publicFileUrl";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { useAuth } from "../../../app/providers/authContext";
import { JoinCta } from "../../auth/JoinCta";
import { portraitFramingStyle } from "../../members/memberPhotoFraming";
import { EditablePortrait } from "../landingEdit/EditablePortrait";
import { EditableText } from "../landingEdit/EditableText";
import { useLandingEdit } from "../landingEdit/landingEditContext";
import type { SpotlightView } from "./spotlightView";
import styles from "./FacesMosaicDeck.module.css";

const tintClass: Record<AvatarTint, string | undefined> = {
  coral: styles.tintCoral,
  jade: styles.tintJade,
  plum: styles.tintPlum,
  default: styles.tintPlum,
  auth: styles.tintPlum,
};

interface DeckPhotoProps {
  view: SpotlightView;
  isEager: boolean;
  /** Handed down by `EditablePortrait` so the editor can reach the <img>. */
  imageRef?: Ref<HTMLImageElement>;
}

/**
 * The card photo, or the member's initials on their tint when there is none.
 * A framed photo, or any photo in edit mode, sits in a clipping frame so the
 * zoom stays inside the card; an unframed public photo stays a bare <img>.
 * A photo the viewer may not load, or one that fails, shows the initials.
 */
function DeckPhoto({ view, isEager, imageRef }: DeckPhotoProps) {
  const isEditing = useLandingEdit() !== null;
  const { imageSrc, handleImageError } = useFallbackImage(view.photoUrl);
  if (!imageSrc) {
    return (
      <span
        className={cx(styles.photo, styles.initials, tintClass[view.tint])}
        aria-hidden
      >
        {view.initials}
      </span>
    );
  }
  const framing = view.photoFraming;
  const image = (
    <img
      ref={imageRef}
      className={styles.photo}
      src={imageSrc}
      alt=""
      width={640}
      height={800}
      loading={isEager ? "eager" : "lazy"}
      decoding="async"
      referrerPolicy="no-referrer"
      style={framing ? portraitFramingStyle(framing) : undefined}
      data-framed={framing ? "" : undefined}
      onError={handleImageError}
    />
  );
  if (!framing && !isEditing) return image;
  return <span className={styles.photoFrame}>{image}</span>;
}

/** The action at the foot of a card: their profile for members, a join for guests. */
function DeckCardAction({ view }: { view: SpotlightView }) {
  const { t } = useTranslation();
  const { loggedIn: isLoggedIn } = useAuth();
  if (isLoggedIn) {
    return (
      <Button to={view.to} variant="ghost" className={styles.actionButton}>
        {t("homepage:discovery.viewProfile")}
        <FiArrowRight aria-hidden />
      </Button>
    );
  }
  const firstName = view.name.split(" ")[0] ?? view.name;
  return (
    <JoinCta
      source="homepage_faces"
      labelValues={{ name: firstName }}
      size="md"
      className={styles.actionButton}
    />
  );
}

interface DeckCardProps {
  view: SpotlightView;
  isEager: boolean;
  cardRef: (element: HTMLLIElement | null) => void;
}

/**
 * One person: their photo on top, then who they are and their own words. In
 * edit mode the photo, role and quote become editable, and the role shows
 * even when empty so a subtitle can be added.
 */
export function DeckCard({ view, isEager, cardRef }: DeckCardProps) {
  const { t } = useTranslation();
  const isEditing = useLandingEdit() !== null;
  return (
    <li ref={cardRef} className={styles.slide}>
      <article className={styles.card}>
        <EditablePortrait featureId={view.featureId}>
          {(imageRef) => (
            <DeckPhoto view={view} isEager={isEager} imageRef={imageRef} />
          )}
        </EditablePortrait>
        {/* Edit mode only: the editor scrolls the selected member's name and
            words into view by this mark. */}
        <div
          className={styles.body}
          data-landing-deck-card={isEditing ? view.featureId : undefined}
        >
          <div className={styles.nameRow}>
            <h3 className={styles.name}>
              {view.name}
              {view.pronouns && (
                <span className={styles.pronouns}> ({view.pronouns})</span>
              )}
            </h3>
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
          {(view.role || isEditing) && (
            <EditableText featureId={view.featureId} field="subtitle">
              <p className={styles.role}>{view.role}</p>
            </EditableText>
          )}
          {view.hood && (
            <span className={styles.hood}>
              <FiMapPin aria-hidden />
              {view.hood}
            </span>
          )}
          {view.tags.length > 0 && (
            <TagRow className={styles.tags}>
              {view.tags.slice(0, 3).map((tag) => (
                <Tag key={tag} className={styles.tag}>
                  {tag}
                </Tag>
              ))}
            </TagRow>
          )}
          <blockquote className={styles.quote}>
            <EditableText featureId={view.featureId} field="quote">
              <p>{view.quote}</p>
            </EditableText>
          </blockquote>
          <div className={styles.action}>
            <DeckCardAction view={view} />
          </div>
        </div>
      </article>
    </li>
  );
}
