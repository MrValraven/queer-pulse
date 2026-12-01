import { useLayoutEffect, useState, type ReactNode } from "react";
import { Reveal } from "../../../shared/components/ui";
import { cx } from "../../../shared/lib/cx";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { ExploreMembersCta } from "./ExploreMembersCta";
import { MosaicBento } from "./FacesMosaicBento";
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
  /** Edit mode only: the featured member's key. Its presence turns rotation off. */
  activeKey?: string;
  onActiveKeyChange?: (key: string) => void;
}

/**
 * At or below this width the section shows the phone deck. It matches the
 * `@container faces (max-width: 640px)` rules in the CSS, and it is the
 * section's own width, so a 390px frame in the admin preview gets the phone
 * layout on a desktop screen too.
 */
const PHONE_MAX_WIDTH = 640;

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

/**
 * "Mosaic": the faces section. Its own width picks the layout: the bento on
 * tablet and desktop, the swipe deck with a face strip on a phone (no
 * rotation there, only the visitor moves it). The admin preview passes
 * `activeKey` so its slot rail picks the featured member.
 */
export function FacesMosaic({
  views,
  eyebrow,
  activeKey,
  onActiveKeyChange,
}: FacesMosaicProps) {
  const { setElement, width } = useElementWidth();
  const isPhone = width !== null && width <= PHONE_MAX_WIDTH;

  return (
    <div ref={setElement} className={styles.container}>
      <div className={cx("wrap", styles.layout)}>
        <MosaicHeading eyebrow={eyebrow} />
        <Reveal className={styles.action} delay={160}>
          <ExploreMembersCta />
        </Reveal>
        {isPhone ? (
          <Reveal delay={200} className={styles.mosaicReveal}>
            <FacesMosaicDeck
              views={views}
              activeKey={activeKey}
              onActiveKeyChange={onActiveKeyChange}
            />
          </Reveal>
        ) : (
          <MosaicBento
            views={views}
            activeKey={activeKey}
            onActiveKeyChange={onActiveKeyChange}
          />
        )}
      </div>
    </div>
  );
}
