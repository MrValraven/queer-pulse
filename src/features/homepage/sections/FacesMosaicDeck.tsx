import { useEffect, useRef } from "react";
import type { AvatarTint } from "../../../shared/components/ui";
import { cx } from "../../../shared/lib/cx";
import { useFallbackImage } from "../../../shared/lib/publicFileUrl";
import { usePrefersReducedMotion } from "../../../shared/hooks";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { DeckCard } from "./FacesMosaicDeckCard";
import { useDeckSync } from "./useFacesMosaicLayout";
import type { SpotlightView } from "./spotlightView";
import styles from "./FacesMosaicDeck.module.css";

/** Deck photos load straight away for the first two cards; the rest wait. */
const EAGER_PHOTO_COUNT = 2;
/** The face strip shows a 44px circle; this is its 2x source size. */
const FACE_THUMB_SIZE = "112";

const tintClass: Record<AvatarTint, string | undefined> = {
  coral: styles.tintCoral,
  jade: styles.tintJade,
  plum: styles.tintPlum,
  default: styles.tintPlum,
  auth: styles.tintPlum,
};

/** A small square crop of an Unsplash portrait for the face strip. */
function faceThumbSrc(photoUrl: string): string {
  if (!photoUrl.includes("unsplash.com")) return photoUrl;
  const url = new URL(photoUrl);
  url.searchParams.set("w", FACE_THUMB_SIZE);
  url.searchParams.set("h", FACE_THUMB_SIZE);
  return url.toString();
}

/**
 * One face in the strip: the photo, or the initials on the member's tint
 * when there is none, the viewer may not load it, or it fails to load.
 */
function FaceThumb({ view }: { view: SpotlightView }) {
  const { imageSrc, handleImageError } = useFallbackImage(view.photoUrl);
  if (!imageSrc) {
    return (
      <span
        className={cx(
          styles.faceImage,
          styles.faceInitials,
          tintClass[view.tint],
        )}
        aria-hidden
      >
        {view.initials}
      </span>
    );
  }
  return (
    <img
      className={styles.faceImage}
      src={faceThumbSrc(imageSrc)}
      alt=""
      width={44}
      height={44}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={handleImageError}
    />
  );
}

interface FaceStripProps {
  views: SpotlightView[];
  activeIndex: number;
  shouldReduceMotion: boolean;
  onSelect: (index: number) => void;
}

/** One small face per member; it shows where the deck is and jumps it. */
function FaceStrip({
  views,
  activeIndex,
  shouldReduceMotion,
  onSelect,
}: FaceStripProps) {
  const { t } = useTranslation();
  const stripRef = useRef<HTMLDivElement>(null);
  const faceRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // Keeps the active face in view when there are more faces than fit.
  useEffect(() => {
    const strip = stripRef.current;
    const face = faceRefs.current[activeIndex];
    if (!strip || !face || strip.scrollWidth <= strip.clientWidth) return;
    strip.scrollTo({
      left: face.offsetLeft - (strip.clientWidth - face.offsetWidth) / 2,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }, [activeIndex, shouldReduceMotion]);

  return (
    <div ref={stripRef} className={styles.strip}>
      <div
        className={styles.faces}
        role="group"
        aria-label={t("homepage:discovery.featuredMembersAria")}
      >
        {views.map((view, index) => (
          <button
            key={view.key}
            ref={(element) => {
              faceRefs.current[index] = element;
            }}
            type="button"
            className={cx(
              styles.face,
              index === activeIndex && styles.faceActive,
            )}
            aria-pressed={index === activeIndex}
            aria-label={t("homepage:discovery.featureMemberAria", {
              name: view.name,
            })}
            onClick={() => onSelect(index)}
          >
            <FaceThumb view={view} />
          </button>
        ))}
      </div>
    </div>
  );
}

interface FacesMosaicDeckProps {
  views: SpotlightView[];
  /** Edit mode only: the featured member's key; the deck scrolls to it. */
  activeKey?: string;
  onActiveKeyChange?: (key: string) => void;
}

/**
 * The faces section on a phone: a swipeable row of person cards, each with
 * the photo and the words together, and a strip of faces underneath that
 * marks where you are and jumps straight to someone. Only the visitor moves
 * it, or, with `activeKey` set, the editor's slot rail.
 */
export function FacesMosaicDeck({
  views,
  activeKey,
  onActiveKeyChange,
}: FacesMosaicDeckProps) {
  const isControlled = activeKey !== undefined;
  const reportCard = (index: number) => {
    const key = views[index]?.key;
    if (key !== undefined && key !== activeKey) onActiveKeyChange?.(key);
  };
  const shouldReduceMotion = usePrefersReducedMotion();
  const { deckRef, cardRefs, activeIndex, activeIndexRef, scrollToCard } =
    useDeckSync(views.length, isControlled ? reportCard : undefined);
  const safeActiveIndex = activeIndex < views.length ? activeIndex : 0;
  const targetIndex = isControlled
    ? views.findIndex((view) => view.key === activeKey)
    : -1;

  // The rail picked someone else: bring their card into view.
  useEffect(() => {
    if (targetIndex < 0 || targetIndex === activeIndexRef.current) return;
    scrollToCard(targetIndex);
  }, [targetIndex, activeIndexRef, scrollToCard]);

  const selectFace = (index: number) => {
    scrollToCard(index);
    if (isControlled) reportCard(index);
  };

  return (
    <div className={styles.root}>
      <ul ref={deckRef} className={styles.deck}>
        {views.map((view, index) => (
          <DeckCard
            key={view.key}
            view={view}
            isEager={index < EAGER_PHOTO_COUNT}
            cardRef={(element) => {
              cardRefs.current[index] = element;
            }}
          />
        ))}
      </ul>
      {views.length > 1 && (
        <FaceStrip
          views={views}
          activeIndex={safeActiveIndex}
          shouldReduceMotion={shouldReduceMotion}
          onSelect={selectFace}
        />
      )}
    </div>
  );
}
