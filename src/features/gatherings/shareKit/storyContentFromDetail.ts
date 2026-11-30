import type { Formatters } from "../../../shared/i18n/format";
import type { TFunction } from "../../../shared/i18n/types";
import { spotsText, type GatheringDetail } from "../data";
import { eventZoneFormat } from "../eventTimezone";
import { formatLabel } from "../gatheringCatalog";
import { COST_KIND_LABEL_KEYS } from "../gatheringExtras";
import { publicPlaceLine } from "../gatheringShareMessage";
import { STORY_BRAND_NAME } from "./storyImage.data";
import type { StoryImageContent } from "./storyImage";

const DETAIL_SEPARATOR = " · ";

function capitalizeFirst(text: string): string {
  return text ? text.charAt(0).toLocaleUpperCase() + text.slice(1) : text;
}

/**
 * The cost wording follows the detail page's cost row: the host's own words,
 * or "Free" when the event says it costs nothing. For a paid event whose host
 * wrote no words, the builder prints the cost-kind label (the detail row says
 * "Free" there), so a paid event always reads as paid. An event that states
 * nothing about its cost prints no cost part, because some demo events carry
 * their price inside the spots text and would otherwise read free and paid at
 * once.
 */
function detailCostLabel(gathering: GatheringDetail, t: TFunction): string {
  const costWords = gathering.cost?.trim() ?? "";
  if (costWords) return costWords;
  const isExplicitlyFree = gathering.costKind
    ? gathering.costKind === "free"
    : gathering.isFree === true;
  if (isExplicitlyFree) return t("gatherings:gathering.where.costFree");
  return gathering.costKind ? t(COST_KIND_LABEL_KEYS[gathering.costKind]) : "";
}

/** The spots text, or "" when it only repeats the place line (an online event
 *  reads "Online" for both). */
function detailSpotsLabel(spotsLabel: string, placeLine: string): string {
  const isRepeatOfPlace =
    spotsLabel.trim().toLocaleLowerCase() ===
    placeLine.trim().toLocaleLowerCase();
  return isRepeatOfPlace ? "" : spotsLabel;
}

/**
 * The words and numbers the story image prints for a published event, read
 * from its detail. The day, weekday and time use the event's own clock, so
 * they match the detail page wherever the member is. The street address, the
 * host and the persona stay out of the image.
 */
export function buildStoryContentFromDetail(
  gathering: GatheringDetail,
  { t, fmt, displayUrl }: { t: TFunction; fmt: Formatters; displayUrl: string },
): StoryImageContent {
  const zone = eventZoneFormat(gathering.timezone, gathering.date);
  const clock = fmt.time(gathering.date, {
    ...zone.timeOptions,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const monthName = capitalizeFirst(
    fmt.date(gathering.date, { month: "long", ...zone.dateOptions }),
  );
  const placeLine =
    publicPlaceLine(gathering, t) ||
    t("gatherings:create.v2.success.storyPlaceFallback");
  return {
    brandName: STORY_BRAND_NAME,
    formatName: formatLabel(t, gathering.type).toLocaleUpperCase(),
    dayNumber: fmt.date(gathering.date, {
      day: "numeric",
      ...zone.dateOptions,
    }),
    weekday: capitalizeFirst(
      fmt.date(gathering.date, { weekday: "long", ...zone.dateOptions }),
    ),
    monthAndTime: `${monthName}${DETAIL_SEPARATOR}${clock}`,
    title: gathering.title.trim(),
    place: placeLine,
    details: [
      detailSpotsLabel(spotsText(gathering.spots, t, fmt), placeLine),
      detailCostLabel(gathering, t),
    ]
      .filter(Boolean)
      .join(DETAIL_SEPARATOR),
    displayUrl,
    coverImageUrl: gathering.coverImageUrl ?? null,
  };
}

/**
 * Whether the member may share this event to a story. The host and the
 * cohosts can share it at any visibility, and every other member only when
 * it is open to the public. Either way the event must be published and still
 * on, and the browser must be able to draw the image. The image prints the
 * same public place line for everyone, so a host's story never shows the
 * street address of a private event.
 */
export function isStoryShareable(
  gathering: Pick<
    GatheringDetail,
    "visibility" | "isDraft" | "cancelled" | "viewerIsOrganizer"
  >,
  isCalendarAvailable: boolean,
): boolean {
  return (
    ((gathering.visibility ?? "public") === "public" ||
      gathering.viewerIsOrganizer === true) &&
    !gathering.isDraft &&
    !gathering.cancelled &&
    isCalendarAvailable
  );
}
