import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../../test/TestProviders";
import type { LandingFeaturesResult } from "../api/useLandingFeatures";
import { LiveDiscovery } from "./LiveDiscovery";

const mockUseLandingFeaturesPublic = vi.fn<() => LandingFeaturesResult>();

// Mocked at the module the component imports (useLandingFeatures.test.tsx
// covers the hook itself) so this suite isolates exactly
// what the brief asks: does `LiveDiscovery` render nothing on an empty slice,
// and one card per curated member on a populated one.
vi.mock("../api/useLandingFeatures", () => ({
  useLandingFeaturesPublic: () => mockUseLandingFeaturesPublic(),
}));

describe("LiveDiscovery", () => {
  it("renders nothing when no members are curated", () => {
    mockUseLandingFeaturesPublic.mockReturnValue({
      members: [],
      communities: [],
      changemakers: [],
      gatherings: [],
      stories: [],
      joinedThisMonth: null,
      isLoading: false,
      isError: false,
      refetch: () => {},
    });

    const { container } = render(<LiveDiscovery />, {
      wrapper: TestProviders,
    });

    // `LiveDiscovery` returns null on an empty slice, so it contributes no
    // output of its own. We assert on ITS output (the `#discovery` section and
    // its member links) rather than an empty `container`, because
    // `TestProviders` mounts `ToastProvider`, whose two live regions
    // (role="status"/role="alert") are always present from first paint by
    // design and would otherwise make the container non-empty.
    expect(container.querySelector("#discovery")).toBeNull();
    expect(screen.queryAllByRole("link")).toHaveLength(0);
  });

  it("renders nothing while the first fetch is still loading", () => {
    mockUseLandingFeaturesPublic.mockReturnValue({
      members: [],
      communities: [],
      changemakers: [],
      gatherings: [],
      stories: [],
      joinedThisMonth: null,
      isLoading: true,
      isError: false,
      refetch: () => {},
    });

    const { container } = render(<LiveDiscovery />, {
      wrapper: TestProviders,
    });

    // Same rationale as the empty-slice case above: `LiveDiscovery` renders
    // null while loading, so assert its `#discovery` section and links never
    // appear rather than an empty container (ToastProvider's always-mounted
    // live regions live there too).
    expect(container.querySelector("#discovery")).toBeNull();
    expect(screen.queryAllByRole("link")).toHaveLength(0);
  });

  it("renders every curated member in the mosaic, each linking to their profile", async () => {
    mockUseLandingFeaturesPublic.mockReturnValue({
      members: [
        {
          id: "a",
          slug: "ana-silva",
          name: "Ana Silva",
          tagline: "Illustrator",
          avatarUrl: null,
          quote: "Come find me at the print swap.",
          tags: ["Illustration", "Print"],
        },
        {
          id: "b",
          slug: "bea-costa",
          name: "Bea Costa",
          tagline: null,
          avatarUrl: null,
          quote: "I'm around for late-night debugging.",
          tags: [],
        },
      ],
      communities: [],
      changemakers: [],
      gatherings: [],
      stories: [],
      joinedThisMonth: null,
      isLoading: false,
      isError: false,
      refetch: () => {},
    });

    const { container } = render(<LiveDiscovery />, { wrapper: TestProviders });

    // Translated chrome (eyebrow/title/sub/CTA) loads lazily, so findBy waits.
    // Each member appears both as a stacked quote slide and as a portrait
    // tile in `FacesMosaic`, so `getAllBy` tolerates the repeated name.
    await screen.findAllByText("Ana Silva");
    expect(screen.getAllByText("Bea Costa").length).toBeGreaterThan(0);

    // Query the DOM directly rather than by role: inactive slides are
    // `aria-hidden`/`inert`, so the accessibility-tree role query would only see
    // the active slide's links. Every member still has a profile link. The
    // links are there at all because tests run in demo mode, where the mock
    // session is signed in; `FacesMosaic` drops them for a signed-out visitor.
    const profileHrefs = new Set(
      Array.from(
        container.querySelectorAll<HTMLAnchorElement>('a[href^="/members/"]'),
      ).map((link) => link.getAttribute("href")),
    );
    expect(profileHrefs).toEqual(
      new Set(["/members/ana-silva", "/members/bea-costa"]),
    );
  });

  it("renders no edit chrome and no framing hooks without an edit context", async () => {
    mockUseLandingFeaturesPublic.mockReturnValue({
      members: [
        {
          id: "a",
          slug: "ana-silva",
          name: "Ana Silva",
          tagline: "Illustrator",
          avatarUrl: "https://cdn.example.com/ana.jpg",
          quote: "Come find me at the print swap.",
          tags: ["Illustration"],
          photoFraming: null,
        },
        {
          id: "b",
          slug: "bea-costa",
          name: "Bea Costa",
          tagline: null,
          avatarUrl: "https://cdn.example.com/bea.jpg",
          quote: "I'm around for late-night debugging.",
          tags: [],
        },
      ],
      communities: [],
      changemakers: [],
      gatherings: [],
      stories: [],
      joinedThisMonth: null,
      isLoading: false,
      isError: false,
      refetch: () => {},
    });

    const { container } = render(<LiveDiscovery />, { wrapper: TestProviders });
    await screen.findAllByText("Ana Silva");

    // The public homepage carries none of the editor's hooks: quotes stay a
    // plain paragraph, no card is marked as a landing slot, and an unframed
    // portrait keeps no inline style or framing attribute.
    const quotes = container.querySelectorAll("blockquote");
    expect(quotes.length).toBeGreaterThan(0);
    quotes.forEach((quote) => {
      expect(quote.querySelector("button")).toBeNull();
    });
    expect(container.querySelector("[data-landing-slot]")).toBeNull();
    expect(container.querySelector("[data-framed]")).toBeNull();
    expect(container.querySelector("[data-landing-editing]")).toBeNull();

    // Tiles are buttons; the hero portraits are the images outside them.
    const heroImages = Array.from(container.querySelectorAll("img")).filter(
      (image) => !image.closest("button"),
    );
    expect(heroImages.length).toBeGreaterThan(0);
    heroImages.forEach((image) => {
      expect(image.hasAttribute("style")).toBe(false);
    });
  });

  it("frames the hero portrait of a member with a saved framing and leaves the tiles alone", async () => {
    mockUseLandingFeaturesPublic.mockReturnValue({
      members: [
        {
          id: "a",
          slug: "ana-silva",
          name: "Ana Silva",
          tagline: "Illustrator",
          avatarUrl: "https://cdn.example.com/ana.jpg",
          quote: "Come find me at the print swap.",
          tags: [],
          photoFraming: { focusX: 0.4, focusY: 0.25, zoom: 1.5 },
        },
        {
          id: "b",
          slug: "bea-costa",
          name: "Bea Costa",
          tagline: null,
          avatarUrl: "https://cdn.example.com/bea.jpg",
          quote: "I'm around for late-night debugging.",
          tags: [],
          photoFraming: null,
        },
      ],
      communities: [],
      changemakers: [],
      gatherings: [],
      stories: [],
      joinedThisMonth: null,
      isLoading: false,
      isError: false,
      refetch: () => {},
    });

    const { container } = render(<LiveDiscovery />, { wrapper: TestProviders });
    await screen.findAllByText("Ana Silva");

    const images = Array.from(
      container.querySelectorAll<HTMLImageElement>("img"),
    );
    // Tiles are buttons; the hero portraits are the images outside them.
    const heroImages = images.filter((image) => !image.closest("button"));
    const tileImages = images.filter((image) => image.closest("button"));
    const framedHeroImages = heroImages.filter((image) =>
      image.hasAttribute("data-framed"),
    );
    expect(framedHeroImages).toHaveLength(1);
    expect(framedHeroImages[0]?.getAttribute("src")).toContain("ana.jpg");
    expect(framedHeroImages[0]?.style.getPropertyValue("--frame-zoom")).toBe(
      "1.5",
    );
    expect(tileImages.length).toBeGreaterThan(0);
    tileImages.forEach((image) => {
      expect(image.hasAttribute("data-framed")).toBe(false);
      expect(image.hasAttribute("style")).toBe(false);
    });
  });
});
