import { describe, expect, it } from "vitest";
import { notifications as enNotifications } from "../../../shared/i18n/catalogs/en/notifications";
import { createFormatters } from "../../../shared/i18n/format";
import type { TFunction, TranslateOptions } from "../../../shared/i18n/types";
import { notificationDtoToView } from "./notifications.adapters";
import type { NotificationDTO } from "./notifications.api";

/**
 * Book clubs as their own type. A served notification carries
 * `payload.communityKind` when its community resolves: a book club row reads
 * its book club copy and opens under `/book-club/`, and a row with no kind
 * keeps its community copy and its `/community/` link.
 */
const fmt = createFormatters("en");

/** A translator over the real EN `notifications` catalog, with the same
 *  `{token}` interpolation the provider applies, echoing unknown keys. */
const catalogT: TFunction = (key: string, options?: TranslateOptions) => {
  const template = enNotifications[key.replace(/^notifications:/, "")];
  if (template === undefined) return key;
  return template.replace(/\{(\w+)\}/g, (match, token: string) => {
    const value = options?.[token];
    return value === undefined ? match : String(value);
  });
};

function dto(type: string, payload: Record<string, unknown>): NotificationDTO {
  return {
    id: "7e1c2d3b-4a5f-4b6c-8d7e-9f0a1b2c3d4e",
    userId: "9a2b1c3d-4e5f-6071-8293-a4b5c6d7e8f9",
    type,
    payload,
    read: false,
    createdAt: "2026-11-29T10:30:00.000Z",
  };
}

describe("notification rows about a book club", () => {
  it("names the book club in a join request row", () => {
    const view = notificationDtoToView(
      dto("join_request_received", {
        communitySlug: "x",
        communityKind: "book_club",
      }),
      catalogT,
      fmt,
    );
    expect(view.text).toBe("Someone asked to join your book club.");
  });

  it("keeps community copy without a kind", () => {
    const view = notificationDtoToView(
      dto("join_request_received", { communitySlug: "x" }),
      catalogT,
      fmt,
    );
    expect(view.text).toBe("Someone asked to join your community.");
  });

  it("opens a book club's requests pane under /book-club", () => {
    const view = notificationDtoToView(
      dto("ban_evasion_escalation_resolved", {
        source: "community",
        communitySlug: "x",
        communityKind: "book_club",
      }),
      catalogT,
      fmt,
    );
    expect(view.sourceHref).toBe("/book-club/x?tab=modtools&mod=requests");
  });

  it("keeps the /community prefix for a requests pane with no kind", () => {
    const view = notificationDtoToView(
      dto("ban_evasion_escalation_resolved", {
        source: "community",
        communitySlug: "x",
      }),
      catalogT,
      fmt,
    );
    expect(view.sourceHref).toBe("/community/x?tab=modtools&mod=requests");
  });

  it("opens a book club post permalink", () => {
    const view = notificationDtoToView(
      dto("community_new_post", {
        source: "community",
        communitySlug: "x",
        postId: "p",
        communityKind: "book_club",
      }),
      catalogT,
      fmt,
    );
    expect(view.sourceHref).toBe("/book-club/x/post/p");
  });

  it("opens a book club's badge sheet under /book-club", () => {
    const view = notificationDtoToView(
      dto("community_gift_received", {
        source: "community",
        communitySlug: "x",
        communityKind: "book_club",
      }),
      catalogT,
      fmt,
    );
    expect(view.sourceHref).toBe("/book-club/x?badges=gifts");
  });
});
