/** The day on the card, short like the event board's own cards: a chat
 *  bubble is narrow. */
export const EVENT_CARD_DATE_OPTIONS: Intl.DateTimeFormatOptions = {
  weekday: "short",
  day: "numeric",
  month: "short",
};

/** The width the cover is fetched at: twice the card's 320px cap, so it stays
 *  sharp on a retina phone without pulling the full-size hero file. */
export const EVENT_CARD_COVER_WIDTH = 640;
