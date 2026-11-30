import { useId } from "react";
import {
  Collapse,
  SegmentedControl,
  Select,
} from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { communityOptionLabel } from "../../communities/communityKind";
import { AudienceScopeField } from "../AudienceScopeField";
import { useEventHostScope } from "../eventHostScope";
import { Field, FieldRow, SwitchRow } from "../CreateGatheringFields";
import { LANGS } from "../createGathering.data";
import { EXTERNAL_RSVP_LINK_ANCHOR } from "../externalRsvpLink";
import { ExternalRsvpLinkField } from "../fields/ExternalRsvpLinkField";
import {
  optionValueToRsvpCutoff,
  rsvpCutoffToOptionValue,
} from "../gatheringExtras";
import type { GatheringForm } from "../useGatheringForm";
import { useHostableCommunities } from "../useHostableCommunities";
import { CapacityStepperField } from "./CapacityStepperField";
import { CohostPickerField } from "./CohostPickerField";
import { CostKindField } from "./CostKindField";
import { GuestCommunitiesWizardField } from "./GuestCommunitiesWizardField";
import { RunByField } from "./RunByField";
import { RSVP_CUTOFF_OPTIONS } from "./whoChapter.data";
import styles from "./WhoChapter.module.css";

/**
 * Chapter 3, "Who is it for?": capacity (or the link where guests RSVP on
 * another site), language, cost, co-hosts, the business that runs it, the
 * waitlist, attendee-count and Go together switches, when RSVPs close, the
 * community it is posted to, the guest communities and who can see it. Nothing here is required.
 *
 * An event QueerPulse hosts has no community, business, guest communities or
 * wizard co-hosts, and gets Go together by default, so those fields are left
 * out for the whole visit.
 */
export function WhoChapter({ form }: { form: GatheringForm }) {
  const { t } = useTranslation();
  const { isHouseEvent } = useEventHostScope();
  const fieldId = useId();
  const languageLabelId = `${fieldId}-language`;
  const rsvpCutoffId = `${fieldId}-rsvp-cutoff`;
  const communityId = `${fieldId}-community`;
  // Only the communities this host runs or moderates: hosting with one puts
  // its name on the event page.
  const { options: myCommunityOptions } = useHostableCommunities();
  const languageLabel = t("gatherings:create.step3.langLabel");

  return (
    <>
      {/* Guests RSVP on another site: no capacity here, so the stepper
          folds away while the switch is on. The link field stays first so
          turning the switch on does not move it under the host's finger. */}
      <ExternalRsvpLinkField
        isOn={form.isExternalRsvp}
        onToggle={form.setIsExternalRsvp}
        value={form.externalRsvpUrl}
        onChange={form.setExternalRsvpUrl}
        fieldId={EXTERNAL_RSVP_LINK_ANCHOR}
      />
      <Collapse isOpen={!form.isExternalRsvp}>
        <CapacityStepperField form={form} />
      </Collapse>
      <Field label={languageLabel} labelId={languageLabelId}>
        <SegmentedControl
          className={styles.segment}
          label={languageLabel}
          options={LANGS.map((language) => ({
            value: language.value,
            label: t(language.labelKey),
          }))}
          value={form.lang}
          onChange={form.setLang}
        />
      </Field>
      <CostKindField form={form} />
      {!isHouseEvent && <CohostPickerField form={form} />}
      {!isHouseEvent && <RunByField form={form} />}
      <Collapse isOpen={!form.isExternalRsvp}>
        <SwitchRow
          variant="compact"
          title={t("gatherings:create.v2.who.waitlistTitle")}
          description={t("gatherings:create.v2.who.waitlistDescription")}
          isChecked={form.allowWaitlist}
          onChange={form.setAllowWaitlist}
        />
      </Collapse>
      {/* Whether the page says how many people are coming. Defaults off for
          care and support formats: a support circle whose page reads "3 going"
          tells any reader how few people are there. */}
      <SwitchRow
        variant="compact"
        title={t("gatherings:create.step3.attendeeCountLabel")}
        description={t("gatherings:create.step3.attendeeCountHint")}
        isChecked={form.showAttendeeCount}
        onChange={form.setShowAttendeeCount}
      />
      {/* Switched on right after publish; the cutoff, questions and meeting
          point live on the manage page. */}
      {!isHouseEvent && (
        <SwitchRow
          variant="compact"
          title={t("goTogether:host.create.title")}
          description={t("goTogether:host.create.description")}
          isChecked={form.goTogetherEnabled}
          onChange={form.setGoTogetherEnabled}
        />
      )}
      <FieldRow>
        <Field
          label={t("gatherings:create.v2.who.rsvpCutoffLabel")}
          htmlFor={rsvpCutoffId}
        >
          <Select
            id={rsvpCutoffId}
            options={RSVP_CUTOFF_OPTIONS.map((option) => ({
              value: option.value,
              label: t(option.labelKey),
            }))}
            value={rsvpCutoffToOptionValue(form.rsvpCutoff)}
            onChange={(value) => {
              const cutoff = optionValueToRsvpCutoff(value);
              if (cutoff !== undefined) form.setRsvpCutoff(cutoff);
            }}
          />
        </Field>
        {!isHouseEvent && myCommunityOptions.length > 0 && (
          <Field
            label={t("gatherings:create.v2.who.communityLabel")}
            htmlFor={communityId}
            isOptional
            hint={t("gatherings:create.step3.communityHint")}
          >
            {/* Which community this is hosted with, independent of who can
                see it: a public party can still be Bimosaic's. The hint says
                so, because the two read alike. */}
            <Select
              id={communityId}
              aria-describedby={`${communityId}-hint`}
              options={[
                {
                  value: "",
                  label: t("gatherings:create.step3.communityNone"),
                },
                ...myCommunityOptions.map((community) => ({
                  value: community.slug,
                  label: communityOptionLabel(
                    community.name,
                    community.kind,
                    t,
                  ),
                })),
              ]}
              value={form.communitySlug}
              onChange={(value) => form.setCommunitySlug(value ?? "")}
            />
          </Field>
        )}
      </FieldRow>
      {/* Under the community picker, for the hosts who see that picker: a
          guest needs a lead to join. */}
      {!isHouseEvent && (
        <Collapse isOpen={myCommunityOptions.length > 0}>
          <GuestCommunitiesWizardField form={form} />
        </Collapse>
      )}
      <AudienceScopeField
        fieldId={`${fieldId}-audience`}
        value={form.audienceScope}
        onChange={form.setAudienceScope}
        communityAvailable={form.communitySlug !== ""}
        hintPlacement="below"
        className={styles.visibility}
        labelClassName={styles.scopeLabel}
        hintClassName={styles.scopeHint}
        groupClassName={styles.scopeGroup}
        optionClassName={styles.scopeOption}
        checkedClassName={styles.scopeOptionChecked}
        iconClassName={styles.scopeIcon}
      />
    </>
  );
}
