import {
  FiBook,
  FiCalendar,
  FiGrid,
  FiMessageSquare,
  FiUsers,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { useFallbackImage } from "../../../shared/lib/publicFileUrl";
import { FACE_TINT } from "./communityClasses";
import type { CommunitySpotlightFace } from "./communitySpotlightView";
import spot from "./Communities.module.css";
import styles from "./FeaturedCommunityCard.module.css";

// Backend `features` slugs → a "what you get" chip. Feature names stay in
// English as product feature names (same convention as the demo `RoomChips`);
// only surrounding chrome is translated. An unknown slug is skipped.
const FEATURE_META: Record<string, { icon: IconType; label: string }> = {
  discussion: { icon: FiMessageSquare, label: "Discussions" },
  events: { icon: FiCalendar, label: "Events" },
  rooms: { icon: FiGrid, label: "Rooms" },
  roster: { icon: FiUsers, label: "Member list" },
  library: { icon: FiBook, label: "Resources" },
};

/** A face's photo, or its initials when the viewer may not load it or it fails. */
export function Face({ face }: { face: CommunitySpotlightFace }) {
  const { imageSrc, handleImageError } = useFallbackImage(face.avatarUrl);
  return (
    <span
      className={[spot.face, FACE_TINT[face.tint]].filter(Boolean).join(" ")}
      title={face.name}
    >
      {imageSrc ? (
        <img
          className={styles.faceImg}
          src={imageSrc}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={handleImageError}
        />
      ) : (
        face.initials
      )}
    </span>
  );
}

export function FaceStrip({
  faces,
  more,
}: {
  faces: CommunitySpotlightFace[];
  more: number;
}) {
  if (faces.length === 0) return null;
  return (
    <div className={spot.faces}>
      {faces.map((face, index) => (
        <Face key={`${face.name}-${index}`} face={face} />
      ))}
      {more > 0 && (
        <span className={[spot.face, spot.faceMore].join(" ")}>+{more}</span>
      )}
    </div>
  );
}

export function FeatureChips({ features }: { features: string[] }) {
  const chips = features.filter((feature) => FEATURE_META[feature]);
  if (chips.length === 0) return null;
  return (
    <div className={spot.rooms}>
      {chips.map((feature) => {
        const meta = FEATURE_META[feature]!;
        const Icon = meta.icon;
        return (
          <span key={feature} className={spot.room}>
            <Icon aria-hidden />
            {meta.label}
          </span>
        );
      })}
    </div>
  );
}
