import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { usePrefersReducedMotion } from "../../../shared/hooks/usePrefersReducedMotion";
import {
  TREE_RING_WIDTH,
  TREE_ROOT_AT_MS,
  TREE_SPARK_RADIUS,
} from "../../../shared/components/feedback/roomLoader/ConstellationLoader.data";
import type { VouchTreeNode } from "../../../shared/components/feedback/roomLoader/ConstellationLoader.geometry";
import {
  buildHeroVouchTree,
  HERO_TREE_MOTION_VARIABLES,
  type HeroVouchTree,
} from "./heroVouchTree.geometry";
import styles from "./HeroVouchTree.module.css";

const TONE_CLASS = {
  coral: styles.toneCoral,
  jade: styles.toneJade,
  violet: styles.toneViolet,
  gold: styles.toneGold,
  rose: styles.toneRose,
} as const;

/** How much of the drawing must be on screen before the tree grows. */
const GROW_VISIBLE_SHARE = 0.3;

/**
 * Tracks the drawing on screen: it grows the first time a good share of it is
 * visible, and its heartbeat pauses whenever it scrolls away.
 */
function useTreeVisibility(isStill: boolean) {
  const drawingRef = useRef<HTMLDivElement>(null);
  const [hasGrown, setHasGrown] = useState(false);
  const [isOnScreen, setIsOnScreen] = useState(true);

  useEffect(() => {
    const drawing = drawingRef.current;
    if (!drawing || typeof IntersectionObserver === "undefined") {
      setHasGrown(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setIsOnScreen(entry.isIntersecting);
        if (entry.intersectionRatio >= GROW_VISIBLE_SHARE) setHasGrown(true);
      },
      { threshold: [0, GROW_VISIBLE_SHARE] },
    );
    observer.observe(drawing);
    return () => observer.disconnect();
  }, []);

  return { drawingRef, isGrown: hasGrown || isStill, isOnScreen };
}

/**
 * The homepage hero's vouch tree: the tree from the post-sign-in loader, drawn
 * with the marketing film's illustrated faces, beside the headline. It grows
 * once when it comes into view and then rests, with only a slow glow on the
 * root. Purely decorative; the faces' CC BY credit sits in the site footer
 * (Footer.tsx).
 */
export function HeroVouchTree() {
  const isStill = usePrefersReducedMotion();
  const { drawingRef, isGrown, isOnScreen } = useTreeVisibility(isStill);
  const tree = useMemo(() => buildHeroVouchTree(), []);

  const drawingClasses = [
    styles.drawing,
    isGrown ? styles.isGrown : "",
    isStill ? styles.isStill : "",
    isOnScreen ? "" : styles.isPaused,
  ].join(" ");

  return (
    <div className={styles.block} aria-hidden>
      <div
        ref={drawingRef}
        className={drawingClasses}
        style={
          {
            "--root-left": `${tree.rootLeftPercent}%`,
            "--root-top": `${tree.rootTopPercent}%`,
          } as CSSProperties
        }
      >
        <VouchTreeDrawing tree={tree} />
      </div>
    </div>
  );
}

/** The decorative svg: lines, sparks, people, and the root on top. */
function VouchTreeDrawing({ tree }: { tree: HeroVouchTree }) {
  const idPrefix = useId().replace(/[^a-zA-Z0-9]/g, "");
  const discClipId = `${idPrefix}-disc`;
  const glowId = `${idPrefix}-glow`;

  return (
    <svg
      className={styles.sky}
      viewBox={tree.viewBox}
      style={HERO_TREE_MOTION_VARIABLES as CSSProperties}
      aria-hidden
      focusable="false"
    >
      <defs>
        <clipPath id={discClipId} clipPathUnits="objectBoundingBox">
          <circle cx={0.5} cy={0.5} r={0.5} />
        </clipPath>
        <radialGradient id={glowId}>
          <stop offset={0} className={styles.glowStopCore} />
          <stop offset={tree.glowCoreStop} className={styles.glowStopCore} />
          <stop offset={1} className={styles.glowStopEdge} />
        </radialGradient>
      </defs>
      <g className={styles.camera}>
        <g>
          {tree.nodes.map((node) => (
            <path
              key={`${node.key}-line`}
              d={`M${node.parentX} ${node.parentY}L${node.x} ${node.y}`}
              pathLength={1}
              className={styles.line}
              style={
                { "--draw-delay": `${node.drawDelayMs}ms` } as CSSProperties
              }
            />
          ))}
        </g>
        <g>
          {tree.nodes.map((node) => (
            <TreeSpark key={`${node.key}-spark`} node={node} />
          ))}
        </g>
        {tree.nodes.map((node) => (
          <TreePerson key={node.key} node={node} discClipId={discClipId} />
        ))}
        <TreeRoot tree={tree} glowId={glowId} />
      </g>
    </svg>
  );
}

/** The coral spark that runs from parent to child while the line draws. */
function TreeSpark({ node }: { node: VouchTreeNode }) {
  return (
    <circle
      className={styles.spark}
      r={TREE_SPARK_RADIUS}
      style={
        {
          "--draw-delay": `${node.drawDelayMs}ms`,
          "--from-x": `${node.parentX}px`,
          "--from-y": `${node.parentY}px`,
          "--to-x": `${node.x}px`,
          "--to-y": `${node.y}px`,
        } as CSSProperties
      }
    />
  );
}

/** One illustrated face over its toned disc, cut out of the lines by a ground-coloured ring. */
function TreePerson({
  node,
  discClipId,
}: {
  node: VouchTreeNode;
  discClipId: string;
}) {
  return (
    <g transform={`translate(${node.x} ${node.y})`}>
      <g
        className={`${styles.node} ${TONE_CLASS[node.tone]}`}
        style={{ "--pop-delay": `${node.popDelayMs}ms` } as CSSProperties}
      >
        <circle className={styles.nodeRing} r={node.radius + TREE_RING_WIDTH} />
        <g clipPath={`url(#${discClipId})`}>
          <circle className={styles.nodeDisc} r={node.radius} />
          <image
            href={node.faceUrl}
            x={-node.radius}
            y={-node.radius}
            width={node.radius * 2}
            height={node.radius * 2}
            preserveAspectRatio="xMidYMid slice"
          />
        </g>
      </g>
    </g>
  );
}

/** The root at the origin: a coral disc in a soft ring and a glow that breathes. */
function TreeRoot({ tree, glowId }: { tree: HeroVouchTree; glowId: string }) {
  return (
    <g
      className={styles.node}
      style={{ "--pop-delay": `${TREE_ROOT_AT_MS}ms` } as CSSProperties}
    >
      <g className={styles.rootBeat}>
        <circle r={tree.glowRadius} fill={`url(#${glowId})`} />
        <circle className={styles.rootHalo} r={tree.haloRadius} />
      </g>
      <circle className={styles.rootCore} r={tree.rootRadius} />
    </g>
  );
}
