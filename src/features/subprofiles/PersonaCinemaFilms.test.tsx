import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TestProviders } from "../../test/TestProviders";
import type {
  CinemaFilmographyEntry,
  CinemaPersonaFilms,
} from "../cinema/api/cinema.types";
import { cinemaFilmPath } from "../cinema/cinemaPaths";
import { CinemaSectionPanel } from "./CinemaSectionPanel";
import { PersonaCinemaPageLink } from "./PersonaCinemaPageLink";
import { SubprofileSections } from "./SubprofileSections";
import type { PersonaViewMode } from "./personaSkinRender";
import type {
  PublicSubprofileView,
  SubprofileItemView,
  SubprofileSectionView,
} from "./api/subprofiles.adapters";

let hasAccess = true;
let answers: Record<string, CinemaPersonaFilms> = {};

vi.mock("../cinema/api/useCinemaAccess", () => ({
  useCinemaAccess: () => ({ hasAccess }),
}));
vi.mock("../cinema/api/cinemaPersonaFilms.data", () => ({
  demoPersonaFilms: (subprofileId: string) =>
    answers[subprofileId] ?? { films: [], filmmakerPagePath: null },
}));

beforeEach(() => {
  hasAccess = true;
  answers = {};
});

function entryOf(slug: string, title: string): CinemaFilmographyEntry {
  return {
    roles: ["director", "writer"],
    title: {
      id: `title-${slug}`,
      slug,
      kind: "film",
      title,
      format: "narrative",
      year: 2024,
      countries: ["PT"],
      durationSeconds: 600,
      coverImageUrl: null,
      directors: [],
      captionLanguages: [],
      moods: [],
      publishedAt: "2024-05-01T00:00:00.000Z",
      myProgress: null,
    },
  };
}

function manualItem(title: string): SubprofileItemView {
  return {
    id: `item-${title}`,
    section: "filmography",
    title,
    createdAt: "2024-01-01T00:00:00.000Z",
    subtitle: "",
    description: "",
    url: "",
    imageUrl: "",
    date: "",
    meta: "",
    tags: [],
    isFeatured: false,
    collaborators: [],
    venue: null,
    doors: null,
    ticketUrl: null,
    gigState: null,
    medium: null,
    dimensions: null,
    edition: null,
    workState: null,
    structured: null,
  };
}

function sectionOf(
  section: SubprofileSectionView["section"],
  items: SubprofileItemView[],
): SubprofileSectionView {
  return {
    section,
    labelKey: `subprofiles:section.${section}`,
    icon: () => null,
    fields: ["title"],
    items,
  };
}

function personaOf(
  overrides: Partial<PublicSubprofileView>,
): PublicSubprofileView {
  return {
    id: "p-rita",
    kind: "filmmaker",
    slug: "rita-sa",
    handle: "rita-sa",
    displayName: "Rita Sá",
    avatarUrl: null,
    tagline: "",
    bio: "",
    coverUrl: null,
    accent: null,
    availability: null,
    ctaLabel: "",
    ctaUrl: "",
    socialLinks: [],
    linkVisibility: "linked",
    visibility: "open",
    status: "published",
    sections: [],
    featured: null,
    affiliations: [],
    endorsementCount: 0,
    viewerEndorsed: false,
    followerCount: 0,
    viewerFollowing: false,
    viewerIsMember: false,
    skinData: null,
    ...overrides,
  };
}

function renderSections(
  persona: PublicSubprofileView,
  mode: PersonaViewMode = "public",
) {
  return render(
    <TestProviders>
      <SubprofileSections
        persona={persona}
        skin="studio"
        mode={mode}
        featuredId={null}
      />
    </TestProviders>,
  );
}

describe("Cinema films on a persona page", () => {
  it("puts a filmmaker's Cinema films above the items they added", async () => {
    answers["p-rita"] = {
      films: [entryOf("salt-water", "Salt Water")],
      filmmakerPagePath: "/cinema/filmmakers/rita-sa",
    };
    const { container } = renderSections(
      personaOf({
        sections: [sectionOf("filmography", [manualItem("Early reel")])],
      }),
    );
    const filmTile = await screen.findByText("Salt Water");
    const manualRow = screen.getByText("Early reel");
    expect(
      filmTile.compareDocumentPosition(manualRow) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      container.querySelectorAll('section[data-section="filmography"]'),
    ).toHaveLength(1);
    expect(
      container.querySelector('section[data-section="cinema-films"]'),
    ).toBeNull();
  });

  it("renders a filmography with no items of its own when it has films", async () => {
    answers["p-rita"] = {
      films: [entryOf("salt-water", "Salt Water")],
      filmmakerPagePath: null,
    };
    const { container } = renderSections(
      personaOf({ sections: [sectionOf("filmography", [])] }),
    );
    await screen.findByText("Salt Water");
    expect(
      container.querySelector('section[data-section="filmography"]'),
    ).not.toBeNull();
  });

  it("adds a Films section after a musician's own sections", async () => {
    answers["p-band"] = {
      films: [entryOf("salt-water", "Salt Water")],
      filmmakerPagePath: null,
    };
    const { container } = renderSections(
      personaOf({
        id: "p-band",
        kind: "musician",
        sections: [sectionOf("discography", [manualItem("First record")])],
      }),
    );
    await screen.findByText("Salt Water");
    const sections = container.querySelectorAll("section[data-section]");
    expect(sections[sections.length - 1]).toHaveAttribute(
      "data-section",
      "cinema-films",
    );
  });

  it("leaves the Films section out when there are no films", async () => {
    const { container } = renderSections(
      personaOf({
        id: "p-band",
        kind: "musician",
        sections: [sectionOf("discography", [manualItem("First record")])],
      }),
    );
    await screen.findByText("First record");
    expect(
      container.querySelector('section[data-section="cinema-films"]'),
    ).toBeNull();
  });

  it("shows no Cinema film to a viewer without a grant", async () => {
    hasAccess = false;
    answers["p-rita"] = {
      films: [entryOf("salt-water", "Salt Water")],
      filmmakerPagePath: null,
    };
    renderSections(
      personaOf({
        sections: [sectionOf("filmography", [manualItem("Early reel")])],
      }),
    );
    await screen.findByText("Early reel");
    await new Promise((resolve) => setTimeout(resolve, 30));
    expect(screen.queryByText("Salt Water")).not.toBeInTheDocument();
  });

  it("links each film to its Cinema page", async () => {
    answers["p-rita"] = {
      films: [entryOf("salt-water", "Salt Water")],
      filmmakerPagePath: null,
    };
    renderSections(personaOf({ sections: [] }));
    const link = await screen.findByRole("link", { name: /salt water/i });
    expect(link).toHaveAttribute("href", "/cinema/films/salt-water");
    expect(link).toHaveAttribute("href", cinemaFilmPath("salt-water"));
  });

  it("shows the films without links in the editor preview", async () => {
    answers["p-rita"] = {
      films: [entryOf("salt-water", "Salt Water")],
      filmmakerPagePath: null,
    };
    renderSections(personaOf({ sections: [] }), "preview");
    await screen.findByText("Salt Water");
    expect(
      screen.queryByRole("link", { name: /salt water/i }),
    ).not.toBeInTheDocument();
  });
});

describe("PersonaCinemaPageLink", () => {
  it("shows the Cinema page link only when the filmmaker page answers", async () => {
    answers["p-rita"] = {
      films: [],
      filmmakerPagePath: "/cinema/filmmakers/rita-sa",
    };
    const { container } = render(
      <TestProviders>
        <PersonaCinemaPageLink persona={{ id: "p-rita" }} />
        <PersonaCinemaPageLink persona={{ id: "p-other" }} />
      </TestProviders>,
    );
    const link = await screen.findByRole("link");
    expect(link).toHaveAttribute("href", "/cinema/filmmakers/rita-sa");
    await waitFor(() =>
      expect(container.querySelectorAll("a")).toHaveLength(1),
    );
  });

  it("shows nothing to a viewer without a grant", async () => {
    hasAccess = false;
    answers["p-rita"] = {
      films: [],
      filmmakerPagePath: "/cinema/filmmakers/rita-sa",
    };
    const { container } = render(
      <TestProviders>
        <PersonaCinemaPageLink persona={{ id: "p-rita" }} />
      </TestProviders>,
    );
    await new Promise((resolve) => setTimeout(resolve, 30));
    expect(container.querySelector("a")).toBeNull();
  });
});

describe("CinemaSectionPanel", () => {
  it("shows the credits panel to an owner with a grant", async () => {
    render(
      <TestProviders>
        <CinemaSectionPanel />
      </TestProviders>,
    );
    const link = await screen.findByRole("link");
    expect(link).toHaveAttribute("href", "/cinema/credits");
  });

  it("shows nothing without a grant", async () => {
    hasAccess = false;
    render(
      <TestProviders>
        <CinemaSectionPanel />
      </TestProviders>,
    );
    await new Promise((resolve) => setTimeout(resolve, 30));
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
