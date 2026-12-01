import type { ReactNode } from "react";
import { AudienceCta } from "./AudienceCta";
import { AudienceSection } from "./AudienceSection";
import type { AudienceId, AudienceMemberAction } from "./audiences.data";
import styles from "./AudienceClosing.module.css";

/** The page's last band: a headline, an optional line and the hero's CTA. An
 *  optional footnote (an illustration credit, say) closes the band in small
 *  muted type. */
export function AudienceClosing({
  audience,
  title,
  body,
  memberActions,
  footnote,
}: {
  audience: AudienceId;
  title: ReactNode;
  body?: ReactNode;
  memberActions: readonly AudienceMemberAction[];
  footnote?: ReactNode;
}) {
  return (
    <AudienceSection
      sectionId="closing"
      title={title}
      lede={body}
      tone="plum"
      isCentered
      className={styles.closing}
    >
      <AudienceCta
        audience={audience}
        placement="closing"
        memberActions={memberActions}
      />
      {footnote && <p className={styles.footnote}>{footnote}</p>}
    </AudienceSection>
  );
}
