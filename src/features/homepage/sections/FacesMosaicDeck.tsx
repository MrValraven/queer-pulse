import { useCallback, useEffect, useRef, useState } from "react";
import { FiArrowRight, FiCheck, FiMapPin } from "react-icons/fi";
import {
  type AvatarTint,
  Button,
  Tag,
  TagRow,
} from "../../../shared/components/ui";
import { usePrefersReducedMotion } from "../../../shared/hooks";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { useAuth } from "../../../app/providers/authContext";
import { JoinCta } from "../../auth/JoinCta";
import type { SpotlightView } from "./spotlightView";
import styles from "./FacesMosaicDeck.module.css";

/** Deck photos load straight away for the first two cards; the rest wait. */
const EAGER_PHOTO_COUNT = 2;
/** After a face tap, how long the deck ignores the cards it passes on its way. */
const PENDING_SCROLL_TIMEOUT_MS = 1000;
/** The face strip shows a 44px circle; this is its 2x source size. */
const FACE_THUMB_SIZE = "112";

const tintClass: Record<AvatarTint, string | undefined> = {
  coral: styles.tintCoral,
  jade: styles.tintJade,
  plum: styles.tintPlum,
  default: styles.tintPlum,
  auth: styles.tintPlum,
};

function joinClasses(...classNames: Array<string | false | undefined>) {
  return classNames.filter(Boolean).join(" ");
}

/** A small square crop of an Unsplash portrait for the face strip. */
function faceThumbSrc(photoUrl: string): string {
  if (!photoUrl.includes("unsplash.com")) return photoUrl;
  const url = new URL(photoUrl);
  url.searchParams.set("w", FACE_THUMB_SIZE);
  url.searchParams.set("h", FACE_THUMB_SIZE);
  return url.toString();
}

/** The card whose leading edge sits closest to the deck's snap line. */
function nearestCardIndex(
  deck: HTMLElement,
  cards: Array<HTMLElement | null>,
): number {
  const firstCard = cards[0];
  if (!firstCard) return 0;
  const maximumScroll = deck.scrollWidth - deck.clientWidth;
  // The last card cannot reach the snap line, so the end of the row means it.
  if (deck.scrollLeft >= maximumScroll - 2) return cards.length - 1;
  let nearestIndex = 0;
  let nearestDistance = Number.POSITIVE_INFINITY;
  cards.forEach((card, index) => {
    if (!card) return;
    const distance = Math.abs(
      card.offsetLeft - firstCard.offsetLeft - deck.scrollLeft,
    );
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearestIndex = index;
    }
  });
  return nearestIndex;
}

/**
 * Keeps the deck and the face strip in step: swiping the deck moves the
 * active face, and tapping a face scrolls the deck to that card. While a tap
 * scroll is travelling, the cards it passes do not light up their faces.
 */
function useDeckSync(memberCount: number) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const deckRef = useRef<HTMLUListElement>(null);
  const cardRefs = useRef<Array<HTMLLIElement | null>>([]);
  const pendingIndexRef = useRef<number | null>(null);
  const pendingTimerRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      // Slicing drops refs left over from members no longer in the list.
      const nearestIndex = nearestCardIndex(
        deck,
        cardRefs.current.slice(0, memberCount),
      );
      const pendingIndex = pendingIndexRef.current;
      if (pendingIndex !== null) {
        if (nearestIndex !== pendingIndex) return;
        pendingIndexRef.current = null;
      }
      setActiveIndex(nearestIndex);
    };
    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    deck.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      deck.removeEventListener("scroll", handleScroll);
      window.cancelAnimationFrame(frame);
      window.clearTimeout(pendingTimerRef.current);
    };
  }, [memberCount]);

  const scrollToCard = useCallback(
    (index: number) => {
      const deck = deckRef.current;
      const card = cardRefs.current[index];
      const firstCard = cardRefs.current[0];
      if (!deck || !card || !firstCard) return;
      pendingIndexRef.current = index;
      setActiveIndex(index);
      window.clearTimeout(pendingTimerRef.current);
      pendingTimerRef.current = window.setTimeout(() => {
        pendingIndexRef.current = null;
      }, PENDING_SCROLL_TIMEOUT_MS);
      deck.scrollTo({
        left: card.offsetLeft - firstCard.offsetLeft,
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    },
    [shouldReduceMotion],
  );

  return { deckRef, cardRefs, activeIndex, scrollToCard, shouldReduceMotion };
}

/** The card photo, or the member's initials on their tint when there is none. */
function DeckPhoto({
  view,
  isEager,
}: {
  view: SpotlightView;
  isEager: boolean;
}) {
  if (!view.photoUrl) {
    return (
      <span
        className={joinClasses(
          styles.photo,
          styles.initials,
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
      className={styles.photo}
      src={view.photoUrl}
      alt=""
      width={640}
      height={800}
      loading={isEager ? "eager" : "lazy"}
      decoding="async"
      referrerPolicy="no-referrer"
    />
  );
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

/** One person: their photo on top, then who they are and their own words. */
function DeckCard({ view, isEager, cardRef }: DeckCardProps) {
  const { t } = useTranslation();
  return (
    <li ref={cardRef} className={styles.slide}>
      <article className={styles.card}>
        <DeckPhoto view={view} isEager={isEager} />
        <div className={styles.body}>
          <div className={styles.nameRow}>
            <h3 className={styles.name}>{view.name}</h3>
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
          {view.role && <p className={styles.role}>{view.role}</p>}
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
            <p>{view.quote}</p>
          </blockquote>
          <div className={styles.action}>
            <DeckCardAction view={view} />
          </div>
        </div>
      </article>
    </li>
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
            className={joinClasses(
              styles.face,
              index === activeIndex && styles.faceActive,
            )}
            aria-pressed={index === activeIndex}
            aria-label={t("homepage:discovery.featureMemberAria", {
              name: view.name,
            })}
            onClick={() => onSelect(index)}
          >
            {view.photoUrl ? (
              <img
                className={styles.faceImage}
                src={faceThumbSrc(view.photoUrl)}
                alt=""
                width={44}
                height={44}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            ) : (
              <span
                className={joinClasses(
                  styles.faceImage,
                  styles.faceInitials,
                  tintClass[view.tint],
                )}
                aria-hidden
              >
                {view.initials}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * The faces section on a phone: a swipeable row of person cards, each with
 * the photo and the words together, and a strip of faces underneath that
 * marks where you are and jumps straight to someone. Only the visitor moves it.
 */
export function FacesMosaicDeck({ views }: { views: SpotlightView[] }) {
  const { deckRef, cardRefs, activeIndex, scrollToCard, shouldReduceMotion } =
    useDeckSync(views.length);
  const safeActiveIndex = activeIndex < views.length ? activeIndex : 0;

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
          onSelect={scrollToCard}
        />
      )}
    </div>
  );
}
