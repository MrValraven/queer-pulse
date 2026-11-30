import { useEffect, useRef, type RefObject } from "react";

/**
 * Seeks to the resume position once per playback session, when the stream's
 * metadata (and so its duration) is known. The start is clamped to one second
 * before the end so a finished film reopens on its last frame. Reports the
 * applied position, 0 included, so the caller's progress hook can start from it.
 *
 * `loadedmetadata` does not bubble, so the hook listens in the capture phase
 * on the document and checks the target against `videoRef.current` at event
 * time: a `<video>` that mounts after this hook's first effect still resumes.
 */
export function useCinemaPlayerResume(options: {
  videoRef: RefObject<HTMLVideoElement | null>;
  sessionKey: string;
  startPositionSeconds: number;
  onResumeApplied?: (positionSeconds: number) => void;
}): void {
  const { videoRef, sessionKey, startPositionSeconds, onResumeApplied } =
    options;
  const appliedSessionKeyRef = useRef<string | null>(null);
  const latestRef = useRef({ startPositionSeconds, onResumeApplied });

  useEffect(() => {
    latestRef.current = { startPositionSeconds, onResumeApplied };
  }, [startPositionSeconds, onResumeApplied]);

  useEffect(() => {
    const handleLoadedMetadata = (event: Event) => {
      const video = videoRef.current;
      if (!video || event.target !== video) return;
      if (appliedSessionKeyRef.current === sessionKey) return;
      appliedSessionKeyRef.current = sessionKey;
      const { startPositionSeconds: start, onResumeApplied: notify } =
        latestRef.current;
      let position = 0;
      if (start > 0) {
        const duration = video.duration;
        position = Number.isFinite(duration)
          ? Math.max(0, Math.min(start, duration - 1))
          : start;
      }
      if (position > 0) video.currentTime = position;
      notify?.(position);
    };
    document.addEventListener("loadedmetadata", handleLoadedMetadata, true);
    return () => {
      document.removeEventListener(
        "loadedmetadata",
        handleLoadedMetadata,
        true,
      );
    };
  }, [videoRef, sessionKey]);
}
