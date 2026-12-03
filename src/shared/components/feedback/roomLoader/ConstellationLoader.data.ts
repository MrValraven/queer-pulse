/**
 * The vouch tree in the Constellation loader, taken from the marketing film's
 * network scene (public/marketing-videos/pro.scene.js): you at the centre,
 * four people you vouched in, the people each of them vouched in, and one
 * generation further. ConstellationLoader.geometry.ts grows the tree from
 * these numbers with the film's own seeded random, so it is the same tree on
 * every sign-in.
 *
 * Every time below is in ms from the moment the loader is shown. The film's
 * six seconds are compressed so the tree is grown and settled before the exit
 * starts at about 2850ms.
 */

export type ConstellationTone = "coral" | "jade" | "violet" | "gold" | "rose";

/**
 * The disc colours, handed out in this order within each generation and then
 * repeated (generation 1 starts on jade, so no branch is coral beside you).
 */
export const TREE_TONES: readonly ConstellationTone[] = [
  "coral",
  "jade",
  "violet",
  "gold",
  "rose",
];

/** The film's random seed, so the tree's jitter is identical every time. */
export const TREE_SEED = 42;

/** Where the four generation 1 branches point, in degrees clockwise from three o'clock. */
export const TREE_BRANCH_ANGLES: readonly number[] = [-145, -40, 60, 145];

/** Generation 2: each branch gets this many kids, plus one more on every odd branch. */
export const TREE_KID_BASE_COUNT = 2;
/** Degrees between neighbouring kids of one branch. */
export const TREE_KID_SPREAD_DEG = 34;
/** Total width of a kid's random turn, in degrees (half each way). */
export const TREE_KID_JITTER_DEG = 8;

/** Generation 3: the branch whose kids always get two grandkids each. */
export const TREE_FULL_BRANCH_INDEX = 2;
export const TREE_FULL_BRANCH_GRANDKIDS = 2;
/** Elsewhere a kid gets one grandkid at this chance, or none. */
export const TREE_GRANDKID_CHANCE = 0.6;
/** Degrees between neighbouring grandkids of one kid. */
export const TREE_GRANDKID_SPREAD_DEG = 17;
/** Total width of a grandkid's random turn, in degrees (half each way). */
export const TREE_GRANDKID_JITTER_DEG = 6;

/** Distance from you per generation (you first), in viewBox units. */
export const TREE_GEN_RADIUS: readonly [number, number, number, number] = [
  0, 180, 322, 448,
];
/** Disc diameter per generation (you first, drawn from TREE_ROOT_DIAMETER). */
export const TREE_GEN_DIAMETER: readonly [number, number, number, number] = [
  0, 92, 72, 58,
];
export const TREE_ROOT_DIAMETER = 50;
/** Total width of each person's random push in or out, as a share of their radius. */
export const TREE_RADIUS_JITTER = 0.1;

/** The ground-coloured ring that cuts each disc out of the lines behind it. */
export const TREE_RING_WIDTH = 3;
/** The soft coral ring round you, and how far your glow reaches past it. */
export const TREE_ROOT_HALO_WIDTH = 12;
export const TREE_ROOT_GLOW_SPREAD = 6;
export const TREE_ROOT_GLOW_BLUR = 60;
/**
 * When the last step ticks, a cream disc this share of your radius pops in
 * inside you, so a solid coral ring stays round it ...
 */
export const TREE_ROOT_CHECK_DISC_SHARE = 0.66;
/** ... and a coral check this share of your radius thick draws on it. */
export const TREE_ROOT_CHECK_STROKE_SHARE = 0.16;
/**
 * The check's short arm end, corner and long arm end, as shares of the cream
 * disc's radius from your centre (y grows downwards), so it sits centred in
 * the disc on both layouts.
 */
export const TREE_ROOT_CHECK_POINTS: readonly {
  readonly x: number;
  readonly y: number;
}[] = [
  { x: -0.42, y: 0.02 },
  { x: -0.12, y: 0.32 },
  { x: 0.44, y: -0.28 },
];
/** The coral spark that runs down each line while it draws. */
export const TREE_SPARK_RADIUS = 5;
/** Room left round the outermost discs when the viewBox is fitted to the tree. */
export const TREE_VIEWBOX_PADDING = 24;

/**
 * Wide is the film's own shape. Narrow pulls the tree in sideways and stops
 * squashing it vertically, so it stands tall on a phone; at these factors the
 * closest two discs (two grandkids on the 60deg branch) keep about 8 units of
 * cream between their rings.
 */
export const TREE_LAYOUTS = {
  wide: { scaleX: 1, scaleY: 0.82, sizeScale: 1 },
  narrow: { scaleX: 0.62, scaleY: 1, sizeScale: 0.9 },
} as const;

export type ConstellationLayout = keyof typeof TREE_LAYOUTS;

/**
 * The faces: the film's illustrated cast (Micah by Micah Lanier, CC BY 4.0,
 * credited on the loader), handed out in the film's own order so every node
 * wears the same face it does in the film. Each disc keeps its tone behind
 * the face while the image loads.
 */
export const TREE_FACES_PATH = "/marketing-videos/avatars/";
export const TREE_FACES: readonly string[] = [
  "ines",
  "bilal",
  "kai",
  "amara",
  "daniel",
  "priya",
  "jordan",
  "monica",
  "harjit",
  "sofia",
  "tomas",
  "yuki",
  "chidi",
  "philippine",
  "noor",
  "rafael",
  "lucia",
  "anika",
  "sam",
  "joana",
  "leo",
  "grace",
  "mateo",
  "eva",
];

/* ── timing ──────────────────────────────────────────────────────────────── */

/** You pop in at the very start. */
export const TREE_ROOT_AT_MS = 0;
/** Generation 1: one branch after another. */
export const TREE_GEN1_TIMING = { startMs: 200, branchStepMs: 175 } as const;
/** Generation 2: branch by branch, kid by kid. */
export const TREE_GEN2_TIMING = {
  startMs: 750,
  branchStepMs: 140,
  kidStepMs: 70,
} as const;
/** Generation 3: branch by branch, kid by kid, grandkid by grandkid. */
export const TREE_GEN3_TIMING = {
  startMs: 1300,
  branchStepMs: 125,
  kidStepMs: 70,
  grandkidStepMs: 55,
} as const;

/** How long a disc takes to pop in, overshoot and land. */
export const TREE_POP_MS = 315;
/** A line starts drawing this long before its disc pops ... */
export const TREE_LINE_LEAD_MS = 210;
/** ... and lands this long after. */
export const TREE_LINE_TAIL_MS = 35;
/** The camera settles from close and slightly turned over this long. */
export const TREE_CAMERA_MS = 2600;
export const TREE_CAMERA_START_SCALE = 1.18;
export const TREE_CAMERA_START_TURN_DEG = 3;
/** Your heartbeat: the first beat, then one per period. */
export const TREE_BEAT_START_MS = 600;
export const TREE_BEAT_PERIOD_MS = 1000;
/** When the last step ticks, the cream disc pops in inside you over this long ... */
export const TREE_CHECK_POP_MS = 280;
/** ... and the coral check starts drawing on it this long after ... */
export const TREE_CHECK_DELAY_MS = 140;
/** ... over this long, so it is settled well before the exit. */
export const TREE_CHECK_DRAW_MS = 300;
/** On exit the lines retract and the discs shrink away over this long. */
export const TREE_EXIT_MS = 300;

/** The same timing as CSS custom properties, set once on the drawing. */
export const TREE_MOTION_VARIABLES = {
  "--tree-pop-ms": `${TREE_POP_MS}ms`,
  "--tree-draw-ms": `${TREE_LINE_LEAD_MS + TREE_LINE_TAIL_MS}ms`,
  "--tree-camera-ms": `${TREE_CAMERA_MS}ms`,
  "--tree-camera-scale": `${TREE_CAMERA_START_SCALE}`,
  "--tree-camera-turn": `${TREE_CAMERA_START_TURN_DEG}deg`,
  "--tree-beat-start-ms": `${TREE_BEAT_START_MS}ms`,
  "--tree-beat-ms": `${TREE_BEAT_PERIOD_MS}ms`,
  "--tree-check-pop-ms": `${TREE_CHECK_POP_MS}ms`,
  "--tree-check-delay-ms": `${TREE_CHECK_DELAY_MS}ms`,
  "--tree-check-draw-ms": `${TREE_CHECK_DRAW_MS}ms`,
  "--tree-exit-ms": `${TREE_EXIT_MS}ms`,
} as const;
