import { describe, expect, it } from "vitest";
import {
  cinemaBaseLanguageOf,
  matchCinemaCaptionTracks,
} from "./cinemaCaptionMatching";

const sessionTracks = [
  { id: "t-en", language: "en", label: "English", isClosedCaptions: false },
  {
    id: "t-ptbr",
    language: "pt-BR",
    label: "Português (Brasil)",
    isClosedCaptions: false,
  },
  { id: "t-fr", language: "fr", label: "Français", isClosedCaptions: false },
];

describe("matchCinemaCaptionTracks", () => {
  it("matches by language and label first", () => {
    const matched = matchCinemaCaptionTracks(sessionTracks, [
      { index: 0, language: "en", label: "English" },
    ]);
    expect(matched.get("t-en")).toBe(0);
  });

  it("matches a regional track by its base language when the label agrees", () => {
    const matched = matchCinemaCaptionTracks(sessionTracks, [
      { index: 3, language: "pt", label: "Português (Brasil)" },
    ]);
    expect(matched.get("t-ptbr")).toBe(3);
  });

  it("matches the only playable track of a base language when labels drift", () => {
    const matched = matchCinemaCaptionTracks(sessionTracks, [
      { index: 2, language: "FR", label: "French subtitles" },
    ]);
    expect(matched.get("t-fr")).toBe(2);
  });

  it("leaves a ready track that the manifest lacks unmatched", () => {
    const matched = matchCinemaCaptionTracks(sessionTracks, [
      { index: 0, language: "en", label: "English" },
    ]);
    expect(matched.has("t-fr")).toBe(false);
  });

  it("leaves an ambiguous base-language match unmatched", () => {
    const matched = matchCinemaCaptionTracks(
      [
        {
          id: "t-pt",
          language: "pt",
          label: "Legendas",
          isClosedCaptions: false,
        },
      ],
      [
        { index: 0, language: "pt", label: "A" },
        { index: 1, language: "pt", label: "B" },
      ],
    );
    expect(matched.size).toBe(0);
  });

  it("uses each playable track once and lets the exact match win", () => {
    const matched = matchCinemaCaptionTracks(
      [
        {
          id: "t-pt-loose",
          language: "pt-PT",
          label: "Português",
          isClosedCaptions: false,
        },
        {
          id: "t-pt-exact",
          language: "pt",
          label: "Português",
          isClosedCaptions: true,
        },
      ],
      [{ index: 0, language: "pt", label: "Português" }],
    );
    expect(matched.get("t-pt-exact")).toBe(0);
    expect(matched.has("t-pt-loose")).toBe(false);
  });
});

describe("cinemaBaseLanguageOf", () => {
  it("reads the two-letter base of a regional tag", () => {
    expect(cinemaBaseLanguageOf("pt-BR")).toBe("pt");
    expect(cinemaBaseLanguageOf("EN_gb")).toBe("en");
    expect(cinemaBaseLanguageOf("fr")).toBe("fr");
  });
});
