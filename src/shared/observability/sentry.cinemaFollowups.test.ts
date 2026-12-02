import { describe, expect, it } from "vitest";
import { dropStudioPlayBreadcrumb, isPrivateObservabilityUrl } from "./sentry";

/** Cinema follow-ups: upload URLs and film searches stay out of events. */
describe("isPrivateObservabilityUrl for the Cinema follow-ups", () => {
  it("drops an xhr breadcrumb to a Mux direct upload URL", () => {
    expect(
      isPrivateObservabilityUrl(
        "https://direct-uploads.oci-us-ashburn-1-vop1.production.mux.com/upload/abc?token=x",
      ),
    ).toBe(true);
    expect(
      isPrivateObservabilityUrl(
        "https://storage.googleapis.com/video-storage-us-east1-uploads/abc?Signature=x",
      ),
    ).toBe(true);
  });

  it("drops a film search request", () => {
    expect(isPrivateObservabilityUrl("/api/v1/search?q=salt&type=film")).toBe(
      true,
    );
    expect(isPrivateObservabilityUrl("/search?type=film&q=salt")).toBe(true);
  });

  it("keeps a member search, with its text redacted", () => {
    expect(isPrivateObservabilityUrl("/search?q=salt&type=member")).toBe(false);
  });

  it("treats a percent-encoded film path inside a query string as private in any letter case", () => {
    expect(
      isPrivateObservabilityUrl("/login?next=%2Fcinema%2Ffilms%2Fnight-swim"),
    ).toBe(true);
    expect(
      isPrivateObservabilityUrl("/login?next=%2fCINEMA%2Ffilms%2Fnight-swim"),
    ).toBe(true);
    expect(isPrivateObservabilityUrl("/login?next=%2Ffeed%2F")).toBe(false);
  });

  it("keeps treating persona films reads as private", () => {
    expect(
      isPrivateObservabilityUrl("/api/v1/cinema/personas/6f1c/films"),
    ).toBe(true);
  });
});

describe("dropStudioPlayBreadcrumb on a Cinema surface outside the Cinema pages", () => {
  it("drops a ui breadcrumb aimed inside a data-cinema-surface element on /feed", () => {
    const startPath = window.location.pathname + window.location.search;
    try {
      window.history.pushState(null, "", "/feed");
      const feedCard = document.createElement("article");
      feedCard.setAttribute("data-cinema-surface", "");
      const posterLink = document.createElement("a");
      posterLink.setAttribute("aria-label", "Night Swim");
      feedCard.append(posterLink);
      expect(
        dropStudioPlayBreadcrumb(
          {
            category: "ui.click",
            message: "article > a[aria-label=Night Swim]",
          },
          { event: { target: posterLink } },
        ),
      ).toBeNull();
    } finally {
      window.history.pushState(null, "", startPath);
    }
  });

  it("keeps a ui breadcrumb aimed outside the surface on /feed", () => {
    const startPath = window.location.pathname + window.location.search;
    try {
      window.history.pushState(null, "", "/feed");
      const saveButton = document.createElement("button");
      const outsideCrumb = { category: "ui.click", message: "button.save" };
      expect(
        dropStudioPlayBreadcrumb(outsideCrumb, {
          event: { target: saveButton },
        }),
      ).toBe(outsideCrumb);
    } finally {
      window.history.pushState(null, "", startPath);
    }
  });
});
