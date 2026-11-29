import { linkToPath } from "../../app/routeMap";
import {
  gatheringPath,
  gatheringPhotosPath,
  manageGatheringPath,
} from "../gatherings/data";
import type { MyEvent } from "./myEvents.types";

const GATHERING = linkToPath("QueerPulse Gathering.html");
const MANAGE = linkToPath("QueerPulse Manage Gathering.html");
const PHOTOS = linkToPath("QueerPulse Gathering Photos.html");

/** The generic gathering listing, for a card with no event page of its own. */
export const GENERIC_EVENT_PATH = GATHERING;

/** The specific event page for this card, or the generic listing. */
export const detailPath = (ev: MyEvent) =>
  ev.slug ? gatheringPath(ev.slug) : GATHERING;

/** The specific event's manage page, or the generic prototype page. */
export const managePath = (ev: MyEvent) =>
  ev.slug ? manageGatheringPath(ev.slug) : MANAGE;

/** The specific event's photo album, or the generic prototype page. */
export const photosPath = (ev: MyEvent) =>
  ev.slug ? gatheringPhotosPath(ev.slug) : PHOTOS;
