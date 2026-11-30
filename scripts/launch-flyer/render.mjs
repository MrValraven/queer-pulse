/*
  Renders the marketing pieces into public/marketing-flyers/, where
  Admin › Marketing lists them (see
  src/features/admin/marketingVideos/marketingFlyers.data.ts).

    pnpm flyers                                      every piece
    node scripts/launch-flyer/render.mjs first-event       the event flyer only
    node scripts/launch-flyer/render.mjs studio-open-call  the Studio story only
    node scripts/launch-flyer/render.mjs cinema-open-call  the Cinema story only
    node scripts/launch-flyer/render.mjs queer-history-quiz-night  the quiz banner only
    node scripts/launch-flyer/render.mjs cinema-what-is-cinema  one feed post only

  first-event (flyer.html): writes qr.svg (queerpulse.com, plum on white)
  next to flyer.html, then <id>.png (2480 x 3520, A5 at about 425 dpi),
  vector PDFs at A5 and A4, <id>-a5-print.pdf for print shops (A5 with
  3 mm bleed and crop marks, 166 x 228 mm overall) and <id>-preview.jpg
  (620 x 880) for the dashboard card. The flyer is one 1240 x 1760 canvas,
  which is A5's ratio, so A5 fits exactly and A4 scales by its height.

  studio-open-call (studio-story.html): the QueerPulse Studio open call as
  an Instagram story, one 1080 x 1920 canvas rendered at 1x, because
  Instagram re-compresses anything bigger. Writes <id>.png (English),
  <id>-pt.png (Portuguese, from ?lang=pt) and <id>-preview.jpg (540 x 960,
  from the English) for the dashboard card. No PDF and no QR.

  cinema-open-call (cinema-story.html): the QueerPulse Cinema open call,
  calling queer filmmakers, as an Instagram story. Same canvas and files as
  studio-open-call.

  queer-history-quiz-night (queer-history-quiz-night.html): the Pulse Live
  queer history quiz night as an event cover banner, sized for the events
  page's 2:1 cover. One 1200 x 600 canvas rendered at 2x. Writes <id>.png
  (English, 2400 x 1200), <id>-pt.png (Portuguese, from ?lang=pt) and
  <id>-preview.jpg (1200 x 600, from the English) for the dashboard card.
  No PDF and no QR.

  Feed posts: Instagram 4:5 feed posts, one 1080 x 1350 canvas rendered at
  1x, a single image or a carousel of slides, all built on the Cinema post
  kit (cinema-post-kit.css and cinema-post-kit.js). Each slide n (from 1)
  opens <file>?lang=<en|pt>&slide=<n> and writes <id>-<n>.png (English) and
  <id>-<n>-pt.png (Portuguese), plus <id>-preview.jpg (540 x 675, slide 1
  in English) for the dashboard card. The pieces:
    cinema-what-is-cinema (cinema-what-is-cinema.html, 1 slide): what
      QueerPulse Cinema is, the projector picture as the hero.
    cinema-open-call-carousel (cinema-open-call-carousel.html, 6 slides):
      the Cinema open call to queer filmmakers as a carousel.
    cinema-how-it-works (cinema-how-it-works.html, 5 slides): how Cinema
      works, as a carousel.
  `pnpm flyers` skips a post whose source file does not exist yet and says
  which file is missing; naming that post on its own exits 1 instead. The
  kit logs a "[cinema-post-kit]" warning for any word outside the safe
  area, and the renderer prints it with the slide and language.
*/
import { access, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";
import QRCode from "qrcode";

const HERE = fileURLToPath(new URL(".", import.meta.url));
const OUT = join(HERE, "../../public/marketing-flyers");
const CSS_PX_PER_MM = 96 / 25.4;

/** Opens a source page and waits for its fonts and assets to settle. */
async function openPage(browser, pageOptions, href) {
  const page = await browser.newPage(pageOptions);
  await page.goto(href);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState("networkidle");
  return page;
}

async function renderFirstEvent(browser) {
  const FLYER_ID = "first-event";
  const URL_TARGET = "https://queerpulse.com";
  const CANVAS = { width: 1240, height: 1760 };
  const PAPERS = [
    { name: "a5", widthMm: 148, heightMm: 210 },
    { name: "a4", widthMm: 210, heightMm: 297 },
  ];
  const flyerHref = pathToFileURL(join(HERE, "flyer.html")).href;

  const qrSvg = await QRCode.toString(URL_TARGET, {
    type: "svg",
    errorCorrectionLevel: "Q",
    margin: 2,
    color: { dark: "#2d1b3d", light: "#ffffff" },
  });
  await writeFile(join(HERE, "qr.svg"), qrSvg);

  const page = await openPage(
    browser,
    { viewport: CANVAS, deviceScaleFactor: 2 },
    flyerHref,
  );

  await page.screenshot({ path: join(OUT, `${FLYER_ID}.png`) });

  for (const paper of PAPERS) {
    const scale = Math.min(
      (paper.widthMm * CSS_PX_PER_MM) / CANVAS.width,
      (paper.heightMm * CSS_PX_PER_MM) / CANVAS.height,
    );
    await page.pdf({
      path: join(OUT, `${FLYER_ID}-${paper.name}.pdf`),
      width: `${paper.widthMm}mm`,
      height: `${paper.heightMm}mm`,
      printBackground: true,
      pageRanges: "1",
      scale,
    });
  }

  // The print-shop PDF: the page grows by the bleed and the slug on every
  // side, at the same scale as the A5, so the trim box is exactly A5.
  const BLEED_MM = 3,
    SLUG_MM = 6;
  const A5 = PAPERS[0];
  const marginMm = BLEED_MM + SLUG_MM;
  const printPage = await openPage(
    browser,
    {
      viewport: {
        width: Math.ceil(CANVAS.width * (1 + (2 * marginMm) / A5.widthMm)),
        height: Math.ceil(CANVAS.height * (1 + (2 * marginMm) / A5.heightMm)),
      },
    },
    `${flyerHref}?print=bleed`,
  );
  await printPage.pdf({
    path: join(OUT, `${FLYER_ID}-a5-print.pdf`),
    width: `${A5.widthMm + 2 * marginMm}mm`,
    height: `${A5.heightMm + 2 * marginMm}mm`,
    printBackground: true,
    pageRanges: "1",
    scale: (A5.widthMm * CSS_PX_PER_MM) / CANVAS.width,
  });

  // The dashboard card's still, at half size so the page stays light.
  const preview = await openPage(
    browser,
    { viewport: CANVAS, deviceScaleFactor: 0.5 },
    flyerHref,
  );
  await preview.screenshot({
    path: join(OUT, `${FLYER_ID}-preview.jpg`),
    type: "jpeg",
    quality: 82,
  });

  console.log(`Wrote qr.svg and ${FLYER_ID} PNG, PDFs and preview to ${OUT}`);
}

/**
 * Renders a 1080 x 1920 Instagram story: <id>.png (English), <id>-pt.png
 * (Portuguese) and <id>-preview.jpg (540 x 960) for the dashboard card.
 */
async function renderStory(browser, STORY_ID, sourceFile) {
  const CANVAS = { width: 1080, height: 1920 };
  const storyHref = pathToFileURL(join(HERE, sourceFile)).href;

  for (const [lang, suffix] of [
    ["en", ""],
    ["pt", "-pt"],
  ]) {
    const page = await openPage(
      browser,
      { viewport: CANVAS, deviceScaleFactor: 1 },
      `${storyHref}?lang=${lang}`,
    );
    await page.screenshot({ path: join(OUT, `${STORY_ID}${suffix}.png`) });
  }

  // The dashboard card's still, at half size, from the English story.
  const preview = await openPage(
    browser,
    { viewport: CANVAS, deviceScaleFactor: 0.5 },
    `${storyHref}?lang=en`,
  );
  await preview.screenshot({
    path: join(OUT, `${STORY_ID}-preview.jpg`),
    type: "jpeg",
    quality: 82,
  });

  console.log(`Wrote ${STORY_ID} PNGs (EN, PT) and preview to ${OUT}`);
}

/**
 * Renders a 1080 x 1350 Instagram feed post, slide by slide: <id>-<n>.png
 * (English), <id>-<n>-pt.png (Portuguese) and <id>-preview.jpg (540 x 675,
 * slide 1 in English) for the dashboard card.
 */
async function renderPost(browser, POST_ID, sourceFile, slideCount) {
  const CANVAS = { width: 1080, height: 1350 };
  const postHref = pathToFileURL(join(HERE, sourceFile)).href;

  for (let slide = 1; slide <= slideCount; slide++) {
    for (const [lang, suffix] of [
      ["en", ""],
      ["pt", "-pt"],
    ]) {
      const page = await browser.newPage({
        viewport: CANVAS,
        deviceScaleFactor: 1,
      });
      // The kit warns about any word outside the safe area; say where.
      page.on("console", (message) => {
        if (message.text().startsWith("[cinema-post-kit]"))
          console.warn(
            `${POST_ID} slide ${slide} (${lang}): ${message.text()}`,
          );
      });
      await page.goto(`${postHref}?lang=${lang}&slide=${slide}`);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForLoadState("networkidle");
      await page.screenshot({
        path: join(OUT, `${POST_ID}-${slide}${suffix}.png`),
      });
      await page.close();
    }
  }

  // The dashboard card's still, at half size, from slide 1 in English.
  const preview = await openPage(
    browser,
    { viewport: CANVAS, deviceScaleFactor: 0.5 },
    `${postHref}?lang=en&slide=1`,
  );
  await preview.screenshot({
    path: join(OUT, `${POST_ID}-preview.jpg`),
    type: "jpeg",
    quality: 82,
  });
  await preview.close();

  console.log(
    `Wrote ${POST_ID} PNGs (${slideCount} ${slideCount === 1 ? "slide" : "slides"}, EN and PT) and preview to ${OUT}`,
  );
}

async function renderQueerHistoryQuizNight(browser) {
  const BANNER_ID = "queer-history-quiz-night";
  const CANVAS = { width: 1200, height: 600 };
  const bannerHref = pathToFileURL(
    join(HERE, "queer-history-quiz-night.html"),
  ).href;

  // Each language opens a fresh page, because the banner's script measures
  // the layout on load to place its cards.
  for (const [lang, suffix] of [
    ["en", ""],
    ["pt", "-pt"],
  ]) {
    const page = await openPage(
      browser,
      { viewport: CANVAS, deviceScaleFactor: 2 },
      `${bannerHref}?lang=${lang}`,
    );
    await page.screenshot({ path: join(OUT, `${BANNER_ID}${suffix}.png`) });
  }

  // The dashboard card's still, at 1x, from the English banner.
  const preview = await openPage(
    browser,
    { viewport: CANVAS, deviceScaleFactor: 1 },
    `${bannerHref}?lang=en`,
  );
  await preview.screenshot({
    path: join(OUT, `${BANNER_ID}-preview.jpg`),
    type: "jpeg",
    quality: 82,
  });

  console.log(`Wrote ${BANNER_ID} PNGs (EN, PT) and preview to ${OUT}`);
}

const PIECES = {
  "first-event": renderFirstEvent,
  "studio-open-call": (browser) =>
    renderStory(browser, "studio-open-call", "studio-story.html"),
  "cinema-open-call": (browser) =>
    renderStory(browser, "cinema-open-call", "cinema-story.html"),
  "queer-history-quiz-night": renderQueerHistoryQuizNight,
};

// The feed posts, by id: their source file and how many slides they have.
const POSTS = {
  "cinema-what-is-cinema": {
    sourceFile: "cinema-what-is-cinema.html",
    slideCount: 1,
  },
  "cinema-open-call-carousel": {
    sourceFile: "cinema-open-call-carousel.html",
    slideCount: 6,
  },
  "cinema-how-it-works": {
    sourceFile: "cinema-how-it-works.html",
    slideCount: 5,
  },
};
for (const [postId, { sourceFile, slideCount }] of Object.entries(POSTS)) {
  PIECES[postId] = (browser) =>
    renderPost(browser, postId, sourceFile, slideCount);
}

async function fileExists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

const requested = process.argv[2];
if (requested && !(requested in PIECES)) {
  console.error(
    `Unknown piece "${requested}": render.mjs knows ${Object.keys(PIECES).join(", ")}`,
  );
  process.exit(1);
}

// A post whose source file is not written yet: skipped in a full run,
// an error when asked for by name.
const missingPostIds = new Set();
for (const [postId, { sourceFile }] of Object.entries(POSTS)) {
  if (await fileExists(join(HERE, sourceFile))) continue;
  if (requested === postId) {
    console.error(
      `Cannot render "${postId}": its source file scripts/launch-flyer/${sourceFile} does not exist`,
    );
    process.exit(1);
  }
  missingPostIds.add(postId);
}

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
for (const [pieceId, render] of Object.entries(PIECES)) {
  if (requested && requested !== pieceId) continue;
  if (missingPostIds.has(pieceId)) {
    console.log(
      `Skipped ${pieceId}: its source file scripts/launch-flyer/${POSTS[pieceId].sourceFile} does not exist yet`,
    );
    continue;
  }
  await render(browser);
}
await browser.close();
