import { Link } from "react-router-dom";
import { Reveal } from "../../../shared/components/ui";
import type { LandingChangemakerFeatureDTO } from "../../admin/api/landingFeatures.api";
import { EditableTags } from "../landingEdit/EditableTags";
import { EditableText } from "../landingEdit/EditableText";
import { useLandingEdit } from "../landingEdit/landingEditContext";
import { useLandingSlotProps } from "../landingEdit/useLandingSlotProps";
import styles from "./LiveSections.module.css";

/**
 * The auto-fit grid of changemaker cards on the plum panel: each a cause
 * eyebrow, name, blurb and tag chips linking to the changemaker's page. Shared
 * by `LiveChangeMakers` (the public homepage) and `AdminLandingPreview` (the
 * `/admin/landing` preview) so both render the identical card family from the
 * same DTO. Must sit on a plum background: the cards use cream-on-plum styling.
 *
 * Inside the landing editor the card is a `div` with the same class, so the
 * editors never sit inside a link and a click selects the card instead of
 * navigating.
 */
export function ChangemakerGrid({
  items,
}: {
  items: LandingChangemakerFeatureDTO[];
}) {
  return (
    <div className={styles.grid}>
      {items.map((person, index) => (
        <ChangemakerCard key={person.id} person={person} index={index} />
      ))}
    </div>
  );
}

function ChangemakerCard({
  person,
  index,
}: {
  person: LandingChangemakerFeatureDTO;
  index: number;
}) {
  const edit = useLandingEdit();
  const isEditing = edit !== null;
  const slotProps = useLandingSlotProps(person.id);
  return (
    <Reveal
      delay={index * 70}
      as={isEditing ? "div" : Link}
      {...(isEditing ? {} : { to: `/changemaker/${person.slug}` })}
      className={styles.changemakerCard}
      {...slotProps}
    >
      <div className={styles.changemakerCause}>
        <EditableText featureId={person.id} field="cause">
          {person.cause}
        </EditableText>
      </div>
      <div className={styles.changemakerName}>{person.name}</div>
      <p className={styles.changemakerBlurb}>
        <EditableText featureId={person.id} field="blurb">
          {person.blurb}
        </EditableText>
      </p>
      {(person.tags.length > 0 || isEditing) && (
        <EditableTags featureId={person.id}>
          <div className={styles.changemakerTags}>
            {person.tags.map((tag) => (
              <span key={tag} className={styles.changemakerTag}>
                {tag}
              </span>
            ))}
          </div>
        </EditableTags>
      )}
    </Reveal>
  );
}
