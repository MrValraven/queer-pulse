import { QueryClient } from "@tanstack/react-query";
import { describe, expect, it } from "vitest";
import { HOUSE_MUSIC_DEMO_SLUGS } from "../houseMusicEvents.data";
import type { EventSourceEnv } from "./eventSource";
import { createDemoEventSource } from "./eventSource.demo";
import { createHttpEventSource } from "./eventSource.http";

const env: EventSourceEnv = {
  t: (key: string) => key,
  queryClient: new QueryClient(),
};

describe("music admin openability", () => {
  it("demo opens only the house music events", () => {
    const source = createDemoEventSource(env);
    expect(
      source.isOpenableInMusicAdmin(HOUSE_MUSIC_DEMO_SLUGS.clubNight),
    ).toBe(true);
    expect(source.isOpenableInMusicAdmin("pride-brunch")).toBe(false);
    expect(source.isOpenableInMusicAdmin(undefined)).toBe(false);
  });

  it("live leaves the decision to the server's answer", () => {
    const source = createHttpEventSource(env);
    expect(source.isOpenableInMusicAdmin("pride-brunch")).toBe(true);
    expect(source.isOpenableInMusicAdmin(undefined)).toBe(true);
  });
});
