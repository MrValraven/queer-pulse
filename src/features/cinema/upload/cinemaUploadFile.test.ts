import { describe, expect, it } from "vitest";
import {
  cinemaVideoFileProblem,
  cinemaVideoFileProblemWithSignature,
} from "./cinemaUploadFile";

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

describe("cinemaVideoFileProblemWithSignature", () => {
  const OVER_20_GB_BYTES = 21474836481;

  it("names the type, then the bytes, then the size", () => {
    expect(
      cinemaVideoFileProblemWithSignature(
        { type: "image/png", size: OVER_20_GB_BYTES },
        "not_video",
      ),
    ).toBe("cinema_video_wrong_type");
    expect(
      cinemaVideoFileProblemWithSignature(
        { type: "video/mp4", size: OVER_20_GB_BYTES },
        "not_video",
      ),
    ).toBe("cinema_video_not_a_video");
    expect(
      cinemaVideoFileProblemWithSignature(
        { type: "video/mp4", size: OVER_20_GB_BYTES },
        "video",
      ),
    ).toBe("cinema_video_too_large");
  });

  it("lets a video through, and a file whose bytes could not be read", () => {
    expect(
      cinemaVideoFileProblemWithSignature(
        { type: "video/mp4", size: 10 },
        "video",
      ),
    ).toBeNull();
    expect(
      cinemaVideoFileProblemWithSignature(
        { type: "video/mp4", size: 10 },
        "unreadable",
      ),
    ).toBeNull();
  });
});
