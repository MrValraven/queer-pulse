import { createStaffWorkspaceContext } from "../../staffWorkspace/createStaffWorkspaceSeam";
import type { CinemaAdminSource } from "./cinemaAdminSource";

/**
 * Where a provider injects a Cinema console adapter. Shared by the full
 * console seam (`useCinemaAdminWorkspace`) and the narrow one screens outside
 * the console use (`useCinemaAdminPartsWorkspace`), so an injected adapter
 * answers both. It imports no adapter.
 */
export const cinemaAdminWorkspaceContext =
  createStaffWorkspaceContext<CinemaAdminSource>();
