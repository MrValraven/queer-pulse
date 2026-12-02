import { cinemaFilmPath } from "../cinema/cinemaPaths";
import { memberName } from "./data/members";
import type { SearchItem } from "./search.data";

/**
 * Demo film rows for the palette and the search page's Films tab, shown only
 * with a Cinema grant. The slugs and posters are copied as literals from the
 * first four demo Cinema titles (`DEMO_CINEMA_TITLE_CARDS`) and never
 * imported, so the demo film fixtures stay out of the palette chunk.
 */
const demoFilmRow = (
  slug: string,
  title: string,
  year: number,
  director: string,
  posterUrl: string,
): SearchItem => ({
  t: "film",
  name: title,
  sub: `${year}, ${director}`,
  href: cinemaFilmPath(slug),
  kw: `film ${title} ${year} ${director} ${slug}`.toLowerCase(),
  posterUrl,
});

export const DEMO_SEARCH_FILM_ROWS: SearchItem[] = [
  demoFilmRow(
    "cascais",
    "A summer in Cascais",
    2024,
    memberName("ines"),
    "https://images.unsplash.com/photo-1770902895934-b04a10daa893?q=80&w=400&auto=format&fit=crop",
  ),
  demoFilmRow(
    "paris",
    "Paris is still burning",
    2025,
    "Akin Diallo",
    "https://images.unsplash.com/photo-1759547020777-14a1ca4c3fdf?q=80&w=400&auto=format&fit=crop",
  ),
  demoFilmRow(
    "pharmacy",
    "The pharmacy at 3am",
    2026,
    "Rui Almeida",
    "https://images.unsplash.com/photo-1759773944717-0e3617799860?q=80&w=400&auto=format&fit=crop",
  ),
  demoFilmRow(
    "mother",
    "Mother, weather",
    2024,
    "Yuki Tanaka",
    "https://images.unsplash.com/photo-1760031009842-9175946953c8?q=80&w=400&auto=format&fit=crop",
  ),
];
