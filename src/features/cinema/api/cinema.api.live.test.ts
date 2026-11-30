import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { http, HttpResponse } from "msw";
import { server } from "../../../test/msw/server";
import { API, API_V1 } from "../../../test/msw/handlers";

/** Live mode through MSW: the raw Cinema calls hit the contract paths. */

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  vi.unstubAllEnvs();
});
afterAll(() => server.close());

async function loadApi() {
  vi.resetModules();
  vi.stubEnv("VITE_API_URL", API);
  return import("./cinema.api");
}

describe("cinema.api (live)", () => {
  it("encodes the slug", async () => {
    let seenSlug = "";
    let seenUrl = "";
    server.use(
      http.get(
        `${API_V1}/cinema/titles/by-slug/:slug`,
        ({ params, request }) => {
          seenSlug = String(params.slug);
          seenUrl = request.url;
          return HttpResponse.json({ slug: "a b" });
        },
      ),
    );
    const { getCinemaTitleBySlug } = await loadApi();
    await getCinemaTitleBySlug("a b");
    expect(seenSlug).toBe("a b");
    expect(seenUrl).toContain("/by-slug/a%20b");
  });

  it("asks facets without kind when kind is null", async () => {
    let seenUrl = "";
    server.use(
      http.get(`${API_V1}/cinema/facets`, ({ request }) => {
        seenUrl = request.url;
        return HttpResponse.json({});
      }),
    );
    const { getCinemaFacets } = await loadApi();
    await getCinemaFacets(null);
    expect(new URL(seenUrl).searchParams.has("kind")).toBe(false);
    await getCinemaFacets("short");
    expect(new URL(seenUrl).searchParams.get("kind")).toBe("short");
  });

  it("removes a credit with DELETE", async () => {
    let seenMethod = "";
    let seenPath = "";
    server.use(
      http.delete(`${API_V1}/cinema/credits/:id`, ({ request }) => {
        seenMethod = request.method;
        seenPath = new URL(request.url).pathname;
        return new HttpResponse(null, { status: 204 });
      }),
    );
    const { removeMyCinemaCredit } = await loadApi();
    await removeMyCinemaCredit("c1");
    expect(seenMethod).toBe("DELETE");
    expect(seenPath).toMatch(/\/cinema\/credits\/c1$/);
  });
});
