/**
 * Geometry of the Drop mark (the "Drop, Fraunces tail" logo concept), in
 * the 1024 viewBox of public/brand/logo-concepts/ripple-letter-drop-fraunces-tail-cream.svg.
 * The P outlines are that file's glyph paths simplified to about 0.5 units
 * (0.15px at 300px), so the loader carries well under 2 KB of path data
 * instead of 65 KB. The ripples are true circular arcs fitted to the
 * original polylines, gaps included.
 */

/**
 * The square around the drawing: the Q ring (x 242 to 782) and the P's foot
 * (down to y 884), with no empty cream around it, so `size` is the logo's
 * own box. The ring's centre (512, 478) sits 68 units, about a tenth of the
 * box, above the box's centre; a caller that wants the ring centred on
 * something else shifts the mark down by 10% of its size (PageLoader does).
 */
export const DROP_MARK_VIEW_BOX = "174 208 676 676";

/** The coral P, one closed outline whose bowl counter is cut by a slit. */
export const DROP_MARK_LETTER_PATH =
  "M629.6 435.1l5.1 11.3 2.7 9.3 1.6 12.3-.3 8.7-2.7 13.5-3.6 9.4-5.3 9.6-7 9.4-10.5 10.5-11.4 8.9-12.6 7.5-15.9 7.6-12.5 4.2-9.3 1.8-14.2 .6-11.7-1.2-1.1-3.6 21.2 1.3 12.7-2.4 8.5-4 7.7-7.3 5.2-9.5 2.5-12.5-.4-13.6-4-16.9-9.6-21.7-13-21.5-13.1-16.2-12.8-11.3-9.1-5.9-6-2.8-13.4-3.2-6.4-.1-6.4 1.2-11.8 5.6 221.2 416.1 1.7 1.7 2.5 .6 16.6-4.5 2 1-1.9 2.2-99.8 52.8-1.3-.7 .5-1.8 13.1-11.4 1-2.6-.5-1.9-216.8-407.8-2.5-3.7-3.1-1.3-3.6 .4-13.3 4-1.3-.2-.5-1.2 1.2-1.4 8.6-4.6 92.3-48.6 14.2-5.6 14.2-4.3 21.7-3.5 14.5-.2 16.1 2 12 3.4 10.5 4.4 10.3 6.1 11.5 9.8 9.5 11.4z";

/**
 * The P's bowl filled solid. Added to the letter in the halo mask so the
 * ripples stop at the bowl and the counter stays clear ground.
 */
export const DROP_MARK_BOWL_PATH =
  "M386.9 456.7l-.2-1.3 1.2-1 91-48.4 16-7.4 15.5-5.4 14.8-3.6 13.7-1.8 18.1 .1 19 3.3 14.5 5.5 11.8 6.8 7 5.5 7 6.9 9.7 12.8 8.6 17.4 3.9 15.8 .2 14.8-3.4 15.7-3.1 7.5-5 9.1-9.9 12.7-13.4 12.2-17.6 11.3-22.1 10-16.3 3.9-16.6 .5-9.3-1.1z";

/**
 * Stroke width of the halo the mask cuts around the P out of every plum stroke.
 */
export const DROP_MARK_HALO_STROKE_WIDTH = 26.2;

/**
 * The Q ring (radius 245.5 around 512, 478) as two half arcs that start and
 * end where the tail leaves it.
 */
export const DROP_MARK_RING_PATH =
  "M652.6 679.3A245.5 245.5 0 1 0 371.4 276.7A245.5 245.5 0 1 0 652.6 679.3";
export const DROP_MARK_RING_STROKE_WIDTH = 49.1;

/** The Q tail, running out of the ring towards the lower right. */
export const DROP_MARK_TAIL_PATH = "M652.6 679.3L710.5 788.2";
export const DROP_MARK_TAIL_STROKE_WIDTH = 42.6;

/** Which of the three ripple circles an arc lies on, from the centre out. */
export type DropMarkRippleBand = "inner" | "middle" | "outer";

/** The eight ripple arcs: two at radius 115, three at 151, three at 188. */
export const DROP_MARK_RIPPLE_ARCS: readonly {
  id: string;
  band: DropMarkRippleBand;
  path: string;
}[] = [
  {
    id: "inner1",
    band: "inner",
    path: "M414.4 416.6A115.3 115.3 0 0 1 606.8 412.3",
  },
  {
    id: "inner2",
    band: "inner",
    path: "M623.4 447.7A115.4 115.4 0 1 1 397.6 462.4",
  },
  {
    id: "middle1",
    band: "middle",
    path: "M535.3 329.3A150.5 150.5 0 0 1 661.3 497",
  },
  {
    id: "middle2",
    band: "middle",
    path: "M650.8 536.4A150.6 150.6 0 0 1 379.9 550.4",
  },
  {
    id: "middle3",
    band: "middle",
    path: "M364.4 507.5A150.6 150.6 0 0 1 478.4 331.2",
  },
  {
    id: "outer1",
    band: "outer",
    path: "M402.6 324.9A188.2 188.2 0 0 1 623.4 326.3",
  },
  {
    id: "outer2",
    band: "outer",
    path: "M651.3 351.4A188.2 188.2 0 0 1 425.7 645.3",
  },
  {
    id: "outer3",
    band: "outer",
    path: "M384.3 616.3A188.2 188.2 0 0 1 371.1 353.3",
  },
];
export const DROP_MARK_RIPPLE_STROKE_WIDTH = 13.1;
