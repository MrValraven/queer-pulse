import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  getAdminCinemaTitles,
  searchAdminCinemaPersonas,
  takeDownAdminCinemaTitle,
} from "./cinemaAdminTitles.api";

const apiGet = vi.fn();
const apiPost = vi.fn();
vi.mock("../../../shared/api/client", () => ({
  apiGet: (...args: unknown[]) => apiGet(...args) as unknown,
  apiPost: (...args: unknown[]) => apiPost(...args) as unknown,
  apiPatch: vi.fn(),
  apiPut: vi.fn(),
  apiDelete: vi.fn(),
}));

beforeEach(() => {
  apiGet.mockReset().mockResolvedValue({});
  apiPost.mockReset().mockResolvedValue({});
});

describe("cinemaAdminTitles.api", () => {
  it("lists titles with the filter, page and page size", async () => {
    await getAdminCinemaTitles({ filter: "removed", q: "  ", page: 2 });
    expect(apiGet).toHaveBeenCalledWith(
      "/admin/cinema/titles?filter=removed&page=2&pageSize=24",
    );
  });

  it("sends a trimmed search", async () => {
    await getAdminCinemaTitles({ filter: "removed", q: " salt ", page: 1 });
    expect(apiGet).toHaveBeenCalledWith(
      "/admin/cinema/titles?filter=removed&q=salt&page=1&pageSize=24",
    );
  });

  it("encodes ids in paths", async () => {
    const body = { reasonCode: "rights_claim", note: null } as const;
    await takeDownAdminCinemaTitle("a/b", body);
    expect(apiPost).toHaveBeenCalledWith(
      "/admin/cinema/titles/a%2Fb/take-down",
      body,
    );
  });

  it("searches personas by kind", async () => {
    await searchAdminCinemaPersonas("ana", "curator");
    expect(apiGet).toHaveBeenCalledWith(
      "/admin/cinema/persona-search?q=ana&kind=curator",
    );
  });

  it("searches personas of every kind without a kind parameter", async () => {
    await searchAdminCinemaPersonas("ana", null);
    expect(apiGet).toHaveBeenCalledWith("/admin/cinema/persona-search?q=ana");
  });
});
