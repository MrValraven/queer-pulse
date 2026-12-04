import {
  cinemaAdminKeysFor,
  type CinemaAdminKeys,
} from "../../api/cinemaAdmin.keys";
import { createStaffWorkspaceSeam } from "../../staffWorkspace/createStaffWorkspaceSeam";
import type { CinemaAdminSource } from "./cinemaAdminSource";
import { createDemoCinemaAdminSource } from "./cinemaAdminSource.demo";
import { createHttpCinemaAdminSource } from "./cinemaAdminSource.http";
import { cinemaAdminWorkspaceContext } from "./cinemaAdminWorkspaceContext";

const cinemaAdminSeam = createStaffWorkspaceSeam<
  CinemaAdminSource,
  CinemaAdminKeys
>({
  createHttpSource: createHttpCinemaAdminSource,
  createDemoSource: createDemoCinemaAdminSource,
  keysFor: cinemaAdminKeysFor,
  context: cinemaAdminWorkspaceContext,
});

/** Injects one Cinema console adapter for everything below it (tests). It
 *  also reaches the narrow seam (`useCinemaAdminPartsWorkspace`). */
export const CinemaAdminWorkspaceProvider =
  cinemaAdminSeam.StaffWorkspaceProvider;

/** The Cinema staff console's seam: `{ source, keys, storeStaleTimeMs }`. */
export const useCinemaAdminWorkspace = cinemaAdminSeam.useStaffWorkspace;
