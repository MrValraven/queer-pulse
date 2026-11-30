import type { ReactNode } from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { http, HttpResponse } from "msw";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { API, API_V1 } from "../../../test/msw/handlers";
import { server } from "../../../test/msw/server";
import type {
  CinemaOpenCall,
  CinemaSubmissionMine,
  CinemaTerms,
  CreateCinemaSubmissionBody,
} from "../api/cinema.types";
import { findMoneyText } from "../testing/moneyText";

/**
 * The live submit wizard through MSW: a `?call=` slug attaches the open call,
 * a terms change keeps the draft and refetches the agreement, a double click
 * sends one submission, and no money text renders.
 */

// The shell chrome belongs to its own tests; the checks here are about the
// wizard itself.
vi.mock("../CinemaShell", () => ({
  CinemaShell: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  vi.unstubAllEnvs();
});
afterAll(() => server.close());

const TERMS: CinemaTerms = {
  version: "cinema-screening-2026-11",
  text: "You allow free streaming to invited members until you withdraw.",
  effectiveFrom: "2026-11-01",
};

const OPEN_CALL: CinemaOpenCall = {
  id: "call-1",
  slug: "after-the-flood",
  title: "After the flood",
  callType: "commission",
  brief: "Films about water.",
  details: [],
  deadlineAt: "2099-06-21T23:59:00.000Z",
  isOpen: true,
  publishedAt: "2026-11-01T10:00:00.000Z",
};

const CREATED: CinemaSubmissionMine = {
  id: "submission-1",
  status: "received",
  title: "My film",
  format: "documentary",
  posterUrl: null,
  openCall: null,
  persona: null,
  createdAt: "2026-11-30T10:00:00.000Z",
  decidedAt: null,
  decisionNote: null,
};

interface Traffic {
  termsRequests: number;
  postCount: number;
  postedBodies: string[];
}

/** Serves the terms, the call and the POST, counting what reaches the API. */
function serveSubmitApi(postAnswer: () => Response): Traffic {
  const traffic: Traffic = { termsRequests: 0, postCount: 0, postedBodies: [] };
  server.use(
    http.get(`${API_V1}/cinema/submissions/terms`, () => {
      traffic.termsRequests += 1;
      return HttpResponse.json(TERMS);
    }),
    http.get(`${API_V1}/cinema/open-calls/:slug`, ({ params }) =>
      params.slug === OPEN_CALL.slug
        ? HttpResponse.json(OPEN_CALL)
        : HttpResponse.json(
            {
              statusCode: 404,
              code: "cinema_open_call_not_found",
              message: "Not found",
            },
            { status: 404 },
          ),
    ),
    http.post(`${API_V1}/cinema/submissions`, async ({ request }) => {
      traffic.postCount += 1;
      traffic.postedBodies.push(await request.text());
      return postAnswer();
    }),
  );
  return traffic;
}

async function renderSubmitPage(path = "/cinema/submit") {
  vi.resetModules();
  vi.stubEnv("VITE_API_URL", API);
  const { LiveCinemaSubmitPage } = await import("./LiveCinemaSubmitPage");
  const { DemoModeProvider } =
    await import("../../../app/providers/DemoModeProvider");
  const { I18nProvider } = await import("../../../app/providers/I18nProvider");
  const { ToastProvider } =
    await import("../../../shared/components/feedback/ToastProvider");
  const { awaitCatalog } = await import("../../../test/awaitCatalog");
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[path]}>
        <I18nProvider>
          <DemoModeProvider>
            <ToastProvider>
              <Routes>
                <Route
                  path="/cinema/submit"
                  element={<LiveCinemaSubmitPage />}
                />
              </Routes>
            </ToastProvider>
          </DemoModeProvider>
        </I18nProvider>
      </MemoryRouter>
    </QueryClientProvider>,
  );
  await awaitCatalog("cinema");
}

/** Fills the film step and walks to review, confirming the rights on the way. */
async function fillAndReachReview(user: ReturnType<typeof userEvent.setup>) {
  await user.type(await screen.findByLabelText(/Film title/), "My film");
  await user.type(screen.getByLabelText(/Director's name/), "Rita Sá");
  await user.type(screen.getByLabelText(/Runtime/), "18");
  await user.click(screen.getByRole("radio", { name: /Documentary/ }));
  await user.type(screen.getByLabelText(/Synopsis/), "Two sisters, one house.");
  await user.type(
    screen.getByLabelText(/Screener link/),
    "https://vimeo.test/screener",
  );
  await user.click(
    screen.getByRole("button", { name: /Continue to captions/ }),
  );
  await user.click(await screen.findByRole("button", { name: /Next: Rights/ }));
  await user.click(
    await screen.findByRole("button", { name: /I hold the rights/ }),
  );
  await user.click(screen.getByRole("button", { name: /Review your film/ }));
  return screen.findByRole("button", { name: /Submit film/ });
}

describe("LiveCinemaSubmitPage (live mode via MSW)", () => {
  it("preselects an open call from ?call=", async () => {
    const traffic = serveSubmitApi(() =>
      HttpResponse.json(CREATED, { status: 201 }),
    );
    await renderSubmitPage(`/cinema/submit?call=${OPEN_CALL.slug}`);
    const user = userEvent.setup();

    expect(
      await screen.findByText(/You're applying to After the flood/),
    ).toBeInTheDocument();
    const submitButton = await fillAndReachReview(user);
    await waitFor(() => expect(submitButton).toBeEnabled());
    await user.click(submitButton);

    await waitFor(() => expect(traffic.postCount).toBe(1));
    const postedBody = JSON.parse(
      traffic.postedBodies[0] ?? "{}",
    ) as Partial<CreateCinemaSubmissionBody>;
    expect(postedBody.openCallId).toBe("call-1");
    expect(postedBody.termsVersion).toBe(TERMS.version);
    expect(await screen.findByText(/with our team/)).toBeInTheDocument();
  });

  it("a terms change keeps the draft and refetches the terms", async () => {
    const traffic = serveSubmitApi(() =>
      HttpResponse.json(
        {
          statusCode: 409,
          code: "cinema_terms_version_outdated",
          message: "Terms changed",
        },
        { status: 409 },
      ),
    );
    await renderSubmitPage();
    const user = userEvent.setup();
    const submitButton = await fillAndReachReview(user);
    await waitFor(() => expect(submitButton).toBeEnabled());
    await user.click(submitButton);

    // Found by text: the toast regions also carry live roles.
    expect(
      await screen.findByText(/screening agreement changed/),
    ).toBeInTheDocument();
    await waitFor(() => expect(traffic.termsRequests).toBe(2));
    await user.click(screen.getByRole("button", { name: /Edit Title/ }));
    expect(await screen.findByDisplayValue("My film")).toBeInTheDocument();
  });

  it("a double click sends one submission", async () => {
    const traffic = serveSubmitApi(() =>
      HttpResponse.json(CREATED, { status: 201 }),
    );
    await renderSubmitPage();
    const user = userEvent.setup();
    const submitButton = await fillAndReachReview(user);
    await waitFor(() => expect(submitButton).toBeEnabled());
    await user.dblClick(submitButton);

    expect(await screen.findByText(/with our team/)).toBeInTheDocument();
    expect(traffic.postCount).toBe(1);
  });

  it("a blocked Next focuses the field at fault and names it there", async () => {
    serveSubmitApi(() => HttpResponse.json(CREATED, { status: 201 }));
    await renderSubmitPage();
    const user = userEvent.setup();

    await user.click(
      await screen.findByRole("button", { name: /Continue to captions/ }),
    );
    const titleInput = screen.getByLabelText(/Film title/);
    await waitFor(() => expect(titleInput).toHaveFocus());
    expect(titleInput).toHaveAttribute("aria-invalid", "true");

    await user.type(titleInput, "My film");
    await user.type(screen.getByLabelText(/Director's name/), "Rita Sá");
    await user.type(screen.getByLabelText(/Runtime/), "18");
    await user.click(screen.getByRole("radio", { name: /Documentary/ }));
    await user.type(screen.getByLabelText(/Synopsis/), "Two sisters.");
    const screenerInput = screen.getByLabelText(/Screener link/);
    await user.type(screenerInput, "http://vimeo.test/screener");
    await user.click(
      screen.getByRole("button", { name: /Continue to captions/ }),
    );

    await waitFor(() => expect(screenerInput).toHaveFocus());
    expect(screenerInput).toHaveAttribute("aria-invalid", "true");
    // Named at the field and in the line above the nav.
    expect(screen.getAllByText(/starts with https:\/\//)).toHaveLength(2);
  });

  it("shows no money", async () => {
    serveSubmitApi(() => HttpResponse.json(CREATED, { status: 201 }));
    await renderSubmitPage();
    expect(await screen.findByLabelText(/Film title/)).toBeInTheDocument();
    expect(findMoneyText(document.body.textContent ?? "")).toBeNull();
  });
});
