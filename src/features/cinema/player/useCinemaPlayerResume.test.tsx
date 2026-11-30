import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useCinemaPlayerResume } from "./useCinemaPlayerResume";

function videoWithDuration(duration: number) {
  const video = document.createElement("video");
  const seekTo = vi.fn();
  Object.defineProperty(video, "duration", {
    configurable: true,
    value: duration,
  });
  Object.defineProperty(video, "currentTime", {
    configurable: true,
    get: () => 0,
    set: seekTo,
  });
  document.body.append(video);
  return { video, seekTo };
}

function renderResume(
  videoRef: { current: HTMLVideoElement | null },
  startPositionSeconds: number,
) {
  const onResumeApplied = vi.fn();
  renderHook(() =>
    useCinemaPlayerResume({
      videoRef,
      sessionKey: "session-one",
      startPositionSeconds,
      onResumeApplied,
    }),
  );
  return onResumeApplied;
}

describe("useCinemaPlayerResume", () => {
  afterEach(() => {
    document.body.replaceChildren();
  });

  it("seeks to the start position once the metadata loads", () => {
    const { video, seekTo } = videoWithDuration(600);
    const onResumeApplied = renderResume({ current: video }, 120);
    expect(seekTo).not.toHaveBeenCalled();
    video.dispatchEvent(new Event("loadedmetadata"));
    expect(seekTo).toHaveBeenCalledWith(120);
    expect(onResumeApplied).toHaveBeenCalledWith(120);
  });

  it("clamps a start past the end to the last second", () => {
    const { video, seekTo } = videoWithDuration(600);
    const onResumeApplied = renderResume({ current: video }, 900);
    video.dispatchEvent(new Event("loadedmetadata"));
    expect(seekTo).toHaveBeenCalledWith(599);
    expect(onResumeApplied).toHaveBeenCalledWith(599);
  });

  it("reports 0 without seeking when the film starts at the top", () => {
    const { video, seekTo } = videoWithDuration(600);
    const onResumeApplied = renderResume({ current: video }, 0);
    video.dispatchEvent(new Event("loadedmetadata"));
    expect(seekTo).not.toHaveBeenCalled();
    expect(onResumeApplied).toHaveBeenCalledWith(0);
  });

  it("seeks only once per session", () => {
    const { video, seekTo } = videoWithDuration(600);
    const onResumeApplied = renderResume({ current: video }, 120);
    video.dispatchEvent(new Event("loadedmetadata"));
    video.dispatchEvent(new Event("loadedmetadata"));
    expect(seekTo).toHaveBeenCalledTimes(1);
    expect(onResumeApplied).toHaveBeenCalledTimes(1);
  });

  it("still resumes when the video mounts after the hook's first effect", () => {
    const videoRef: { current: HTMLVideoElement | null } = { current: null };
    const onResumeApplied = renderResume(videoRef, 120);
    const { video, seekTo } = videoWithDuration(600);
    videoRef.current = video;
    video.dispatchEvent(new Event("loadedmetadata"));
    expect(seekTo).toHaveBeenCalledWith(120);
    expect(onResumeApplied).toHaveBeenCalledWith(120);
  });

  it("ignores metadata from another video", () => {
    const { video } = videoWithDuration(600);
    const other = videoWithDuration(300);
    const onResumeApplied = renderResume({ current: video }, 120);
    other.video.dispatchEvent(new Event("loadedmetadata"));
    expect(other.seekTo).not.toHaveBeenCalled();
    expect(onResumeApplied).not.toHaveBeenCalled();
  });
});
