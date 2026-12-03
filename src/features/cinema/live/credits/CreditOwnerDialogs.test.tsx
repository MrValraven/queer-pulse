import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { http, HttpResponse } from "msw";
import { server } from "../../../../test/msw/server";
import { API, API_V1 } from "../../../../test/msw/handlers";
import type { CreditOwnerTarget } from "./CreditOwnerDialogs";

/** The credit owner dialogs in live mode through MSW. */

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  vi.unstubAllEnvs();
});
afterAll(() => server.close());

const TARGET: CreditOwnerTarget = {
  creditId: "c1",
  displayName: "Rita Sá",
  roleLabel: "Director",
  filmTitle: "Mar de Dentro",
  identityTags: [],
};

async function renderLive(
  pickDialog: (dialogs: typeof import("./CreditOwnerDialogs")) => ReactNode,
) {
  vi.resetModules();
  vi.stubEnv("VITE_API_URL", API);
  const dialogs = await import("./CreditOwnerDialogs");
  const { DemoModeProvider } =
    await import("../../../../app/providers/DemoModeProvider");
  const { I18nProvider } =
    await import("../../../../app/providers/I18nProvider");
  const { ToastProvider } =
    await import("../../../../shared/components/feedback/ToastProvider");
  const { awaitCatalog } = await import("../../../../test/awaitCatalog");
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  render(
    <QueryClientProvider client={client}>
      <I18nProvider>
        <DemoModeProvider>
          <ToastProvider>{pickDialog(dialogs)}</ToastProvider>
        </DemoModeProvider>
      </I18nProvider>
    </QueryClientProvider>,
  );
  await awaitCatalog("cinema");
}

describe("IdentityTagsDialog", () => {
  it("save is disabled until the tags change", async () => {
    await renderLive(({ IdentityTagsDialog }) => (
      <IdentityTagsDialog target={TARGET} onClose={() => {}} />
    ));
    expect(
      screen.getByRole("button", { name: /save identity tags/i }),
    ).toBeDisabled();
  });

  it("offers Clear identity tags only when tags are set", async () => {
    await renderLive(({ IdentityTagsDialog }) => (
      <IdentityTagsDialog
        target={{ ...TARGET, identityTags: ["queer"] }}
        onClose={() => {}}
      />
    ));
    expect(
      screen.getByRole("button", { name: /clear identity tags/i }),
    ).toBeEnabled();
  });

  it("keeps open and names the cause on cinema_not_credit_owner", async () => {
    server.use(
      http.put(`${API_V1}/cinema/credits/:id/identity-tags`, () =>
        HttpResponse.json(
          {
            statusCode: 403,
            code: "cinema_not_credit_owner",
            message: "cinema_not_credit_owner",
          },
          { status: 403 },
        ),
      ),
    );
    const user = userEvent.setup();
    await renderLive(({ IdentityTagsDialog }) => (
      <IdentityTagsDialog target={TARGET} onClose={() => {}} />
    ));
    const chips = screen.getAllByRole("button", { pressed: false });
    await user.click(chips[0]!);
    await user.click(
      screen.getByRole("button", { name: /save identity tags/i }),
    );
    // The toast provider holds an empty role="alert" region of its own, so
    // the cause line is looked up inside the dialog.
    expect(
      await within(screen.getByRole("dialog")).findByRole("alert"),
    ).toHaveTextContent(/.+/);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("closes after a save", async () => {
    server.use(
      http.put(`${API_V1}/cinema/credits/:id/identity-tags`, () =>
        HttpResponse.json({
          id: "c1",
          role: "director",
          displayName: "Rita Sá",
          persona: {
            id: "p1",
            handle: "rita-sa",
            name: "Rita Sá",
            kind: "filmmaker",
            avatarUrl: null,
          },
          identityTags: ["queer"],
          title: { id: "t1", slug: "mar", title: "Mar", isVisible: true },
        }),
      ),
    );
    const onClose = vi.fn();
    const user = userEvent.setup();
    await renderLive(({ IdentityTagsDialog }) => (
      <IdentityTagsDialog target={TARGET} onClose={onClose} />
    ));
    await user.click(screen.getAllByRole("button", { pressed: false })[0]!);
    await user.click(
      screen.getByRole("button", { name: /save identity tags/i }),
    );
    await waitFor(() => expect(onClose).toHaveBeenCalled());
  });
});

describe("RemoveCreditDialog", () => {
  it("keeps open and names the cause when the removal fails", async () => {
    server.use(
      http.delete(`${API_V1}/cinema/credits/:id`, () =>
        HttpResponse.json(
          {
            statusCode: 403,
            code: "cinema_not_credit_owner",
            message: "cinema_not_credit_owner",
          },
          { status: 403 },
        ),
      ),
    );
    const onRemoved = vi.fn();
    const user = userEvent.setup();
    await renderLive(({ RemoveCreditDialog }) => (
      <RemoveCreditDialog
        target={TARGET}
        onClose={() => {}}
        onRemoved={onRemoved}
      />
    ));
    await user.click(screen.getByRole("button", { name: /remove my credit/i }));
    expect(
      await within(screen.getByRole("dialog")).findByRole("alert"),
    ).toHaveTextContent(/.+/);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(onRemoved).not.toHaveBeenCalled();
  });

  it("calls onRemoved after the credit is removed", async () => {
    server.use(
      http.delete(
        `${API_V1}/cinema/credits/:id`,
        () => new HttpResponse(null, { status: 204 }),
      ),
    );
    const onRemoved = vi.fn();
    const user = userEvent.setup();
    await renderLive(({ RemoveCreditDialog }) => (
      <RemoveCreditDialog
        target={TARGET}
        onClose={() => {}}
        onRemoved={onRemoved}
      />
    ));
    await user.click(screen.getByRole("button", { name: /remove my credit/i }));
    await waitFor(() => expect(onRemoved).toHaveBeenCalledTimes(1));
  });
});
