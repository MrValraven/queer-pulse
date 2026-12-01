import type { PhotoFraming } from "../../../shared/contracts/contracts";

/** A demo member's homepage-only overrides, written by the `/admin/landing`
 *  demo registry and read by the demo homepage (`Discovery`) and the public
 *  demo feed. `null` fields fall back to the member's own profile values. */
export interface DemoMemberOverride {
  subtitle: string | null;
  photoUrl: string | null;
  photoFraming: PhotoFraming | null;
}

/** Module-scoped on purpose: it lives exactly as long as the admin demo
 *  registry (`adminLanding.data.ts`), so a page reload clears both together. */
const demoMemberOverrides = new Map<string, DemoMemberOverride>();

/** The overrides saved for the member with `slug`, or null when none. */
export function readDemoMemberOverride(
  slug: string,
): DemoMemberOverride | null {
  return demoMemberOverrides.get(slug) ?? null;
}

/** Store `slug`'s overrides; an override with every field null is dropped. */
export function writeDemoMemberOverride(
  slug: string,
  override: DemoMemberOverride,
): void {
  const hasAnyOverride =
    override.subtitle !== null ||
    override.photoUrl !== null ||
    override.photoFraming !== null;
  if (hasAnyOverride) {
    demoMemberOverrides.set(slug, override);
  } else {
    demoMemberOverrides.delete(slug);
  }
}

/** Forget every demo override (tests, and the demo registry reset). */
export function resetDemoMemberOverrides(): void {
  demoMemberOverrides.clear();
}
