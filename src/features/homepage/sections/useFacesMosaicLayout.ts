import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type PointerEvent,
} from "react";
import { usePrefersReducedMotion } from "../../../shared/hooks";

/** How long one member holds the hero before the mosaic moves on. */
const ROTATION_INTERVAL_MS = 6000;
/** Fraction of the mosaic that must be on screen for rotation to run. */
const VISIBILITY_THRESHOLD = 0.35;
/** After a face tap, how long the deck ignores the cards it passes on its way. */
const PENDING_SCROLL_TIMEOUT_MS = 1000;
/** How long the deck must stay still after a swipe to count as settled. */
const SETTLE_DELAY_MS = 150;

/**
 * Advances the featured member every few seconds while the mosaic is on
 * screen and nobody is hovering or focused inside it. Any pick by the visitor
 * stops rotation for good, so their choice stays put. Off under reduced motion,
 * and off whenever `isControlled` is set (the editor picks the member).
 */
export function useMosaicRotation(
  memberCount: number,
  activeIndex: number,
  onAdvance: () => void,
  isControlled = false,
) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const [isStopped, setIsStopped] = useState(isControlled);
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
    !isControlled &&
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
 * `onSettle`, when given, hears the card a swipe came to rest on.
 */
export function useDeckSync(
  memberCount: number,
  onSettle?: (index: number) => void,
) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const deckRef = useRef<HTMLUListElement>(null);
  const cardRefs = useRef<Array<HTMLLIElement | null>>([]);
  const pendingIndexRef = useRef<number | null>(null);
  const pendingTimerRef = useRef(0);
  const activeIndexRef = useRef(0);
  const onSettleRef = useRef(onSettle);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    onSettleRef.current = onSettle;
  });

  const showCard = useCallback((index: number) => {
    activeIndexRef.current = index;
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;
    let frame = 0;
    let settleTimer = 0;
    // Slicing drops refs left over from members no longer in the list.
    const nearest = () =>
      nearestCardIndex(deck, cardRefs.current.slice(0, memberCount));
    const measure = () => {
      frame = 0;
      const nearestIndex = nearest();
      const pendingIndex = pendingIndexRef.current;
      if (pendingIndex !== null) {
        if (nearestIndex !== pendingIndex) return;
        pendingIndexRef.current = null;
      }
      showCard(nearestIndex);
    };
    const settle = () => {
      if (pendingIndexRef.current === null) onSettleRef.current?.(nearest());
    };
    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
      if (!onSettleRef.current) return;
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, SETTLE_DELAY_MS);
    };
    deck.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      deck.removeEventListener("scroll", handleScroll);
      window.cancelAnimationFrame(frame);
      window.clearTimeout(settleTimer);
      window.clearTimeout(pendingTimerRef.current);
    };
  }, [memberCount, showCard]);

  const scrollToCard = useCallback(
    (index: number) => {
      const deck = deckRef.current;
      const card = cardRefs.current[index];
      const firstCard = cardRefs.current[0];
      if (!deck || !card || !firstCard) return;
      pendingIndexRef.current = index;
      showCard(index);
      window.clearTimeout(pendingTimerRef.current);
      pendingTimerRef.current = window.setTimeout(() => {
        pendingIndexRef.current = null;
      }, PENDING_SCROLL_TIMEOUT_MS);
      deck.scrollTo({
        left: card.offsetLeft - firstCard.offsetLeft,
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    },
    [shouldReduceMotion, showCard],
  );

  return { deckRef, cardRefs, activeIndex, activeIndexRef, scrollToCard };
}
