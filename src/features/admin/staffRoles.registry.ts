import {
  STAFF_ROLE_IDS as EMITTED_STAFF_ROLE_IDS,
  isStaffRoleId as isEmittedStaffRoleId,
  type StaffRoleId,
} from "../../shared/contracts/generated/users/staff-roles.registry";

/**
 * The staff role ids come from the backend emit
 * (`shared/contracts/generated/users/staff-roles.registry.ts`, written by the
 * backend's `contracts:emit` from `users/staff-roles.registry.ts`). They travel
 * on `/auth/me` and on the grant and revoke calls, so this file never lists
 * them by hand. It holds only the copy keys the admin "Roles & access" toggle
 * list shows for each role.
 *
 * `STAFF_ROLE_COPY_KEYS` is a complete `Record<StaffRoleId, ...>`: a role added
 * on the backend and emitted here fails the build until it has a label and a
 * description. The toggle list follows the emitted order.
 *
 * The domain grants (directory, resources, editorial, communities,
 * partnerships, product manager, cultural producer, music manager and
 * producer, VJ operator) open exactly the admin sections listed against them
 * in `shared/components/layout/adminNav.data.ts`; nothing else in the console
 * moves with them. `vj_operator` opens VJ alone: the library, the projector
 * screen and the phone remote.
 */
export type { StaffRoleId };

export interface StaffRoleMeta {
  id: StaffRoleId;
  labelKey: string;
  descriptionKey: string;
}

const STAFF_ROLE_COPY_KEYS: Record<
  StaffRoleId,
  { labelKey: string; descriptionKey: string }
> = {
  magazine_editor: {
    labelKey: "admin:staffRoles.magazineEditor.label",
    descriptionKey: "admin:staffRoles.magazineEditor.desc",
  },
  magazine_writer: {
    labelKey: "admin:staffRoles.magazineWriter.label",
    descriptionKey: "admin:staffRoles.magazineWriter.desc",
  },
  housing_moderator: {
    labelKey: "admin:staffRoles.housingModerator.label",
    descriptionKey: "admin:staffRoles.housingModerator.desc",
  },
  directory_moderator: {
    labelKey: "admin:staffRoles.directoryModerator.label",
    descriptionKey: "admin:staffRoles.directoryModerator.desc",
  },
  resource_curator: {
    labelKey: "admin:staffRoles.resourceCurator.label",
    descriptionKey: "admin:staffRoles.resourceCurator.desc",
  },
  editorial: {
    labelKey: "admin:staffRoles.editorial.label",
    descriptionKey: "admin:staffRoles.editorial.desc",
  },
  communities: {
    labelKey: "admin:staffRoles.communities.label",
    descriptionKey: "admin:staffRoles.communities.desc",
  },
  partnerships: {
    labelKey: "admin:staffRoles.partnerships.label",
    descriptionKey: "admin:staffRoles.partnerships.desc",
  },
  product_manager: {
    labelKey: "admin:staffRoles.productManager.label",
    descriptionKey: "admin:staffRoles.productManager.desc",
  },
  cultural_producer: {
    labelKey: "admin:staffRoles.culturalProducer.label",
    descriptionKey: "admin:staffRoles.culturalProducer.desc",
  },
  music_manager_producer: {
    labelKey: "admin:staffRoles.musicManagerProducer.label",
    descriptionKey: "admin:staffRoles.musicManagerProducer.desc",
  },
  vj_operator: {
    labelKey: "admin:staffRoles.vjOperator.label",
    descriptionKey: "admin:staffRoles.vjOperator.desc",
  },
};

/** Every staff role id, in the backend's registry order. */
export const STAFF_ROLE_IDS: StaffRoleId[] = [...EMITTED_STAFF_ROLE_IDS];

/** The admin toggle list: one row per emitted role, in registry order. */
export const STAFF_ROLES: StaffRoleMeta[] = STAFF_ROLE_IDS.map((id) => ({
  id,
  ...STAFF_ROLE_COPY_KEYS[id],
}));

export function isStaffRoleId(value: string): value is StaffRoleId {
  return isEmittedStaffRoleId(value);
}
