import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { StrictMode, useCallback, useEffect, useState } from "react";
import {
  BrowserRouter,
  MemoryRouter,
  Route,
  Routes,
  useLocation,
  useNavigate,
  type Location,
  type NavigateFunction,
} from "react-router-dom";
import { describe, expect, it } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import { priyaConversation, teamConversation } from "./demoDirectThreads.data";
import { useMessageDeepLinks } from "./useMessageDeepLinks";
import {
  restoredThreadSelection,
  useMobileThreadHistoryEntry,
  useRestoredThreadSelection,
} from "./useMobileThreadHistoryEntry";

// The Messages page's history contract, driven through a stand-in page that
// owns `view` and `activeId` the way `useMessagesController` does: seeded
// from the entry at mount, with "team" standing in for the default select.

interface RouterProbe {
  location: Location | null;
  navigate: NavigateFunction | null;
  visitedPaths: string[];
}

function createProbe(): RouterProbe {
  return { location: null, navigate: null, visitedPaths: [] };
}

function recordLocation(
  probe: RouterProbe,
  location: Location,
  navigate: NavigateFunction,
) {
  probe.location = location;
  probe.navigate = navigate;
  if (probe.visitedPaths.at(-1) !== location.pathname) {
    probe.visitedPaths.push(location.pathname);
  }
}

function LocationProbe({
  onLocation,
}: {
  onLocation: (location: Location, navigate: NavigateFunction) => void;
}) {
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    onLocation(location, navigate);
  }, [location, navigate, onLocation]);
  return null;
}

function MessagesStandIn({ isMobile }: { isMobile: boolean }) {
  const restored = useRestoredThreadSelection();
  const [view, setView] = useState(restored.view);
  const [activeId, setActiveId] = useState(restored.conversationId || "team");
  const navigate = useNavigate();
  useMobileThreadHistoryEntry(isMobile, view, setView, activeId);
  return (
    <div>
      <p data-testid="view">{view}</p>
      <p data-testid="active">{activeId}</p>
      <button
        onClick={() => {
          setActiveId("priya");
          setView("thread");
        }}
      >
        Open Priya
      </button>
      <button onClick={() => setActiveId("priya")}>Select Priya</button>
      <button onClick={() => setActiveId("")}>Delete last conversation</button>
      <button onClick={() => setView("list")}>Back to list</button>
      <button onClick={() => void navigate("/events/pride")}>
        Open event link
      </button>
    </div>
  );
}

function EventStandIn() {
  return <p>Event page</p>;
}

function AppRoutes({ isMobile }: { isMobile: boolean }) {
  return (
    <Routes>
      <Route
        path="/messages"
        element={<MessagesStandIn isMobile={isMobile} />}
      />
      <Route path="/events/:slug" element={<EventStandIn />} />
      <Route path="/elsewhere" element={<p>Elsewhere</p>} />
    </Routes>
  );
}

type Entry = string | { pathname: string; state?: unknown };

function renderInMemory(
  probe: RouterProbe,
  initialEntries: Entry[],
  isMobile = true,
) {
  const onLocation = (location: Location, navigate: NavigateFunction) => {
    recordLocation(probe, location, navigate);
  };
  return render(
    <StrictMode>
      <MemoryRouter
        initialEntries={initialEntries}
        initialIndex={initialEntries.length - 1}
      >
        <LocationProbe onLocation={onLocation} />
        <AppRoutes isMobile={isMobile} />
      </MemoryRouter>
    </StrictMode>,
  );
}

async function flushNavigation() {
  await act(async () => {
    await Promise.resolve();
  });
}

function entryState(probe: RouterProbe) {
  return probe.location?.state as {
    messagesThread?: boolean;
    messagesConversationId?: string;
  } | null;
}

describe("restoredThreadSelection", () => {
  it("reopens the remembered conversation, in the thread view on a thread entry", () => {
    expect(
      restoredThreadSelection(
        { messagesThread: true, messagesConversationId: "priya" },
        "",
      ),
    ).toEqual({ conversationId: "priya", view: "thread" });
    expect(
      restoredThreadSelection({ messagesConversationId: "priya" }, ""),
    ).toEqual({ conversationId: "priya", view: "list" });
  });

  it("lets a ?c= deep link win, and starts fresh with nothing remembered", () => {
    expect(
      restoredThreadSelection(
        { messagesThread: true, messagesConversationId: "priya" },
        "?c=other",
      ),
    ).toEqual({ conversationId: "", view: "list" });
    expect(restoredThreadSelection({ messagesThread: true }, "")).toEqual({
      conversationId: "",
      view: "list",
    });
    expect(restoredThreadSelection(null, "")).toEqual({
      conversationId: "",
      view: "list",
    });
  });
});

describe("useMobileThreadHistoryEntry on a phone", () => {
  it("keeps the thread open when it remounts on a thread entry, without navigating back", async () => {
    const probe = createProbe();
    renderInMemory(probe, [
      "/elsewhere",
      "/messages",
      {
        pathname: "/messages",
        state: { messagesThread: true, messagesConversationId: "priya" },
      },
    ]);
    await flushNavigation();

    expect(screen.getByTestId("view").textContent).toBe("thread");
    expect(screen.getByTestId("active").textContent).toBe("priya");
    expect(probe.location?.pathname).toBe("/messages");
    expect(entryState(probe)?.messagesThread).toBe(true);
    expect(probe.visitedPaths).toEqual(["/messages"]);
  });

  it("pops an older thread entry with no conversation exactly once under StrictMode", async () => {
    const probe = createProbe();
    renderInMemory(probe, [
      "/elsewhere",
      "/messages",
      { pathname: "/messages", state: { messagesThread: true } },
    ]);
    await waitFor(() => {
      expect(entryState(probe)?.messagesThread).not.toBe(true);
    });
    await flushNavigation();

    expect(probe.location?.pathname).toBe("/messages");
    expect(probe.visitedPaths).not.toContain("/elsewhere");
    expect(screen.getByTestId("view").textContent).toBe("list");
  });

  it("returns to the same open thread on Back from a page a chat link opened", async () => {
    const probe = createProbe();
    renderInMemory(probe, ["/elsewhere", "/messages"]);

    fireEvent.click(screen.getByText("Open Priya"));
    await waitFor(() => {
      expect(entryState(probe)?.messagesThread).toBe(true);
    });
    expect(entryState(probe)?.messagesConversationId).toBe("priya");

    fireEvent.click(screen.getByText("Open event link"));
    await screen.findByText("Event page");

    act(() => {
      void probe.navigate?.(-1);
    });
    await screen.findByTestId("view");
    await flushNavigation();

    expect(screen.getByTestId("view").textContent).toBe("thread");
    expect(screen.getByTestId("active").textContent).toBe("priya");
    expect(entryState(probe)?.messagesThread).toBe(true);
    expect(probe.visitedPaths).not.toContain("/elsewhere");

    // One more Back is one step: the thread entry gives way to the list.
    act(() => {
      void probe.navigate?.(-1);
    });
    await waitFor(() => {
      expect(screen.getByTestId("view").textContent).toBe("list");
    });
    expect(probe.location?.pathname).toBe("/messages");
    expect(probe.visitedPaths).not.toContain("/elsewhere");
  });

  it("still drops the thread to the list on the in-app back and on system Back", async () => {
    const probe = createProbe();
    renderInMemory(probe, ["/elsewhere", "/messages"]);

    fireEvent.click(screen.getByText("Open Priya"));
    await waitFor(() => {
      expect(entryState(probe)?.messagesThread).toBe(true);
    });
    fireEvent.click(screen.getByText("Back to list"));
    await waitFor(() => {
      expect(entryState(probe)?.messagesThread).not.toBe(true);
    });
    await flushNavigation();
    expect(screen.getByTestId("view").textContent).toBe("list");
    expect(probe.location?.pathname).toBe("/messages");
    expect(probe.visitedPaths).not.toContain("/elsewhere");

    fireEvent.click(screen.getByText("Open Priya"));
    await waitFor(() => {
      expect(entryState(probe)?.messagesThread).toBe(true);
    });
    act(() => {
      void probe.navigate?.(-1);
    });
    await waitFor(() => {
      expect(screen.getByTestId("view").textContent).toBe("list");
    });
    expect(probe.location?.pathname).toBe("/messages");
    expect(probe.visitedPaths).not.toContain("/elsewhere");
  });
});

describe("useMobileThreadHistoryEntry on desktop", () => {
  it("returns to the same conversation on Back from a page a chat link opened", async () => {
    window.history.replaceState(null, "", "/messages");
    const probe = createProbe();
    const onLocation = (location: Location, navigate: NavigateFunction) => {
      recordLocation(probe, location, navigate);
    };
    render(
      <StrictMode>
        <BrowserRouter>
          <LocationProbe onLocation={onLocation} />
          <AppRoutes isMobile={false} />
        </BrowserRouter>
      </StrictMode>,
    );
    expect(screen.getByTestId("active").textContent).toBe("team");

    fireEvent.click(screen.getByText("Select Priya"));
    await waitFor(() => {
      const historyState = window.history.state as {
        usr?: { messagesConversationId?: string };
      } | null;
      expect(historyState?.usr?.messagesConversationId).toBe("priya");
    });

    fireEvent.click(screen.getByText("Open event link"));
    await screen.findByText("Event page");

    act(() => {
      window.history.back();
    });
    await waitFor(() => {
      expect(screen.getByTestId("active").textContent).toBe("priya");
    });
    expect(probe.location?.pathname).toBe("/messages");
    expect(screen.getByTestId("view").textContent).toBe("list");
  });

  it("drops the stored conversation once the last one is deleted", async () => {
    window.history.replaceState(null, "", "/messages");
    render(
      <StrictMode>
        <BrowserRouter>
          <AppRoutes isMobile={false} />
        </BrowserRouter>
      </StrictMode>,
    );
    const storedConversationId = () =>
      (
        window.history.state as {
          usr?: { messagesConversationId?: string } | null;
        } | null
      )?.usr?.messagesConversationId;

    fireEvent.click(screen.getByText("Select Priya"));
    await waitFor(() => {
      expect(storedConversationId()).toBe("priya");
    });

    fireEvent.click(screen.getByText("Delete last conversation"));
    await waitFor(() => {
      expect(storedConversationId()).toBeUndefined();
    });
  });
});

// The real deep-link hook beside the history hook, the way the controller
// and MessagesPage run them: the deep link opens the thread and clears `c`,
// then the thread entry is pushed with the cleared query string.
function DeepLinkedMessagesStandIn() {
  const restored = useRestoredThreadSelection();
  const [view, setView] = useState(restored.view);
  const [activeId, setActiveId] = useState(restored.conversationId);
  const openThread = useCallback((conversationId: string) => {
    setActiveId(conversationId);
    setView("thread");
  }, []);
  useMessageDeepLinks({
    allThreads: [teamConversation, priyaConversation],
    openThread,
    openThreadAtMessage: openThread,
    startThread: () => {},
  });
  useMobileThreadHistoryEntry(true, view, setView, activeId);
  return (
    <div>
      <p data-testid="view">{view}</p>
      <p data-testid="active">{activeId}</p>
    </div>
  );
}

describe("a ?c= deep link on a phone", () => {
  it("opens the thread under StrictMode and leaves exactly one thread entry", async () => {
    const probe = createProbe();
    const onLocation = (location: Location, navigate: NavigateFunction) => {
      recordLocation(probe, location, navigate);
    };
    render(
      <StrictMode>
        <TestProviders
          initialEntries={["/elsewhere", `/messages?c=${priyaConversation.id}`]}
        >
          <LocationProbe onLocation={onLocation} />
          <Routes>
            <Route path="/messages" element={<DeepLinkedMessagesStandIn />} />
            <Route path="/elsewhere" element={<p>Elsewhere</p>} />
          </Routes>
        </TestProviders>
      </StrictMode>,
    );

    await waitFor(() => {
      expect(entryState(probe)?.messagesThread).toBe(true);
    });
    await flushNavigation();
    expect(screen.getByTestId("view").textContent).toBe("thread");
    expect(screen.getByTestId("active").textContent).toBe(priyaConversation.id);
    expect(probe.location?.pathname).toBe("/messages");
    expect(probe.location?.search).toBe("");
    expect(entryState(probe)).toEqual({
      messagesThread: true,
      messagesConversationId: priyaConversation.id,
    });

    // One Back is the list on the same page: the only thread entry is gone.
    act(() => {
      void probe.navigate?.(-1);
    });
    await waitFor(() => {
      expect(screen.getByTestId("view").textContent).toBe("list");
    });
    expect(probe.location?.pathname).toBe("/messages");
    expect(probe.location?.search).toBe("");
    expect(entryState(probe)?.messagesThread).not.toBe(true);
    expect(probe.visitedPaths).not.toContain("/elsewhere");
  });
});
