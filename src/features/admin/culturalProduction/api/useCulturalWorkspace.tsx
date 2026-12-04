import { createStaffWorkspaceSeam } from "../../staffWorkspace/createStaffWorkspaceSeam";
import { culturalKeysFor, type CulturalKeys } from "./culturalProductionKeys";
import type { CulturalSource } from "./culturalSource";
import { createDemoCulturalSource } from "./culturalSource.demo";
import { createHttpCulturalSource } from "./culturalSource.http";

const culturalWorkspaceSeam = createStaffWorkspaceSeam<
  CulturalSource,
  CulturalKeys
>({
  createHttpSource: createHttpCulturalSource,
  createDemoSource: createDemoCulturalSource,
  keysFor: culturalKeysFor,
});

/** Injects one Cultural Production adapter for everything below it. Tests
 *  use it to hand the Cultural Production hooks a stub typed against
 *  `CulturalSource`. */
export const CulturalWorkspaceProvider =
  culturalWorkspaceSeam.StaffWorkspaceProvider;

/** The Cultural Production workspace seam: the one place its hooks learn
 *  which adapter answers, its query keys and the stale time of a store
 *  read. */
export const useCulturalWorkspace = culturalWorkspaceSeam.useStaffWorkspace;
