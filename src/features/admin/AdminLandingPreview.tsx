import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import { FiEyeOff, FiMousePointer } from "react-icons/fi";
import { Collapse } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useLandingFeaturesPublic } from "../homepage/api/useLandingFeatures";
import type { LandingFeatureVM } from "./api/landingFeatures.adapters";
import type { LandingSection } from "./api/landingFeatures.api";
import { PreviewStage } from "./AdminLandingPreviewStages";
import {
  PreviewDeviceFrame,
  PreviewDeviceSwitch,
  type PreviewDevice,
} from "./AdminLandingPreviewDevice";
import styles from "./AdminLandingPreview.module.css";

/** The public homepage host, shown in the preview's browser bar so the frame
 *  reads as the landing page itself. */
const PUBLIC_HOST = "queerpulse.com";

/** The preview width from which the desktop layout shows at a readable size;
 *  narrower previews open on the tablet layout. */
const DESKTOP_MIN_PREVIEW_WIDTH = 1100;
/** Under this preview width the phone layout is the readable one. */
const TABLET_MIN_PREVIEW_WIDTH = 500;

function deviceForWidth(previewWidth: number | null): PreviewDevice {
  if (previewWidth === null) return "tablet";
  if (previewWidth >= DESKTOP_MIN_PREVIEW_WIDTH) return "desktop";
  if (previewWidth < TABLET_MIN_PREVIEW_WIDTH) return "phone";
  return "tablet";
}

/**
 * The preview's device size. Until the admin picks one it follows the
 * preview's own width, so the page inside is never scaled down past easy
 * reading and editing; once they pick, their choice stays.
 */
function usePreviewDevice(previewRef: RefObject<HTMLElement | null>): {
  device: PreviewDevice;
  chooseDevice: (device: PreviewDevice) => void;
} {
  const [chosenDevice, setChosenDevice] = useState<PreviewDevice | null>(null);
  const [previewWidth, setPreviewWidth] = useState<number | null>(null);

  useLayoutEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;
    if (preview.clientWidth > 0) setPreviewWidth(preview.clientWidth);
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      if (preview.clientWidth > 0) setPreviewWidth(preview.clientWidth);
    });
    observer.observe(preview);
    return () => observer.disconnect();
  }, [previewRef]);

  return {
    device: chosenDevice ?? deviceForWidth(previewWidth),
    chooseDevice: setChosenDevice,
  };
}

export interface AdminLandingPreviewProps {
  section: LandingSection;
  /** The draft-applied slots, so every unsaved edit shows as it is typed. */
  features: LandingFeatureVM[];
  isLoading: boolean;
  activeFeatureId: string | null;
  onSelectFeature: (featureId: string) => void;
}

/**
 * The editor's live preview of one homepage section, rendered by the real
 * homepage components inside a browser frame. Under the editor's
 * `LandingEditProvider` those components turn their text and photos into
 * inline editors. The public feed (`useLandingFeaturesPublic`) fills in the
 * chrome the curation data does not author (member tags, community cover and
 * roster, an event's date and area, a story's byline and lead art). Only
 * active slots render, in position order, exactly as on the live page.
 */
export function AdminLandingPreview({
  section,
  features,
  isLoading,
  activeFeatureId,
  onSelectFeature,
}: AdminLandingPreviewProps) {
  const { t } = useTranslation();
  const publicFeed = useLandingFeaturesPublic();
  const browserRef = useRef<HTMLDivElement>(null);
  const { device, chooseDevice } = usePreviewDevice(browserRef);
  // Only the faces mosaic lays itself out from its own width; the other
  // homepage sections still read the browser window, so a narrow frame would
  // show them a layout no phone ever gets. The sizes are offered where the
  // preview is honest.
  const hasDeviceSizes = section === "member";
  return (
    <PreviewStage
      section={section}
      features={features}
      publicFeed={publicFeed}
      activeFeatureId={activeFeatureId}
      onSelectFeature={onSelectFeature}
    >
      {({ stage, hasContent }) => (
        <section
          className={styles.panel}
          aria-label={t("admin:landing.preview.eyebrow")}
        >
          <header className={styles.header}>
            <div className={styles.headerText}>
              <div className={styles.eyebrow}>
                {t("admin:landing.preview.eyebrow")}
              </div>
              <Collapse isOpen={!isLoading && hasContent}>
                <p className={styles.hint}>
                  <FiMousePointer aria-hidden className={styles.hintIcon} />
                  {section === "member"
                    ? t("admin:landing.workspace.hint")
                    : t("admin:landing.workspace.hintTextOnly")}
                </p>
              </Collapse>
            </div>
            {hasDeviceSizes && (
              <PreviewDeviceSwitch device={device} onChange={chooseDevice} />
            )}
          </header>

          <SlotStatusNote
            feature={features.find((feature) => feature.id === activeFeatureId)}
          />

          <div ref={browserRef} className={styles.browser}>
            <div className={styles.browserBar}>
              <span className={styles.dots} aria-hidden>
                <span className={styles.dot} />
                <span className={styles.dot} />
                <span className={styles.dot} />
              </span>
              <span className={styles.url}>{PUBLIC_HOST}</span>
            </div>

            <div className={styles.viewport}>
              {isLoading ? (
                <p className={styles.state}>
                  {t("admin:landing.preview.loading")}
                </p>
              ) : hasDeviceSizes && hasContent ? (
                <PreviewDeviceFrame device={device}>{stage}</PreviewDeviceFrame>
              ) : (
                stage
              )}
            </div>
          </div>
        </section>
      )}
    </PreviewStage>
  );
}

/**
 * Why the selected slot is missing from the preview: switched to Hidden, or
 * live but left out by the homepage (the member went private, the event
 * ended), with the reason named.
 */
function SlotStatusNote({
  feature,
}: {
  feature: LandingFeatureVM | undefined;
}) {
  const { t } = useTranslation();
  const isHidden = feature !== undefined && !feature.active;
  const isIneligible =
    feature !== undefined && feature.active && !feature.eligible;
  const reasonKey = `admin:landing.errors.ineligibleReason.${feature?.hiddenReason ?? "unknown"}`;
  const message = isHidden
    ? t("admin:landing.workspace.hiddenSlotNote")
    : isIneligible
      ? t("admin:landing.workspace.ineligibleSlotNote", {
          reason: t(reasonKey),
        })
      : null;
  // The last line stays while the note folds away, so it never swaps text
  // on its way out.
  const [lastMessage, setLastMessage] = useState(message);
  if (message !== null && message !== lastMessage) setLastMessage(message);
  return (
    <Collapse isOpen={message !== null}>
      <p className={styles.slotNote} role="status">
        <FiEyeOff aria-hidden className={styles.slotNoteIcon} />
        {message ?? lastMessage}
      </p>
    </Collapse>
  );
}
