import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { routes } from "../../../app/routeMap";
import type { TeamRole } from "../../../features/admin/adminRole";
import { TestProviders } from "../../../test/TestProviders";
import { AdminBreadcrumb } from "./AdminBreadcrumb";

interface ViewerMocks {
  role: TeamRole;
  grantedStaffRoles: string[];
}

const mocks: ViewerMocks = vi.hoisted(() => ({
  role: "admin",
  grantedStaffRoles: [],
}));

vi.mock(
  "../../../features/admin/staffCapabilities/useStaffCapabilities",
  () => ({
    useStaffCapabilities: () => ({ role: mocks.role }),
  }),
);
vi.mock("../../../features/auth/api/useMyStaffRoles", () => ({
  useMyStaffRoles: () => mocks.grantedStaffRoles,
}));
vi.mock("./useAdminNavFeatures", () => ({
  useAdminNavFeatures: () => [],
}));

afterEach(() => {
  mocks.role = "admin";
  mocks.grantedStaffRoles = [];
});

function renderBreadcrumb(path: string) {
  return render(
    <TestProviders initialEntries={[path]}>
      <AdminBreadcrumb title={path} breadcrumb={[]} />
    </TestProviders>,
  );
}

describe("AdminBreadcrumb root crumb", () => {
  // The admin namespace is lazy: its labels render once it has loaded.
  it("links to the admin home for an admin", async () => {
    mocks.role = "admin";
    renderBreadcrumb(routes.adminJoinRequests);
    expect(await screen.findByRole("link", { name: "Admin" })).toHaveAttribute(
      "href",
      routes.admin,
    );
  });

  it("does not link to the admin home for a moderator, whom the route gate bounces from it", async () => {
    mocks.role = "moderator";
    renderBreadcrumb(routes.adminJoinRequests);
    const rootLink = await screen.findByRole("link", { name: "Admin" });
    expect(rootLink).not.toHaveAttribute("href", routes.admin);
    expect(rootLink.getAttribute("href")).toMatch(/^\/admin\/.+/);
  });
});
