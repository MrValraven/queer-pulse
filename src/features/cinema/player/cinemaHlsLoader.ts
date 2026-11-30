import type Hls from "hls.js";

/**
 * The one door to hls.js. Every other module imports hls.js as types only, so
 * the library stays out of the entry chunk and loads only for a browser that
 * plays HLS through Media Source Extensions (Chrome, Firefox, Edge).
 */
export type HlsConstructor = typeof Hls;
export type HlsInstance = InstanceType<HlsConstructor>;

let cachedHlsLoad: Promise<HlsConstructor> | null = null;

/** Loads hls.js once and hands back its constructor. A failed load is not cached, so a retry can try again. */
export function loadHls(): Promise<HlsConstructor> {
  cachedHlsLoad ??= import("hls.js").then(
    (hlsModule) => hlsModule.default,
    (loadError: unknown) => {
      cachedHlsLoad = null;
      throw loadError;
    },
  );
  return cachedHlsLoad;
}

/** Forgets the cached load so each test starts from a cold loader. */
export function resetHlsLoaderForTests(): void {
  cachedHlsLoad = null;
}
