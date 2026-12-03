import { Link } from "react-router-dom";
import { resolveAvatarSrc } from "../../shared/lib/avatarUrl";
import { leadingInitials } from "../../shared/lib/initials";
import { useFallbackImage } from "../../shared/lib/publicFileUrl";
import { RollingNumber } from "../../shared/components/ui/RollingNumber";
import { useFormat } from "../../shared/i18n/format";
import { Translation } from "../../shared/i18n/Translation";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import type { Person, Tint } from "./communityDetails";
import { photoOf } from "./communityPeople";
import styles from "./CommunityDetailPage.module.css";

const HERO_AV: Record<Tint, { background: string; color: string }> = {
  coral: {
    background: "rgba(var(--accent-rgb),.22)",
    color: "var(--accent-soft)",
  },
  jade: { background: "rgba(var(--jade-rgb),.22)", color: "var(--jade-soft)" },
  plum: {
    background: "rgba(var(--cream-rgb), 0.18)",
    color: "rgba(var(--cream-rgb), 0.8)",
  },
};

/** The community's own mark beside the hero title, or the generated initial
 *  the founding wizard's card preview shows when there is no mark, when the
 *  viewer may not load it, or when it fails to load. */
export function CommunityHeroMark({
  name,
  avatarImageUrl,
}: {
  name: string;
  avatarImageUrl: string | null | undefined;
}) {
  const { imageSrc, handleImageError } = useFallbackImage(avatarImageUrl);
  return imageSrc ? (
    <img
      className={styles.heroMarkImg}
      src={imageSrc}
      alt=""
      referrerPolicy="no-referrer"
      onError={handleImageError}
    />
  ) : (
    leadingInitials(name, { fallback: "•", shouldSkipConnectors: true })
  );
}

/** One face in the hero strip: the member's photo, or their initials on the
 *  tint when there is no photo, the viewer may not load it, or it fails. */
function HeroFace({
  member,
  photo,
}: {
  member: Person;
  photo: string | undefined;
}) {
  const { imageSrc, handleImageError } = useFallbackImage(photo);
  return (
    <span className={styles.sav} style={HERO_AV[member.tint]}>
      {imageSrc ? (
        <img
          src={resolveAvatarSrc(imageSrc)}
          // The name is already shown as visible text in the adjacent
          // .heroAvTip label (and names the wrapping link), so the image is
          // decorative: alt="" avoids axe image-redundant-alt.
          alt=""
          referrerPolicy="no-referrer"
          onError={handleImageError}
        />
      ) : (
        member.initials
      )}
    </span>
  );
}

/** The overlapping face strip + "and N more" note in the community hero. */
export function CommunityHeroAvatars({
  avatars,
  memberNum,
  hasCount,
}: {
  avatars: Person[];
  memberNum: number;
  hasCount: boolean;
}) {
  const fmt = useFormat();
  const { demoMode } = useDemoMode();
  // An inactive member's stand-in has no face or name to show, so it stays
  // out of the strip and counts toward "and N more".
  const faces = avatars.filter((member) => !member.isInactiveMember);
  const moreCount = memberNum - faces.length;
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      <div className={styles.avStrip}>
        {faces.map((m, i) => {
          const inner = (
            <>
              <span className={styles.heroAvTip}>{m.name}</span>
              <HeroFace member={m} photo={photoOf(m, demoMode)} />
            </>
          );
          return m.slug ? (
            <Link
              key={i}
              to={`/members/${m.slug}`}
              className={styles.heroAv}
              style={{ zIndex: faces.length - i }}
            >
              {inner}
            </Link>
          ) : (
            <span
              key={i}
              className={styles.heroAv}
              style={{ zIndex: faces.length - i }}
            >
              {inner}
            </span>
          );
        })}
      </div>
      {hasCount && moreCount > 0 && (
        <span className={styles.stripNote}>
          <Translation
            i18nKey="communities:detail.hero.andMore"
            values={{ count: moreCount }}
            slots={{
              count: (
                <RollingNumber
                  value={fmt.number(moreCount)}
                  numericValue={moreCount}
                />
              ),
            }}
          />
        </span>
      )}
    </div>
  );
}
