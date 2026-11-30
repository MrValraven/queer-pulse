import { useState } from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import type { PlatformStatusDTO } from "../../shared/api/platformStatus.api";
import { RequestInviteForm } from "./RequestInviteForm";
import type {
  RequestInviteCode,
  UseRequestInviteCodeOptions,
} from "./useRequestInviteCode";
import type {
  RequestInviteDraft,
  RequestInvitePath,
} from "./useRequestInviteDraft";

/**
 * The stepped request form: About you, How you found us, Guidelines.
 *
 * The platform status is mocked the way SignInPage.closed.test.tsx does it,
 * and the code flow is replaced with a stub that records its options, so a
 * test can read the exact vars the request would send. `auth` is a lazy i18n
 * namespace, so copy resolves one render after mount (findBy*).
 */
let status: Partial<PlatformStatusDTO> | undefined;
vi.mock("../../shared/api/usePlatformStatus", () => ({
  usePlatformStatus: () => ({ data: status }),
}));

let capturedCodeOptions: UseRequestInviteCodeOptions | null = null;
const requestCodeMock = vi.fn<(email: string) => Promise<void>>(() =>
  Promise.resolve(),
);
vi.mock("./useRequestInviteCode", () => ({
  useRequestInviteCode: (
    options: UseRequestInviteCodeOptions,
  ): RequestInviteCode => {
    capturedCodeOptions = options;
    return {
      sentTo: null,
      code: "",
      setCode: () => {},
      requestFailure: null,
      codeFailure: null,
      isRequesting: false,
      isVerifying: false,
      hasResent: false,
      resendAvailableAt: null,
      requestCode: requestCodeMock,
      resendCode: () => Promise.resolve(),
      verifyCode: () => Promise.resolve(),
      returnToForm: () => {},
      hasReturnedToForm: false,
      clearReturnedToForm: () => {},
    };
  },
}));

/** Reports the guidelines' end sentinel visible at once, so reading the
 *  guidelines can tick the agreement (see AgeAttestation.test.tsx). */
class ImmediateIntersectionObserver {
  private readonly callback: IntersectionObserverCallback;
  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback;
  }
  observe(target: Element): void {
    this.callback(
      [{ isIntersecting: true, target } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver,
    );
  }
  unobserve(): void {}
  disconnect(): void {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

function makeDraft(overrides: Partial<RequestInviteDraft>): RequestInviteDraft {
  return {
    path: "guest",
    step: 1,
    first: "Alex",
    city: "Lisbon",
    email: "alex@example.com",
    heardFrom: "A friend",
    socialProfile: "@alex",
    mutual: "",
    why: "I want to find community.",
    ...overrides,
  };
}

/** `first` is owned by the page, so a small stateful harness stands in. */
function FormHarness({
  path,
  initialDraft = null,
  onBackToChooser = () => {},
}: {
  path: RequestInvitePath;
  initialDraft?: RequestInviteDraft | null;
  onBackToChooser?: () => void;
}) {
  const [first, setFirst] = useState(initialDraft?.first ?? "");
  return (
    <RequestInviteForm
      first={first}
      setFirst={setFirst}
      path={path}
      initialDraft={initialDraft}
      onBackToChooser={onBackToChooser}
      onSent={() => {}}
    />
  );
}

function renderForm(props: Parameters<typeof FormHarness>[0]) {
  return render(
    <TestProviders initialEntries={["/auth/request-invite"]}>
      <FormHarness {...props} />
    </TestProviders>,
  );
}

describe("RequestInviteForm steps", () => {
  const RealIntersectionObserver = window.IntersectionObserver;
  beforeEach(() => {
    status = undefined;
    capturedCodeOptions = null;
    requestCodeMock.mockClear();
    window.sessionStorage.clear();
    window.IntersectionObserver =
      ImmediateIntersectionObserver as unknown as typeof IntersectionObserver;
  });
  afterEach(() => {
    window.IntersectionObserver = RealIntersectionObserver;
    window.sessionStorage.clear();
  });

  it("guest path step 1 asks name and email, no member field", async () => {
    const { container } = renderForm({ path: "guest" });

    expect(
      await screen.findByRole("heading", { name: "About you" }),
    ).toBeInTheDocument();
    expect(container.querySelector("#ri-first")).not.toBeNull();
    expect(container.querySelector("#ri-email")).not.toBeNull();
    expect(container.querySelector("#ri-mutual")).toBeNull();
    expect(screen.queryByText("Your member's email")).not.toBeInTheDocument();
  });

  it("member path step 1 requires the member email", async () => {
    const { container } = renderForm({ path: "member" });

    fireEvent.click(await screen.findByRole("button", { name: "Next" }));

    expect(
      await screen.findByText(
        "Add the email of the member you know, so we can match them.",
      ),
    ).toBeInTheDocument();
    const mutualInput = container.querySelector<HTMLInputElement>("#ri-mutual");
    expect(mutualInput).not.toBeNull();
    await waitFor(() => expect(document.activeElement).toBe(mutualInput));
    // Still on step 1.
    expect(screen.getByText("Step 1 of 3")).toBeInTheDocument();
  });

  it('Next with a valid step 1 shows step 2 and "Step 2 of 3"', async () => {
    const { container } = renderForm({ path: "guest" });
    await screen.findByRole("heading", { name: "About you" });

    fireEvent.change(container.querySelector("#ri-first")!, {
      target: { value: "Alex" },
    });
    fireEvent.change(container.querySelector("#ri-email")!, {
      target: { value: "alex@example.com" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Next" }));

    expect(await screen.findByText("Step 2 of 3")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "How you found us" }),
    ).toBeInTheDocument();
    expect(container.querySelector("#ri-heard-from")).not.toBeNull();
    expect(container.querySelector("#ri-mutual")).toBeNull();
  });

  it("Back on step 1 calls onBackToChooser", async () => {
    const onBackToChooser = vi.fn();
    renderForm({ path: "guest", onBackToChooser });

    fireEvent.click(await screen.findByRole("button", { name: "Back" }));

    expect(onBackToChooser).toHaveBeenCalledTimes(1);
  });

  it("initialDraft at step 2 opens step 2 with values filled and the guidelines and 18+ unchecked", async () => {
    const { container } = renderForm({
      path: "guest",
      initialDraft: makeDraft({ step: 2 }),
    });

    expect(await screen.findByText("Step 2 of 3")).toBeInTheDocument();
    expect(
      container.querySelector<HTMLInputElement>("#ri-heard-from")!.value,
    ).toBe("A friend");
    expect(container.querySelector<HTMLInputElement>("#ri-social")!.value).toBe(
      "@alex",
    );
    expect(container.querySelector<HTMLTextAreaElement>("#ri-why")!.value).toBe(
      "I want to find community.",
    );

    fireEvent.click(screen.getByRole("button", { name: "Next" }));

    expect(await screen.findByText("Step 3 of 3")).toBeInTheDocument();
    expect(container.querySelector("#ri-agree")).not.toBeChecked();
    expect(container.querySelector("#ri-age")).not.toBeChecked();
  });

  it("guest path submit sends no mutualMemberEmail", async () => {
    // A member email left over from the other path must not travel with a
    // guest request.
    const { container } = renderForm({
      path: "guest",
      initialDraft: makeDraft({ step: 3, mutual: "member@example.com" }),
    });

    fireEvent.click(
      await screen.findByRole("button", { name: "community guidelines" }),
    );
    fireEvent.click(
      await screen.findByRole("button", { name: "I've read it, done" }),
    );
    await waitFor(() =>
      expect(container.querySelector("#ri-agree")).toBeChecked(),
    );
    fireEvent.click(container.querySelector("#ri-age")!);
    fireEvent.click(screen.getByRole("button", { name: "Email me a code" }));

    await waitFor(() =>
      expect(requestCodeMock).toHaveBeenCalledWith("alex@example.com"),
    );
    const formVars = capturedCodeOptions!.getFormVars();
    expect(formVars.mutualMemberEmail).toBeUndefined();
    expect(formVars.name).toBe("Alex");
    expect(formVars.heardFrom).toBe("A friend");
    expect(formVars.message).toBe("I want to find community.");
  });
});
