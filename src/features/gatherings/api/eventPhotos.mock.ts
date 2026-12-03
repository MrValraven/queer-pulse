import { PICS } from "../gatheringPhotos.data";
import type { EventPhotoDTO } from "./events.api";

// Demo-mode stand-in. The prototype album renders tinted tiles with captions
// and holds no image URLs, so each PIC becomes a captioned photo with an empty
// `url`. The photos page still renders the real `PICS` tiles in demo mode;
// this keeps the demo events adapter (`api/source/content.ts`) network-free
// and typed.
export function demoEventPhotos(): EventPhotoDTO[] {
  return PICS.map((pic, index) => ({
    id: `demo-photo-${index}`,
    url: "",
    uploader: null,
    caption: pic.label,
    createdAt: new Date(Date.UTC(2026, 0, 1)).toISOString(),
  }));
}
