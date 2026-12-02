import { describe, expect, it } from "vitest";
import { cinemaVideoFileProblem } from "./cinemaUploadFile";

describe("cinemaVideoFileProblem", () => {
  it("refuses a 20 GB plus one byte file before any request", () => {
    expect(
      cinemaVideoFileProblem({ type: "video/mp4", size: 21474836481 }),
    ).toBe("cinema_video_too_large");
    expect(
      cinemaVideoFileProblem({ type: "video/mp4", size: 21474836480 }),
    ).toBeNull();
    expect(cinemaVideoFileProblem({ type: "image/png", size: 10 })).toBe(
      "cinema_video_wrong_type",
    );
  });

  it("refuses a file the browser could not type", () => {
    expect(cinemaVideoFileProblem({ type: "", size: 10 })).toBe(
      "cinema_video_wrong_type",
    );
  });
});
