import { createStaffWorkspaceSeam } from "../../staffWorkspace/createStaffWorkspaceSeam";
import { leadKeysFor, type LeadKeys } from "./leadKeys";
import type { LeadSource } from "./leadSource";
import { createDemoLeadSource } from "./leadSource.demo";
import { createHttpLeadSource } from "./leadSource.http";

const leadWorkspaceSeam = createStaffWorkspaceSeam<LeadSource, LeadKeys>({
  createHttpSource: createHttpLeadSource,
  createDemoSource: createDemoLeadSource,
  keysFor: leadKeysFor,
});

/** Injects one leads adapter for everything below it. Tests use it to hand
 *  the leads hooks a stub typed against `LeadSource`. */
export const LeadWorkspaceProvider = leadWorkspaceSeam.StaffWorkspaceProvider;

/** The leads workspace seam: the one place the leads hooks learn which
 *  adapter answers, its query keys and the stale time of a store read. */
export const useLeadWorkspace = leadWorkspaceSeam.useStaffWorkspace;
