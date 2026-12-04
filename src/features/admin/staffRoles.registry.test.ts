import { describe, expect, it } from "vitest";
import { STAFF_ROLE_IDS as EMITTED_STAFF_ROLE_IDS } from "../../shared/contracts/generated/users/staff-roles.registry";
import { STAFF_ROLES, STAFF_ROLE_IDS } from "./staffRoles.registry";

/**
 * A pin: these cases pass before the fix too. The typed `Record` in the
 * registry is the guard that fails the build when an emitted role has no
 * entry, and these cases keep the copy keys and the order in agreement with the
 * emit from now on.
 */
describe("staff roles registry copy", () => {
  it("gives every emitted staff role a label key and a description key", () => {
    for (const staffRoleId of EMITTED_STAFF_ROLE_IDS) {
      const staffRole = STAFF_ROLES.find((entry) => entry.id === staffRoleId);
      expect(staffRole?.labelKey, `${staffRoleId} labelKey`).toBeTruthy();
      expect(
        staffRole?.descriptionKey,
        `${staffRoleId} descriptionKey`,
      ).toBeTruthy();
    }
  });

  it("lists exactly the emitted ids, in the emitted order", () => {
    expect(STAFF_ROLES.map((entry) => entry.id)).toEqual(
      EMITTED_STAFF_ROLE_IDS,
    );
    expect(STAFF_ROLE_IDS).toEqual(EMITTED_STAFF_ROLE_IDS);
  });
});
