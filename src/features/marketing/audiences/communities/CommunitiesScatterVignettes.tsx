import {
  FiClock,
  FiFolder,
  FiInbox,
  FiLink,
  FiLock,
  FiMessageCircle,
} from "react-icons/fi";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { CommunityScatterId } from "./communitiesLanding.data";
import { buildSampleAlbum } from "./communitiesSample.data";
import styles from "./CommunitiesScatterVignettes.module.css";

/**
 * The small drawings at the top of each "where it all lives today" card: a
 * group chat buried under unread messages, a spreadsheet nobody can edit, a
 * join request left waiting in an inbox and a photo folder behind a link that
 * expired. Drawn with tokens and Feather icons, every platform left unnamed.
 * Purely decorative: the well is hidden from assistive tech and the card's
 * own title and note carry the meaning.
 */
export function CommunitiesScatterVignette({
  vignetteId,
}: {
  vignetteId: CommunityScatterId;
}) {
  return (
    <div className={styles.well} data-vignette={vignetteId} aria-hidden>
      {vignetteId === "chat" && <ChatVignette />}
      {vignetteId === "sheet" && <SheetVignette />}
      {vignetteId === "form" && <FormVignette />}
      {vignetteId === "photos" && <PhotosVignette />}
    </div>
  );
}

interface ChatMessage {
  messageId: string;
  tone: "accent" | "jade" | "plum";
  isFromSelf: boolean;
}

const CHAT_MESSAGES: readonly ChatMessage[] = [
  { messageId: "first", tone: "jade", isFromSelf: false },
  { messageId: "second", tone: "plum", isFromSelf: false },
  { messageId: "third", tone: "accent", isFromSelf: true },
];

const UNREAD_MESSAGE_COUNT = 300;

/** Three messages in a group chat, with an unread count past three hundred. */
function ChatVignette() {
  const { language } = useTranslation();
  const unreadLabel = `${new Intl.NumberFormat(language).format(UNREAD_MESSAGE_COUNT)}+`;
  return (
    <div className={styles.chat}>
      <span className={styles.unreadBadge}>
        <FiMessageCircle />
        {unreadLabel}
      </span>
      <ul className={styles.messages}>
        {CHAT_MESSAGES.map(({ messageId, tone, isFromSelf }) => (
          <li
            key={messageId}
            className={styles.message}
            data-from-self={isFromSelf}
          >
            <span className={styles.messageAvatar} data-tone={tone} />
            <span className={styles.messageBubble}>
              <span className={styles.bar} data-width="short" />
              <span
                className={styles.bar}
                data-width="long"
                data-faint="true"
              />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const SHEET_COLUMN_IDS = ["name", "role", "shift"] as const;
const SHEET_ROW_IDS = ["first", "second", "third"] as const;

/** A sign-up sheet: a header row, three rows of cells, and a lock on it. */
function SheetVignette() {
  const { t } = useTranslation();
  return (
    <div className={styles.sheet}>
      <div className={styles.sheetGrid}>
        {SHEET_COLUMN_IDS.map((columnId) => (
          <span key={columnId} className={styles.sheetHeadCell}>
            <span className={styles.bar} data-width="short" />
          </span>
        ))}
        {SHEET_ROW_IDS.map((rowId) =>
          SHEET_COLUMN_IDS.map((columnId) => (
            <span key={`${rowId}-${columnId}`} className={styles.sheetCell}>
              <span
                className={styles.bar}
                data-width={columnId === "name" ? "long" : "short"}
                data-faint="true"
              />
            </span>
          )),
        )}
      </div>
      <span className={styles.chip} data-placement="corner">
        <FiLock />
        {t("forCommunities:scatter.vignette.viewOnly")}
      </span>
    </div>
  );
}

/** An inbox with a join request on top, still waiting for an answer. */
function FormVignette() {
  const { t } = useTranslation();
  return (
    <div className={styles.inbox}>
      <span className={styles.inboxHead}>
        <FiInbox className={styles.inboxIcon} />
        <span className={styles.bar} data-width="short" />
      </span>
      <span className={styles.request}>
        <span className={styles.requestAvatar} />
        <span className={styles.requestText}>
          <span className={styles.bar} data-width="long" />
          <span className={styles.bar} data-width="short" data-faint="true" />
        </span>
        <span className={styles.waitingChip}>
          <FiClock />
          {t("forCommunities:scatter.vignette.waiting")}
        </span>
      </span>
      <span className={styles.request} data-faint="true">
        <span className={styles.requestAvatar} />
        <span className={styles.requestText}>
          <span className={styles.bar} data-width="long" data-faint="true" />
          <span className={styles.bar} data-width="short" data-faint="true" />
        </span>
      </span>
    </div>
  );
}

const PHOTO_TILE_COUNT = 3;

/** Small crops of the event album's first photos, sized for a 44px tile. */
const PHOTO_TILES = buildSampleAlbum()
  .slice(0, PHOTO_TILE_COUNT)
  .map(({ photoId }) => ({
    photoId,
    photoUrl: `https://images.unsplash.com/${photoId}?q=70&w=240&auto=format&fit=crop`,
  }));

/** A shared folder of last time's photos behind a link that expired. */
function PhotosVignette() {
  const { t } = useTranslation();
  return (
    <div className={styles.folder}>
      <span className={styles.folderHead}>
        <FiFolder className={styles.folderIcon} />
        <span className={styles.bar} data-width="short" />
      </span>
      <div className={styles.tiles}>
        {PHOTO_TILES.map(({ photoId, photoUrl }) => (
          <span key={photoId} className={styles.tile}>
            <img
              className={styles.tilePhoto}
              src={photoUrl}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </span>
        ))}
        <span className={styles.chip} data-placement="tiles">
          <FiLink />
          {t("forCommunities:scatter.vignette.expired")}
        </span>
      </div>
    </div>
  );
}
