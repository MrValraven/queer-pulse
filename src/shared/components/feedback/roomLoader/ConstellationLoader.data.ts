/**
 * The people in the Constellation loader. Each one sits on a loose orbit around
 * the central "you" dot, written in polar form so the same crowd can stretch
 * into a wide oval on desktop and a tall one on a phone (see
 * ConstellationLoader.geometry.ts).
 *
 * `wave` is the wave that links a dot in: 1 joins the inner circle to you, 2
 * the middle orbit, 3 the outer one (see CONSTELLATION_WAVE_AT_MS).
 * `driftTurn` bends the direction it flies in from, so the crowd arrives from
 * every edge at once.
 */

export type ConstellationTone = "coral" | "jade" | "violet" | "gold" | "rose";

export interface ConstellationPerson {
  /** Degrees, clockwise from three o'clock. */
  angle: number;
  /** 0 is you at the centre, 1 is the edge of the orbit. */
  radius: number;
  /** Dot radius in viewBox units. */
  size: number;
  tone: ConstellationTone;
  /** A hollow ring outline: reads as a dot further away. */
  isRing?: boolean;
  wave: 1 | 2 | 3;
  /** Degrees added to the outward fly-in direction. */
  driftTurn: number;
  /** Fly-in delay in ms. */
  driftDelayMs: number;
}

export const CONSTELLATION_PEOPLE: readonly ConstellationPerson[] = [
  // inner circle
  {
    angle: 14,
    radius: 0.34,
    size: 6.5,
    tone: "jade",
    wave: 1,
    driftTurn: -18,
    driftDelayMs: 0,
  },
  {
    angle: 78,
    radius: 0.31,
    size: 5.5,
    tone: "violet",
    wave: 1,
    driftTurn: 22,
    driftDelayMs: 30,
  },
  {
    angle: 138,
    radius: 0.37,
    size: 7,
    tone: "gold",
    wave: 1,
    driftTurn: -10,
    driftDelayMs: 20,
  },
  {
    angle: 197,
    radius: 0.33,
    size: 5,
    tone: "coral",
    wave: 1,
    driftTurn: 26,
    driftDelayMs: 50,
  },
  {
    angle: 252,
    radius: 0.36,
    size: 6,
    tone: "rose",
    wave: 1,
    driftTurn: -24,
    driftDelayMs: 20,
  },
  {
    angle: 318,
    radius: 0.3,
    size: 5.5,
    tone: "jade",
    wave: 1,
    driftTurn: 14,
    driftDelayMs: 70,
  },
  // middle orbit
  {
    angle: 352,
    radius: 0.64,
    size: 4.5,
    tone: "coral",
    wave: 2,
    driftTurn: 30,
    driftDelayMs: 90,
  },
  {
    angle: 40,
    radius: 0.6,
    size: 3.5,
    tone: "violet",
    isRing: true,
    wave: 2,
    driftTurn: -20,
    driftDelayMs: 140,
  },
  {
    angle: 104,
    radius: 0.67,
    size: 5,
    tone: "jade",
    wave: 2,
    driftTurn: 12,
    driftDelayMs: 70,
  },
  {
    angle: 158,
    radius: 0.62,
    size: 4,
    tone: "rose",
    wave: 2,
    driftTurn: -28,
    driftDelayMs: 160,
  },
  {
    angle: 186,
    radius: 0.7,
    size: 5.5,
    tone: "violet",
    wave: 2,
    driftTurn: 18,
    driftDelayMs: 100,
  },
  {
    angle: 226,
    radius: 0.6,
    size: 3.5,
    tone: "gold",
    isRing: true,
    wave: 2,
    driftTurn: -14,
    driftDelayMs: 180,
  },
  {
    angle: 280,
    radius: 0.66,
    size: 4.5,
    tone: "coral",
    wave: 2,
    driftTurn: 24,
    driftDelayMs: 80,
  },
  {
    angle: 312,
    radius: 0.71,
    size: 4,
    tone: "gold",
    wave: 2,
    driftTurn: -32,
    driftDelayMs: 150,
  },
  // outer orbit
  {
    angle: 20,
    radius: 0.93,
    size: 3.5,
    tone: "gold",
    wave: 3,
    driftTurn: 16,
    driftDelayMs: 200,
  },
  {
    angle: 62,
    radius: 0.88,
    size: 4.5,
    tone: "rose",
    wave: 3,
    driftTurn: -26,
    driftDelayMs: 150,
  },
  {
    angle: 90,
    radius: 0.98,
    size: 2.5,
    tone: "coral",
    isRing: true,
    wave: 3,
    driftTurn: 20,
    driftDelayMs: 250,
  },
  {
    angle: 128,
    radius: 0.92,
    size: 3.5,
    tone: "violet",
    wave: 3,
    driftTurn: -12,
    driftDelayMs: 210,
  },
  {
    angle: 168,
    radius: 0.96,
    size: 3,
    tone: "jade",
    isRing: true,
    wave: 3,
    driftTurn: 28,
    driftDelayMs: 270,
  },
  {
    angle: 206,
    radius: 0.9,
    size: 4.5,
    tone: "coral",
    wave: 3,
    driftTurn: -18,
    driftDelayMs: 180,
  },
  {
    angle: 244,
    radius: 0.97,
    size: 3,
    tone: "jade",
    wave: 3,
    driftTurn: 22,
    driftDelayMs: 220,
  },
  {
    angle: 270,
    radius: 0.9,
    size: 2.5,
    tone: "violet",
    isRing: true,
    wave: 3,
    driftTurn: -30,
    driftDelayMs: 280,
  },
  {
    angle: 296,
    radius: 0.94,
    size: 4,
    tone: "rose",
    wave: 3,
    driftTurn: 10,
    driftDelayMs: 160,
  },
  {
    angle: 334,
    radius: 0.89,
    size: 3,
    tone: "jade",
    wave: 3,
    driftTurn: -22,
    driftDelayMs: 240,
  },
];

/** Half-width and half-height of the orbit, in viewBox units, per layout. */
export const CONSTELLATION_LAYOUTS = {
  wide: { radiusX: 330, radiusY: 228, padding: 26 },
  narrow: { radiusX: 162, radiusY: 214, padding: 22 },
} as const;

export type ConstellationLayout = keyof typeof CONSTELLATION_LAYOUTS;

/** How far beyond the orbit each dot starts its fly-in, in viewBox units. */
export const CONSTELLATION_DRIFT_DISTANCE = 1150;
/** How far each dot is swung back around the centre before it settles, in degrees. */
export const CONSTELLATION_SWIRL_DEG = -46;
/**
 * When each wave of hairlines starts, in ms from the moment the loader is
 * shown. The drawing keeps its own clock so the whole web is linked and
 * resting on screen for a beat before the exit at about 2850ms.
 */
export const CONSTELLATION_WAVE_AT_MS: readonly number[] = [650, 1200, 1750];
/** Within one wave, the hairlines sweep round the centre over this many ms. */
export const CONSTELLATION_LINE_SWEEP_MS = 100;
/** How long one hairline takes to draw. */
export const CONSTELLATION_LINE_DRAW_MS = 300;
/** Extra delay on the same-orbit links, so they follow the inward ones. */
export const CONSTELLATION_NEIGHBOUR_LAG_MS = 60;
/**
 * Same-orbit neighbours that also get a hairline, as pairs of indices into
 * CONSTELLATION_PEOPLE, so the outer orbits read as a web.
 */
export const CONSTELLATION_NEIGHBOUR_LINKS: readonly (readonly [
  number,
  number,
])[] = [
  [0, 1],
  [2, 3],
  [4, 5],
  [6, 7],
  [8, 9],
  [10, 11],
  [12, 13],
  [14, 15],
  [16, 17],
  [19, 20],
  [21, 22],
  [23, 14],
];
