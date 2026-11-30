import { describe, expect, it } from "vitest";
import { FiAward, FiClock, FiShield } from "react-icons/fi";
import { LuBookOpenText } from "react-icons/lu";
import type { TFunction } from "../../../shared/i18n/types";
import { createFormatters } from "../../../shared/i18n/format";
import { formatNotification } from "./formatNotification";
import {
  isCelebrationNotification,
  NOTIFICATION_KIND_ICONS,
  NOTIFICATION_KIND_TONES,
} from "./notificationKindIcons";
import { LIFECYCLE_KIND_CATEGORY } from "./notificationKindCopy";
import { notificationDtoToView } from "./notifications.adapters";
import type { NotificationDTO } from "./notifications.api";

const t: TFunction = (key) => key;
const fmt = createFormatters("en");

function dto(overrides: Partial<NotificationDTO> = {}): NotificationDTO {
  return {
    id: "notification-1",
    userId: "member-1",
    type: "event_reminder",
    payload: {},
    read: false,
    createdAt: "2026-11-29T10:30:00.000Z",
    ...overrides,
  };
}

describe("NOTIFICATION_KIND_ICONS", () => {
  it("gives every lifecycle kind a glyph", () => {
    for (const kind of Object.keys(LIFECYCLE_KIND_CATEGORY)) {
      const knownKind = formatNotification(kind, {}, t).kind;
      expect(knownKind).toBe(kind);
      if (knownKind) {
        expect(NOTIFICATION_KIND_ICONS[knownKind]).toBeTypeOf("function");
      }
    }
  });

  it("gives every mapped kind a drawable glyph", () => {
    for (const glyph of Object.values(NOTIFICATION_KIND_ICONS)) {
      expect(glyph).toBeTypeOf("function");
    }
  });

  it("draws the thematic glyph on an actor-less row", () => {
    expect(notificationDtoToView(dto(), t, fmt).icon?.Glyph).toBe(FiClock);
    const readingGroup = notificationDtoToView(
      dto({
        type: "reading_group_proposal_decided",
        payload: { decision: "approved", book: "Orlando" },
      }),
      t,
      fmt,
    );
    expect(readingGroup.icon?.Glyph).toBe(LuBookOpenText);
    expect(NOTIFICATION_KIND_ICONS.badge_earned).toBe(FiAward);
    expect(NOTIFICATION_KIND_ICONS.security_new_sign_in).toBe(FiShield);
  });

  it("keeps a glyph on a row of an unknown kind", () => {
    const view = notificationDtoToView(dto({ type: "invented_later" }), t, fmt);
    expect(view.icon?.Glyph).toBeTypeOf("function");
    expect(view.isCelebration).toBeUndefined();
  });
});

const NOTIFICATION_ICON_TONES = [
  "coral",
  "violet",
  "rose",
  "jade",
  "amber",
  "plum",
];

describe("NOTIFICATION_KIND_TONES", () => {
  it("gives every kind with a glyph a tone", () => {
    for (const kind of Object.keys(NOTIFICATION_KIND_ICONS)) {
      expect(NOTIFICATION_ICON_TONES).toContain(
        NOTIFICATION_KIND_TONES[kind as keyof typeof NOTIFICATION_KIND_TONES],
      );
    }
  });

  it("colours each area with its own tone", () => {
    expect(NOTIFICATION_KIND_TONES.reading_group_proposal_decided).toBe(
      "violet",
    );
    expect(NOTIFICATION_KIND_TONES.event_reminder).toBe("coral");
    expect(NOTIFICATION_KIND_TONES.studio_release_published).toBe("rose");
    expect(NOTIFICATION_KIND_TONES.housing_listing_match).toBe("jade");
    expect(NOTIFICATION_KIND_TONES.badge_earned).toBe("amber");
    expect(NOTIFICATION_KIND_TONES.admin_queue_item).toBe("plum");
  });

  it("sets the tone on an actor-less row and leaves it off an unknown kind", () => {
    expect(notificationDtoToView(dto(), t, fmt).icon?.tone).toBe("coral");
    const unknownKind = notificationDtoToView(
      dto({ type: "invented_later" }),
      t,
      fmt,
    );
    expect(unknownKind.icon?.tone).toBeUndefined();
  });
});

describe("isCelebrationNotification", () => {
  it("celebrates an approved reading group proposal", () => {
    expect(
      isCelebrationNotification("reading_group_proposal_decided", {
        decision: "approved",
      }),
    ).toBe(true);
  });

  it("keeps a declined reading group proposal plain", () => {
    expect(
      isCelebrationNotification("reading_group_proposal_decided", {
        decision: "declined",
      }),
    ).toBe(false);
    expect(
      isCelebrationNotification("reading_group_proposal_decided", {}),
    ).toBe(false);
  });

  it("keeps staff duty mail plain", () => {
    expect(isCelebrationNotification("admin_queue_item", { queue: "x" })).toBe(
      false,
    );
  });

  it("sets the view flag only on good news", () => {
    const approved = notificationDtoToView(
      dto({
        type: "reading_group_proposal_decided",
        payload: { decision: "approved" },
      }),
      t,
      fmt,
    );
    expect(approved.isCelebration).toBe(true);
    const declined = notificationDtoToView(
      dto({
        type: "reading_group_proposal_decided",
        payload: { decision: "declined" },
      }),
      t,
      fmt,
    );
    expect(declined.isCelebration).toBeUndefined();
  });
});
