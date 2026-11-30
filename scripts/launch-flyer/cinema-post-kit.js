/*
  The QueerPulse Cinema post kit, the script half (the look lives in
  cinema-post-kit.css, which documents the canvas, the safe area and the
  type classes). A plain script for file:// pages: load it with
  <script src="cinema-post-kit.js"></script> before the post's own script,
  and it puts one global, CinemaPost, on window.

  What a post does, in order:

    const { language, slide } = CinemaPost.readParams();
    CinemaPost.showSlide(slide);           // carousels only
    const copy = COPY[language];
    CinemaPost.renderEyebrow(element, brand, call);
    CinemaPost.renderHeadline(element, ["Queer films on", "<em>our own screen</em>"]);
    CinemaPost.renderNumberedList(element, [[title, support], ...]);
    CinemaPost.renderPill(element, text);
    CinemaPost.drawProjector(svgElement, { lensX, lensY, scale, ... });
    CinemaPost.finish();                   // grain, then the safe area check

  readParams() reads ?lang=en|pt (English unless pt) and ?slide=N (1 unless
  a positive whole number), sets <html lang> to "en" or "pt-PT" and returns
  { language, slide }.

  showSlide(slide) shows the <section class="slide" data-slide="N"> whose N
  matches and hides the rest, so a carousel keeps every slide in one file.

  finish() fills #grain with the seeded noise tile, then, once the fonts are
  ready, checks every word on the shown slide against the safe area (x 80
  to 1000, y 96 to 1254) and logs a console warning starting with
  "[cinema-post-kit]" for each one outside it; render.mjs prints those
  warnings, so an overflow shows up in the terminal. Mark anything extra to
  check with data-safe-area.

  drawProjector(svgElement, options) draws the projector picture from the
  Cinema open call story: the brand's pulse dot (brandMark.geometry.json,
  drawn exactly) is the projector lens with a little cream heat in its
  core, under a coral halo; a soft beam fans out from it to the svg's right
  edge with seeded dust motes that thin out with distance; rows of
  plum-deep heads and shoulders sit under the beam, every one different
  (buns, curls, a mohawk, a cap, long hair, a couple leaning together),
  each caught by a coral rim light where the beam passes. Everything stays
  upright. The svg needs class="projector", a viewBox of "0 0 W H" and the
  same width and height in CSS pixels, so one unit is one canvas pixel; it
  may draw past its box (halos, bleed), and #stage clips at the canvas.
  Options, every one optional:
    scale        the picture's size. 1 draws the lens's outer ring at a
                 126 px radius; the story uses 0.655 (an 82 px radius).
    lensX, lensY the lens's centre in the svg's units. lensX defaults to
                 80 + 126 * scale, which puts the ring's left edge on the
                 text column; lensY defaults to the svg's middle.
    rowCount     2 (the story's two rows) or 3 (adds a nearer, larger row
                 below them, for a hero). Default 2.
    audienceStartX  where the rows begin, in the svg's units; default just
                 right of the lens ring. The rows run on past the right edge.
    beamTop, beamBottom  where the beam's edges meet the svg's right edge,
                 as offsets from the lens in picture units (multiplied by
                 scale); defaults -140 and 82, the story's beam.
    hasFloor     true fills the dark under the nearest row down to the
                 svg's foot, so the shoulders become the auditorium's dark
                 and text can sit on it; false (the default) fades the
                 audience out under the rows, as in the story.
    hasHalos     false drops the coral halo and the beam's cream wash.
    seed         the seed for the motes and the audience's jitter; 77 by
                 default (the story's), change it so pieces differ.
  It returns { lensX, lensY, ringRadius, frontRowFootY, audienceTopY } in
  the svg's units: the ring's radius, where the nearest row's shoulders
  end and roughly where the highest head starts, so a post can place text
  around the picture.

  Also on CinemaPost: renderEyebrow, renderHeadline, renderNumberedList,
  renderPill, renderSwipeHint (documented where they are defined),
  seededRandom(seed), createSvgElement(tag, attributes, parent), applyGrain
  (element), ARROW_RIGHT_SVG, ARROW_DOWN_SVG, BRAND (the hex colours),
  SAFE_AREA, CANVAS and PROJECTOR_RING_RADIUS (126).
*/
(function defineCinemaPostKit() {
  const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
  const CANVAS = { width: 1080, height: 1350 };
  const SAFE_AREA = { left: 80, right: 1000, top: 96, bottom: 1254 };
  const BRAND = {
    plum: "#2d1b3d",
    plumDeep: "#1f1229",
    coral: "#e8775a",
    cream: "#f7f3ee",
  };
  // A right arrow and a down arrow, stroked, for the pill and the swipe
  // hint. The pill's arrow is 40 x 40; the swipe arrow is 40 x 24.
  const ARROW_RIGHT_SVG =
    '<svg viewBox="0 0 40 24" aria-hidden="true"><line x1="3" y1="12" x2="37" y2="12"/><polyline points="27 3 37 12 27 21"/></svg>';
  const ARROW_DOWN_SVG =
    '<svg viewBox="0 0 40 40" aria-hidden="true"><line x1="20" y1="7" x2="20" y2="33"/><polyline points="9 22 20 33 31 22"/></svg>';

  /** Reads ?lang= and ?slide=, and sets <html lang>. */
  function readParams() {
    const params = new URLSearchParams(location.search);
    const language = params.get("lang") === "pt" ? "pt" : "en";
    const requestedSlide = Number(params.get("slide"));
    const slide =
      Number.isInteger(requestedSlide) && requestedSlide > 0
        ? requestedSlide
        : 1;
    document.documentElement.lang = language === "pt" ? "pt-PT" : "en";
    return { language, slide };
  }

  /** Shows the .slide whose data-slide matches and hides the others. */
  function showSlide(slide) {
    const slides = document.querySelectorAll(".slide[data-slide]");
    let hasMatch = false;
    for (const section of slides) {
      const isShown = Number(section.dataset.slide) === slide;
      section.hidden = !isShown;
      if (isShown) hasMatch = true;
    }
    if (slides.length > 0 && !hasMatch)
      console.warn(
        `[cinema-post-kit] no <section class="slide" data-slide="${slide}"> in this file`,
      );
  }

  /** Seeded generator (the flyer's), so grain and art repeat each run. */
  function seededRandom(seed) {
    let state = seed;
    return () => {
      state |= 0;
      state = (state + 0x6d2b79f5) | 0;
      let value = Math.imul(state ^ (state >>> 15), 1 | state);
      value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
  }

  function createSvgElement(tag, attributes, parent) {
    const node = document.createElementNS(SVG_NAMESPACE, tag);
    for (const key in attributes) node.setAttribute(key, attributes[key]);
    if (parent) parent.appendChild(node);
    return node;
  }

  /**
   * The eyebrow: <b>brand</b>, the coral pulse dot, then the call. With no
   * call it is the brand alone, with no dot.
   */
  function renderEyebrow(element, brand, call) {
    element.innerHTML = call
      ? `<b>${brand}</b><span class="dot"></span>${call}`
      : `<b>${brand}</b>`;
  }

  /** The headline, one <span> per line; lines may hold <em>. */
  function renderHeadline(element, lines) {
    element.innerHTML = lines.map((line) => `<span>${line}</span>`).join("");
  }

  /**
   * The numbered list from [title, support] pairs, numbered from
   * firstNumber (1 by default). A pair with no support is a title alone.
   */
  function renderNumberedList(element, items, firstNumber = 1) {
    element.innerHTML = items
      .map(([title, support], index) => {
        const supportLine = support
          ? `<span class="support">${support}</span>`
          : "";
        return `<li><span class="numeral">${firstNumber + index}</span><span><span class="title">${title}</span>${supportLine}</span></li>`;
      })
      .join("");
  }

  /**
   * The pill's text, with an optional arrow: "right", "down" or none (the
   * default). The arrow sits 32 px in from the pill's end.
   */
  function renderPill(element, text, arrow) {
    const arrowSvg =
      arrow === "right"
        ? ARROW_RIGHT_SVG
        : arrow === "down"
          ? ARROW_DOWN_SVG
          : "";
    element.innerHTML = `<span>${text}</span>${arrowSvg}`;
  }

  /** The swipe hint: the text, then the coral right arrow. */
  function renderSwipeHint(element, text) {
    element.innerHTML = `<span>${text}</span>${ARROW_RIGHT_SVG}`;
  }

  /** One 256 px tile of seeded grey noise, repeated over the element. */
  function applyGrain(element) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 256;
    const context = canvas.getContext("2d");
    const image = context.createImageData(256, 256);
    const noise = seededRandom(2026);
    for (let index = 0; index < image.data.length; index += 4) {
      const value = noise() * 255;
      image.data[index] = image.data[index + 1] = image.data[index + 2] = value;
      image.data[index + 3] = 255;
    }
    context.putImageData(image, 0, 0);
    element.style.backgroundImage = `url(${canvas.toDataURL()})`;
  }

  /* ── The safe area check ── */
  const CHECKED_SELECTOR =
    ".eyebrow, .headline span, .dek, .numbered-list .title, .numbered-list .support, .numbered-list .numeral, .pill, .hint, .swipe-hint, [data-safe-area]";

  function isRendered(element) {
    return element.getClientRects().length > 0;
  }

  /** The box of an element's ink: its text for text, its box for a pill. */
  function measuredBox(element) {
    if (element.classList.contains("pill"))
      return element.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(element);
    return range.getBoundingClientRect();
  }

  function checkSafeArea() {
    const tolerance = 1;
    let problemCount = 0;
    for (const element of document.querySelectorAll(CHECKED_SELECTOR)) {
      if (!isRendered(element)) continue;
      const box = measuredBox(element);
      if (box.width === 0 && box.height === 0) continue;
      const isOutside =
        box.left < SAFE_AREA.left - tolerance ||
        box.right > SAFE_AREA.right + tolerance ||
        box.top < SAFE_AREA.top - tolerance ||
        box.bottom > SAFE_AREA.bottom + tolerance;
      if (!isOutside) continue;
      problemCount += 1;
      const label = (element.textContent || element.className)
        .trim()
        .slice(0, 60);
      console.warn(
        `[cinema-post-kit] outside the safe area: "${label}" at x ${Math.round(box.left)} to ${Math.round(box.right)}, y ${Math.round(box.top)} to ${Math.round(box.bottom)}`,
      );
    }
    // A column that is wider than the safe area means a line ran long.
    for (const layout of document.querySelectorAll(".layout")) {
      if (!isRendered(layout)) continue;
      if (layout.scrollHeight > layout.clientHeight + tolerance) {
        problemCount += 1;
        console.warn(
          `[cinema-post-kit] the text column is ${layout.scrollHeight - layout.clientHeight} px taller than the safe area`,
        );
      }
    }
    document.documentElement.dataset.safeAreaProblems = String(problemCount);
  }

  /** Grain, then the safe area check once the fonts have loaded. */
  function finish() {
    const grain = document.getElementById("grain");
    if (grain) applyGrain(grain);
    document.fonts.ready.then(checkSafeArea);
  }

  /* ── The projector picture ── */

  // The pulse dot, from brandMark.geometry.json, drawn at 6x.
  const MARK = {
    viewBox: 64,
    centre: 32,
    core: { radius: 10 },
    innerRing: { radius: 15, strokeWidth: 1.75, opacity: 0.55 },
    outerArc: {
      strokeWidth: 1.5,
      opacity: 0.28,
      path: "M48.55 19.07 A21 21 0 1 1 34.92 11.21",
    },
  };
  const MARK_SCALE = 6;
  const PROJECTOR_RING_RADIUS = 21 * MARK_SCALE;

  // The picture draws in its own units with the lens at (206, 160), as in
  // the story, then moves and scales to the requested lens and scale.
  const LENS_ORIGIN = { x: 206, y: 160 };

  // One person seen from behind, at their own origin: the foot of the
  // shoulders sits on y 0 and the head is about 90 units up.
  function drawPerson(parent, { x, y, scale, hair, headShift = 0 }) {
    const person = createSvgElement(
      "g",
      { transform: `translate(${x} ${y}) scale(${scale})` },
      parent,
    );
    const headX = headShift;
    const headY = -66 + Math.abs(headShift) * 0.4;
    createSvgElement(
      "path",
      {
        d: "M-46 0 C -46 -26, -32 -39, -13 -41 L 13 -41 C 32 -39, 46 -26, 46 0 Z",
      },
      person,
    );
    createSvgElement(
      "path",
      {
        d: `M-8 -36 L ${headX - 8} ${headY + 10} L ${headX + 8} ${headY + 10} L 8 -36 Z`,
      },
      person,
    );
    createSvgElement(
      "ellipse",
      { cx: headX, cy: headY, rx: 17, ry: 21 },
      person,
    );
    const top = headY - 21;
    switch (hair) {
      case "bun":
        createSvgElement(
          "circle",
          { cx: headX + 2, cy: top - 6, r: 10 },
          person,
        );
        break;
      case "curls":
        for (const [offsetX, offsetY, radius] of [
          [-17, 8, 8],
          [-13, -2, 9],
          [-5, -6, 9],
          [5, -7, 9],
          [14, -2, 9],
          [18, 8, 8],
          [-19, 18, 7],
          [20, 18, 7],
        ])
          createSvgElement(
            "circle",
            { cx: headX + offsetX, cy: top + offsetY + 4, r: radius },
            person,
          );
        break;
      case "mohawk":
        createSvgElement(
          "rect",
          { x: headX - 4.5, y: top - 18, width: 9, height: 30, rx: 4.5 },
          person,
        );
        break;
      case "cap":
        createSvgElement(
          "path",
          {
            d: `M${headX - 19} ${top + 18} C ${headX - 20} ${top - 4}, ${headX + 20} ${top - 4}, ${headX + 19} ${top + 18} Z`,
          },
          person,
        );
        createSvgElement(
          "rect",
          { x: headX + 10, y: top + 13, width: 22, height: 5, rx: 2.5 },
          person,
        );
        createSvgElement("circle", { cx: headX, cy: top - 1, r: 2.6 }, person);
        break;
      case "long":
        createSvgElement(
          "path",
          {
            d: `M${headX - 20} ${headY - 2} C ${headX - 22} ${top - 6}, ${headX + 22} ${top - 6}, ${headX + 20} ${headY - 2} L ${headX + 24} -30 C ${headX + 10} -25, ${headX - 10} -25, ${headX - 24} -30 Z`,
          },
          person,
        );
        break;
      case "afro":
        createSvgElement("circle", { cx: headX, cy: headY - 6, r: 29 }, person);
        break;
      case "ponytail":
        createSvgElement(
          "rect",
          { x: headX - 5, y: headY - 4, width: 10, height: 34, rx: 5 },
          person,
        );
        break;
      default:
        for (const side of [-1, 1])
          createSvgElement(
            "ellipse",
            { cx: headX + side * 17, cy: headY + 2, rx: 3.5, ry: 6 },
            person,
          );
    }
  }

  // The rows, back to front, in picture units relative to the lens: where
  // the shoulders end (footOffset), where the row starts (startOffset), the
  // gap between people, their size and ink, and the run of hair styles the
  // row repeats. A headShift leans a head; a pair leaning together is a
  // couple. Everyone stays upright.
  const ROWS = [
    {
      footOffset: 126,
      startOffset: 256,
      spacing: 114,
      scale: 0.92,
      fill: "#26172f",
      people: [
        { hair: "short" },
        { hair: "curls" },
        { hair: "long" },
        { hair: "ponytail" },
        { hair: "short" },
        { hair: "bun" },
        { hair: "afro" },
        { hair: "short" },
        { hair: "long" },
        { hair: "cap" },
        { hair: "curls" },
      ],
    },
    {
      footOffset: 166,
      startOffset: 198,
      spacing: 118,
      scale: 1.24,
      fill: BRAND.plumDeep,
      people: [
        { hair: "long" },
        { hair: "bun" },
        { hair: "cap" },
        { hair: "short", headShift: 9 },
        { hair: "long", headShift: -11 },
        { hair: "curls" },
        { hair: "mohawk" },
        { hair: "short" },
        { hair: "afro" },
        { hair: "bun" },
        { hair: "ponytail" },
      ],
    },
  ];
  // The nearer row a hero adds: bigger, darker, and closer together.
  const NEAR_ROW = {
    footOffset: 226,
    startOffset: 150,
    spacing: 150,
    scale: 1.62,
    fill: "#1a0f22",
    // Below the beam, so a faint glow off the screen outlines it instead.
    ambientRimOpacity: 0.32,
    people: [
      { hair: "curls" },
      { hair: "short" },
      { hair: "afro" },
      { hair: "ponytail" },
      { hair: "long", headShift: 10 },
      { hair: "short", headShift: -12 },
      { hair: "bun" },
      { hair: "cap" },
      { hair: "mohawk" },
    ],
  };
  // When a hero has three rows, the two story rows step back a shade so
  // the nearest reads darkest.
  const MIDDLE_ROW_FILL_WITH_NEAR_ROW = "#221430";

  function drawProjector(svgElement, options = {}) {
    const viewBox = (svgElement.getAttribute("viewBox") || "")
      .split(/[\s,]+/)
      .map(Number);
    const svgWidth = viewBox[2] || CANVAS.width;
    const svgHeight = viewBox[3] || 320;
    const scale = options.scale ?? 1;
    const lensX = options.lensX ?? 80 + PROJECTOR_RING_RADIUS * scale;
    const lensY = options.lensY ?? svgHeight / 2;
    const rowCount = options.rowCount === 3 ? 3 : 2;
    const beamTop = options.beamTop ?? -140;
    const beamBottom = options.beamBottom ?? 82;
    const hasFloor = options.hasFloor === true;
    const hasHalos = options.hasHalos !== false;
    const random = seededRandom(options.seed ?? 77);

    // Everything below draws in picture units, lens at LENS_ORIGIN.
    const offsetX = lensX - LENS_ORIGIN.x * scale;
    const offsetY = lensY - LENS_ORIGIN.y * scale;
    const toPictureX = (svgX) => (svgX - offsetX) / scale;
    const toPictureY = (svgY) => (svgY - offsetY) / scale;
    // The svg's right edge in picture units, plus a bleed, so the beam and
    // the rows run off the edge at any scale.
    const rightEdge = toPictureX(svgWidth + 24);
    const footEdge = toPictureY(svgHeight + 24);
    const audienceStart =
      options.audienceStartX === undefined
        ? null
        : toPictureX(options.audienceStartX);

    const definitions = createSvgElement("defs", {}, svgElement);
    let definitionCount = 0;
    const idPrefix = `projector-${Math.round(random() * 1e9)}`;
    const nextId = (kind) => `${idPrefix}-${kind}-${++definitionCount}`;
    const gradient = (kind, attributes, stops) => {
      const id = nextId(kind);
      const node = createSvgElement(kind, { id, ...attributes }, definitions);
      for (const [offset, color, opacity = 1] of stops)
        createSvgElement(
          "stop",
          { offset, "stop-color": color, "stop-opacity": opacity },
          node,
        );
      return `url(#${id})`;
    };
    const blurFilter = (deviation) => {
      const id = nextId("blur");
      const filter = createSvgElement(
        "filter",
        { id, x: "-50%", y: "-50%", width: "200%", height: "200%" },
        definitions,
      );
      createSvgElement("feGaussianBlur", { stdDeviation: deviation }, filter);
      return `url(#${id})`;
    };

    const picture = createSvgElement(
      "g",
      { transform: `translate(${offsetX} ${offsetY}) scale(${scale})` },
      svgElement,
    );
    const lens = LENS_ORIGIN;

    // The halos: coral behind the lens, a faint cream wash along the beam.
    if (hasHalos) {
      createSvgElement(
        "ellipse",
        {
          cx: lens.x + 4,
          cy: lens.y,
          rx: 450,
          ry: 380,
          fill: gradient("radialGradient", {}, [
            [0, BRAND.coral, 0.26],
            [0.55, BRAND.coral, 0.07],
            [1, BRAND.coral, 0],
          ]),
        },
        picture,
      );
      createSvgElement(
        "ellipse",
        {
          cx: lens.x + 708,
          cy: lens.y,
          rx: 550,
          ry: 260,
          fill: gradient("radialGradient", {}, [
            [0, BRAND.cream, 0.06],
            [1, BRAND.cream, 0],
          ]),
        },
        picture,
      );
    }

    // The beam, with a warmer core off centre, as a lamp throws it.
    const apex = { x: lens.x + 18, y: lens.y - 4 };
    const edgeTop = lens.y + beamTop;
    const edgeBottom = lens.y + beamBottom;
    const beamInk = gradient(
      "linearGradient",
      {
        gradientUnits: "userSpaceOnUse",
        x1: apex.x,
        y1: 0,
        x2: rightEdge,
        y2: 0,
      },
      [
        [0, BRAND.cream, 0.34],
        [0.3, BRAND.cream, 0.13],
        [1, BRAND.cream, 0.04],
      ],
    );
    createSvgElement(
      "polygon",
      {
        points: `${apex.x},${apex.y - 12} ${rightEdge},${edgeTop} ${rightEdge},${edgeBottom} ${apex.x},${apex.y + 12}`,
        fill: beamInk,
        filter: blurFilter(5),
      },
      picture,
    );
    const beamHeight = edgeBottom - edgeTop;
    createSvgElement(
      "polygon",
      {
        points: `${apex.x},${apex.y - 5} ${rightEdge},${edgeTop + beamHeight * 0.26} ${rightEdge},${edgeTop + beamHeight * 0.68} ${apex.x},${apex.y + 5}`,
        fill: gradient(
          "linearGradient",
          {
            gradientUnits: "userSpaceOnUse",
            x1: apex.x,
            y1: 0,
            x2: rightEdge,
            y2: 0,
          },
          [
            [0, BRAND.coral, 0.3],
            [0.5, BRAND.coral, 0.08],
            [1, BRAND.coral, 0],
          ],
        ),
        filter: blurFilter(8),
      },
      picture,
    );

    // Dust motes caught in the beam, thicker near the lens. The count
    // follows the beam's length so a long beam is no emptier.
    const motes = createSvgElement("g", { fill: BRAND.cream }, picture);
    const beamLength = rightEdge - apex.x;
    const moteCount = Math.round(70 * Math.max(1, beamLength / 1420));
    for (let mote = 0; mote < moteCount; mote++) {
      const along = Math.pow(random(), 1.6);
      const moteX = apex.x + 30 + along * (beamLength - 30);
      const progress = (moteX - apex.x) / beamLength;
      const topY = apex.y - 12 + (edgeTop - apex.y + 12) * progress;
      const bottomY = apex.y + 12 + (edgeBottom - apex.y - 12) * progress;
      createSvgElement(
        "circle",
        {
          cx: moteX,
          cy: topY + 6 + random() * (bottomY - topY - 12),
          r: 0.7 + random() * random() * 1.8,
          opacity: (0.25 + random() * 0.5) * (1 - along * 0.6),
        },
        motes,
      );
    }

    // The audience, back row first.
    const rows =
      rowCount === 3
        ? [
            { ...ROWS[0], fill: "#251630" },
            { ...ROWS[1], fill: MIDDLE_ROW_FILL_WITH_NEAR_ROW },
            NEAR_ROW,
          ]
        : ROWS;
    const nearestRow = rows[rows.length - 1];
    const nearestFootY = lens.y + nearestRow.footOffset;

    const audience = createSvgElement("g", {}, picture);
    if (!hasFloor) {
      // Fade the rows out under the nearest row's heads, as the story does.
      const fadeId = nextId("audience-fade");
      const fade = createSvgElement(
        "mask",
        {
          id: fadeId,
          maskUnits: "userSpaceOnUse",
          x: -2000,
          y: -2000,
          width: rightEdge + 4000,
          height: 6000,
        },
        definitions,
      );
      createSvgElement(
        "rect",
        {
          x: -2000,
          y: -2000,
          width: rightEdge + 4000,
          height: 6000,
          fill: gradient(
            "linearGradient",
            {
              gradientUnits: "userSpaceOnUse",
              x1: 0,
              y1: nearestFootY - 64,
              x2: 0,
              y2: nearestFootY - 22,
            },
            [
              [0, "#fff"],
              [1, "#000"],
            ],
          ),
        },
        fade,
      );
      audience.setAttribute("mask", `url(#${fadeId})`);
    }

    // The rim light: each row's top edge in coral, kept to where the beam
    // reaches.
    const reachId = nextId("beam-reach");
    const reach = createSvgElement(
      "mask",
      {
        id: reachId,
        maskUnits: "userSpaceOnUse",
        x: -2000,
        y: -2000,
        width: rightEdge + 4000,
        height: 6000,
      },
      definitions,
    );
    createSvgElement(
      "polygon",
      {
        points: `${apex.x + 60},${apex.y - 10} ${rightEdge},${edgeTop} ${rightEdge},${edgeBottom + 34} ${apex.x + 60},${apex.y + 30}`,
        fill: "#fff",
        filter: blurFilter(14),
      },
      reach,
    );

    // The auditorium's dark under the nearest row, down past the svg's
    // foot. It rises softly behind the rows, so where no one sits there is
    // no hard edge, and the nearest row's shoulders run into it.
    if (hasFloor) {
      const floorLeft = toPictureX(-24);
      const floorFadeTop = nearestFootY - 150;
      createSvgElement(
        "rect",
        {
          x: floorLeft,
          y: floorFadeTop,
          width: rightEdge - floorLeft + 24,
          height: Math.max(0, footEdge - floorFadeTop),
          fill: gradient(
            "linearGradient",
            {
              gradientUnits: "userSpaceOnUse",
              x1: 0,
              y1: floorFadeTop,
              x2: 0,
              y2: nearestFootY - 4,
            },
            [
              [0, nearestRow.fill, 0],
              [0.6, nearestRow.fill, 0.7],
              [1, nearestRow.fill, 1],
            ],
          ),
        },
        audience,
      );
    }

    let audienceTop = Infinity;
    for (const [rowIndex, row] of rows.entries()) {
      const rowId = nextId("audience-row");
      const rowGroup = createSvgElement("g", { id: rowId }, definitions);
      const rowFootY = lens.y + row.footOffset;
      // From a given start, the back row sits half a seat over, so heads
      // show between the heads in front.
      const isBackRow = rowIndex === 0;
      const firstX =
        audienceStart === null
          ? lens.x + row.startOffset
          : audienceStart + (isBackRow ? row.spacing / 2 : 0);
      let personIndex = 0;
      for (
        let personX = firstX;
        personX < rightEdge + 60 * row.scale;
        personX += row.spacing
      ) {
        const person = row.people[personIndex % row.people.length];
        const personScale = row.scale * (0.94 + random() * 0.1);
        drawPerson(rowGroup, {
          ...person,
          x: personX + (random() - 0.5) * 10,
          y: rowFootY + (random() - 0.5) * 4,
          scale: personScale,
        });
        audienceTop = Math.min(audienceTop, rowFootY - 110 * personScale);
        personIndex += 1;
      }
      if (row.ambientRimOpacity) {
        // Kept to the heads and the tops of the shoulders, fading out
        // before the shoulders reach the dark.
        const ambientId = nextId("ambient-rim");
        const ambient = createSvgElement(
          "mask",
          {
            id: ambientId,
            maskUnits: "userSpaceOnUse",
            x: -2000,
            y: -2000,
            width: rightEdge + 4000,
            height: 6000,
          },
          definitions,
        );
        createSvgElement(
          "rect",
          {
            x: -2000,
            y: -2000,
            width: rightEdge + 4000,
            height: 6000,
            fill: gradient(
              "linearGradient",
              {
                gradientUnits: "userSpaceOnUse",
                x1: 0,
                y1: rowFootY - 60 * row.scale,
                x2: 0,
                y2: rowFootY - 20 * row.scale,
              },
              [
                [0, "#fff"],
                [1, "#000"],
              ],
            ),
          },
          ambient,
        );
        createSvgElement(
          "use",
          {
            href: `#${rowId}`,
            fill: BRAND.coral,
            transform: "translate(0 -2)",
            opacity: row.ambientRimOpacity,
            mask: `url(#${ambientId})`,
          },
          audience,
        );
      }
      const lit = createSvgElement("g", { mask: `url(#${reachId})` }, audience);
      createSvgElement(
        "use",
        {
          href: `#${rowId}`,
          fill: BRAND.coral,
          transform: "translate(0 -3)",
          opacity: 0.95,
        },
        lit,
      );
      createSvgElement("use", { href: `#${rowId}`, fill: row.fill }, audience);
    }

    // The lens: the mark, drawn exactly over the beam's start, then a
    // little cream heat in its core.
    const markSize = MARK.viewBox * MARK_SCALE;
    const mark = createSvgElement(
      "svg",
      {
        x: lens.x - markSize / 2,
        y: lens.y - markSize / 2,
        width: markSize,
        height: markSize,
        viewBox: `0 0 ${MARK.viewBox} ${MARK.viewBox}`,
        overflow: "visible",
      },
      picture,
    );
    createSvgElement(
      "circle",
      {
        cx: MARK.centre,
        cy: MARK.centre,
        r: MARK.innerRing.radius,
        fill: "none",
        stroke: BRAND.coral,
        "stroke-width": MARK.innerRing.strokeWidth,
        "stroke-opacity": MARK.innerRing.opacity,
      },
      mark,
    );
    createSvgElement(
      "path",
      {
        d: MARK.outerArc.path,
        fill: "none",
        stroke: BRAND.coral,
        "stroke-width": MARK.outerArc.strokeWidth,
        "stroke-opacity": MARK.outerArc.opacity,
        "stroke-linecap": "round",
      },
      mark,
    );
    createSvgElement(
      "circle",
      {
        cx: MARK.centre,
        cy: MARK.centre,
        r: MARK.core.radius,
        fill: BRAND.coral,
      },
      mark,
    );
    createSvgElement(
      "circle",
      {
        cx: lens.x,
        cy: lens.y,
        r: 30,
        fill: gradient("radialGradient", {}, [
          [0, BRAND.cream, 0.85],
          [0.5, BRAND.cream, 0.25],
          [1, BRAND.cream, 0],
        ]),
      },
      picture,
    );

    return {
      lensX,
      lensY,
      ringRadius: PROJECTOR_RING_RADIUS * scale,
      frontRowFootY: offsetY + nearestFootY * scale,
      audienceTopY: offsetY + audienceTop * scale,
    };
  }

  window.CinemaPost = {
    CANVAS,
    SAFE_AREA,
    BRAND,
    ARROW_RIGHT_SVG,
    ARROW_DOWN_SVG,
    PROJECTOR_RING_RADIUS,
    readParams,
    showSlide,
    seededRandom,
    createSvgElement,
    renderEyebrow,
    renderHeadline,
    renderNumberedList,
    renderPill,
    renderSwipeHint,
    applyGrain,
    checkSafeArea,
    finish,
    drawProjector,
  };
})();
