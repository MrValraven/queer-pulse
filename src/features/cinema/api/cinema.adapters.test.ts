import { describe, expect, it } from "vitest";
import { createFormatters } from "../../../shared/i18n/format";
import { findMoneyText } from "../testing/moneyText";
import type {
  CinemaCredit,
  CinemaPick,
  CinemaTitleCard,
  CinemaTitleDetail,
} from "./cinema.types";
import {
  directorsLine,
  progressPercentOf,
  relationReasonOf,
  splitParagraphs,
  toCoverView,
  toFactViews,
  toFilmCardView,
  toFilmDetailView,
  toHubCollectionView,
  toHubShortView,
  toProgrammeFilmView,
  type CinemaLabelContext,
} from "./cinema.adapters";

const labels: CinemaLabelContext = {
  t: (key, options) =>
    options === undefined ? key : `${key} ${JSON.stringify(options)}`,
  language: "en",
  fmt: createFormatters("en"),
};

const MARIA = {
  id: "persona-maria",
  handle: "maria-vasconcelos",
  name: "Maria Vasconcelos",
  kind: "filmmaker",
  avatarUrl: null,
};

const cardFixture: CinemaTitleCard = {
  id: "title-1",
  slug: "the-light-between-rooms",
  kind: "film",
  title: "The light between rooms",
  format: "documentary",
  year: 2025,
  countries: ["PT"],
  durationSeconds: 5520,
  coverImageUrl: null,
  directors: [{ name: "Maria Vasconcelos", persona: MARIA }],
  captionLanguages: ["en", "pt"],
  moods: ["slow", "tender"],
  publishedAt: "2026-11-01T10:00:00.000Z",
  myProgress: null,
};

const creditFixture: CinemaCredit = {
  id: "credit-1",
  role: "director",
  displayName: "Maria Vasconcelos",
  persona: MARIA,
  position: 0,
  isMine: false,
  myIdentityTags: null,
};

const detailFixture: CinemaTitleDetail = {
  ...cardFixture,
  description: "First paragraph.\n\nSecond paragraph.",
  directorStatement: null,
  spokenLanguages: ["pt"],
  captionTracks: [
    { id: "c1", language: "en", label: "English", isClosedCaptions: true },
    { id: "c2", language: "en", label: "English", isClosedCaptions: false },
  ],
  hasPhotosensitivityWarning: false,
  credits: [creditFixture],
  contentNotes: [],
  collections: [],
  related: [],
};

describe("cinema adapters", () => {
  it("maps a card without money and with linked directors", () => {
    const view = toFilmCardView(cardFixture, labels);
    expect(view.filmHref).toBe("/cinema/films/" + cardFixture.slug);
    expect(view.watchHref).toBe("/cinema/films/" + cardFixture.slug + "/watch");
    expect(findMoneyText(JSON.stringify(view))).toBeNull();
  });

  it("progress: finished is 100, no duration is null, clamps", () => {
    expect(
      progressPercentOf({
        ...cardFixture,
        myProgress: { positionSeconds: 10, finished: true },
      }),
    ).toBe(100);
    expect(
      progressPercentOf({
        ...cardFixture,
        durationSeconds: null,
        myProgress: { positionSeconds: 10, finished: false },
      }),
    ).toBeNull();
    expect(
      progressPercentOf({
        ...cardFixture,
        durationSeconds: 100,
        myProgress: { positionSeconds: 250, finished: false },
      }),
    ).toBe(100);
    expect(progressPercentOf(cardFixture)).toBeNull();
  });

  it("a credit with no persona has no link and never shows identity tags of others", () => {
    const view = toFilmDetailView(
      {
        ...detailFixture,
        credits: [
          {
            ...creditFixture,
            persona: null,
            isMine: false,
            myIdentityTags: null,
          },
        ],
      },
      labels,
    );
    expect(view.credits[0]?.nameHref).toBeNull();
    expect(view.credits[0]?.tags).toEqual([]);
    expect(JSON.stringify(view.credits)).not.toMatch(/trans-woman|lesbian/);
  });

  it("links a director credit to the filmmaker page and copies my tags", () => {
    const view = toFilmDetailView(
      {
        ...detailFixture,
        credits: [
          { ...creditFixture, isMine: true, myIdentityTags: ["lesbian"] },
        ],
      },
      labels,
    );
    expect(view.credits[0]?.nameHref).toBe(
      "/cinema/filmmakers/maria-vasconcelos",
    );
    expect(view.credits[0]?.myIdentityTags).toEqual(["lesbian"]);
    expect(view.credits[0]?.tags).toEqual([
      { label: "cinema:live.film.memberTag", isMember: true },
    ]);
    expect(view.credits[0]?.role).toBe("cinema:live.role.director");
    expect(view.leadFilmmaker?.href).toBe(
      "/cinema/filmmakers/maria-vasconcelos",
    );
  });

  it("facts never claim audio description or sign language", () => {
    expect(
      toFactViews(detailFixture, labels)
        .map((fact) => fact.labelKey)
        .join(),
    ).not.toMatch(/audioDescription|signLanguage/);
  });

  it("lists distinct caption labels once", () => {
    const captions = toFactViews(detailFixture, labels)[1];
    expect(captions?.isOk).toBe(true);
    expect(captions?.value).toBe("English");
  });

  it("a film with no directors still maps", () => {
    expect(
      toFilmCardView({ ...cardFixture, directors: [] }, labels).metaLine,
    ).not.toMatch(/^\s*·/);
    expect(directorsLine({ ...cardFixture, directors: [] }, "en")).toBe("");
  });

  it("splits paragraphs on blank lines", () => {
    expect(splitParagraphs("a\n\n b \n\n\n")).toEqual(["a", "b"]);
    expect(splitParagraphs(null)).toEqual([]);
  });

  it("relation reason prefers the same format, then a shared mood", () => {
    expect(relationReasonOf(detailFixture, cardFixture, labels)).toContain(
      "cinema:film.relation.sameForm",
    );
    expect(
      relationReasonOf(
        detailFixture,
        { ...cardFixture, format: "essay", moods: ["tender"] },
        labels,
      ),
    ).toContain("cinema:live.film.relation.sharedMood");
    expect(
      relationReasonOf(
        detailFixture,
        { ...cardFixture, format: "essay", moods: ["funny"] },
        labels,
      ),
    ).toBeUndefined();
  });

  it("hub views carry no badge, no total and no watch count", () => {
    const pick: CinemaPick = {
      title: cardFixture,
      position: 0,
      note: "Stay for the second hour.",
      curator: { ...MARIA, handle: "joao-ribeiro", name: "João Ribeiro" },
    };
    const programme = toProgrammeFilmView(pick, labels);
    expect(programme.badge).toBeUndefined();
    expect(programme.note).toBe("Stay for the second hour.");
    expect(programme.by).toBe("João Ribeiro");
    expect(toCoverView(pick, labels).curatorBody).toBe(
      "Stay for the second hour.",
    );
    expect(toHubShortView(cardFixture, labels).metaWatches).toBeUndefined();
    const collection = toHubCollectionView(
      {
        id: "col-1",
        slug: "elders",
        title: "Elders",
        tagline: null,
        coverImageUrl: null,
        isShortsShelf: false,
        titleCount: 3,
        curators: [{ persona: MARIA, role: "lead" }],
        publishedAt: "2026-11-01T10:00:00.000Z",
      },
      labels,
    );
    expect(collection.total).toBeUndefined();
    expect(collection.to).toBe("/cinema/collections/elders");
    expect(findMoneyText(JSON.stringify(collection))).toBeNull();
  });
});
