import { useCallback, useState } from "react";
import { requestSlide, type SlideRequestProblem } from "./postSlidesZip";

/**
 * Why a slide did not show in the viewer: one of the request problems the
 * ZIP names too, or "unreadable" when the file arrived as an image the
 * browser still could not draw.
 */
export type SlideLoadFailure = SlideRequestProblem | { reason: "unreadable" };

/**
 * Tracks the viewer's slide images by URL: which have loaded, and why any
 * failed. An <img> only reports that it failed, so a failure is followed by
 * one request for the same file to learn the cause.
 */
export function usePostSlideLoads() {
  const [loadedUrls, setLoadedUrls] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const [failures, setFailures] = useState<
    ReadonlyMap<string, SlideLoadFailure>
  >(() => new Map());

  const markLoaded = useCallback((url: string) => {
    setLoadedUrls((current) => new Set(current).add(url));
  }, []);

  const markFailed = useCallback(async (url: string) => {
    const request = await requestSlide(url);
    const failure: SlideLoadFailure = request.isImage
      ? { reason: "unreadable" }
      : request.problem;
    setFailures((current) => new Map(current).set(url, failure));
  }, []);

  return { loadedUrls, failures, markLoaded, markFailed };
}
