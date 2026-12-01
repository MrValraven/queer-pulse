import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useState,
  type FocusEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import {
  type AvatarTint,
  Reveal,
  Tag,
  TagRow,
} from "../../../shared/components/ui";
import { usePrefersReducedMotion } from "../../../shared/hooks";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { useAuth } from "../../../app/providers/authContext";
import { ExploreMembersCta } from "./ExploreMembersCta";
import { FacesMosaicDeck } from "./FacesMosaicDeck";
import type { SpotlightView } from "./spotlightView";
import styles from "./FacesMosaic.module.css";

interface FacesMosaicProps {
  /** The curated members, already mapped to the spotlight view-model; never
   *  empty (both callers render nothing for an empty list). */
  views: SpotlightView[];
  /** The small label above the title: "Chosen by our team" live, a member
   *  count in demo. */
  eyebrow: ReactNode;
}

/** How long one member holds the hero before the mosaic moves on. */
const ROTATION_INTERVAL_MS = 6000;
/** Fraction of the mosaic that must be on screen for rotation to run. */
const VISIBILITY_THRESHOLD = 0.35;
/**
 * At or below this width the section shows the phone deck. It matches the
 * `@container faces (max-width: 640px)` rules in the CSS, and it is the
 * section's own width, so a 390px frame in the admin preview gets the phone
 * layout on a desktop screen too.
 */
const PHONE_MAX_WIDTH = 640;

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

function formatCounter(position: number) {
  return String(position).padStart(2, "0");
}

/**
 * The content width of an element, kept current with a ResizeObserver. Null
 * until the first measurement, which runs before paint, so callers can default
 * to their desktop layout without a visible flash.
 */
function useElementWidth() {
  const [element, setElement] = useState<HTMLDivElement | null>(null);
  const [width, setWidth] = useState<number | null>(null);

  useLayoutEffect(() => {
    if (!element) return;
    // A zero width means nothing was laid out (hidden, or a test DOM), so the
    // caller keeps its desktop default.
    if (element.clientWidth > 0) setWidth(element.clientWidth);
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry && entry.contentRect.width > 0)
        setWidth(entry.contentRect.width);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [element]);

  return { setElement, width };
}

/**
 * Advances the featured member every few seconds while the mosaic is on
 * screen and nobody is hovering or focused inside it. Any pick by the visitor
 * stops rotation for good, so their choice stays put. Off under reduced motion.
 */
function useMosaicRotation(
  memberCount: number,
  activeIndex: number,
  onAdvance: () => void,
) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const [isStopped, setIsStopped] = useState(false);
  const [isPointerInside, setIsPointerInside] = useState(false);
  const [isFocusInside, setIsFocusInside] = useState(false);
  // Without IntersectionObserver there is no way to tell, so treat it as on screen.
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    if (!container || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry?.isIntersecting ?? false),
      { threshold: VISIBILITY_THRESHOLD },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, [container]);

  const isRunning =
    !shouldReduceMotion &&
    memberCount > 1 &&
    !isStopped &&
    isVisible &&
    !isPointerInside &&
    !isFocusInside;

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setTimeout(onAdvance, ROTATION_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [isRunning, activeIndex, onAdvance]);

  const pauseHandlers = {
    // A tap fires pointerenter with no matching leave, which would pause a phone for good.
    onPointerEnter: (event: PointerEvent<HTMLDivElement>) => {
      if (event.pointerType !== "touch") setIsPointerInside(true);
    },
    onPointerLeave: () => setIsPointerInside(false),
    onFocus: () => setIsFocusInside(true),
    onBlur: (event: FocusEvent<HTMLDivElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget))
        setIsFocusInside(false);
    },
  };

  return {
    setContainer,
    isRunning,
    stop: () => setIsStopped(true),
    pauseHandlers,
  };
}

function MosaicHeading({ eyebrow }: { eyebrow: ReactNode }) {
  const { t } = useTranslation();
  return (
    <div className={styles.heading}>
      <Reveal className={styles.eyebrow}>
        <span className={styles.eyebrowDot} aria-hidden />
        {eyebrow}
      </Reveal>
      <Reveal as="h2" className={styles.title} delay={60}>
        <Translation
          i18nKey="homepage:discovery.title"
          components={{ em: <em /> }}
        />
      </Reveal>
      <Reveal as="p" className={styles.sub} delay={120}>
        {t("homepage:discovery.sub")}
      </Reveal>
    </div>
  );
}

/** A portrait or, when there is none, the member's initials on their tint. */
function Portrait({
  view,
  className,
}: {
  view: SpotlightView;
  className?: string;
}) {
  if (!view.photoUrl) {
    return (
      <span
        className={joinClasses(
          className,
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
      className={className}
      src={view.photoUrl}
      alt=""
      width={640}
      height={800}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
    />
  );
}

/** The large portrait. Every member is layered in place so a change crossfades. */
function MosaicHero({
  views,
  activeIndex,
}: {
  views: SpotlightView[];
  activeIndex: number;
}) {
  return (
    <div className={styles.hero}>
      {views.map((view, index) => (
        <div
          key={view.key}
          className={joinClasses(
            styles.heroLayer,
            index === activeIndex && styles.layerActive,
          )}
        >
          <Portrait view={view} className={styles.heroPortrait} />
        </div>
      ))}
      <span className={styles.heroShade} aria-hidden />
    </div>
  );
}

/**
 * One member: who they are first (name, role and neighbourhood, a few of
 * their own tags), then their words, set upright in the body face so it reads
 * like someone talking to you. Every slide shares one grid cell, so the tile
 * never jumps.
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
  const roleLine =
    view.role && (view.hood ? `${view.role} · ${view.hood}` : view.role);
  const nameHeading = <h3 className={styles.name}>{view.name}</h3>;
  return (
    <figure
      className={joinClasses(styles.quoteSlide, isActive && styles.layerActive)}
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
        {roleLine && <p className={styles.role}>{roleLine}</p>}
        {view.tags.length > 0 && (
          <TagRow className={styles.tags}>
            {view.tags.slice(0, 3).map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </TagRow>
        )}
      </figcaption>
      <blockquote className={styles.quote}>
        <p>{view.quote}</p>
      </blockquote>
      {isLoggedIn && (
        <Link to={view.to} className={styles.profileLink}>
          {t("homepage:discovery.viewProfile")}
          <FiArrowRight aria-hidden />
        </Link>
      )}
    </figure>
  );
}

function MosaicQuote({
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

interface MosaicTileProps {
  view: SpotlightView;
  isActive: boolean;
  isRotating: boolean;
  onSelect: () => void;
}

/** A small portrait that features its member when clicked or focused. */
function MosaicTile({ view, isActive, isRotating, onSelect }: MosaicTileProps) {
  const { t } = useTranslation();
  const roleLine =
    view.role && (view.hood ? `${view.role} · ${view.hood}` : view.role);
  return (
    <button
      type="button"
      className={joinClasses(
        styles.tile,
        isActive && styles.tileActive,
        tintClass[view.tint],
      )}
      aria-pressed={isActive}
      aria-label={t("homepage:discovery.featureMemberAria", {
        name: view.name,
      })}
      onClick={onSelect}
      onFocus={onSelect}
    >
      <Portrait view={view} className={styles.tilePortrait} />
      <span className={styles.caption} aria-hidden>
        <span className={styles.captionName}>{view.name}</span>
        {roleLine && <span className={styles.captionRole}>{roleLine}</span>}
        {isActive && isRotating && <span className={styles.progress} />}
      </span>
    </button>
  );
}

/**
 * The bento on tablet and desktop: the featured member gets a large portrait
 * beside their quote; every member below is a portrait tile that features
 * them. Rotates gently until the visitor picks.
 */
function MosaicBento({ views }: { views: SpotlightView[] }) {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const memberCount = views.length;
  const advance = useCallback(
    () => setActiveIndex((current) => (current + 1) % memberCount),
    [memberCount],
  );
  const { setContainer, isRunning, stop, pauseHandlers } = useMosaicRotation(
    memberCount,
    activeIndex,
    advance,
  );
  const safeActiveIndex = activeIndex < memberCount ? activeIndex : 0;

  const selectMember = (index: number) => {
    stop();
    setActiveIndex(index);
  };

  return (
    <Reveal delay={200} className={styles.mosaicReveal}>
      <div
        ref={setContainer}
        className={styles.mosaic}
        data-count={Math.min(memberCount, 8)}
        {...pauseHandlers}
      >
        <MosaicHero views={views} activeIndex={safeActiveIndex} />
        <MosaicQuote views={views} activeIndex={safeActiveIndex} />
        {memberCount > 1 && (
          <div
            className={styles.tiles}
            role="group"
            aria-label={t("homepage:discovery.featuredMembersAria")}
          >
            {views.map((view, index) => (
              <MosaicTile
                key={view.key}
                view={view}
                isActive={index === safeActiveIndex}
                isRotating={isRunning}
                onSelect={() => selectMember(index)}
              />
            ))}
          </div>
        )}
      </div>
    </Reveal>
  );
}

/**
 * "Mosaic": the faces section. Its own width picks the layout: the bento on
 * tablet and desktop, the swipe deck with a face strip on a phone (no
 * rotation there, only the visitor moves it).
 */
export function FacesMosaic({ views, eyebrow }: FacesMosaicProps) {
  const { setElement, width } = useElementWidth();
  const isPhone = width !== null && width <= PHONE_MAX_WIDTH;

  return (
    <div ref={setElement} className={styles.container}>
      <div className={joinClasses("wrap", styles.layout)}>
        <MosaicHeading eyebrow={eyebrow} />
        <Reveal className={styles.action} delay={160}>
          <ExploreMembersCta />
        </Reveal>
        {isPhone ? (
          <Reveal delay={200} className={styles.mosaicReveal}>
            <FacesMosaicDeck views={views} />
          </Reveal>
        ) : (
          <MosaicBento views={views} />
        )}
      </div>
    </div>
  );
}
