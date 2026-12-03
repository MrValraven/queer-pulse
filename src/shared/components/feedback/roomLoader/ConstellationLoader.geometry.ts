/**
 * Grows the vouch tree in ConstellationLoader.data.ts the way the marketing
 * film does (pro.scene.js): the same branches, the same seeded jitter drawn in
 * the same order, and the same timing per generation. The tree is grown once
 * in polar form, then each layout stretches it into viewBox coordinates with
 * you at the origin, so the camera can scale and turn around you.
 */
import {
  TREE_BRANCH_ANGLES,
  TREE_FACES,
  TREE_FACES_PATH,
  TREE_FULL_BRANCH_GRANDKIDS,
  TREE_FULL_BRANCH_INDEX,
  TREE_GEN1_TIMING,
  TREE_GEN2_TIMING,
  TREE_GEN3_TIMING,
  TREE_GEN_DIAMETER,
  TREE_GEN_RADIUS,
  TREE_GRANDKID_CHANCE,
  TREE_GRANDKID_JITTER_DEG,
  TREE_GRANDKID_SPREAD_DEG,
  TREE_KID_BASE_COUNT,
  TREE_KID_JITTER_DEG,
  TREE_KID_SPREAD_DEG,
  TREE_LAYOUTS,
  TREE_LINE_LEAD_MS,
  TREE_RADIUS_JITTER,
  TREE_RING_WIDTH,
  TREE_ROOT_CHECK_DISC_SHARE,
  TREE_ROOT_CHECK_POINTS,
  TREE_ROOT_CHECK_STROKE_SHARE,
  TREE_ROOT_DIAMETER,
  TREE_ROOT_GLOW_BLUR,
  TREE_ROOT_GLOW_SPREAD,
  TREE_ROOT_HALO_WIDTH,
  TREE_SEED,
  TREE_TONES,
  TREE_VIEWBOX_PADDING,
  type ConstellationLayout,
  type ConstellationTone,
} from "./ConstellationLoader.data";

export interface VouchTreeNode {
  key: string;
  generation: 1 | 2 | 3;
  x: number;
  y: number;
  parentX: number;
  parentY: number;
  radius: number;
  tone: ConstellationTone;
  /** The illustrated face drawn in the disc. */
  faceUrl: string;
  /** When the disc pops in. */
  popDelayMs: number;
  /** When the line from its parent starts to draw. */
  drawDelayMs: number;
}

export interface VouchTree {
  viewBox: string;
  rootRadius: number;
  haloRadius: number;
  /** The cream disc that pops in inside you when the last step ticks. */
  checkDiscRadius: number;
  /** The coral check drawn on that disc, and how thick its stroke is. */
  checkPath: string;
  checkStrokeWidth: number;
  glowRadius: number;
  /** Where the glow's solid core ends, as a share of glowRadius. */
  glowCoreStop: number;
  nodes: VouchTreeNode[];
}

interface GrownPerson {
  generation: 1 | 2 | 3;
  angle: number;
  parentIndex: number;
  branchIndex: number;
  atMs: number;
  radiusJitter: number;
}

/** The film's mulberry32 generator: the same seed gives the same numbers. */
export function createSeededRandom(seed: number) {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

/** Index 0 is you; everyone after is listed in the film's order. */
function growTree(): GrownPerson[] {
  const random = createSeededRandom(TREE_SEED);
  const people: Omit<GrownPerson, "radiusJitter">[] = [];
  const personIndex = () => people.length;
  TREE_BRANCH_ANGLES.forEach((angle, branchIndex) => {
    people.push({
      generation: 1,
      angle,
      parentIndex: 0,
      branchIndex,
      atMs:
        TREE_GEN1_TIMING.startMs + TREE_GEN1_TIMING.branchStepMs * branchIndex,
    });
    const gen1Index = personIndex();
    const kidCount = TREE_KID_BASE_COUNT + (branchIndex % 2);
    for (let kidIndex = 0; kidIndex < kidCount; kidIndex++) {
      const kidAngle =
        angle +
        (kidIndex - (kidCount - 1) / 2) * TREE_KID_SPREAD_DEG +
        (random() - 0.5) * TREE_KID_JITTER_DEG;
      people.push({
        generation: 2,
        angle: kidAngle,
        parentIndex: gen1Index,
        branchIndex,
        atMs:
          TREE_GEN2_TIMING.startMs +
          TREE_GEN2_TIMING.branchStepMs * branchIndex +
          TREE_GEN2_TIMING.kidStepMs * kidIndex,
      });
      const gen2Index = personIndex();
      const grandkidCount =
        branchIndex === TREE_FULL_BRANCH_INDEX
          ? TREE_FULL_BRANCH_GRANDKIDS
          : random() < TREE_GRANDKID_CHANCE
            ? 1
            : 0;
      for (
        let grandkidIndex = 0;
        grandkidIndex < grandkidCount;
        grandkidIndex++
      ) {
        people.push({
          generation: 3,
          angle:
            kidAngle +
            (grandkidIndex - (grandkidCount - 1) / 2) *
              TREE_GRANDKID_SPREAD_DEG +
            (random() - 0.5) * TREE_GRANDKID_JITTER_DEG,
          parentIndex: gen2Index,
          branchIndex,
          atMs:
            TREE_GEN3_TIMING.startMs +
            TREE_GEN3_TIMING.branchStepMs * branchIndex +
            TREE_GEN3_TIMING.kidStepMs * kidIndex +
            TREE_GEN3_TIMING.grandkidStepMs * grandkidIndex,
        });
      }
    }
  });
  // The film draws each radius jitter in a second pass, after the whole tree.
  return people.map((person) => ({
    ...person,
    radiusJitter: 1 + (random() - 0.5) * TREE_RADIUS_JITTER,
  }));
}

const GROWN_TREE = growTree();

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
const round = (value: number) => Math.round(value * 10) / 10;

const ORIGIN = { x: 0, y: 0 } as const;

export function buildVouchTree(layout: ConstellationLayout): VouchTree {
  const { scaleX, scaleY, sizeScale } = TREE_LAYOUTS[layout];
  const positions = GROWN_TREE.map((person) => {
    const radians = toRadians(person.angle);
    const distance = TREE_GEN_RADIUS[person.generation] * person.radiusJitter;
    return {
      x: round(Math.cos(radians) * distance * scaleX),
      y: round(Math.sin(radians) * distance * scaleY),
    };
  });
  // GROWN_TREE leaves you out, so the film's parent index is one ahead of
  // positions, and parent 0 is you at the origin.
  const parentOf = (person: GrownPerson) =>
    person.generation === 1
      ? ORIGIN
      : (positions[person.parentIndex - 1] ?? ORIGIN);
  // Tones cycle within each generation, so neighbouring discs differ.
  const tonesHandedOut = { 1: 0, 2: 0, 3: 0 };

  const nodes = GROWN_TREE.map((person, index): VouchTreeNode => {
    const position = positions[index] ?? ORIGIN;
    const parent = parentOf(person);
    const toneIndex = tonesHandedOut[person.generation]++ + person.generation;
    return {
      key: `person-${index}`,
      generation: person.generation,
      x: position.x,
      y: position.y,
      parentX: parent.x,
      parentY: parent.y,
      radius: (TREE_GEN_DIAMETER[person.generation] * sizeScale) / 2,
      tone: TREE_TONES[toneIndex % TREE_TONES.length] ?? "coral",
      faceUrl: `${TREE_FACES_PATH}${TREE_FACES[index % TREE_FACES.length]}.svg`,
      popDelayMs: person.atMs,
      drawDelayMs: Math.max(0, person.atMs - TREE_LINE_LEAD_MS),
    };
  });

  const edge =
    (Math.max(...TREE_GEN_DIAMETER) * sizeScale) / 2 +
    TREE_RING_WIDTH +
    TREE_VIEWBOX_PADDING;
  const nodeXs = nodes.map((node) => node.x);
  const nodeYs = nodes.map((node) => node.y);
  const minX = Math.floor(Math.min(...nodeXs) - edge);
  const minY = Math.floor(Math.min(...nodeYs) - edge);
  const width = Math.ceil(Math.max(...nodeXs) + edge) - minX;
  const height = Math.ceil(Math.max(...nodeYs) + edge) - minY;

  const rootRadius = (TREE_ROOT_DIAMETER * sizeScale) / 2;
  const glowRadius = rootRadius + TREE_ROOT_GLOW_SPREAD + TREE_ROOT_GLOW_BLUR;
  const checkDiscRadius = round(rootRadius * TREE_ROOT_CHECK_DISC_SHARE);
  const checkPath = TREE_ROOT_CHECK_POINTS.map(
    (point, pointIndex) =>
      `${pointIndex === 0 ? "M" : "L"}${round(point.x * checkDiscRadius)} ${round(point.y * checkDiscRadius)}`,
  ).join("");
  return {
    viewBox: `${minX} ${minY} ${width} ${height}`,
    rootRadius,
    haloRadius: rootRadius + TREE_ROOT_HALO_WIDTH,
    checkDiscRadius,
    checkPath,
    checkStrokeWidth: round(rootRadius * TREE_ROOT_CHECK_STROKE_SHARE),
    glowRadius,
    glowCoreStop:
      Math.round(((rootRadius + TREE_ROOT_GLOW_SPREAD) / glowRadius) * 100) /
      100,
    nodes,
  };
}
