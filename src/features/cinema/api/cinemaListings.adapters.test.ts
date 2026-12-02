import { describe, expect, it } from "vitest";
import { createFormatters } from "../../../shared/i18n/format";
import type { TFunction } from "../../../shared/i18n/types";
import { findMoneyText } from "../testing/moneyText";
import type { CinemaLabelContext } from "./cinema.adapters";
import {
  NO_CINEMA_SUBMISSION_VIDEO,
  type CinemaCollection,
  type CinemaCollectionCard,
  type CinemaContinueItem,
  type CinemaFilmmaker,
  type CinemaMyCredit,
  type CinemaOpenCall,
  type CinemaPersonaProfile,
  type CinemaPersonaRef,
  type CinemaSubmissionMine,
  type CinemaTitleCard,
} from "./cinema.types";
import {
  toCollectionCardView,
  toCollectionDetail,
  toContinueViews,
  toFilmmakerProfile,
  toMakerViews,
  toMyCreditRowView,
  toOpenCallCardView,
  toShortCardView,
  toSubmissionRowView,
} from "./cinemaListings.adapters";

const translate: TFunction = (key, options) =>
  options ? `${key} ${JSON.stringify(options)}` : key;

const labels: CinemaLabelContext = {
  t: translate,
  language: "en",
  fmt: createFormatters("en"),
};

const personaFixture: CinemaPersonaRef = {
  id: "persona-1",
  handle: "ines-tavares",
  name: "Ines Tavares",
  kind: "filmmaker",
  avatarUrl: null,
};

const titleCardFixture: CinemaTitleCard = {
  id: "title-1",
  slug: "the-first-sunday",
  kind: "film",
  title: "The First Sunday",
  format: "documentary",
  year: 2026,
  countries: ["PT"],
  durationSeconds: 5400,
  coverImageUrl: "https://example.test/cover.jpg",
  directors: [{ name: "Ines Tavares", persona: personaFixture }],
  captionLanguages: ["en"],
  moods: ["tender"],
  publishedAt: "2026-11-01T10:00:00Z",
  myProgress: null,
};

const collectionCardFixture: CinemaCollectionCard = {
  id: "collection-1",
  slug: "iberian-queer-cinema",
  title: "Iberian queer cinema",
  tagline: "An argument in film",
  coverImageUrl: "https://example.test/collection.jpg",
  isShortsShelf: false,
  titleCount: 2,
  curators: [{ persona: personaFixture, role: "lead" }],
  publishedAt: "2026-11-01T10:00:00Z",
};

const collectionFixture: CinemaCollection = {
  ...collectionCardFixture,
  essay: "First paragraph.\n\nSecond paragraph.\n\nThird paragraph.",
  entries: [
    {
      title: { ...titleCardFixture, id: "title-2", slug: "second-film" },
      position: 1,
      whyNote: null,
      whyCurator: null,
    },
    {
      title: titleCardFixture,
      position: 0,
      whyNote: "It starts the argument",
      whyCurator: personaFixture,
    },
  ],
};

const callFixture: CinemaOpenCall = {
  id: "call-1",
  slug: "lisbon-after-the-flood",
  title: "Lisbon after the flood",
  callType: "commission",
  brief: "A short film.\n\nTen to twenty five minutes.",
  details: [{ label: "Length", value: "10 to 25 min" }],
  deadlineAt: "2026-12-30T10:00:00Z",
  isOpen: true,
  publishedAt: "2026-11-01T10:00:00Z",
};

const submissionFixture: CinemaSubmissionMine = {
  id: "submission-1",
  status: "received",
  title: "Night bus",
  format: "narrative",
  posterUrl: null,
  openCall: { id: "call-1", slug: "lisbon-after-the-flood", title: "Lisbon" },
  persona: personaFixture,
  createdAt: "2026-11-10T10:00:00Z",
  decidedAt: null,
  decisionNote: null,
  video: NO_CINEMA_SUBMISSION_VIDEO,
  hasScreenerLink: true,
};

const myCreditFixture: CinemaMyCredit = {
  id: "credit-1",
  role: "director",
  displayName: "Ines Tavares",
  persona: personaFixture,
  identityTags: ["queer"],
  title: {
    id: "title-1",
    slug: "the-first-sunday",
    title: "The First Sunday",
    isVisible: true,
  },
};

const filmmakerPersonaFixture: CinemaPersonaProfile = {
  ...personaFixture,
  bio: "First line.\n\nSecond line.",
  city: null,
  coverUrl: null,
};

const filmmakerFixture: CinemaFilmmaker = {
  persona: filmmakerPersonaFixture,
  filmography: [{ title: titleCardFixture, roles: ["director", "writer"] }],
};

describe("cinemaListings adapters", () => {
  it("collection detail has no price and links watch and film pages", () => {
    const detail = toCollectionDetail(collectionFixture, labels);
    expect(
      detail.films.every(
        (film) => film.price === undefined && film.watchTo?.endsWith("/watch"),
      ),
    ).toBe(true);
    expect(findMoneyText(JSON.stringify(detail))).toBeNull();
  });

  it("collection detail orders films by position and splits the essay", () => {
    const detail = toCollectionDetail(collectionFixture, labels);
    expect(detail.films.map((film) => film.num)).toEqual(["01", "02"]);
    expect(detail.films[0]).toMatchObject({
      why: "It starts the argument",
      who: "Ines Tavares",
      free: true,
    });
    expect(detail.essayIntro).toBe("First paragraph.");
    expect(detail.essayBody).toEqual(["Second paragraph.", "Third paragraph."]);
  });

  it("a collection without a cover gets an empty poster list", () => {
    expect(
      toCollectionCardView(
        { ...collectionCardFixture, coverImageUrl: null },
        0,
        labels,
      ).posters,
    ).toEqual([]);
  });

  it("a collection card numbers from one and links its page", () => {
    const view = toCollectionCardView(collectionCardFixture, 8, labels);
    expect(view.num).toBe("09");
    expect(view.href).toBe("/cinema/collections/iberian-queer-cinema");
  });

  it("an open call past its deadline has no Apply target", () => {
    expect(
      toOpenCallCardView({ ...callFixture, isOpen: false }, labels, new Date())
        .applyTo,
    ).toBeNull();
  });

  it("an open call closing in three days reads closing soon", () => {
    const now = new Date("2026-12-01T10:00:00Z");
    expect(
      toOpenCallCardView(
        { ...callFixture, isOpen: true, deadlineAt: "2026-12-04T10:00:00Z" },
        labels,
        now,
      ).status,
    ).toBe("closing");
  });

  it("an open call with weeks left reads open and carries no money", () => {
    const now = new Date("2026-12-01T10:00:00Z");
    const view = toOpenCallCardView(callFixture, labels, now);
    expect(view.status).toBe("open");
    expect(view.applyTo).toBe("/cinema/submit?call=lisbon-after-the-flood");
    expect(view.amount).toBeUndefined();
    expect(view.isBriefDownloadShown).toBe(false);
  });

  it("declined and withdrawn submissions cannot be withdrawn", () => {
    expect(
      toSubmissionRowView({ ...submissionFixture, status: "declined" }, labels)
        .isWithdrawable,
    ).toBe(false);
    expect(
      toSubmissionRowView({ ...submissionFixture, status: "withdrawn" }, labels)
        .isWithdrawable,
    ).toBe(false);
    expect(
      toSubmissionRowView({ ...submissionFixture, status: "accepted" }, labels)
        .isWithdrawable,
    ).toBe(true);
  });

  it("a credit on a hidden film has no film link", () => {
    expect(
      toMyCreditRowView(
        {
          ...myCreditFixture,
          title: { ...myCreditFixture.title, isVisible: false },
        },
        labels,
      ).filmHref,
    ).toBeNull();
    expect(toMyCreditRowView(myCreditFixture, labels).filmHref).toBe(
      "/cinema/films/the-first-sunday",
    );
  });

  it("a director credit links by persona kind alone", () => {
    expect(toMyCreditRowView(myCreditFixture, labels).personaHref).toBe(
      "/cinema/filmmakers/ines-tavares",
    );
    const memberDirector = toMyCreditRowView(
      {
        ...myCreditFixture,
        persona: { ...personaFixture, handle: "rui", kind: "member" },
      },
      labels,
    );
    expect(memberDirector.personaHref).not.toContain("/cinema/filmmakers");
  });

  it("a one-word filmmaker name is all emphasis", () => {
    expect(
      toFilmmakerProfile(
        {
          ...filmmakerFixture,
          persona: { ...filmmakerFixture.persona, name: "Cher" },
        },
        labels,
      ),
    ).toMatchObject({ namePre: "", nameEm: "Cher" });
  });

  it("a filmmaker profile renders no city and no money", () => {
    const profile = toFilmmakerProfile(
      {
        ...filmmakerFixture,
        persona: { ...filmmakerFixture.persona, city: "Lisbon" },
      },
      labels,
    );
    expect(profile.kicker).toHaveLength(1);
    expect(JSON.stringify(profile)).not.toContain("Lisbon");
    expect(profile.filmography[0]?.href).toBe("/cinema/films/the-first-sunday");
    expect(findMoneyText(JSON.stringify(profile))).toBeNull();
  });

  it("a short card shows the caption badge only with caption languages", () => {
    expect(toShortCardView(titleCardFixture, labels).captionBadge).toBe(
      "cinema:shorts.card.ccBadge",
    );
    expect(
      toShortCardView({ ...titleCardFixture, captionLanguages: [] }, labels)
        .captionBadge,
    ).toBeNull();
  });

  it("continue views compute percent and minutes left, or none without a duration", () => {
    const item: CinemaContinueItem = {
      title: { ...titleCardFixture, durationSeconds: 1200 },
      positionSeconds: 300,
      updatedAt: "2026-11-20T10:00:00Z",
    };
    const [view] = toContinueViews([item], labels);
    expect(view).toMatchObject({
      percent: 25,
      to: "/cinema/films/the-first-sunday/watch",
    });
    expect(view?.leftLabel).toContain('"minutes":15');
    const [noDuration] = toContinueViews(
      [{ ...item, title: { ...item.title, durationSeconds: null } }],
      labels,
    );
    expect(noDuration).toMatchObject({ percent: 0, leftLabel: "" });
  });

  it("maker tiles link filmmakers to Cinema and everyone else to the persona page", () => {
    const [filmmaker, other] = toMakerViews([
      personaFixture,
      { ...personaFixture, id: "persona-2", handle: "rui", kind: "member" },
    ]);
    expect(filmmaker?.to).toBe("/cinema/filmmakers/ines-tavares");
    expect(other?.to).not.toContain("/cinema/filmmakers");
    expect(other?.role).toBe("");
  });
});
