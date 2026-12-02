import { describe, expect, it } from "vitest";
import { splitCinemaPostText, splitCinemaSummaryText } from "./cinemaPostText";

describe("splitCinemaPostText", () => {
  it("leaves text without a film link as written", () => {
    expect(splitCinemaPostText("see you Sunday")).toEqual({
      target: null,
      url: null,
      visibleText: "see you Sunday",
    });
  });

  it("takes the film link out of a post body", () => {
    const split = splitCinemaPostText(
      "our film [salt](/cinema/films/salt-water) is up",
    );
    expect(split.target?.slug).toBe("salt-water");
    expect(split.url).toBe("/cinema/films/salt-water");
    expect(split.visibleText).toBe("our film salt is up");
  });

  it("takes a bare link out of the words", () => {
    const split = splitCinemaPostText("watch /cinema/films/salt-water tonight");
    expect(split.visibleText).toBe("watch tonight");
  });
});

describe("splitCinemaSummaryText", () => {
  it("uses the backend path and drops a cut film tail from a summary", () => {
    const split = splitCinemaSummaryText(
      "look at /cinema/films/salt-wa…",
      "/cinema/films/salt-water",
    );
    expect(split.target?.slug).toBe("salt-water");
    expect(split.url).toBe("/cinema/films/salt-water");
    expect(split.visibleText).not.toContain("salt-wa");
    expect(split.visibleText).toBe("look at…");
  });

  it("keeps a summary with no film link", () => {
    expect(splitCinemaSummaryText("hello", null)).toEqual({
      target: null,
      url: null,
      visibleText: "hello",
    });
  });

  it("reads the summary itself for an older backend", () => {
    const split = splitCinemaSummaryText(
      "go /cinema/films/salt-water now",
      undefined,
    );
    expect(split.target?.slug).toBe("salt-water");
    expect(split.visibleText).toBe("go now");
  });

  it("takes a whole link out of a summary that names the same film", () => {
    const split = splitCinemaSummaryText(
      "go /cinema/films/salt-water now",
      "/cinema/films/salt-water",
    );
    expect(split.visibleText).toBe("go now");
  });
});
