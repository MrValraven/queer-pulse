import { describe, expect, it } from "vitest";
import type { TFunction } from "../../shared/i18n/types";
import { CINEMA_SHARE_LABEL_KEY } from "../cinema/share/cinemaShareLabel";
import {
  STUDIO_PREVIEW_LABEL_KEY,
  studioSharePreviewText,
  studioSnippetPreviewText,
  withoutEveryCinemaLink,
} from "./studioSharePreview";

const TRACK_URL =
  "https://queerpulse.com/studio/track?id=3f2b8c1e-4d5a-4b6c-8e9f-0a1b2c3d4e5f";
const FILM_URL = "https://queerpulse.com/cinema/films/salt-water";
const SECOND_FILM_URL = "/cinema/films/the-long-shore/watch";
const SECOND_TRACK_URL =
  "/studio/track?id=9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d";
const PREVIEW_URL = "https://queerpulse.com/studio/preview/tok3nSecret";
const echoT: TFunction = (key) => key;
// Echoes every key but the Cinema label, which reads as a fixed word.
const cinemaT: TFunction = (key) =>
  key === CINEMA_SHARE_LABEL_KEY ? "Cinema film" : key;
const realT: TFunction = (key) =>
  key === "shared:studioShare.track" ? "Faixa do Studio" : key;

describe("studioSharePreviewText", () => {
  it("puts the label after the note where the URL stood", () => {
    expect(studioSharePreviewText(`ouve isto\n${TRACK_URL}`, echoT)).toBe(
      "ouve isto · Studio track",
    );
  });

  it("is the label alone for a link-only share", () => {
    expect(studioSharePreviewText(TRACK_URL)).toBe("Studio track");
  });

  it("uses the translator when it resolves", () => {
    expect(studioSharePreviewText(TRACK_URL, realT)).toBe("Faixa do Studio");
  });

  it("leaves text without a Studio link alone", () => {
    expect(studioSharePreviewText("see you at 7", echoT)).toBe("see you at 7");
  });

  it("drops a film link beside a Studio link, so no slug shows", () => {
    const preview = studioSharePreviewText(
      `ouve isto ${TRACK_URL} e vê ${FILM_URL}`,
      cinemaT,
    );
    expect(preview).toBe("ouve isto e vê · Studio track");
    expect(preview).not.toMatch(/salt-water/);
  });

  it("drops both film links when a message carries two", () => {
    const preview = studioSharePreviewText(
      `vê ${FILM_URL} e depois ${SECOND_FILM_URL}`,
      cinemaT,
    );
    expect(preview).toBe("vê e depois · Cinema film");
    expect(preview).not.toMatch(/salt-water|the-long-shore/);
  });

  it("reads two film links alone as the label", () => {
    expect(
      studioSharePreviewText(`${FILM_URL}\n${SECOND_FILM_URL}`, cinemaT),
    ).toBe("Cinema film");
  });

  // SEC-163: the preview token is a bearer secret, so no inbox row, overlay
  // or forward preview shows a preview link.
  it("reads a Studio preview link alone as the preview label", () => {
    const preview = studioSharePreviewText(PREVIEW_URL, echoT);
    expect(preview).toBe("Studio preview");
    expect(preview).not.toMatch(/tok3nSecret/);
  });

  it("puts the preview label after the note", () => {
    const preview = studioSharePreviewText(`ouve isto\n${PREVIEW_URL}`, echoT);
    expect(preview).toBe("ouve isto · Studio preview");
    expect(preview).not.toMatch(/tok3nSecret/);
  });

  it("uses the translator for the inbox preview label when it resolves", () => {
    const previewT: TFunction = (key) =>
      key === STUDIO_PREVIEW_LABEL_KEY ? "Pré-visualização do Studio" : key;
    expect(studioSharePreviewText(PREVIEW_URL, previewT)).toBe(
      "Pré-visualização do Studio",
    );
  });

  it("drops a preview link and a second Studio link beside a Studio track link", () => {
    const preview = studioSharePreviewText(
      `ouve ${TRACK_URL} e ${PREVIEW_URL} e ${SECOND_TRACK_URL}`,
      echoT,
    );
    expect(preview).toBe("ouve e e · Studio track");
    expect(preview).not.toMatch(/tok3nSecret|studio\/track/);
  });

  it("drops a preview link beside a film link under the Cinema label", () => {
    const preview = studioSharePreviewText(
      `vê ${FILM_URL} e ${PREVIEW_URL}`,
      cinemaT,
    );
    expect(preview).toBe("vê e · Cinema film");
    expect(preview).not.toMatch(/salt-water|tok3nSecret/);
  });

  it("drops a preview link with userinfo and odd casing on an own origin", () => {
    const preview = studioSharePreviewText(
      "ouve https://guest@QueerPulse.com/Studio/Preview/tok3nSecret hoje",
      echoT,
    );
    expect(preview).toBe("ouve hoje · Studio preview");
    expect(preview).not.toMatch(/tok3nSecret/);
  });

  it("drops a root-relative preview link", () => {
    const preview = studioSharePreviewText(
      "ouve /studio/preview/tok3nSecret",
      echoT,
    );
    expect(preview).toBe("ouve · Studio preview");
    expect(preview).not.toMatch(/tok3nSecret/);
  });

  it("reads a film link with userinfo as the Cinema label", () => {
    const preview = studioSharePreviewText(
      "vê https://guest@queerpulse.com/cinema/films/salt-water hoje",
      cinemaT,
    );
    expect(preview).toBe("vê hoje · Cinema film");
    expect(preview).not.toMatch(/salt-water/);
  });
});

describe("withoutEveryCinemaLink", () => {
  it("removes every film link", () => {
    expect(withoutEveryCinemaLink(`a ${FILM_URL} b ${SECOND_FILM_URL} c`)).toBe(
      "a b c",
    );
  });

  it("leaves text without a film link as it is", () => {
    expect(withoutEveryCinemaLink(`ouve isto\n${TRACK_URL}`)).toBe(
      `ouve isto\n${TRACK_URL}`,
    );
  });
});

describe("studioSnippetPreviewText", () => {
  it("reads a whole link like the inbox row", () => {
    expect(studioSnippetPreviewText(`ouve isto ${TRACK_URL}`, echoT)).toBe(
      "ouve isto · Studio track",
    );
  });

  it("reads a link the server cut at the tail as its kind label", () => {
    const cutSnippet = `ouve isto ${TRACK_URL.slice(0, 60)}`;
    expect(studioSnippetPreviewText(cutSnippet, echoT)).toBe(
      "ouve isto · Studio track",
    );
  });

  it("leaves text without a Studio link alone", () => {
    expect(studioSnippetPreviewText("see you at 7", echoT)).toBe(
      "see you at 7",
    );
  });

  it("drops a whole film link before a cut Studio link", () => {
    const cutSnippet = `vê ${FILM_URL} e ouve ${TRACK_URL.slice(0, 60)}`;
    const preview = studioSnippetPreviewText(cutSnippet, cinemaT);
    expect(preview).toBe("vê e ouve · Studio track");
    expect(preview).not.toMatch(/salt-water/);
  });

  it("drops a whole film link beside a whole Studio link", () => {
    const preview = studioSnippetPreviewText(
      `${FILM_URL} ${TRACK_URL}`,
      cinemaT,
    );
    expect(preview).toBe("Studio track");
  });

  it("drops both whole film links in a snippet", () => {
    const preview = studioSnippetPreviewText(
      `vê ${FILM_URL} e ${SECOND_FILM_URL}`,
      cinemaT,
    );
    expect(preview).toBe("vê e · Cinema film");
    expect(preview).not.toMatch(/salt-water|the-long-shore/);
  });

  it("drops a film link cut at the tail after a whole Studio link (SEC-123)", () => {
    const preview = studioSnippetPreviewText(
      `ouve ${TRACK_URL} e vê https://queerpulse.com/cinema/films/salt-`,
      echoT,
    );
    expect(preview).toBe("ouve e vê · Studio track");
    expect(preview).not.toMatch(/salt/);
  });

  it("drops every film link and a second Studio link beside a whole Studio link", () => {
    const preview = studioSnippetPreviewText(
      `ouve ${TRACK_URL} e ${SECOND_TRACK_URL} vê ${FILM_URL} ${SECOND_FILM_URL}`,
      cinemaT,
    );
    expect(preview).toBe("ouve e vê · Studio track");
    expect(preview).not.toMatch(/salt-water|the-long-shore|studio\/track/);
  });

  it("drops a film link the server cut with an ellipsis after a whole one", () => {
    const preview = studioSnippetPreviewText(
      `vê ${FILM_URL} e https://queerpulse.com/cinema/films/the-lo…`,
      cinemaT,
    );
    expect(preview).toBe("vê e · Cinema film");
    expect(preview).not.toMatch(/salt-water|the-lo/);
  });

  it("drops a film link with userinfo on an own origin", () => {
    const preview = studioSnippetPreviewText(
      `vê https://guest@queerpulse.com/cinema/films/salt-water hoje`,
      cinemaT,
    );
    expect(preview).toBe("vê hoje · Cinema film");
    expect(preview).not.toMatch(/salt-water/);
  });

  it("reads a Studio preview link as the preview label (SEC-121)", () => {
    const preview = studioSnippetPreviewText(`ouve isto ${PREVIEW_URL}`, echoT);
    expect(preview).toBe("ouve isto · Studio preview");
    expect(preview).not.toMatch(/tok3nSecret/);
  });

  it("uses the translator for the preview label when it resolves", () => {
    const previewT: TFunction = (key) =>
      key === STUDIO_PREVIEW_LABEL_KEY ? "Pré-visualização do Studio" : key;
    expect(studioSnippetPreviewText(PREVIEW_URL, previewT)).toBe(
      "Pré-visualização do Studio",
    );
  });

  it("drops a root-relative preview link beside a whole Studio link", () => {
    const preview = studioSnippetPreviewText(
      `${TRACK_URL} e /studio/preview/tok3nSecret`,
      echoT,
    );
    expect(preview).toBe("e · Studio track");
    expect(preview).not.toMatch(/tok3nSecret/);
  });
});
