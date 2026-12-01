/**
 * The hero's vouch tree: the loader's tree from the marketing film
 * (buildVouchTree, wide layout), stood a little taller so it sits as a
 * roughly square block in the hero column. The film's illustrated faces,
 * tones and growth order stay exactly as the loader draws them; only the
 * vertical stretch, the start offset and the calmer heartbeat are the hero's.
 */
import {
  TREE_GEN_DIAMETER,
  TREE_LINE_LEAD_MS,
  TREE_LINE_TAIL_MS,
  TREE_POP_MS,
  TREE_RING_WIDTH,
  TREE_VIEWBOX_PADDING,
} from "../../../shared/components/feedback/roomLoader/ConstellationLoader.data";
import {
  buildVouchTree,
  type VouchTree,
  type VouchTreeNode,
} from "../../../shared/components/feedback/roomLoader/ConstellationLoader.geometry";

/** Stretches the wide tree vertically, from about 1.2 wide per 1 tall to about 1.07. */
const HERO_TREE_STRETCH_Y = 1.12;
/** Lets the hero title paint and settle before the first disc pops. */
const HERO_GROW_OFFSET_MS = 150;
/** The camera eases back from slightly close over this long. */
const HERO_CAMERA_MS = 2400;
const HERO_CAMERA_START_SCALE = 1.08;
/** One soft swell of the root's glow per period, once the tree has grown. */
const HERO_BEAT_START_MS = 2300;
const HERO_BEAT_PERIOD_MS = 2800;

export interface HeroVouchTree extends VouchTree {
  /** Where the root sits inside the drawing, for the warm bloom behind it. */
  rootLeftPercent: number;
  rootTopPercent: number;
}

const roundToTenth = (value: number) => Math.round(value * 10) / 10;

function stretchNode(node: VouchTreeNode): VouchTreeNode {
  return {
    ...node,
    y: roundToTenth(node.y * HERO_TREE_STRETCH_Y),
    parentY: roundToTenth(node.parentY * HERO_TREE_STRETCH_Y),
    popDelayMs: node.popDelayMs + HERO_GROW_OFFSET_MS,
    drawDelayMs: node.drawDelayMs + HERO_GROW_OFFSET_MS,
  };
}

export function buildHeroVouchTree(): HeroVouchTree {
  const wideTree = buildVouchTree("wide");
  const nodes = wideTree.nodes.map(stretchNode);

  const edge =
    Math.max(...TREE_GEN_DIAMETER) / 2 + TREE_RING_WIDTH + TREE_VIEWBOX_PADDING;
  const nodeXs = nodes.map((node) => node.x);
  const nodeYs = nodes.map((node) => node.y);
  const minX = Math.floor(Math.min(...nodeXs) - edge);
  const minY = Math.floor(Math.min(...nodeYs) - edge);
  const width = Math.ceil(Math.max(...nodeXs) + edge) - minX;
  const height = Math.ceil(Math.max(...nodeYs) + edge) - minY;

  return {
    ...wideTree,
    nodes,
    viewBox: `${minX} ${minY} ${width} ${height}`,
    rootLeftPercent: roundToTenth((-minX / width) * 100),
    rootTopPercent: roundToTenth((-minY / height) * 100),
  };
}

/** The hero's timing as CSS custom properties, set once on the drawing. */
export const HERO_TREE_MOTION_VARIABLES = {
  "--tree-pop-ms": `${TREE_POP_MS}ms`,
  "--tree-draw-ms": `${TREE_LINE_LEAD_MS + TREE_LINE_TAIL_MS}ms`,
  "--tree-camera-ms": `${HERO_CAMERA_MS}ms`,
  "--tree-camera-scale": `${HERO_CAMERA_START_SCALE}`,
  "--tree-beat-start-ms": `${HERO_BEAT_START_MS}ms`,
  "--tree-beat-ms": `${HERO_BEAT_PERIOD_MS}ms`,
} as const;
