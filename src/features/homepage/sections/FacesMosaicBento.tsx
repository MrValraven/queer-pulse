import { useCallback, useState } from "react";
import { type AvatarTint, Reveal } from "../../../shared/components/ui";
import { cx } from "../../../shared/lib/cx";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { EditablePortrait } from "../landingEdit/EditablePortrait";
import { useLandingEdit } from "../landingEdit/landingEditContext";
import { MosaicPortrait } from "./MosaicPortrait";
import { MosaicQuote } from "./FacesMosaicQuote";
import { useMosaicRotation } from "./useFacesMosaicLayout";
import type { SpotlightView } from "./spotlightView";
import styles from "./FacesMosaic.module.css";

const tintClass: Record<AvatarTint, string | undefined> = {
  coral: styles.tintCoral,
  jade: styles.tintJade,
  plum: styles.tintPlum,
  default: styles.tintPlum,
  auth: styles.tintPlum,
};

/**
 * The large portrait. Every member is layered in place so a change crossfades.
 * Every layer goes through the portrait editor, so switching the featured
 * member keeps each image mounted. In edit mode the invisible layers are
 * inert and hidden from assistive tech, so their editor toolbars cannot be
 * tabbed into or pressed, and the CSS lets pointer events pass through them
 * to the featured one. The public page keeps plain layers.
 */
function MosaicHero({
  views,
  activeIndex,
  isEditing,
}: {
  views: SpotlightView[];
  activeIndex: number;
  isEditing: boolean;
}) {
  return (
    <div className={styles.hero}>
      {views.map((view, index) => {
        const isHiddenEditorLayer = isEditing && index !== activeIndex;
        return (
          <div
            key={view.key}
            className={cx(
              styles.heroLayer,
              index === activeIndex && styles.layerActive,
            )}
            aria-hidden={isHiddenEditorLayer || undefined}
            inert={isHiddenEditorLayer || undefined}
          >
            <EditablePortrait featureId={view.featureId}>
              {(imageRef) => (
                <MosaicPortrait
                  view={view}
                  className={styles.heroPortrait}
                  shouldApplyFraming
                  imageRef={imageRef}
                />
              )}
            </EditablePortrait>
          </div>
        );
      })}
      <span className={styles.heroShade} aria-hidden />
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
      className={cx(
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
      <MosaicPortrait view={view} className={styles.tilePortrait} />
      <span className={styles.caption} aria-hidden>
        <span className={styles.captionName}>{view.name}</span>
        {roleLine && <span className={styles.captionRole}>{roleLine}</span>}
        {isActive && isRotating && <span className={styles.progress} />}
      </span>
    </button>
  );
}

interface MosaicBentoProps {
  views: SpotlightView[];
  /** Edit mode only: the featured member's key. Its presence stops rotation. */
  activeKey?: string;
  onActiveKeyChange?: (key: string) => void;
}

/**
 * The bento on tablet and desktop: the featured member gets a large portrait
 * beside their quote; every member below is a portrait tile that features
 * them. Rotates gently until the visitor picks. With `activeKey` set the
 * editor drives which member is featured and nothing rotates.
 */
export function MosaicBento({
  views,
  activeKey,
  onActiveKeyChange,
}: MosaicBentoProps) {
  const { t } = useTranslation();
  const isEditing = useLandingEdit() !== null;
  const isControlled = activeKey !== undefined;
  const [localActiveIndex, setLocalActiveIndex] = useState(0);
  const memberCount = views.length;
  const advance = useCallback(
    () => setLocalActiveIndex((current) => (current + 1) % memberCount),
    [memberCount],
  );
  const controlledIndex = Math.max(
    0,
    views.findIndex((view) => view.key === activeKey),
  );
  const activeIndex = isControlled ? controlledIndex : localActiveIndex;
  const { setContainer, isRunning, stop, pauseHandlers } = useMosaicRotation(
    memberCount,
    activeIndex,
    advance,
    isControlled,
  );
  const safeActiveIndex = activeIndex < memberCount ? activeIndex : 0;

  const selectMember = (index: number) => {
    if (isControlled) {
      const key = views[index]?.key;
      if (key !== undefined && key !== activeKey) onActiveKeyChange?.(key);
      return;
    }
    stop();
    setLocalActiveIndex(index);
  };

  return (
    <Reveal delay={200} className={styles.mosaicReveal}>
      <div
        ref={setContainer}
        className={styles.mosaic}
        data-count={Math.min(memberCount, 8)}
        data-landing-editing={isEditing ? "" : undefined}
        {...pauseHandlers}
      >
        <MosaicHero
          views={views}
          activeIndex={safeActiveIndex}
          isEditing={isEditing}
        />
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
