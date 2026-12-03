import { useId, useMemo, type CSSProperties } from "react";
import { useMediaQuery } from "../../../hooks";
import { mediaMax } from "../../../theme/breakpoints";
import {
  TREE_MOTION_VARIABLES,
  TREE_RING_WIDTH,
  TREE_ROOT_AT_MS,
  TREE_SPARK_RADIUS,
} from "./ConstellationLoader.data";
import {
  buildVouchTree,
  type VouchTree,
  type VouchTreeNode,
} from "./ConstellationLoader.geometry";
import styles from "./ConstellationLoader.module.css";

/** Below this width the tree stands tall so it fits a phone. */
const NARROW_QUERY = mediaMax("md");

const TONE_CLASS = {
  coral: styles.toneCoral,
  jade: styles.toneJade,
  violet: styles.toneViolet,
  gold: styles.toneGold,
  rose: styles.toneRose,
} as const;

interface ConstellationSkyProps {
  /** The clock starts here: the tree grows and the camera settles. */
  hasEntered: boolean;
  /** The last step has ticked: your heartbeat stops and a check draws inside you. */
  isDone: boolean;
  /** The lines retract and the discs shrink away. */
  isExiting: boolean;
}

/**
 * The drawing itself: the vouch tree from the marketing film. You pop in at
 * the centre and beat, the tree grows out of you generation by generation
 * with a spark running down each line, and the camera eases back. Once the
 * last step ticks you hold still and a coral check draws inside you.
 */
export function ConstellationSky({
  hasEntered,
  isDone,
  isExiting,
}: ConstellationSkyProps) {
  const isNarrow = useMediaQuery(NARROW_QUERY);
  const tree = useMemo(
    () => buildVouchTree(isNarrow ? "narrow" : "wide"),
    [isNarrow],
  );
  const idPrefix = useId().replace(/[^a-zA-Z0-9]/g, "");
  const discClipId = `${idPrefix}-disc`;
  const glowId = `${idPrefix}-glow`;
  const stateClasses = [
    hasEntered ? styles.isGrowing : "",
    isDone ? styles.isDone : "",
    isExiting ? styles.isLeaving : "",
  ].join(" ");

  return (
    <svg
      className={`${styles.sky} ${isNarrow ? styles.skyNarrow : styles.skyWide} ${stateClasses}`}
      viewBox={tree.viewBox}
      style={TREE_MOTION_VARIABLES as CSSProperties}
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

/** The coral spark that runs from the parent to the child while the line draws. */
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

/**
 * One person: the film's illustrated face over a toned disc, cut out of the lines by a
 * ring in the ground colour. The outer group places it, and the inner one
 * pops it in and out and carries its tone.
 */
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

/**
 * You, at the origin: a coral disc in a soft ring and glow that beats while
 * the steps tick by. When the last one ticks, a cream disc pops in inside you
 * and a coral check draws on it.
 */
function TreeRoot({ tree, glowId }: { tree: VouchTree; glowId: string }) {
  return (
    <g
      className={`${styles.node} ${styles.root}`}
      style={{ "--pop-delay": `${TREE_ROOT_AT_MS}ms` } as CSSProperties}
    >
      <g className={styles.rootBeat}>
        <circle r={tree.glowRadius} fill={`url(#${glowId})`} />
        <circle className={styles.rootHalo} r={tree.haloRadius} />
        <circle className={styles.rootCore} r={tree.rootRadius} />
        <g>
          <circle className={styles.rootCheckDisc} r={tree.checkDiscRadius} />
          <path
            className={styles.rootCheck}
            d={tree.checkPath}
            pathLength={1}
            strokeWidth={tree.checkStrokeWidth}
          />
        </g>
      </g>
    </g>
  );
}
