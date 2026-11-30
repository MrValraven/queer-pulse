/**
 * Turns the polar crowd in ConstellationLoader.data.ts into viewBox
 * coordinates for one layout, and works out which hairlines join whom: every
 * dot links to its nearest neighbour one orbit further in (the inner circle
 * links straight to you), plus a few same-orbit links that make it a web.
 */
import {
  CONSTELLATION_DRIFT_DISTANCE,
  CONSTELLATION_LAYOUTS,
  CONSTELLATION_LINE_DRAW_MS,
  CONSTELLATION_LINE_SWEEP_MS,
  CONSTELLATION_NEIGHBOUR_LAG_MS,
  CONSTELLATION_NEIGHBOUR_LINKS,
  CONSTELLATION_PEOPLE,
  type ConstellationLayout,
  type ConstellationPerson,
  type ConstellationTone,
} from "./ConstellationLoader.data";

export interface PlacedPerson extends ConstellationPerson {
  key: string;
  x: number;
  y: number;
  driftX: number;
  driftY: number;
  /** When this dot's incoming hairline lands, from the start of its step. */
  linkDelayMs: number;
}

export interface PlacedLine {
  key: string;
  path: string;
  wave: 1 | 2 | 3;
  tone: ConstellationTone;
  isToYou: boolean;
  delayMs: number;
}

export interface ConstellationScene {
  viewBox: string;
  people: PlacedPerson[];
  lines: PlacedLine[];
}

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

/** Clockwise sweep position of an angle, 0 at twelve o'clock, as 0..1. */
const sweepOf = (angle: number) => ((((angle + 90) % 360) + 360) % 360) / 360;

function sweepDelay(angle: number) {
  return Math.round(sweepOf(angle) * CONSTELLATION_LINE_SWEEP_MS);
}

export function buildConstellation(
  layout: ConstellationLayout,
): ConstellationScene {
  const { radiusX, radiusY, padding } = CONSTELLATION_LAYOUTS[layout];
  const placed = CONSTELLATION_PEOPLE.map((person, index) => {
    const theta = toRadians(person.angle);
    const drift = toRadians(person.angle + person.driftTurn);
    return {
      ...person,
      key: `person-${index}`,
      x: Math.cos(theta) * person.radius * radiusX,
      y: Math.sin(theta) * person.radius * radiusY,
      driftX: Math.cos(drift) * CONSTELLATION_DRIFT_DISTANCE,
      driftY: Math.sin(drift) * CONSTELLATION_DRIFT_DISTANCE,
      linkDelayMs: sweepDelay(person.angle) + CONSTELLATION_LINE_DRAW_MS - 60,
    };
  });

  const lines: PlacedLine[] = [];
  placed.forEach((person) => {
    const anchors = placed.filter((other) => other.wave === person.wave - 1);
    const anchor = anchors.reduce<{ x: number; y: number } | null>(
      (nearest, other) =>
        !nearest ||
        Math.hypot(other.x - person.x, other.y - person.y) <
          Math.hypot(nearest.x - person.x, nearest.y - person.y)
          ? other
          : nearest,
      null,
    ) ?? { x: 0, y: 0 };
    lines.push({
      key: `${person.key}-in`,
      path: `M${anchor.x.toFixed(1)} ${anchor.y.toFixed(1)}L${person.x.toFixed(1)} ${person.y.toFixed(1)}`,
      wave: person.wave,
      tone: person.tone,
      isToYou: person.wave === 1,
      delayMs: sweepDelay(person.angle),
    });
  });
  CONSTELLATION_NEIGHBOUR_LINKS.forEach(([fromIndex, toIndex]) => {
    const from = placed[fromIndex];
    const to = placed[toIndex];
    // A pair pointing past the end of the crowd draws nothing.
    if (!from || !to) return;
    lines.push({
      key: `${from.key}-${to.key}`,
      path: `M${from.x.toFixed(1)} ${from.y.toFixed(1)}L${to.x.toFixed(1)} ${to.y.toFixed(1)}`,
      wave: to.wave,
      tone: to.tone,
      isToYou: false,
      delayMs: sweepDelay(to.angle) + CONSTELLATION_NEIGHBOUR_LAG_MS,
    });
  });

  const width = (radiusX + padding) * 2;
  const height = (radiusY + padding) * 2;
  return {
    viewBox: `${-width / 2} ${-height / 2} ${width} ${height}`,
    people: placed,
    lines,
  };
}
