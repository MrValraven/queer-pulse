import { useState } from "react";
import { ReferenceDigestModal } from "../../../shared/components/ui";
import { useAuth } from "../../../app/providers/authContext";
import { MANIFESTO_SECTION_ID } from "./Manifesto.data";
import { ManifestoStatement } from "./ManifestoStatement";
import {
  MANIFESTO_DIGESTS,
  type ManifestoDigestId,
} from "./manifestoDigests.data";
import styles from "./Manifesto.module.css";

export function Manifesto() {
  const { loggedIn } = useAuth();
  // "Where we stand" and "How we keep QueerPulse safe" open a digest of their page in
  // place, so a visitor reading the landing page keeps their spot; the dialog's
  // footer button is the way out to the full page.
  const [openDigestId, setOpenDigestId] = useState<ManifestoDigestId | null>(
    null,
  );

  return (
    <section className={styles.manifesto} id={MANIFESTO_SECTION_ID}>
      <ManifestoStatement onOpenDigest={setOpenDigestId} />
      {openDigestId && (
        <ReferenceDigestModal
          topic={MANIFESTO_DIGESTS[openDigestId]}
          onClose={() => setOpenDigestId(null)}
          isCtaHidden={!loggedIn}
        />
      )}
    </section>
  );
}
