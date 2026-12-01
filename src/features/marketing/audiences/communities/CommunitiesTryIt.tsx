import { useMemo, useState } from "react";
import { Translation } from "../../../../shared/i18n/Translation";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { CheckinMeter } from "../../../gatherings/checkin/CheckinMeter";
import { EventPosterCard } from "../../../gatherings/hub/EventPosterCard";
import { AudienceSection } from "../shared/AudienceSection";
import type { TryItOption } from "../shared/audiences.data";
import { SampleLineupPanel } from "../shared/SampleLineupPanel";
import { ShowcaseFrame } from "../shared/ShowcaseFrame";
import { TryItSwitch } from "../shared/TryItSwitch";
import {
  EVENT_LIFECYCLE_STATES,
  LIFECYCLE_ICONS,
  type EventLifecycleState,
} from "./communitiesLanding.data";
import {
  buildSampleAlbum,
  buildSampleCheckin,
  buildSampleEvent,
  buildSampleLineup,
} from "./communitiesSample.data";
import {
  SampleDoorList,
  SampleEventHosts,
} from "./CommunitiesEventStepVisuals";
import { SamplePhotoAlbum } from "./SamplePhotoAlbum";
import { useSampleToday } from "./useSampleToday";
import styles from "./CommunitiesTryIt.module.css";

/**
 * The right-hand column of the stage: the real components one moment of the
 * event's life shows beside its poster.
 */
function LifecycleMoment({
  state,
  today,
}: {
  state: EventLifecycleState;
  today: Date;
}) {
  const { t } = useTranslation();
  const lineup = useMemo(() => buildSampleLineup(), []);
  const checkin = useMemo(() => buildSampleCheckin(today), [today]);
  const album = useMemo(() => buildSampleAlbum(), []);

  if (state === "announce") return <SampleEventHosts />;
  if (state === "lineup") {
    return (
      <div className={styles.lineup}>
        <SampleLineupPanel
          title={t("forCommunities:lineup.title")}
          entries={lineup}
        />
      </div>
    );
  }
  if (state === "doors") {
    return (
      <div className={styles.door}>
        <CheckinMeter {...checkin} />
        <SampleDoorList today={today} />
      </div>
    );
  }
  return <SamplePhotoAlbum photos={album} />;
}

/**
 * "Try it": step the event through its life, from the poster going up to
 * the album after. The switch sits outside the browser frame; inside it the
 * poster holds the left column in every moment and the right column shows
 * the real components for the chosen one. A line on what happens there sits
 * under the frame.
 */
export function CommunitiesTryIt() {
  const { t } = useTranslation();
  const today = useSampleToday();
  const [activeState, setActiveState] = useState<EventLifecycleState>(
    EVENT_LIFECYCLE_STATES[0]!,
  );
  const event = useMemo(() => buildSampleEvent(t, today), [t, today]);
  const options: TryItOption<EventLifecycleState>[] =
    EVENT_LIFECYCLE_STATES.map((state) => ({
      id: state,
      label: t(`forCommunities:tryIt.state.${state}`),
      Icon: LIFECYCLE_ICONS[state],
    }));
  const ActiveIcon = LIFECYCLE_ICONS[activeState];

  return (
    <AudienceSection
      sectionId="try-it"
      eyebrow={t("audiences:tryIt.eyebrow")}
      title={
        <Translation
          i18nKey="forCommunities:tryIt.title"
          components={{ em: <em /> }}
        />
      }
      lede={t("forCommunities:tryIt.lede")}
      tone="paper"
      className={styles.section}
    >
      <TryItSwitch<EventLifecycleState>
        label={t("forCommunities:tryIt.switchLabel")}
        options={options}
        activeId={activeState}
        onChange={setActiveState}
        className={styles.switch}
      >
        <div className={styles.layout}>
          <ShowcaseFrame
            label={t(`forCommunities:tryIt.frame.${activeState}`)}
            device="browser"
          >
            <div className={styles.stage}>
              <div className={styles.poster}>
                <EventPosterCard
                  event={event}
                  variant="featured"
                  now={today}
                  showCommunityMenu={false}
                />
              </div>
              <div className={styles.moment}>
                <LifecycleMoment state={activeState} today={today} />
              </div>
            </div>
          </ShowcaseFrame>
          <div className={styles.caption}>
            <p className={styles.captionEyebrow}>
              <ActiveIcon aria-hidden />
              {t(`forCommunities:tryIt.state.${activeState}`)}
            </p>
            <p className={styles.captionText}>
              {t(`forCommunities:tryIt.caption.${activeState}`)}
            </p>
          </div>
        </div>
      </TryItSwitch>
    </AudienceSection>
  );
}
