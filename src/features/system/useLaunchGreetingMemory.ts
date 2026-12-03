import { useEffect } from "react";
import { useAuth } from "../../app/providers/authContext";
import { clearLaunchMemory, writeLaunchMemory } from "./appLaunch.utils";
import type { LaunchPreview } from "./appLaunchPreview";

/**
 * Keeps the launch splash's first-name memory in step with the session. Runs
 * from `AppLaunch` itself, so the memory is written on every installed launch,
 * including a sign-in return where the splash steps aside for the
 * constellation loader and never mounts.
 */
export function useLaunchGreetingMemory({
  isInstalled,
  preview,
}: {
  isInstalled: boolean;
  preview: LaunchPreview | null;
}) {
  const { checking, loggedIn, user } = useAuth();

  // Leave the next cold launch something to greet by name, or stop greeting a
  // phone that has been signed out. Only ever a first name, only on this device.
  useEffect(() => {
    // A preview must not write anything: it would leave the sandbox's idea of
    // "Tiago" behind for the next real launch to greet.
    if (!isInstalled || preview || checking) return;
    if (loggedIn && user?.profile.firstName) {
      writeLaunchMemory({ firstName: user.profile.firstName });
      return;
    }
    if (!loggedIn) clearLaunchMemory();
  }, [isInstalled, preview, checking, loggedIn, user?.profile.firstName]);
}
