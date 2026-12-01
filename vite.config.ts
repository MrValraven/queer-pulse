import { readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import { CHANGELOG_DATA } from "./src/features/marketing/changelog.data";
import { buildReleases } from "./src/features/marketing/changelogReleases";

/**
 * The version this build ships as: the newest release on the Changelog,
 * numbered exactly the way ChangelogPage numbers it, so the update card and the
 * Changelog always agree. Imported straight from the app modules, which are
 * plain data (changelog.data.ts pulls in only routeMap.ts, which imports
 * nothing), so the config can run them at build time.
 */
const latestRelease = buildReleases(
  CHANGELOG_DATA.flatMap((year) => year.entries),
)[0];
if (!latestRelease) {
  throw new Error(
    "vite.config.ts: the Changelog has no releases, so this build has no version to publish.",
  );
}
const APP_VERSION = latestRelease.version;

/**
 * Publish this build's version at `/version.json` as `{"version":"v1.43.0"}`.
 *
 * WHY. When a new build is waiting, PwaUpdateCard is rendered by the OLD
 * bundle, which cannot know what the new build is called. The server is the one place that knows what the new build calls itself, so
 * the card asks it: useNextBuildVersion fetches this file the moment the card
 * appears and names the version in the headline.
 *
 * The file has to reach the network on every read, and it does: it is absent
 * from `injectManifest.globPatterns`, every route in src/sw.ts matches a
 * script, style, font, or navigation request (a plain fetch is none of those),
 * and Vercel serves static files with `max-age=0`.
 *
 * No `apply`: `generateBundle` only runs in a build, and `configureServer`
 * only under `vite`, where the middleware answers the same path so the card
 * reads the same file in development.
 */
function emitVersionJson(): Plugin {
  const versionJson = JSON.stringify({ version: APP_VERSION });
  return {
    name: "qp:version-json",
    configureServer(server) {
      server.middlewares.use("/version.json", (_request, response) => {
        response.setHeader("Content-Type", "application/json");
        response.setHeader("Cache-Control", "no-store");
        response.end(versionJson);
      });
    },
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "version.json",
        source: versionJson,
      });
    },
  };
}

/**
 * The URL folder pdfjs's runtime data is published under. pdfjsLoader.ts
 * builds the same `pdfjs/<version>/<folder>/` URLs, and the precache config
 * below lists this folder in `globIgnores`.
 */
const PDFJS_DATA_URL_FOLDER = "pdfjs";

/** The pdfjs-dist folders pdfjs fetches from at render time, by API option. */
const PDFJS_DATA_FOLDERS = ["wasm", "cmaps", "standard_fonts", "iccs"];

/** Backs pdfjs scripting (pdf.sandbox), which the PDF toolkit leaves off. */
const PDFJS_SCRIPTING_FILE = /^quickjs-eval\./;

const PDFJS_DATA_CONTENT_TYPES: Record<string, string> = {
  ".wasm": "application/wasm",
  ".js": "text/javascript",
  ".ttf": "font/ttf",
};

/**
 * Publish pdfjs's runtime data for the staff PDF toolkit
 * (src/features/admin/utilities/pdf).
 *
 * WHY. pdfjs decodes CCITT fax and JBIG2 images (the usual black-and-white
 * office scan), JPEG 2000 images and ICC colour with wasm modules it fetches
 * while rendering, from the `wasmUrl` it was given. It reads CJK cmaps, the
 * standard fonts and its CMYK profile the same way, from `cMapUrl`,
 * `standardFontDataUrl` and `iccUrl`. Without those URLs the fetch fails, pdfjs
 * skips the image and the page render still resolves, so a scanned page shows
 * as a blank white thumbnail that nothing marks as failed.
 *
 * WHAT. Every file in the four pdfjs-dist data folders, served at
 * `/pdfjs/<version>/<folder>/<file name as shipped>`. pdfjs joins
 * `${url}${fileName}`, so the names stay exactly as pdfjs-dist ships them. The
 * version comes from the installed pdfjs-dist here and from the loaded pdfjs
 * module in pdfjsLoader.ts, so both sides follow the installed package, and an
 * upgrade moves to a new path that a stale browser or service worker cache
 * cannot answer. The quickjs-eval files stay out (see PDFJS_SCRIPTING_FILE).
 *
 * HOW. Under `vite` a middleware answers these paths straight from
 * node_modules. In a build, `generateBundle` emits each file as an asset with a
 * fixed name. Nothing imports them, so they enter no chunk and no
 * modulepreload, and pdfjs fetches only the ones a document needs.
 */
function publishPdfjsRuntimeData(): Plugin {
  const pdfjsDistRoot = dirname(
    createRequire(import.meta.url).resolve("pdfjs-dist/package.json"),
  );
  const { version } = JSON.parse(
    readFileSync(join(pdfjsDistRoot, "package.json"), "utf8"),
  ) as { version: string };
  // Published path (relative to the site root) to its file in node_modules.
  const sourcePathByPublishedPath = new Map<string, string>();
  for (const folder of PDFJS_DATA_FOLDERS) {
    const folderPath = join(pdfjsDistRoot, folder);
    for (const entry of readdirSync(folderPath, { withFileTypes: true })) {
      if (!entry.isFile() || PDFJS_SCRIPTING_FILE.test(entry.name)) continue;
      sourcePathByPublishedPath.set(
        `${PDFJS_DATA_URL_FOLDER}/${version}/${folder}/${entry.name}`,
        join(folderPath, entry.name),
      );
    }
  }
  const requiredFile = `${PDFJS_DATA_URL_FOLDER}/${version}/wasm/jbig2.wasm`;
  if (!sourcePathByPublishedPath.has(requiredFile)) {
    // Loud on purpose. If a pdfjs-dist upgrade moved its data folders, scanned
    // pages would go back to rendering blank with nothing reported.
    throw new Error(
      `qp:pdfjs-runtime-data: pdfjs-dist ${version} has no wasm/jbig2.wasm, ` +
        "so the PDF toolkit could not decode scanned pages.",
    );
  }

  let basePath = "/";
  return {
    name: "qp:pdfjs-runtime-data",
    configResolved(config) {
      basePath = config.base;
    },
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const pathname = (request.url ?? "").split("?")[0] ?? "";
        const sourcePath = pathname.startsWith(basePath)
          ? sourcePathByPublishedPath.get(pathname.slice(basePath.length))
          : undefined;
        if (!sourcePath) {
          next();
          return;
        }
        const extension = /\.[a-z0-9]+$/i.exec(pathname)?.[0] ?? "";
        response.setHeader(
          "Content-Type",
          PDFJS_DATA_CONTENT_TYPES[extension] ?? "application/octet-stream",
        );
        response.end(readFileSync(sourcePath));
      });
    },
    generateBundle() {
      for (const [publishedPath, sourcePath] of sourcePathByPublishedPath) {
        this.emitFile({
          type: "asset",
          fileName: publishedPath,
          source: readFileSync(sourcePath),
        });
      }
    },
  };
}

/** The one file this plugin exists to keep OUT of the precache. */
const WEBMANIFEST = "manifest.webmanifest";

/** Shape of the entries workbox precaches, and of the plugin API we reach for. */
interface PrecacheEntry {
  url: string;
  revision?: string | null;
}
interface PwaPluginApi {
  extendManifestEntries?: (
    extend: (entries: PrecacheEntry[]) => PrecacheEntry[] | undefined,
  ) => void;
}

/**
 * Drop `manifest.webmanifest` from the service worker's precache.
 *
 * WHY. The webmanifest is the app's INSTALL IDENTITY: its name, icons,
 * start_url, and the `background_color` the OS paints its launch screen with.
 * It is read by the browser and the OS at install and update-check time, never
 * by the running app. Precached, it sits behind this worker's update gate, and
 * `registerType: "prompt"` leaves a new worker waiting until the member accepts
 * the update pill — so a phone whose owner never accepted it keeps being handed
 * the OLD manifest. That is not hypothetical: it is how an installed app went
 * on painting a cream launch screen after `background_color` had already
 * shipped as plum, and it would have re-baked cream on a reinstall too.
 *
 * WHY IT TAKES A PLUGIN. Leaving it out of `globPatterns` does nothing, and
 * neither does a `manifestTransforms` filter. vite-plugin-pwa appends the
 * manifest it generates to `additionalManifestEntries` itself (see
 * `configureStaticAssets` in its dist), and workbox concatenates those AFTER
 * transforms run. `extendManifestEntries` is the plugin's own hook for editing
 * that final list, and this is the only place it can be reached.
 *
 * Nothing is lost: the file is ~1 KB, Vercel serves it `max-age=0,
 * must-revalidate`, no route in src/sw.ts matches `destination: "manifest"`, so
 * it simply goes to the network — and installing an app does not work offline
 * anyway.
 */
function keepWebmanifestOffPrecache(): Plugin {
  let resolvedPlugins: readonly Plugin[] = [];
  return {
    name: "qp:webmanifest-off-precache",
    apply: "build",
    configResolved(config) {
      resolvedPlugins = config.plugins as readonly Plugin[];
    },
    // buildStart, not configResolved: the entry list is built inside
    // vite-plugin-pwa's own async configResolved, and Vite does not guarantee
    // one plugin's configResolved has settled before the next one's runs.
    // buildStart is the first hook that is definitively after all of them, and
    // it is still well before generateBundle/closeBundle write the worker.
    buildStart() {
      const api = resolvedPlugins.find(
        (plugin) => plugin.name === "vite-plugin-pwa",
      )?.api as PwaPluginApi | undefined;
      if (!api?.extendManifestEntries) {
        // Loud on purpose. A silent no-op here would put the stale-launch-screen
        // bug back invisibly, and it would only surface on someone's phone days
        // after a deploy. If a vite-plugin-pwa upgrade moved this API, port this
        // plugin to the new one rather than deleting the check.
        throw new Error(
          "qp:webmanifest-off-precache: vite-plugin-pwa no longer exposes " +
            "extendManifestEntries, so the webmanifest would be precached again " +
            "and installed apps could keep an out-of-date launch screen.",
        );
      }
      api.extendManifestEntries((entries) =>
        entries.filter((entry) => entry.url !== WEBMANIFEST),
      );
    },
  };
}

/**
 * Precache only the stylesheets the app shell paints with (ENG-190).
 *
 * WHY. Vite emits one CSS file per chunk that imports styles: the handful that
 * index.html links for the entry chunk and its static imports, plus one per
 * lazy route chunk. A blanket CSS glob put every one of them in the precache
 * (420 of 482 entries, 6628 KiB in all, on 2026-10-06), so a first
 * visit, and every deploy that touched any page's styles, downloaded megabytes
 * of CSS for pages the member may never open. A route's CSS now loads with its
 * lazy chunk, and src/sw.ts runtime-caches it on that first use, the same as
 * the route's JS.
 *
 * WHY READ index.html. The shell set is exactly the `<link rel="stylesheet">`
 * tags Vite writes into the built index.html, which it derives from the entry
 * chunk's static import graph. Reading them back stays correct when chunk
 * names move, where a glob per chunk name would drift silently. Workbox runs
 * `manifestTransforms` after the app build has written index.html to outDir,
 * so the file is on disk by then. The CLI's `--outDir` only reaches the
 * resolved config, hence the small plugin half that records it.
 */
function createShellStylesheetPrecacheFilter() {
  let builtIndexHtmlPath = "";
  let basePath = "/";

  const plugin: Plugin = {
    name: "qp:shell-stylesheet-precache",
    apply: "build",
    configResolved(config) {
      builtIndexHtmlPath = resolve(
        config.root,
        config.build.outDir,
        "index.html",
      );
      basePath = config.base;
    },
  };

  function readShellStylesheetUrls(): Set<string> {
    const indexHtml = readFileSync(builtIndexHtmlPath, "utf8");
    const stylesheetUrls = new Set<string>();
    for (const [linkTag] of indexHtml.matchAll(/<link\b[^>]*>/g)) {
      if (!/\brel=["']?stylesheet\b/.test(linkTag)) continue;
      const href = /\bhref=["']([^"']+)["']/.exec(linkTag)?.[1];
      if (href?.startsWith(basePath)) {
        stylesheetUrls.add(href.slice(basePath.length));
      }
    }
    return stylesheetUrls;
  }

  function manifestTransform<Entry extends PrecacheEntry>(
    entries: Entry[],
  ): { manifest: Entry[] } {
    const shellStylesheetUrls = readShellStylesheetUrls();
    const manifest = entries.filter(
      (entry) =>
        !entry.url.endsWith(".css") || shellStylesheetUrls.has(entry.url),
    );
    const hasShellStylesheet = manifest.some((entry) =>
      entry.url.endsWith(".css"),
    );
    if (!hasShellStylesheet) {
      // Loud on purpose, like keepWebmanifestOffPrecache: zero matches means
      // the index.html read or the URL shape broke, and the precached shell
      // would boot offline with no styles at all.
      throw new Error(
        "qp:shell-stylesheet-precache: none of the stylesheets linked from " +
          `${builtIndexHtmlPath} matched a precache entry, so the offline ` +
          "app shell would have no CSS.",
      );
    }
    return { manifest };
  }

  return { plugin, manifestTransform };
}

const shellStylesheetPrecache = createShellStylesheetPrecacheFilter();

// https://vite.dev/config/
export default defineConfig({
  build: {
    // No source maps in the production bundle.
    //
    // This used to be `"hidden"`, which still WRITES a .map next to every chunk
    // and only omits the `//# sourceMappingURL` comment. Vercel serves `dist/`
    // as static files before the SPA rewrite, so anyone could fetch
    // `/assets/index-<hash>.js.map` (the hash is right there in the page's own
    // <script> tag) and read the whole un-minified frontend, auth gate and
    // admin routing included. Nothing in the pipeline deleted them afterwards
    // and no monitor consumed them either: the Sentry source-map upload step
    // does not exist yet (see shared/observability/sentry.ts).
    //
    // Turn this back to "hidden" only together with `@sentry/vite-plugin`
    // configured with `sourcemaps.filesToDeleteAfterUpload: ["dist/**/*.map"]`,
    // so the maps reach the monitor and never the public bundle.
    sourcemap: false,
    rollupOptions: {
      output: {
        // Split the stable, rarely-changing vendor libraries out of the app
        // entry chunk so their hashes (and the browser cache) survive app-code
        // edits. Kept deliberately coarse — a few big-ticket dependencies, not
        // one chunk per package — so we don't trade cache stability for a flood
        // of tiny requests. Everything else stays in the default vendor split.
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          if (
            /[\\/]node_modules[\\/](react|react-dom|react-router-dom|react-router|scheduler)[\\/]/.test(
              id,
            )
          ) {
            return "vendor-react";
          }
          if (/[\\/]node_modules[\\/]@tanstack[\\/]/.test(id)) {
            return "vendor-query";
          }
          if (/[\\/]node_modules[\\/]socket\.io-client[\\/]/.test(id)) {
            return "vendor-realtime";
          }
          // maplibre-gl (WebGL map renderer) and the @visx/* charting family
          // are individually heavy and each reachable from more than one lazy
          // route (map picker + directory map view; analytics/charts) — give
          // them their own cacheable buckets instead of letting them land in
          // (and duplicate across) the default vendor split.
          if (/[\\/]node_modules[\\/]maplibre-gl[\\/]/.test(id)) {
            return "vendor-maplibre";
          }
          if (/[\\/]node_modules[\\/]@visx[\\/]/.test(id)) {
            return "vendor-visx";
          }
          // motion (LazyMotion's domAnimation feature bundle) is imported by
          // MotionProvider, which mounts app-wide — keep it out of the entry
          // chunk and in its own runtime-cached bucket instead (it is
          // deliberately absent from sw.ts's injectManifest.globPatterns
          // precache diet, so it downloads on first use, not on first visit).
          // `motion` is a thin shim re-exporting `framer-motion` — the actual
          // LazyMotion/domMax/drag implementation resolves under
          // node_modules/framer-motion/, not node_modules/motion/, so both
          // must match or framer-motion falls through into the entry chunk.
          if (/[\\/]node_modules[\\/](motion|framer-motion)[\\/]/.test(id)) {
            return "vendor-motion";
          }
          return undefined;
        },
      },
    },
  },
  plugins: [
    react(),
    // Position in this array is not load-bearing: it looks vite-plugin-pwa up
    // by name at buildStart, by which point every plugin's config has resolved.
    keepWebmanifestOffPrecache(),
    // Records the resolved outDir that its manifestTransform half (wired into
    // injectManifest below) reads the built index.html from.
    shellStylesheetPrecache.plugin,
    emitVersionJson(),
    publishPdfjsRuntimeData(),
    VitePWA({
      strategies: "injectManifest",
      srcDir: "src",
      filename: "sw.ts",
      // "prompt", never "autoUpdate": every route is lazy-loaded and an
      // auto-claiming worker can swap mid-session. PwaUpdatePrompt reloads
      // on the user's say-so.
      registerType: "prompt",
      includeAssets: [
        "favicon.svg",
        "favicon.ico",
        "icons/apple-touch-icon-180-v3.png",
      ],
      // The manifest lives here rather than in public/manifest.json so it stays
      // in one place alongside the icon list. public/manifest.json is deleted.
      manifest: {
        // The installed app's identity. Until this field existed, browsers
        // derived the id from start_url (resolved against its origin, minus
        // any fragment), so every install made so far is known to Chrome as
        // "/?mode=standalone". Keeping that exact value here means those
        // installs stay the same app; any other value would register as a
        // second, separate app beside them. Keep it even if start_url
        // changes.
        id: "/?mode=standalone",
        name: "QueerPulse",
        short_name: "QueerPulse",
        description:
          "A quiet, vouched-for network for LGBTQ+ professionals, creatives and community in Lisbon.",
        lang: "en",
        dir: "ltr",
        // The ?mode=standalone marker is read by src/app/providers/
        // standaloneLaunch.ts: DisplayModeProvider latches its sticky
        // "installed" fallback from it, and authGate uses it to send a
        // signed-in launch to /feed instead of the homepage. Do not change it
        // without updating that module.
        start_url: "/?mode=standalone",
        scope: "/",
        display: "standalone",
        theme_color: "#2d1b3d",
        // The ground the OS draws the launch screen on before any JS runs:
        // Android/Chrome generates its splash from this plus the 512 icon, and
        // iOS falls back to the same treatment on a device whose CSS size
        // matches none of index.html's apple-touch-startup-image queries.
        // This was --cream (#f7f3ee), which is what produced the abrupt
        // cream-disc launch screen on an installed app — the OS frame opened on
        // cream and the app then painted on plum. Kept equal to --plum so the
        // OS frame IS the first frame of the AppLaunch boot sequence.
        background_color: "#2d1b3d",
        // Discoverable in app stores / install dialogs that surface categories.
        categories: ["social", "lifestyle"],
        // Lists this web app as its own related app, so
        // `navigator.getInstalledRelatedApps()` can confirm an install has
        // finished (InstallProgress reads it after the install dialog is
        // accepted). Chrome resolves the url against this manifest's own URL.
        // `prefer_related_applications` stays at its default of false, which
        // keeps Chrome offering the install.
        related_applications: [
          { platform: "webapp", url: "/manifest.webmanifest" },
        ],
        // Long-press / jump-list quick actions from the installed icon. Paths
        // mirror routeMap.ts — keep in sync if those slugs change. Icons are
        // intentionally omitted (the app icon is a poor per-shortcut glyph);
        // engines fall back gracefully.
        shortcuts: [
          {
            name: "Events",
            short_name: "Events",
            description: "Browse and RSVP to what's happening",
            url: "/events",
          },
          {
            name: "Messages",
            short_name: "Messages",
            description: "Open your conversations",
            url: "/messages",
          },
          {
            name: "Community feed",
            short_name: "Feed",
            description: "See the latest from your community",
            url: "/feed",
          },
          {
            name: "Local Business directory",
            short_name: "Directory",
            description: "Find queer-owned places and spaces",
            url: "/local/directory",
          },
        ],
        icons: [
          {
            src: "/icons/icon-192-v3.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/icons/icon-512-v3.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/icons/icon-512-maskable-v3.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
          // Android 13+ themed icons keep only the alpha channel of this one.
          {
            src: "/icons/icon-monochrome-512-v3.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "monochrome",
          },
        ],
        // The rich install dialog on Chrome for Android and desktop shows
        // these: narrow ones on phones, wide ones on desktop. Captured from
        // the demo app by scripts/capture-pwa-screenshots.mjs (keep the file
        // names in step with its SHOTS). They stay out of the precache:
        // injectManifest.globPatterns below only lists icons/*.png, and
        // includeManifestIcons adds manifest icons and shortcut icons only.
        screenshots: [
          {
            src: "/screenshots/home-narrow.png",
            sizes: "1080x2340",
            type: "image/png",
            form_factor: "narrow",
            label: "A queer network rooted in Lisbon",
          },
          {
            src: "/screenshots/events-narrow.png",
            sizes: "1080x2340",
            type: "image/png",
            form_factor: "narrow",
            label: "Your events, with check-in and directions",
          },
          {
            src: "/screenshots/directory-narrow.png",
            sizes: "1080x2340",
            type: "image/png",
            form_factor: "narrow",
            label: "Queer-owned places across Lisbon",
          },
          {
            src: "/screenshots/home-wide.png",
            sizes: "1920x1080",
            type: "image/png",
            form_factor: "wide",
            label: "A queer network rooted in Lisbon",
          },
          {
            src: "/screenshots/events-wide.png",
            sizes: "1920x1080",
            type: "image/png",
            form_factor: "wide",
            label: "Your events and calendar in one place",
          },
          {
            src: "/screenshots/feed-wide.png",
            sizes: "1920x1080",
            type: "image/png",
            form_factor: "wide",
            label: "What your communities are sharing",
          },
        ],
      },
      injectManifest: {
        // Build src/sw.ts as one classic (iife) script. The default "es"
        // format makes vite-plugin-pwa (1.3.0 and 2.0.0) set Rolldown's
        // deprecated `output.inlineDynamicImports`, which warns on every
        // build; the iife branch builds the worker in lib mode without it.
        // Safe because sw.ts has no dynamic import() and the worker is
        // registered as a classic script (virtual:pwa-register/react).
        rollupFormat: "iife",
        // Each precached file (see globPatterns below) must stay under
        // Workbox's default 2 MiB cap or `pnpm build` fails. (Was under
        // `workbox.maximumFileSizeToCacheInBytes` in generateSW mode.) Measured
        // 2026-10-06 (ENG-504) from `vite build`'s own chunk table: the entry
        // chunk is 584.6 kB raw and is the largest precached file, ahead of
        // vendor-react at 408.94 kB raw. Nothing precached comes close to
        // 2 MiB. The first paint as a whole (entry plus the 39 modulepreloads
        // in index.html) is about 1.79 MB raw / 528 KiB gzip; the members and
        // directory-places demo data load only with the pages and modals that
        // use them.
        // The override stays as headroom for whichever precached file grows
        // next; re-check the chunk table before assuming a specific file
        // justifies it.
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        // Precache diet. The default globs would precache all ~470 built chunks
        // on the first visit (the whole app, ~13 MB). This precaches only the
        // *app shell*: index.html, the stylesheets index.html links, the entry
        // chunk (assets/index-*.js) and the core react/query vendor chunks,
        // fonts, and icons. The lazy route chunks, their CSS files, the heavy
        // vendor-maplibre / vendor-visx buckets (see manualChunks above) and
        // every per-page bundle stay out and are runtime-cached on first use
        // by src/sw.ts's script/style route. Measured 2026-10-06 (ENG-190):
        // precaching every CSS file made this 482 entries / 6628 KiB, 420 of
        // them CSS. Keep this in sync with the vendor chunk names in
        // manualChunks.
        globPatterns: [
          "index.html",
          // NOT "manifest.webmanifest": see keepWebmanifestOffPrecache above.
          // The file reaches the precache by TWO independent routes (this glob
          // over the emitted dist/, and the entry vite-plugin-pwa appends to
          // additionalManifestEntries), and closing only one leaves it cached.
          //
          // Globs every CSS file; shellStylesheetPrecache's transform below
          // then keeps only the ones index.html links.
          "assets/*.css",
          "assets/index-*.js",
          // The lazy catch-all route tree (src/app/RestRoutes.tsx): every
          // route outside the Studio/Admin/Cinema/Magazine sections renders
          // through it, and its hash changes on nearly every deploy, so it is
          // precached with the shell or an offline launch after a background
          // update would break every non-home page.
          "assets/RestRoutes-*.js",
          "assets/vendor-react-*.js",
          "assets/vendor-query-*.js",
          "**/*.woff2",
          "favicon.svg",
          "favicon.ico",
          "icons/*.png",
        ],
        // ENG-190: of the globbed CSS, keep only the app shell's stylesheets.
        // See createShellStylesheetPrecacheFilter above.
        manifestTransforms: [shellStylesheetPrecache.manifestTransform],
        // No glob above matches pdfjs's runtime data today; this keeps a
        // broader glob from ever pulling its ~3.5 MB into the first visit. The
        // first entry restates workbox's default, which this list replaces.
        globIgnores: ["**/node_modules/**/*", `${PDFJS_DATA_URL_FOLDER}/**`],
      },
    }),
  ],
});
