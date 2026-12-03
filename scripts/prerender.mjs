/**
 * Build-time prerender for the ESSENTIAL public pages.
 *
 * WHY: QueerPulse is a client-rendered SPA. Googlebot renders JavaScript on a
 * deferred best-effort basis, but the AI retrieval crawlers we deliberately
 * allow (OAI-SearchBot, Claude-SearchBot, PerplexityBot) do NOT execute
 * JavaScript at all — without this pass they receive an empty <div id="root">.
 *
 * SCOPE: only PRERENDER_PATHS (a minimal subset of the public surface —
 * currently the homepage alone) is baked, to save build time and data. Every
 * other public page (policies, about, the /local guides, /p/:handle personas)
 * stays in the sitemap and is served as a normal SPA route — see
 * ./publicPaths.mjs and ./generate-sitemap.mjs for that deliberate split.
 *
 * SHARE CARDS: SHARE_CARD_PATHS get a second, head-only pass. The Studio
 * landing (/studio) is the one entry: it is indexed and in the sitemap, and
 * it is baked head-only because /studio is also Studio home for a member with
 * a Studio grant. A full bake would flash the visitor landing on every
 * signed-in cold load, and a VITE_DEMO build would bake Studio home itself.
 * People paste its link into WhatsApp, Instagram, iMessage, X and Slack,
 * whose preview crawlers run no JavaScript and would otherwise unfurl
 * spa.html's brand defaults. The pass renders the page, lifts its title, description,
 * robots, canonical, og:* and twitter:* tags, swaps them into the clean shell
 * and writes dist/<path>/index.html with #root still EMPTY, so the page boots
 * exactly like spa.html and crawlers see no body. Vercel resolves that file for
 * /studio before the catch-all rewrite; every other /studio/* route still falls
 * through to spa.html. assertShareCard() fails the build if the render set a
 * different page's head (for example the shell's og-default.png or the shell's
 * title survived) or a robots value that disagrees with the page's indexing
 * (isIndexedShareCard), and assertEmptyShareCardRoot() fails it if the baked
 * file's #root holds anything.
 *
 * HOW: serve dist/ on an ephemeral port, visit each prerendered path in a
 * headless Chromium, and write the settled DOM to dist/<path>/index.html.
 * The browser binary is NOT a dependency of `pnpm install` — it is a separate
 * download into $HOME/.cache/ms-playwright, so `pnpm build` runs
 * `prerender:browser` (playwright install chromium --only-shell) first. Do not
 * assume a developer's local e2e install is present; CI and Vercel start with
 * an empty browser cache. The binary also needs system libs that Vercel's
 * Amazon Linux 2023 build image does not ship (nss/nspr) — vercel.json's
 * installCommand dnf-installs them.
 *
 * TWO-FILE CONTRACT (ENG-15): Vercel resolves the filesystem BEFORE its
 * rewrites, so a baked dist/<path>/index.html wins on its own URL — that is how
 * "/" serves the prerendered homepage. Everything unbaked falls through to
 * vercel.json's catch-all, which must point at FALLBACK_HTML_FILE and never at
 * "/". It used to rewrite to "/", so every unbaked route — the other 17 sitemap
 * URLs, every /p/:handle, every gated route — was served the homepage's baked
 * HTML: its title, description, canonical and Organization JSON-LD (which
 * <JsonLd> never removes, because it only cleans up elements it created
 * itself), plus a painted homepage body that real members saw flash before
 * React cleared #root. So this script writes the UNTOUCHED shell to that file,
 * and assertFallbackRewrite() holds vercel.json to it on every build.
 *
 * ONE PATH THIS DOES NOT COVER: the service worker's OFFLINE navigation
 * fallback still hands back the precached "index.html" (src/sw.ts:121), which by
 * then is the baked homepage. It cannot point here instead — vite-plugin-pwa
 * builds its precache manifest during `vite build`, before this file exists, so
 * matchPrecache("spa.html") would miss and the offline page would break. React
 * clears #root either way, so the cost is a homepage flash on an offline
 * navigation to a never-visited route. Narrow, and deliberate.
 *
 * SAFETY: assertNoGatedPaths() runs before anything is written. A gated path
 * would bake in the sign-in redirect and leak member surface structure.
 *
 * ENVIRONMENT: this runs against the production bundle, so it inherits that
 * build's env. Demo mode is an explicit VITE_DEMO=1 opt-in and is NEVER inferred
 * from a missing VITE_API_URL (src/shared/api/config.ts) — an earlier version of
 * this comment claimed otherwise and was wrong. The env contract is asserted
 * below, before any work happens.
 */
import { createServer } from "node:http";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { chromium } from "@playwright/test";
import {
  PRERENDER_PATHS,
  SHARE_CARD_PATHS,
  isIndexedShareCard,
  assertNoGatedPaths,
  assertPrerenderSubset,
  assertShareCardPaths,
} from "./publicPaths.mjs";

const DIST_DIRECTORY = "dist";
/**
 * The untouched SPA shell, served for every path this script does NOT bake.
 * Kept OUT of dist/index.html, which the "/" pass overwrites with the rendered
 * homepage. vercel.json's catch-all rewrite must name this file — see the
 * two-file contract above and assertFallbackRewrite() below.
 */
const FALLBACK_HTML_FILE = "spa.html";
const NAVIGATION_TIMEOUT_MS = 20_000;
const READY_TIMEOUT_MS = 10_000;
/** Frames to let React commit fetched content after the ready flag flips. */
const SETTLE_AFTER_READY_MS = 250;

const CONTENT_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

/**
 * Static file server over dist/, falling back to index.html so client-side
 * routes resolve — the same contract vercel.json provides in production.
 */
function createDistServer(shellHtml) {
  return createServer(async (request, response) => {
    const requestPath = new URL(request.url, "http://localhost").pathname;
    const candidate = join(DIST_DIRECTORY, requestPath);
    try {
      const body = await readFile(candidate);
      response.writeHead(200, {
        "Content-Type":
          CONTENT_TYPES[extname(candidate)] ?? "application/octet-stream",
      });
      response.end(body);
    } catch {
      // Serve the ORIGINAL shell captured before the loop started, never a
      // re-read of dist/index.html. "/" overwrites dist/index.html, so a re-read
      // would hand any subsequent page the prerendered homepage as its shell —
      // and since <JsonLd> only appends, they would ship the homepage's
      // Organization schema on top of their own. The snapshot keeps this correct
      // and order-independent even if PRERENDER_PATHS grows beyond the homepage.
      response.writeHead(200, { "Content-Type": CONTENT_TYPES[".html"] });
      response.end(shellHtml);
    }
  });
}

function listen(server) {
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve(server.address().port));
  });
}

/** "/" maps to dist/index.html; "/about" -> dist/about/index.html, etc. */
function outputPathFor(publicPath) {
  if (publicPath === "/") return join(DIST_DIRECTORY, "index.html");
  return join(DIST_DIRECTORY, publicPath, "index.html");
}

/**
 * Fail the build if vercel.json's catch-all rewrite points at a page this
 * script bakes, instead of at the untouched shell.
 *
 * This is the ENG-15 regression guard. It lives here rather than in a test
 * because no CI runs on this repo and `scripts/build-gates.mjs` runs neither
 * lint nor tests (ENG-02) — a spec file asserting the same thing would never
 * execute. `pnpm prerender` is a real build step, so this does.
 *
 * It catches the two ways the contract breaks: someone restoring the old
 * `destination: "/"`, and PRERENDER_PATHS growing to include whatever the
 * catch-all names.
 */
/**
 * The baked <html> tag must carry nothing but `lang`. See the strip above; this
 * holds it, so a new provider that stamps the root element cannot quietly bake
 * its state into every prerendered page again.
 */
function assertCleanRootElement(publicPath, html) {
  const rootTag = html.match(/<html\b[^>]*>/)?.[0] ?? "";
  const attributes = rootTag
    .slice("<html".length, -1)
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .filter((attribute) => !attribute.startsWith("lang="));
  if (attributes.length > 0) {
    throw new Error(
      `[prerender] ${publicPath}: <html> carries runtime attributes after the strip: ${attributes.join(" ")}`,
    );
  }
}

/**
 * `/files/*` key prefixes a signed-out visitor may load: scoped copies whose
 * keys name nobody. Mirrors SIGNED_OUT_READABLE_KEY_PREFIXES in
 * src/shared/lib/publicFileUrl.ts; change both together.
 */
const SIGNED_OUT_READABLE_KEY_PREFIXES = [
  "homepage-landing/",
  "studio-landing/",
  "public-copies/",
];

/**
 * Picks out every `/files/` key anywhere in a baked page: attributes of any
 * name (src, srcset, poster, href, content, data-*, inline style), nested
 * JSON-LD at any depth, CSS `url(...)` and plain text alike. The key runs up
 * to the first character that cannot sit inside one in serialised HTML:
 * whitespace, a quote or backtick, a comma (srcset), `?` or `#`, `)` (CSS
 * url()), `<` or `>`, `&` (an entity such as `&quot;`) or `\` (a JSON escape).
 */
const FILES_KEY_PATTERN = /\/files\/([^\s"'`,?#)<>&\\]+)/g;

/**
 * Fail the build when a baked page references a members-only `/files/*`
 * object. The baked HTML is what every signed-out visitor and crawler gets
 * first, so a member's upload there is a request that 401s (a broken image)
 * and a key that names someone, written into a public file. Only the scoped
 * signed-out copies above may appear.
 */
function assertSignedOutReadableFileSources(publicPath, html) {
  const blockedKeys = new Set();
  for (const [, key] of html.matchAll(FILES_KEY_PATTERN)) {
    const isSignedOutReadable = SIGNED_OUT_READABLE_KEY_PREFIXES.some(
      (prefix) => key.startsWith(prefix),
    );
    if (!isSignedOutReadable) blockedKeys.add(key);
  }
  if (blockedKeys.size > 0) {
    throw new Error(
      `[prerender] ${publicPath}: the baked HTML references ${blockedKeys.size} members-only /files/ object(s) a signed-out visitor cannot load: ${[...blockedKeys].join(", ")}. Only ${SIGNED_OUT_READABLE_KEY_PREFIXES.join(", ")} keys may be baked into a public page.`,
    );
  }
}

async function assertFallbackRewrite() {
  const config = JSON.parse(await readFile("vercel.json", "utf8"));
  const catchAll = (config.rewrites ?? []).find(
    (rule) => rule.source === "/(.*)",
  );
  if (!catchAll) {
    throw new Error(
      "vercel.json has no `/(.*)` rewrite. Every unbaked route would 404 instead of\n" +
        `  reaching the SPA. Restore: { "source": "/(.*)", "destination": "/${FALLBACK_HTML_FILE}" }`,
    );
  }

  // Every URL a baked page is reachable at, in the shapes a rewrite could name.
  // Share cards count too: their index.html carries a page-specific head, so a
  // catch-all pointing at one would hand every route that page's title and image.
  const bakedDestinations = new Set(
    [...PRERENDER_PATHS, ...SHARE_CARD_PATHS].flatMap((publicPath) =>
      publicPath === "/"
        ? ["/", "/index.html"]
        : [publicPath, `${publicPath}/`, `${publicPath}/index.html`],
    ),
  );
  if (bakedDestinations.has(catchAll.destination)) {
    throw new Error(
      `vercel.json's catch-all rewrites to "${catchAll.destination}", which this script\n` +
        "  OVERWRITES with a prerendered page. Every unbaked route — the rest of the\n" +
        "  sitemap, every /p/:handle, every gated route — would be served that page's\n" +
        "  title, description, canonical and JSON-LD, and members would see its body\n" +
        `  flash on every deep link. Point it at "/${FALLBACK_HTML_FILE}" instead.`,
    );
  }
  if (catchAll.destination !== `/${FALLBACK_HTML_FILE}`) {
    throw new Error(
      `vercel.json's catch-all rewrites to "${catchAll.destination}", but the only file\n` +
        `  this script guarantees holds the untouched SPA shell is "/${FALLBACK_HTML_FILE}".\n` +
        "  Change one to match the other.",
    );
  }
}

// --- Share cards (head-only bake) -------------------------------------------

/**
 * The page-specific head tags a share card carries, as one selector for the
 * live document. Everything else in the head (fonts, icons, the boot script,
 * JSON-LD) stays exactly as the shell has it.
 */
const SHARE_CARD_HEAD_SELECTOR = [
  "title",
  'meta[name="description"]',
  'meta[name="robots"]',
  'link[rel="canonical"]',
  'meta[property^="og:"]',
  'meta[name^="twitter:"]',
].join(", ");

/**
 * The shell's own copies of those same tags, as written in the built HTML. The
 * shell writes most of them across several lines, which `[^>]` spans. Leading
 * indentation and the trailing newline go with each tag so no blank gaps pile up.
 */
const SHELL_SHARE_TAG_PATTERN =
  /[ \t]*(?:<title>[\s\S]*?<\/title>|<meta\b[^>]*\b(?:name|property)="(?:description|robots|og:[^"]*|twitter:[^"]*)"[^>]*>|<link\b[^>]*\brel="canonical"[^>]*>)[ \t]*\n?/g;

/** The shell's default share image. A share card still pointing at it is wrong. */
const SHELL_DEFAULT_SHARE_IMAGE = "og-default.png";

/**
 * Collect the share-card tags from the live document. Each entry keeps its key
 * (the meta name/property, or "title" / "canonical"), its value and its
 * serialised markup, so the guard can read values and the bake can copy markup.
 */
async function collectShareCardTags(page) {
  return page.evaluate(
    (selector) =>
      Array.from(document.head.querySelectorAll(selector)).map((element) => {
        if (element.tagName === "TITLE") {
          return {
            key: "title",
            value: element.textContent ?? "",
            markup: element.outerHTML,
          };
        }
        if (element.tagName === "LINK") {
          return {
            key: "canonical",
            value: element.getAttribute("href") ?? "",
            markup: element.outerHTML,
          };
        }
        return {
          key:
            element.getAttribute("property") ??
            element.getAttribute("name") ??
            "",
          value: element.getAttribute("content") ?? "",
          markup: element.outerHTML,
        };
      }),
    SHARE_CARD_HEAD_SELECTOR,
  );
}

/**
 * Fail a share card that did not come from the page it is named for. A
 * signed-in or demo session, a redirect or a crash boundary would render some
 * other route, and its head would be baked under the wrong URL. Two signals
 * name the cause: the page's own share image never replaced the shell default,
 * or the page's own title never replaced the shell's. The robots value must
 * then agree with the page's indexing: an indexed share card (isIndexedShareCard,
 * the Studio landing) carries no noindex, so search engines keep it; a
 * de-indexed one carries noindex, so robots.txt letting the preview crawlers
 * in never lands it in search results.
 */
function assertShareCard(publicPath, collectedTags, shellTitle) {
  const valueOf = (key) =>
    collectedTags.find((tag) => tag.key === key)?.value ?? null;
  const title = valueOf("title");
  const titleSeen = title ?? "(no title)";
  if (title === null || title.trim() === "") {
    throw new Error(
      `[prerender] ${publicPath} share card: the rendered head has no title, so a link preview would show no headline.`,
    );
  }
  if (shellTitle !== null && title.trim() === shellTitle.trim()) {
    throw new Error(
      `[prerender] ${publicPath} share card: the title is still the shell's own "${shellTitle}", so the page never set its title and rendered something other than the page this card is for.`,
    );
  }
  const shareImage = valueOf("og:image");
  if (shareImage === null) {
    throw new Error(
      `[prerender] ${publicPath} share card: the rendered head has no og:image at all, so a link preview would show no picture. Title seen: "${titleSeen}".`,
    );
  }
  if (shareImage.endsWith(`/${SHELL_DEFAULT_SHARE_IMAGE}`)) {
    throw new Error(
      `[prerender] ${publicPath} share card: the page never set its own share image (og:image is still ${SHELL_DEFAULT_SHARE_IMAGE}), so it rendered something other than the page this card is for. Title seen: "${titleSeen}".`,
    );
  }
  const robots = valueOf("robots");
  const hasNoindex = robots !== null && robots.includes("noindex");
  if (isIndexedShareCard(publicPath)) {
    if (hasNoindex) {
      throw new Error(
        `[prerender] ${publicPath} share card: the page's robots meta is "${robots}", but ${publicPath} is an indexed page listed in the sitemap (QUIET_PUBLIC_PATHS), so noindex would drop it from search results. Title seen: "${titleSeen}".`,
      );
    }
    return;
  }
  if (!hasNoindex) {
    throw new Error(
      `[prerender] ${publicPath} share card: the page's robots meta is ${robots === null ? "missing" : `"${robots}" without noindex`}. ${publicPath} is outside the sitemap, and robots.txt lets preview crawlers fetch it, so without noindex it would land in search results. Title seen: "${titleSeen}".`,
    );
  }
}

/** The shell's own <title> text, or null when the shell has none. */
function readShellTitle(shellText) {
  return shellText.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? null;
}

/**
 * Fail a baked share card whose #root holds anything. The head-only bake
 * writes the clean shell's body, so a non-empty #root means some rendered body
 * reached the file and would flash for every visitor and member on a cold load.
 */
function assertEmptyShareCardRoot(publicPath, html) {
  if (!/<div id="root">\s*<\/div>/.test(html)) {
    throw new Error(
      `[prerender] ${publicPath} share card: the baked file's #root is not empty, so a rendered body would ship with the share card and flash on every cold load of ${publicPath}.`,
    );
  }
}

/**
 * Swap the collected tags into the clean shell. Only the head changes: the
 * shell's own title, description, robots, canonical, og:* and twitter:* tags
 * come out, the page's go in just before </head>, and the body (with its empty
 * #root) is left byte for byte as spa.html has it.
 *
 * `og:image:type` is always dropped. assertShareCard has already proved the
 * page swapped in its own image, while the live document still carries the
 * shell's "image/png", which describes og-default.png and would misdescribe the
 * page's image (the Studio card is a JPEG). useDocumentMeta drops the width and
 * height for the same reason.
 */
function bakeShareCardHead(shellText, collectedTags) {
  const headEnd = shellText.indexOf("</head>");
  if (headEnd === -1) {
    throw new Error(
      "[prerender] share card: the built shell has no </head>, so there is nowhere to put the page's head tags.",
    );
  }
  const tagsToBake = collectedTags.filter((tag) => tag.key !== "og:image:type");
  const shellHead = shellText
    .slice(0, headEnd)
    .replace(SHELL_SHARE_TAG_PATTERN, "")
    .trimEnd();
  const bakedTags = tagsToBake.map((tag) => `    ${tag.markup}`).join("\n");
  return `${shellHead}\n${bakedTags}\n  ${shellText.slice(headEnd)}`;
}

// --- Guard before any I/O ---------------------------------------------------
// PRERENDER_PATHS must be a subset of the vetted public surface AND ungated.
assertPrerenderSubset();
assertNoGatedPaths(PRERENDER_PATHS);
// SHARE_CARD_PATHS must be ungated and must not overlap PRERENDER_PATHS.
assertShareCardPaths();
// ...and the production fallback must not be one of the pages we overwrite.
await assertFallbackRewrite();

// --- Environment contract ---------------------------------------------------
// src/shared/api/config.ts THROWS at module load in a production build that has
// neither VITE_API_URL nor VITE_DEMO=1 — deliberately, so a mis-configured build
// cannot silently serve mock data as real community content. If that happens
// here React never mounts, no page ever signals ready, and every prerendered
// path burns the full ready-timeout before failing. That is a very expensive way
// to discover a missing env var, so check it up front and say so plainly.
const apiUrl = (process.env.VITE_API_URL ?? "").trim();
const isDemoBuild = process.env.VITE_DEMO === "1";

if (!apiUrl && !isDemoBuild) {
  console.error(
    "[prerender] Refusing to run: neither VITE_API_URL nor VITE_DEMO=1 is set.\n" +
      "  The app throws at boot in that state (src/shared/api/config.ts), so every\n" +
      "  page would render nothing and time out.\n" +
      "  Set VITE_API_URL to the API origin for a real build, or VITE_DEMO=1 to\n" +
      "  prerender the standalone demo prototype.",
  );
  process.exit(1);
}

if (isDemoBuild) {
  console.warn(
    "[prerender] WARNING: VITE_DEMO=1 — mock/fixture data will be baked into the\n" +
      "  prerendered HTML and served to crawlers as though it were real content.\n" +
      "  This is acceptable for a demo deploy ONLY. Do not ship it to queerpulse.com.",
  );
}

// Only the essential subset is prerendered (PRERENDER_PATHS, currently the
// homepage alone; the Studio landing is a head-only share card). Dynamic persona pages (/p/:handle) are intentionally NOT
// prerendered: their count is unbounded, so baking one HTML file per published
// persona is the main data cost this trim removes. They remain in the sitemap
// (see generate-sitemap.mjs) and are served as SPA routes.
const allPublicPaths = [...PRERENDER_PATHS];

// If PRERENDER_PATHS ever grows to include an API-backed page, note it will
// FETCH during this pass with a real VITE_API_URL — so the build machine must
// reach the API or the page bakes in its empty-state fallback.
console.log(
  `[prerender] mode: ${isDemoBuild ? "DEMO (mock data)" : `live API ${apiUrl}`}`,
);

// Capture the untouched SPA shell before anything is overwritten (see the
// fallback comment in createDistServer).
const shellHtml = await readFile(join(DIST_DIRECTORY, "index.html"));

// The shell is only a shell if #root is still EMPTY. `pnpm build` always runs
// `vite build` first, which regenerates a clean dist/index.html, so this holds
// there. Running `pnpm prerender` twice without a rebuild does NOT: the second
// run would read the FIRST run's baked homepage and persist it as the fallback,
// re-creating the exact ENG-15 bug through a different door. Refuse instead.
if (!/<div id="root">\s*<\/div>/.test(shellHtml.toString("utf8"))) {
  console.error(
    `[prerender] Refusing to run: ${join(DIST_DIRECTORY, "index.html")} is not a clean SPA shell —\n` +
      "  its #root already has content, so a previous prerender pass wrote it. Persisting\n" +
      `  that as ${FALLBACK_HTML_FILE} would serve the homepage for every unbaked route, which is\n` +
      "  the bug this two-file contract exists to prevent.\n" +
      "  Run `vite build` (or the full `pnpm build`) to regenerate the shell first.",
  );
  process.exit(1);
}

// Persist that snapshot as the PRODUCTION fallback. Written before the render
// loop so it exists even if a path fails and the build aborts below: a dist/
// with no fallback file would rewrite every unbaked route to a 404.
await writeFile(join(DIST_DIRECTORY, FALLBACK_HTML_FILE), shellHtml);
console.log(
  `[prerender] Wrote the untouched shell to ${join(DIST_DIRECTORY, FALLBACK_HTML_FILE)} (the catch-all rewrite's target).`,
);

const server = createDistServer(shellHtml);
const port = await listen(server);
const failures = [];

// `browser` is declared out here but launched INSIDE the try: if
// chromium.launch() rejects (missing or broken browser binary), the finally
// block still runs and closes the server rather than leaving it dangling
// behind an uncaught exception.
let browser;

try {
  browser = await chromium.launch();
  // reducedMotion: "reduce" makes RollingNumber show its final figure at once.
  // Without it, pages like /about/cities could serialise mid-roll and ship
  // "0 members, 0 gatherings, 0 safe spaces" as their indexed content. It also
  // settles every other reveal animation.
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  for (const publicPath of allPublicPaths) {
    // ?__prerender=1 tells the app to skip its simulated-load skeletons — see
    // src/shared/prerender.ts. It is a search param, so it never leaks into
    // canonical/og:url (both are built from pathname).
    const url = `http://127.0.0.1:${port}${publicPath}?__prerender=1`;
    try {
      await page.goto(url, {
        waitUntil: "networkidle",
        timeout: NAVIGATION_TIMEOUT_MS,
      });
      // Routes are lazy-loaded, so networkidle alone can capture a
      // pre-hydration frame. Wait for the app to signal its meta effect ran.
      await page.waitForFunction(
        () => document.documentElement.dataset.prerenderReady === "true",
        undefined,
        { timeout: READY_TIMEOUT_MS },
      );
      // The ready flag proves the metadata effect ran; it does not prove React
      // has committed the content those pages fetched. Give the render loop a
      // couple of frames to flush before serialising.
      await page.waitForTimeout(SETTLE_AFTER_READY_MS);
      // Strip the app's RUNTIME state from <html> before serialising. React
      // stamps this browser's theme, nav mode, display mode and motion setting
      // onto the root element (ThemeProvider, NavModeProvider,
      // DisplayModeProvider, AccessibilityProvider) plus inline custom
      // properties for the keyboard and consent insets, and page.content()
      // serialises the root element WITH its attributes. Baked, they are the
      // headless browser's state shipped to every visitor: `data-display-mode=
      // "browser"` on the homepage defeated index.html's installed-app boot
      // cover, whose selector waits for React to stamp that attribute, so the
      // homepage flashed under the launch screen. The readiness marker goes
      // for the same reason: a signal between the app and this script, not
      // shipped HTML. Only `lang` belongs to the document itself.
      await page.evaluate(() => {
        const root = document.documentElement;
        for (const { name } of Array.from(root.attributes)) {
          if (name !== "lang") root.removeAttribute(name);
        }
      });
      const html = await page.content();
      assertCleanRootElement(publicPath, html);
      assertSignedOutReadableFileSources(publicPath, html);
      const outputPath = outputPathFor(publicPath);
      await mkdir(join(outputPath, ".."), { recursive: true });
      await writeFile(outputPath, html, "utf8");
      console.log(`[prerender] ${publicPath} -> ${outputPath}`);
    } catch (error) {
      failures.push({ publicPath, message: error.message });
      console.error(`[prerender] FAILED ${publicPath}: ${error.message}`);
    }
  }

  // Head-only share cards (see SHARE CARDS in the header). Same page, same
  // readiness wait; only the output differs: the page's head tags go into the
  // CLEAN shell string, never page.content(), so #root stays empty and no
  // rendered body, JSON-LD or runtime <html> attribute is ever written.
  const shellText = shellHtml.toString("utf8");
  for (const publicPath of SHARE_CARD_PATHS) {
    const url = `http://127.0.0.1:${port}${publicPath}?__prerender=1`;
    try {
      await page.goto(url, {
        waitUntil: "networkidle",
        timeout: NAVIGATION_TIMEOUT_MS,
      });
      await page.waitForFunction(
        () => document.documentElement.dataset.prerenderReady === "true",
        undefined,
        { timeout: READY_TIMEOUT_MS },
      );
      await page.waitForTimeout(SETTLE_AFTER_READY_MS);
      const collectedTags = await collectShareCardTags(page);
      assertShareCard(publicPath, collectedTags, readShellTitle(shellText));
      const html = bakeShareCardHead(shellText, collectedTags);
      assertEmptyShareCardRoot(publicPath, html);
      assertSignedOutReadableFileSources(publicPath, html);
      const outputPath = outputPathFor(publicPath);
      await mkdir(join(outputPath, ".."), { recursive: true });
      await writeFile(outputPath, html, "utf8");
      console.log(
        `[prerender] ${publicPath} share card (head only) -> ${outputPath}`,
      );
    } catch (error) {
      failures.push({ publicPath, message: error.message });
      console.error(
        `[prerender] FAILED ${publicPath} share card: ${error.message}`,
      );
    }
  }
} finally {
  await browser?.close();
  server.close();
}

if (failures.length > 0) {
  console.error(
    `[prerender] ${failures.length} of ${allPublicPaths.length + SHARE_CARD_PATHS.length} paths failed. Failing the build rather than shipping an empty shell or a wrong share card for them.`,
  );
  process.exit(1);
}

console.log(
  `[prerender] Wrote ${allPublicPaths.length} essential page(s): ${allPublicPaths.join(", ")}.`,
);
if (SHARE_CARD_PATHS.length > 0) {
  console.log(
    `[prerender] Wrote ${SHARE_CARD_PATHS.length} share card(s): ${SHARE_CARD_PATHS.join(", ")}.`,
  );
}
