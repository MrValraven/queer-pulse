import type { Catalog } from "../../types";

/**
 * Gatherings — the events/meetups domain: the landing page, the events board
 * and calendar, event + RSVP pages, the host guide, the create wizard, the
 * host's manage/day-of dashboards, the photo album, and the "meet the table" view.
 *
 * Scope: platform chrome only. Mock event titles/descriptions, fictional host
 * and guest bios, and people's names + pronouns stay in English — in live mode
 * those come over the wire as somebody's own words and are never translated.
 * See `docs/i18n/extraction-brief.md` §1.
 */
export const gatherings: Catalog = {
  // ── Landing page (GatheringsPage) ─────────────────────────────────────────
  "landing.hero.title": "The community, <em>face to face.</em>",

  "landing.ways.title": "Find your way <em>in.</em>",
  "landing.ways.browse.title": "Browse what's on",
  "landing.ways.browse.body":
    "Supper clubs, mixers, studio visits, screenings, and skill swaps: filter by neighbourhood, type, and date.",
  "landing.ways.browse.cta": "See all events",
  "landing.ways.calendar.title": "The calendar view",
  "landing.ways.calendar.body":
    "The whole month at a glance, with RSVPs you've made and the events near you highlighted.",
  "landing.ways.calendar.cta": "Open the calendar",
  "landing.ways.host.title": "Host your own",
  "landing.ways.host.body":
    "A step-by-step guide to running a supper club, workshop, or screening, with partner spaces and member support.",
  "landing.ways.host.cta": "Host an event",

  // ── Lisbon neighbourhoods ─────────────────────────────────────────────────
  // Proper nouns: identical in both catalogs. Keyed anyway so the rail stays
  // uniform and the non-place options ("Online") have somewhere to live.
  "hood.principeReal": "Príncipe Real",
  "hood.alfama": "Alfama",
  "hood.marvila": "Marvila",
  "hood.mouraria": "Mouraria",
  "hood.graca": "Graça",
  "hood.caisDoSodre": "Cais do Sodré",
  "hood.arroios": "Arroios",
  "hood.bairroAlto": "Bairro Alto",

  // ── The "spots" line on an event card ─────────────────────────────────────
  // Chrome: the live adapter composes these in source too (see
  // `api/events.adapters.ts`); only the number comes over the wire.
  "spots.seatsLeft_one": "{count} seat left",
  "spots.seatsLeft_other": "{count} seats left",
  "spots.spotsLeft_one": "{count} spot left",
  "spots.spotsLeft_other": "{count} spots left",
  "spots.going_one": "{count} going",
  "spots.going_other": "{count} going",
  "spots.goingSoFar_one": "{count} going so far",
  "spots.goingSoFar_other": "{count} going so far",
  "spots.goingWithWaitlist_one": "{count} going · {waitlist} on the waitlist",
  "spots.goingWithWaitlist_other": "{count} going · {waitlist} on the waitlist",
  "spots.goingWithPrice_one": "{count} going · {price}",
  "spots.goingWithPrice_other": "{count} going · {price}",
  "spots.goingPayWhatYouCan_one": "{count} going · pay what you can",
  "spots.goingPayWhatYouCan_other": "{count} going · pay what you can",
  "spots.goingOnline_one": "{count} going · online",
  "spots.goingOnline_other": "{count} going · online",
  "spots.casual": "Casual",
  "spots.openToAll": "Open to all",
  "spots.familyFriendly": "Family-friendly",
  "spots.online": "Online",
  "spots.allPaces": "All paces",
  "spots.ages1625": "Ages 16–25",
  "spots.byAppointment": "By appointment",
  "spots.noAudition": "No audition",
  "spots.dropIn": "Drop in",
  "spots.waitlistOpen": "Waitlist open",

  // ── RSVP calls to action ──────────────────────────────────────────────────
  // Chrome that varies by event kind, not organizer-authored.
  "cta.reserveSeat": "Reserve a seat",
  "cta.reserveSpot": "Reserve a spot",
  "cta.requestSpot": "Request a spot",
  "cta.illBeThere": "I'll be there",
  "cta.rsvp": "RSVP",
  "cta.joinOnline": "Join online",
  "cta.bookSlot": "Book a slot",
  "cta.joinWaitlist": "Join the waitlist",

  // ── In-event RSVP control (GatheringRsvpControl) ──────────────────────────
  // RSVP is an action inside the gathering detail: the primary action, its
  // confirmed "you're going" / waitlist state, and cancellation.
  "rsvpControl.waitlistCta": "Join the waitlist",
  "rsvpControl.pendingCta": "One moment…",
  "rsvpControl.hostingTitle": "You're <em>hosting</em>",
  "rsvpControl.hostingNote":
    "You're on the guest list too, so you take one of the spots.",
  "rsvpControl.hostingNoteUncapped": "You're on the guest list too.",
  "rsvpControl.hostingCount_one": "Just you so far.",
  "rsvpControl.hostingCount_other": "{count} going so far, you included.",
  "rsvpControl.hostingManageCta": "Manage event",
  "rsvpControl.externalCta": "RSVP on {host}",
  "rsvpControl.markGoingCta": "Mark me going",
  "rsvpControl.markGoingCaption": "Already RSVP'd on {host}?",
  "rsvpControl.markGoingClosedTitle": "Marking going here has closed",
  "rsvpControl.externalReminder": "Find your RSVP on {host}",
  "rsvpControl.externalMaybeNote":
    "Decide when you're ready. Once you've RSVP'd on {host}, mark yourself going here.",
  "rsvpControl.hostingExternalNote":
    "Guests RSVP on {host}. This count covers people who also marked themselves going here.",
  "rsvpControl.goingTitle": "You're <em>going</em>",
  "rsvpControl.waitlistTitle": "You're on the <em>waitlist</em>",
  "rsvpControl.goingCount_one": "{count} member going so far",
  "rsvpControl.goingCount_other": "{count} members going so far",
  "rsvpControl.waitlistPosition": "You're number {position} in line",
  "rsvpControl.waitlistNote":
    "A QueerPulse notification reaches you the moment a spot opens.",
  "rsvpControl.cancelCta": "Cancel RSVP",
  "rsvpControl.goingToast": "You're going",
  "rsvpControl.waitlistToast": "You're on the waitlist",
  "rsvpControl.cancelledToast": "RSVP cancelled",

  // ── Attendee meta line (attendeeMeta in api/events.adapters.ts) ───────────
  // The pronouns beside these are the person's own words and stay untranslated.
  "attendee.rsvpdOn": "RSVP'd {date}",
  "attendee.waitlistedSince": "On waitlist since {date}",
  "attendee.waitlistPosition": "#{position}",

  // ── Calendar legend (calendarLegend in data.ts) ───────────────────────────
  "calendar.legend.queerpulse": "QueerPulse",
  "calendar.legend.community": "Community",

  // ── Event, RSVP, gathering detail, cancelled, cohost invite ───────────────
  // Shared/cross-page chrome
  "common.backToGatherings": "Events",
  "common.hostedBy": "Hosted by",
  "common.calendarHostedBy": "Hosted by {host}",
  "common.calendarHostedByFor": "Hosted by {host} for {communities}",
  "common.runBy": "Run by",
  "common.hostRemoved": "A former member",
  "common.connectCta": "Connect",
  "common.timeRangeTo": "to",

  // GatheringPage
  "gathering.badge.event": "QueerPulse event",
  "gathering.badge.gathering": "Member event",
  "gathering.spotsRemainingLabel": "spots remaining",
  "gathering.hostedWithHeading": "Hosted with",
  "gathering.hostedWithRole": "Community",
  "gathering.spotsUrgencyNote": "Move quickly if this speaks to you",
  "gathering.spotsHostNote": "Still open for your guests",
  "gathering.locationHostNote":
    "Guests see the full address once they're going.",
  "gathering.locationNote":
    "Full location shared with confirmed guests after you RSVP.",
  "gathering.moreTitle": "More <em>events</em>",
  "gathering.coverAlt": "Cover photo for {title}",
  "gathering.notFoundTitle": "We couldn't find this event",
  "gathering.notFoundDescription":
    "It may have been cancelled, or the link might be out of date.",

  // GoingAttendeesPreview (MSG-12)
  "gathering.attendeesPreview.heading": "Who's going",
  "gathering.attendeesPreview.hostTag": "Host",
  "gathering.attendeesPreview.cohostTag": "Co-host",
  "gathering.attendeesPreview.moreLabel": "+{count} more",
  "gathering.attendeesPreview.moreAriaLabel_one":
    "Show {count} more person going",
  "gathering.attendeesPreview.moreAriaLabel_other":
    "Show {count} more people going",
  "gathering.attendeesPreview.showLess": "Show less",
  "gathering.attendeesPreview.goingPrivately_one":
    "{count} more going privately",
  "gathering.attendeesPreview.goingPrivately_other":
    "{count} more going privately",
  "gathering.attendeesPreview.loadError": "We couldn't load everyone going.",
  "gathering.attendeesPreview.retry": "Try again",

  // GatheringSuccessPanel
  "successPanel.ariaLabel": "Confirmation",
  "successPanel.closeAriaLabel": "Close",
  "successPanel.defaultCloseLabel": "Done",

  // RsvpPage (reading-group RSVP confirmation)
  "rsvp.eyebrow": "You're going",
  "rsvp.title": "You're <em>in.</em>",
  "rsvp.details.dateTime": "Date & time",
  "rsvp.details.location": "Location",
  "rsvp.details.host": "Host",
  "rsvp.withLabel": "You're going with",
  "rsvp.othersCount_one": "and {count} other member",
  "rsvp.othersCount_other": "and {count} other members",
  "rsvp.host.roleLabel": "Reading group organiser",
  "rsvp.calendar.label": "Add to calendar",
  "rsvp.calendar.googleCta": "Google Calendar",
  "rsvp.calendar.appleCta": "Apple / .ics",
  "rsvp.calendar.downloadedToast": "Calendar file downloaded.",
  "rsvp.viewDetailsCta": "View event details",
  "rsvp.inviteCta": "Tell a friend: copy invite link",
  "rsvp.inviteCopiedToast":
    "Invite link copied. Share it with someone who should come.",
  "rsvp.inviteCopyFailedToast":
    "We couldn't reach your clipboard. Copy the link from the address bar instead.",
  "rsvp.coc.title": "What to <em>expect</em>",
  "rsvp.coc.affirming.strong": "This is an affirming space.",
  "rsvp.coc.affirming.rest":
    "Bring your whole self, including the parts you usually have to leave at the door. Queer identity, trans experience, neurodivergence, disability: you're welcome as you are.",
  "rsvp.coc.consent.strong": "We practise active consent.",
  "rsvp.coc.consent.rest":
    "Ask before touching, check before sharing photos, and take cues from each other. When in doubt, ask.",
  "rsvp.coc.privacy.strong": "What happens here stays here.",
  "rsvp.coc.privacy.rest":
    "This is a private community. Please don't share personal information, stories, or photos from events without consent.",
  "rsvp.coc.organiser.strong":
    "If something doesn't feel right, tell the organiser.",
  "rsvp.coc.organiser.rest":
    "{host} is there to make the space work for everyone. You don't need to manage it alone.",
  "rsvp.footer.membership": "You RSVPed as a QueerPulse member.",
  "rsvp.footer.cancelCta": "Cancel RSVP",
  "rsvp.footer.cancelledToast": "Your RSVP has been cancelled.",
  "rsvp.footer.cancelErrorToast":
    "We couldn't cancel that just now. Try again in a moment.",
  "rsvp.footer.privacyCta": "Privacy policy",

  // CoHostInvitePage
  "cohostInvite.back": "Notifications",
  // Co-host invite options. The ids are validated backend-side
  // (`cohost-invite-options.ts`); the copy is frontend-owned and lives here,
  // rendered both in the host's composer Select and on the invitee's page.
  "cohostInvite.role.greeter.label": "Greeter",
  "cohostInvite.role.greeter.description":
    "Welcome people at the door and help anyone arriving alone find their footing.",
  "cohostInvite.role.room_lead.label": "Room lead",
  "cohostInvite.role.room_lead.description":
    "Keep an eye on the space itself: setup, flow, and packing down at the end.",
  "cohostInvite.role.comoderator.label": "Co-moderator",
  "cohostInvite.role.comoderator.description":
    "Hold the room's boundaries with the host, and step in if something needs addressing.",
  "cohostInvite.role.page_editor.label": "Page editor",
  "cohostInvite.role.page_editor.description":
    "Keep the event's page accurate: details, photos, and the answers people ask for.",
  "cohostInvite.commitment.light.label": "Just the day of",
  "cohostInvite.commitment.light.description":
    "A hand on the day itself, with nothing to do beforehand.",
  "cohostInvite.commitment.half_event.label": "Half the event",
  "cohostInvite.commitment.half_event.description":
    "Around for a good chunk of it, with the rest covered by someone else.",
  "cohostInvite.commitment.full_event.label": "The whole event",
  "cohostInvite.commitment.full_event.description":
    "There from setup to packing down.",
  "cohostInvite.commitment.ongoing.label": "Ongoing",
  "cohostInvite.commitment.ongoing.description":
    "This one and the ones after it, as a regular co-host.",
  // Empty states for the two ways this page can open without a live invite:
  // the link is dead (deleted, or the gathering went), and the invite was
  // already answered on another device or in an earlier session.
  "cohostInvite.notFoundTitle": "This invite isn't here anymore",
  "cohostInvite.notFoundDescription":
    "It may have been withdrawn, or the event it belonged to has gone. Nothing you did.",
  "cohostInvite.alreadyRespondedTitle": "You've already answered this invite",
  "cohostInvite.alreadyAcceptedDescription":
    "You're co-hosting with {host}. Their host tools are open to you.",
  "cohostInvite.alreadyDeclinedDescription":
    "You declined this one. {host} can always invite you to the next.",
  "cohostInvite.eyebrow": "Co-host invitation",
  "cohostInvite.title": "{host} wants you to <em>co-host</em> with her.",
  "cohostInvite.hostedCount_one": "Hosted {count} event",
  "cohostInvite.hostedCount_other": "Hosted {count} events",
  "cohostInvite.mutualsCount_one": "{count} mutual",
  "cohostInvite.mutualsCount_other": "{count} mutuals",
  "cohostInvite.replyBy": "Reply by {date}",
  "cohostInvite.rsvpsAndWaitlist": "{rsvps} RSVPs · {waitlist} waitlist",
  "cohostInvite.rolesTitle": "What being <em>co-host</em> would mean",
  "cohostInvite.declineCta": "Decline politely",
  "cohostInvite.acceptCta": "Yes, co-host with {host}",
  "cohostInvite.acceptedToast":
    "You're co-hosting with {host}. Host tools unlocked",
  "cohostInvite.declinedToast":
    "Polite no sent to {host}. She'll find another second pair of hands.",
  "cohostInvite.permissionsNote":
    "Accepting lets you edit the page, message guests and manage RSVPs. <b>Cancelling the event and the host fund stay with {host}.</b>",

  // GatheringCancelledPage
  "cancelled.back": "Back to calendar",
  "cancelled.stampTitle": "This event has been cancelled.",
  "cancelled.stampBody":
    "You were on the list. Here's everything that happens next.",
  // Live mode only: no fabricated "cancelled N hours ago" or reason line —
  // the backend doesn't record a cancellation reason, so this stays generic.
  "cancelled.stampBodyLive":
    "Here are the details, and where to find what's on next.",
  "cancelled.explainerTitle": "Why it was cancelled",
  "cancelled.hostSentLabel": "host · sent the cancellation",
  "cancelled.sendWellWishesCta": "Send well-wishes",
  "cancelled.infoTitle": "What happens <em>for you</em>",
  "cancelled.refundTitle": "Your {price} ticket is refunded, automatically",
  "cancelled.headcountTitle": "You've been removed from the headcount",
  "cancelled.headcountBody":
    "The studio knew exactly who was coming. Nothing else to do.",
  "cancelled.rescheduleTitle": "{date} visit is open for RSVPs",
  "cancelled.rescheduleBody":
    "You can lock in {date} right now. {host} usually opens it later, but we're early because of this. <a>Skip to it</a>",
  "cancelled.concernTitle": "Something feels off?",
  "cancelled.concernBody":
    "If you have concerns about the cancellation or want to flag a pattern, talk to the team",
  "cancelled.noteEyebrow": "A short note · from {host}",
  "cancelled.noteSentVia": "sent {time} via the host tools",
  "cancelled.altHeading": "Next visit, or something else this weekend",
  "cancelled.altRsvpsOpen": "RSVPs open",
  "cancelled.calendarCta": "Calendar",
  "cancelled.rsvpCta": "RSVP to {date}",

  // ── Calendar, events board, recap, photo album ────────────────────────────
  // Calendar
  "calendar.prevMonth": "Previous month",
  "calendar.nextMonth": "Next month",
  "calendar.emptyTitle": "No upcoming events",
  "calendar.emptyDescription":
    "The calendar's quiet for now. Browse what's happening across the community, or be the one to start something.",
  "calendar.browseEventsCta": "Browse events",
  "calendar.selectedDayLabel": "Selected day",
  "calendar.selectDayPrompt": "Choose a day with events to see them",
  "calendar.today": "Today",
  "calendar.dayAria_one": "{date}, {count} event",
  "calendar.dayAria_other": "{date}, {count} events",
  "calendar.dayAriaToday_one": "{date}, today, {count} event",
  "calendar.dayAriaToday_other": "{date}, today, {count} events",
  "calendar.chipMore_one": "+{count} more",
  "calendar.chipMore_other": "+{count} more",
  "calendar.stillOn": "Still on",
  "calendar.noEventsDay": "No events on this day.",
  "calendar.feedNote":
    "The events you join can follow you into Google Calendar, Apple Calendar or Outlook through your own feed.",
  "calendar.feedCta": "Subscribe in My events",
  "calendar.monthUpcomingTitle": "Coming up in {month}",
  "calendar.monthEmpty": "No upcoming events in {month} yet.",
  "calendar.hostCta": "Host your own event",

  // Events
  "events.eyebrow": "What's on",
  "events.subtitle":
    "Every event here is hosted by QueerPulse or by people in the community. Browse the season and find your people.",
  "events.kindEvent": "Event",
  "events.kindGathering": "Event",
  "events.ticketedTag": "Ticketed",
  "events.priceSingle": "{price}",
  "events.priceRange": "{min}–{max}",

  // Recap
  "recap.eyebrow": "Event recap",
  "recap.attendedCount_one": "{count} attended",
  "recap.attendedCount_other": "{count} attended",
  "recap.linkCopiedToast": "Link copied!",
  "recap.photoAddedToast": "Your photo was added to the recap.",
  "recap.uploadErrorToast": "We couldn't add that photo. Please try again.",
  "recap.writeupEyebrow": "The write-up",
  "recap.gatheringHeading": "The <em>event</em>",
  "recap.fromTheDayEyebrow": "From the day",
  "recap.photoPlaceholder": "photo from the event",
  "recap.photosByMembers": "Photos by community members",
  "recap.submitYoursCta": "Submit yours",
  "recap.whoWasThereEyebrow": "Who was there",
  "recap.attendedHeading_one": "{count} member <em>attended</em>",
  "recap.attendedHeading_other": "{count} members <em>attended</em>",
  "recap.moreAttended_one": "+ {count} more member attended",
  "recap.moreAttended_other": "+ {count} more members attended",
  "recap.eventDetailsLabel": "Event details",
  "recap.dateLabel": "Date",
  "recap.venueLabel": "Venue",
  "recap.attendedLabel": "Attended",
  "recap.hostLabel": "Host",
  "recap.comingUpNextEyebrow": "Coming up next",
  "recap.moreFromHostEyebrow": "More from {name}",
  "recap.moreFromHostCta": "See event",
  "recap.seriesNextUpEyebrow": "This event repeats",
  "recap.seriesNextUpCta": "See the next date",
  "recap.attendedThisGathering": "You attended this event",
  "recap.yearInReviewCta": "Add to your year in review",
  "recap.soonBadge": "Soon",
  "recap.shareThisRecap": "Share this recap",
  "recap.copyLinkCta": "Copy link",

  // Recap — photo upload modal
  "recap.upload.title": "Add a photo",
  "recap.upload.subtitle":
    "Share a moment from the event. Choose a photo and add a caption.",
  "recap.upload.choosePhotoLabel": "Choose a photo",
  "recap.upload.captionLabel": "Caption",
  "recap.upload.captionPlaceholder": "Say something about this moment…",
  "recap.upload.photoPlaceholder": "your photo",
  "recap.upload.cancelCta": "Cancel",
  "recap.upload.addPhotoCta": "Add photo",
  "recap.upload.confirmTitle": "Added to <em>the recap</em>",
  "recap.upload.confirmBody":
    "Thanks for sharing. Your photo is now in the gallery for everyone who was there.",
  "recap.upload.doneCta": "Done",
  "recap.upload.defaultCaption": "A moment from the day",

  // Photos (gathering photo album)
  "photos.chipAll": "All",
  "photos.backToRecap": "Back to recap",
  "photos.addCta": "Add photos",
  "photos.uploadingCta": "Uploading photo…",
  "photos.emptyLive": "No photos yet.",
  "photos.uploadError": "Couldn't upload that photo. Try again.",
  "photos.albumLabel_one": "Photo album · {count} photo",
  "photos.albumLabel_other": "Photo album · {count} photos",
  "photos.hostedBy": "Hosted by",
  "photos.photosByLabel": "Photos by",
  "photos.plusAttendees_one": "+ {count} attendee",
  "photos.plusAttendees_other": "+ {count} attendees",
  "photos.photosLabel_one": "photo",
  "photos.photosLabel_other": "photos",
  "photos.consentToPublish": "with consent to publish",
  "photos.downloadAllCta": "Download all",
  "photos.slideshowCta": "Slideshow",
  "photos.policyTitle": "How we handle <em>event photos</em>",
  "photos.policyBody1":
    "Every photo here was taken by an attending member with consent from the people in the frame. <b>Faces are blurred by default</b> unless the person specifically opted in by name. This is how we make sure people show up next time.",
  "photos.policyBody2":
    'If you see yourself in a photo and want it removed (or unblurred), email <mailLink>hello@queerpulse.com</mailLink>. We\'ll handle it within 24 hours, no questions. <em>You can also untick "appear in event photos" globally</em> in <privLink>Privacy settings</privLink>.',
  "photos.photographersTitle": "Photographers <em>this event</em>",
  "photos.readRecapCta": "Read the recap",
  "photos.nextClinicCta": "Next clinic · {date}",
  "photos.flagCta": "Flag a photo",
  "photos.viewerAriaLabel": "Photo viewer",
  "photos.pauseSlideshowAriaLabel": "Pause slideshow",
  "photos.playSlideshowAriaLabel": "Play slideshow",
  "photos.closeAriaLabel": "Close",
  "photos.prevPhotoAriaLabel": "Previous photo",
  "photos.nextPhotoAriaLabel": "Next photo",

  // ── gatheringCatalog.ts: families, formats and the details bag ──────────
  // The one vocabulary a gathering is described in. Keys are STORED VALUES
  // (`events.event_type`, `events.gathering_family`), so they never change
  // with the copy. See docs/superpowers/specs/2026-09-09-gathering-families-and-formats-design.md.
  "catalog.family.meet.name": "Meet and play",
  "catalog.family.eat.name": "Eat and drink",
  "catalog.family.party.name": "Party and nightlife",
  "catalog.family.music.name": "Music",
  "catalog.family.make.name": "Make and create",
  "catalog.family.learn.name": "Learn and talk",
  "catalog.family.watch.name": "Watch and listen",
  "catalog.family.move.name": "Move and outdoors",
  "catalog.family.care.name": "Care and support",
  "catalog.family.organise.name": "Organise and act",

  "catalog.format.mixer.name": "Mixer",
  "catalog.format.mixer.sub": "Meet new people, low pressure",
  "catalog.format.meetup.name": "Meetup",
  "catalog.format.meetup.sub": "A regular get-together",
  "catalog.format.coffee-morning.name": "Coffee morning",
  "catalog.format.coffee-morning.sub": "Daytime, unhurried",
  "catalog.format.newcomers-night.name": "Newcomers night",
  "catalog.format.newcomers-night.sub": "For people new to the city",
  "catalog.format.elders-tea.name": "Elders tea",
  "catalog.format.elders-tea.sub": "Across generations, seated",
  "catalog.format.games-night.name": "Games night",
  "catalog.format.games-night.sub": "Board games, cards",
  "catalog.format.quiz.name": "Quiz",
  "catalog.format.quiz.sub": "Teams, questions, prizes",

  "catalog.format.supper-club.name": "Supper club",
  "catalog.format.supper-club.sub": "Shared meal, hosted",
  "catalog.format.potluck.name": "Potluck",
  "catalog.format.potluck.sub": "Everyone brings a dish",
  "catalog.format.picnic.name": "Picnic",
  "catalog.format.picnic.sub": "Outdoors, bring a blanket",
  "catalog.format.brunch.name": "Brunch",
  "catalog.format.brunch.sub": "Late morning, long table",
  "catalog.format.cooking-together.name": "Cooking together",
  "catalog.format.cooking-together.sub": "Cook first, then eat",
  "catalog.format.drinks.name": "Drinks",
  "catalog.format.drinks.sub": "A bar, a table, a few hours",

  "catalog.format.house-party.name": "House party",
  "catalog.format.house-party.sub": "Someone's place, bring friends",
  "catalog.format.club-night.name": "Club night",
  "catalog.format.club-night.sub": "Late, loud, dancing",
  "catalog.format.listening-party.name": "Listening party",
  "catalog.format.listening-party.sub": "One record, start to finish",
  "catalog.format.karaoke.name": "Karaoke",
  "catalog.format.karaoke.sub": "Sing badly, together",
  "catalog.format.drag-night.name": "Drag night",
  "catalog.format.drag-night.sub": "Performers, tips, applause",
  "catalog.format.dance.name": "Dance",
  "catalog.format.dance.sub": "Social dancing, any level",

  "catalog.format.collage-night.name": "Collage night",
  "catalog.format.collage-night.sub": "Scissors, glue, old magazines",
  "catalog.format.craft-circle.name": "Craft circle",
  "catalog.format.craft-circle.sub": "Bring your project, work alongside",
  "catalog.format.zine-making.name": "Zine making",
  "catalog.format.zine-making.sub": "Fold, staple, photocopy",
  "catalog.format.life-drawing.name": "Life drawing",
  "catalog.format.life-drawing.sub": "A model, paper, no judgement",
  "catalog.format.writing-circle.name": "Writing circle",
  "catalog.format.writing-circle.sub": "Write together, share if you want",
  "catalog.format.jam-session.name": "Jam session",
  "catalog.format.jam-session.sub": "Bring an instrument",
  "catalog.format.studio-visit.name": "Studio visit",
  "catalog.format.studio-visit.sub": "Open your space",

  "catalog.format.workshop.name": "Workshop",
  "catalog.format.workshop.sub": "Hands-on, you leave able to do it",
  "catalog.format.talk-or-panel.name": "Talk or panel",
  "catalog.format.talk-or-panel.sub": "Someone speaks, then questions",
  "catalog.format.skills-exchange.name": "Skills exchange",
  "catalog.format.skills-exchange.sub": "Mutual learning",
  "catalog.format.book-club.name": "Book club",
  "catalog.format.book-club.sub": "One book, one evening",
  "catalog.format.language-exchange.name": "Language exchange",
  "catalog.format.language-exchange.sub": "Practise Portuguese, offer yours",
  "catalog.format.discussion.name": "Discussion",
  "catalog.format.discussion.sub": "Reading group, debate",
  "catalog.format.info-night.name": "Info night",
  "catalog.format.info-night.sub": "Practical answers on one topic",

  "catalog.format.screening.name": "Screening",
  "catalog.format.screening.sub": "Film, on a wall or a screen",
  "catalog.format.live-performance.name": "Live performance",
  "catalog.format.live-performance.sub": "Music, theatre, dance",
  "catalog.format.open-mic.name": "Open mic",
  "catalog.format.open-mic.sub": "Sign up, five minutes each",
  "catalog.format.poetry-reading.name": "Poetry reading",
  "catalog.format.poetry-reading.sub": "Words read aloud",
  "catalog.format.open-rehearsal.name": "Open rehearsal",
  "catalog.format.open-rehearsal.sub": "Watch the work in progress",

  "catalog.format.walk-or-hike.name": "Walk or hike",
  "catalog.format.walk-or-hike.sub": "A route, a pace, company",
  "catalog.format.run-club.name": "Run club",
  "catalog.format.run-club.sub": "Regular runs, all paces",
  "catalog.format.swim.name": "Swim",
  "catalog.format.swim.sub": "Pool, river or sea",
  "catalog.format.beach-day.name": "Beach day",
  "catalog.format.beach-day.sub": "Sun, sea, a long afternoon",
  "catalog.format.bike-ride.name": "Bike ride",
  "catalog.format.bike-ride.sub": "A loop, easy gears",
  "catalog.format.yoga-or-movement.name": "Yoga or movement",
  "catalog.format.yoga-or-movement.sub": "Stretch, breathe, move",
  "catalog.format.pickup-sport.name": "Pickup sport",
  "catalog.format.pickup-sport.sub": "Football, volleyball, whatever",

  "catalog.format.support-circle.name": "Support circle",
  "catalog.format.support-circle.sub": "Facilitated, confidential",
  "catalog.format.peer-group.name": "Peer group",
  "catalog.format.peer-group.sub": "People with a shared experience",
  "catalog.format.clinic.name": "Clinic",
  "catalog.format.clinic.sub": "Legal, health or admin help",
  "catalog.format.mutual-aid.name": "Mutual aid",
  "catalog.format.mutual-aid.sub": "Give what you can, take what you need",
  "catalog.format.office-hours.name": "Office hours",
  "catalog.format.office-hours.sub": "Drop in with a question",

  "catalog.format.meeting.name": "Meeting",
  "catalog.format.meeting.sub": "An agenda and decisions",
  "catalog.format.assembly.name": "Assembly",
  "catalog.format.assembly.sub": "Open to all, big questions",
  "catalog.format.volunteer-shift.name": "Volunteer shift",
  "catalog.format.volunteer-shift.sub": "Show up, help out",
  "catalog.format.fundraiser.name": "Fundraiser",
  "catalog.format.fundraiser.sub": "Raise money for a cause",
  "catalog.format.market.name": "Market",
  "catalog.format.market.sub": "Stalls, makers, sellers",
  "catalog.format.launch.name": "Launch",
  "catalog.format.launch.sub": "Something new goes out",

  "catalog.format.other.name": "Something else",
  "catalog.format.other.sub": "Name it yourself",
  // What a gathering with no format at all reads as, on a card or a detail
  // page. Never blank: an empty line reads as a broken card.
  "catalog.format.unset": "Event",

  "catalog.details.bring.label": "What to bring",
  "catalog.details.bring.hint":
    "One line. Everyone coming sees it on the event page.",
  "catalog.details.isAdultsOnly.label": "Adults only, 18 and over",
  "catalog.details.isAdultsOnly.hint":
    "Say so up front if the door checks age.",
  "catalog.details.isSoberFriendly.label": "Sober friendly",
  "catalog.details.isSoberFriendly.hint":
    "There is something good to drink without alcohol, and nobody is pushed.",
  "catalog.details.terrain.label": "Terrain",
  "catalog.details.terrain.hint": "How steep and even the ground is.",
  "catalog.details.terrain.flat": "Flat",
  "catalog.details.terrain.mixed": "Mixed",
  "catalog.details.terrain.steep": "Steep",
  "catalog.details.isBeginnerFriendly.label": "Open to learners",
  "catalog.details.isBeginnerFriendly.hint":
    "Nobody needs to have done this before.",
  "catalog.details.runtimeMinutes.label": "Runtime, in minutes",
  "catalog.details.runtimeMinutes.hint":
    "How long the film, the set or the performance runs.",

  "catalog.goodToKnow.title": "Good to know",
  "catalog.goodToKnow.adultsOnly": "Adults only, 18 and over",
  "catalog.goodToKnow.soberFriendly": "Sober friendly",
  "catalog.goodToKnow.beginnerFriendly": "Open to learners",
  "catalog.goodToKnow.runtime": "Runs about {minutes} min",

  // gatheringExtras.ts: labels for the themes, content notes, RSVP cutoff and
  // cost kind a host picks. The stored values are kebab-case; these are copy.
  "extras.theme.transLed": "Trans-led",
  "extras.theme.sober": "Sober",
  "extras.theme.adultsOnly": "18+",
  "extras.theme.beginnersWelcome": "Learners welcome",
  "extras.theme.portuguesePractice": "Portuguese practice",
  "extras.theme.newcomersToLisbon": "Newcomers to Lisbon",
  "extras.theme.familyFriendly": "Family friendly",
  "extras.theme.sapphic": "Sapphic",
  "extras.theme.transAndNonbinary": "Trans and nonbinary",
  "extras.theme.gayAndBiMen": "Gay and bi men",
  "extras.theme.biAndPan": "Bi and pan",
  "extras.theme.aceAndAro": "Ace and aro",
  "extras.theme.intersex": "Intersex",
  "extras.theme.qtpoc": "QTPOC",
  "extras.theme.blackQueer": "Black queer",
  "extras.theme.polyamorous": "Polyamorous",
  "extras.theme.neurodivergent": "Neurodivergent",
  "extras.theme.disabledLed": "Disabled-led",
  "extras.theme.ages18To25": "18 to 25",
  "extras.theme.over40": "Over 40",
  "extras.theme.queerParents": "Queer parents",
  "extras.theme.migrantsAndRefugees": "Migrants and refugees",
  "extras.theme.questioningWelcome": "Questioning welcome",
  "extras.theme.alliesWelcome": "Allies welcome",
  "extras.theme.inPortuguese": "In Portuguese",
  "extras.theme.inEnglish": "In English",
  "extras.theme.portugueseAndEnglish": "Portuguese and English",
  "extras.theme.inSpanish": "In Spanish",
  "extras.theme.inFrench": "In French",
  "extras.theme.languageExchange": "Language exchange",
  "extras.theme.signLanguageInterpreted": "Sign language interpreted",
  "extras.theme.lowSensory": "Low sensory",
  "extras.theme.quietRoom": "Quiet room on site",
  "extras.theme.mostlySeated": "Mostly seated",
  "extras.theme.captioned": "Captioned",
  "extras.theme.masksRequested": "Masks requested",
  "extras.theme.childcareOnSite": "Childcare on site",
  "extras.theme.greeterAtTheDoor": "Greeter at the door",
  "extras.theme.phoneFree": "Phone-free",
  "extras.theme.noPhotos": "No photos",
  "extras.theme.smokeFree": "Smoke-free",
  "extras.theme.dogsWelcome": "Dogs welcome",
  "extras.theme.goodToComeSolo": "Good to come solo",
  "extras.theme.makingFriends": "Making friends",
  "extras.theme.flirtingWelcome": "Flirting welcome",
  "extras.theme.lowKey": "Low-key",
  "extras.theme.highEnergy": "High energy",
  "extras.theme.dressUp": "Dress up",
  "extras.theme.kinkFriendly": "Kink-friendly",
  "extras.theme.drag": "Drag",
  "extras.theme.ballroom": "Ballroom",
  "extras.theme.pride": "Pride",
  "extras.theme.fundraiser": "Fundraiser",
  "extras.theme.mutualAid": "Mutual aid",
  "extras.theme.activism": "Activism",
  "extras.theme.queerProfessionals": "Queer professionals",
  "extras.theme.faithAndSpirituality": "Faith and spirituality",
  "extras.theme.outdoors": "Outdoors",
  "extras.themeGroup.whoItsFor": "Who it's for",
  "extras.themeGroup.language": "Language",
  "extras.themeGroup.accessAndComfort": "Access and comfort",
  "extras.themeGroup.moodAndPurpose": "Mood and purpose",
  "extras.contentNote.sexualContent": "Sexual content",
  "extras.contentNote.violence": "Violence",
  "extras.contentNote.transphobiaDiscussion": "Discussion of transphobia",
  "extras.contentNote.flashingLights": "Flashing lights",
  "extras.contentNote.loudSound": "Loud sound",
  "extras.contentNote.alcoholPresent": "Alcohol present",
  "extras.rsvpCutoff.atStart": "When it starts",
  "extras.rsvpCutoff.untilEnd": "When it ends",
  "extras.rsvpCutoff.oneHourBefore": "1 hour before",
  "extras.rsvpCutoff.dayBefore": "A day before",
  "extras.rsvpCutoff.threeDaysBefore": "3 days before",
  "extras.costKind.free": "Free",
  "extras.costKind.payWhatYouCan": "Pay what you can",
  "extras.costKind.fixed": "Fixed price",

  // ── Create-gathering wizard + host guide ──────────────────────────────────
  // steps/FormatPicker.tsx: picking a family and a format
  "create.step1.searchLabel": "Search every format",
  "create.step1.searchPlaceholder": "Picnic, karaoke, book club",
  "create.step1.searchResultsLabel": "Matching formats",
  "create.step1.searchEmpty":
    "Nothing matches that yet. Try another word, or pick a kind below.",
  "create.step1.familyLabel": "Kind of event",
  "create.step1.formatLabel": "Format",
  "create.step1.otherLabel": "Name your format",
  "create.step1.otherPlaceholder": "In a few words, what is it?",
  "create.step1.otherRequired": "Write what your event is, in a few words.",

  // steps/WhatChapter.tsx, CapacityStepperField.tsx, WhoChapter.tsx: the
  // family's own questions, and the two defaults it set
  "create.step3.formatDetailsLabel": "Format details",
  "create.step3.capHostHint": "This number includes you.",
  "create.step3.capIncludesHostHint": "This number includes the host.",
  "create.step3.capDefaultHint":
    "{count} is the usual size for this format. Change it freely.",
  "create.step3.attendeeCountLabel": "Show how many people are going",
  "create.step3.attendeeCountHint":
    "Most events show the count. Care and support events start with it hidden.",

  // BrowseFilterBar.tsx: the family chip row above the refine drawer
  "hub.browse.familyLabel": "Kind of event",
  "hub.browse.familyAny": "Any kind",

  // EditDetailsModal.tsx: family and format, editable after publishing
  "manage.editModal.fieldFamily": "Kind of event",
  "manage.editModal.fieldFormat": "Format",
  "manage.editModal.fieldFormatOther": "Name your format",
  "manage.editModal.familyNone": "Not set",
  "manage.editModal.formatNone": "Not set",

  // createGathering.data.ts — neighbourhoods not already in gatherings:hood.*
  "create.hood.intendente": "Intendente",
  "create.hood.santos": "Santos",
  "create.hood.online": "Online",
  "create.hood.otherInLisbon": "Other in Lisbon",

  // createGathering.data.ts — gathering languages
  "create.lang.bilingual": "PT / EN bilingual",
  "create.lang.ptOnly": "Portuguese only",
  "create.lang.enOnly": "English only",
  "create.lang.other": "Other",

  // CreateGatheringPage.tsx / CreateGatheringSuccess.tsx
  "create.eyebrow": "List your event",
  "create.title": "Create your <em>event.</em>",
  "create.toast.publishError": "Couldn't publish your event. Try again.",
  "create.toast.venueRefused":
    "Your event isn't live yet. The venue you picked can't be linked any more, so choose another one.",
  "create.toast.runByRefused":
    "That business can't be named as running this event. Pick another, or none.",
  "create.toast.published": "Your event is live",
  "create.success.title": "Your event <em>is live.</em>",
  "create.success.viewCta": "View on board",
  "create.success.eventCta": "See your event page",
  "create.nav.cancel": "Cancel",
  "create.nav.leaveConfirm":
    "You have an unpublished event here. Leave without saving it?",
  "create.nav.publish": "Publish event",
  "create.nav.continue": "Continue",

  // ── Create-gathering v2: six chapters, live preview, review and publish ───
  // CreateGatheringPage.tsx / CreateGatheringFields.tsx: the page lead, the rail, field chrome
  "create.v2.lead":
    "Five short chapters, then one last look before it goes live. The card on the right fills in as you go, so you can see exactly what the board will show.",
  "create.v2.rail.label": "Live preview",
  "create.v2.field.optional": "optional",

  // DraftResumeStrip.tsx / useCreateGatheringDraft.ts: saving and resuming a draft
  "create.v2.saved.saving": "Saving…",
  "create.v2.saved.label": "Saved · {age}",
  "create.v2.saved.retrying": "Not saved, retrying",
  "create.v2.saved.tooLarge": "Too long to save",
  "create.v2.saved.notSaved": "Not saved",
  "create.v2.saved.conflict": "Saving paused",
  "create.v2.draft.age.justNow": "just now",
  "create.v2.draft.age.minutes_one": "{count} min",
  "create.v2.draft.age.minutes_other": "{count} min",
  "create.v2.draft.age.hours_one": "{count} h",
  "create.v2.draft.age.hours_other": "{count} h",
  "create.v2.draft.age.days_one": "{count} day",
  "create.v2.draft.age.days_other": "{count} days",
  "create.v2.draft.resumeTitle": "Resume your draft?",
  "create.v2.draft.resumeSub": "{label} · {age}",
  "create.v2.draft.untitled": "Untitled draft",
  "create.v2.draft.resume": "Resume",
  "create.v2.draft.startFresh": "Start fresh",
  "create.v2.toast.draftResumed": "Draft resumed",
  "create.v2.toast.draftDiscardFailed":
    "We couldn't delete your old draft. It's still saved",
  // CreatorDraftNotice in the event wizard: staff can see a server draft
  "creatorDraftNote.body":
    "Our team can see this event draft, so we can help if you get stuck",

  // usePublishGathering.ts: a co-host invite that did not go out after publishing
  "create.v2.toast.cohostInviteFailed_one":
    "Your event is live, but 1 co-host invite didn't go through. You can invite them again from the manage page.",
  "create.v2.toast.cohostInviteFailed_other":
    "Your event is live, but {count} co-host invites didn't go through. You can invite them again from the manage page.",

  // CreateGatheringChapter.tsx / createGathering.data.ts: the six chapter heads
  "create.v2.chapter.what.title": "What are you <em>hosting?</em>",
  "create.v2.chapter.what.intro":
    "Pick the format that comes most naturally to you. The best events are the ones hosts actually enjoy running.",
  "create.v2.chapter.whenWhere.title": "When and <em>where?</em>",
  "create.v2.chapter.whenWhere.intro":
    "The neighbourhood is shown on the listing. The full address is only shared with confirmed attendees.",
  "create.v2.chapter.who.title": "Who is it <em>for?</em>",
  "create.v2.chapter.who.intro":
    "Set a realistic cap. It's easier to open more spots than to turn people away at the door.",
  "create.v2.chapter.access.title": "Can everyone <em>get in?</em>",
  "create.v2.chapter.access.intro":
    "Only tick what you can genuinely confirm. A “no” is as useful as a “yes”: attendees plan around both. “Not sure yet” stays visible on your event, so people can see it is still open.",
  "create.v2.chapter.care.title": "Taking <em>care.</em>",
  "create.v2.chapter.care.intro":
    "Two lines that set the tone. They show on your event page, so people know what to expect before they RSVP.",
  "create.v2.chapter.review.title": "Review and <em>publish.</em>",
  "create.v2.chapter.review.intro":
    "Everything you set, in one place. Check it over, and use Edit to change a part. Once you publish, it shows on the board straight away.",
  "create.v2.chapter.open": "Open",
  "create.v2.chapter.edit": "Edit",
  "create.v2.chapter.optional": "optional",
  "create.v2.chapter.done": "Done.",
  "create.v2.chapter.stillNeeded": "Still needed: {items}",

  // createGatheringChapters.ts: what Continue still needs, joined into chapter.stillNeeded
  "create.v2.need.format": "a format",
  "create.v2.need.title": "a name",
  "create.v2.need.date": "a date and start time in the future",
  "create.v2.need.joinLink": "a join link starting with http:// or https://",
  "create.v2.need.paymentLink": "a payment link that starts with https://",
  "create.v2.need.externalRsvpLink": "an RSVP link that starts with https://",
  "create.v2.need.recurrence": "a complete repeat schedule",

  // createGatheringChapters.ts: the one-line summary of a closed chapter
  "create.v2.summary.what.empty": "Format and name",
  "create.v2.summary.whenWhere.empty": "Date, time and place",
  "create.v2.summary.who.spots_one": "{count} spot",
  "create.v2.summary.who.spots_other": "{count} spots",
  "create.v2.summary.who.noCap": "No cap on spots",
  "create.v2.summary.who.externalRsvp": "RSVPs on {host}",
  "create.v2.summary.who.cohosts_one": "+{count} co-host",
  "create.v2.summary.who.cohosts_other": "+{count} co-hosts",
  "create.v2.summary.access.answered":
    "{confirmed} confirmed · {answered} of {total} answered",
  "create.v2.summary.access.empty": "Nothing answered yet",
  "create.v2.summary.care.houseRules": "House rules",
  "create.v2.summary.care.contentNotes_one": "{count} content note",
  "create.v2.summary.care.contentNotes_other": "{count} content notes",
  "create.v2.summary.care.questions_one": "{count} RSVP question",
  "create.v2.summary.care.questions_other": "{count} RSVP questions",
  "create.v2.summary.care.empty": "Optional: rules, notes, RSVP questions",
  "create.v2.summary.review.ready": "Ready to publish",
  "create.v2.summary.review.progress":
    "{met} of {total} details · {checked} of {pledges} confirmed",

  // CreateGatheringReviewRecap.tsx / CreateGatheringReviewGroups.tsx / CreateGatheringReviewParts.tsx / reviewRecapReadings.ts: chapter 6's recap
  "create.v2.review.group.what": "What",
  "create.v2.review.group.whenWhere": "When and where",
  "create.v2.review.group.who": "Who",
  "create.v2.review.group.access": "Access",
  "create.v2.review.group.care": "Care",
  "create.v2.review.edit": "Edit",
  "create.v2.review.editLabel": "Edit: {section}",
  "create.v2.review.notAdded": "Not added",
  "create.v2.review.needed": "Needed",
  "create.v2.review.row.format": "Format",
  "create.v2.review.row.description": "Description",
  "create.v2.review.row.cover": "Cover image",
  "create.v2.review.row.when": "Date and time",
  "create.v2.review.row.repeats": "Repeats",
  "create.v2.review.row.where": "Where",
  "create.v2.review.row.joinLink": "Join link",
  "create.v2.review.row.language": "Language",
  "create.v2.review.row.spots": "Spots",
  "create.v2.review.row.visibility": "Who can see it",
  "create.v2.review.row.community": "Community",
  "create.v2.review.row.cohosts": "Co-hosts",
  "create.v2.review.row.houseRules": "House rules",
  "create.v2.review.row.contentNotes": "Content notes",
  "create.v2.review.row.rsvpQuestions": "Asked on RSVP",
  "create.v2.review.value.added": "Added",
  "create.v2.review.value.oneDate": "One date only",
  "create.v2.review.value.on": "On",
  "create.v2.review.value.off": "Off",
  "create.v2.review.value.alwaysAsked": "{question} (always asked)",
  "create.v2.review.value.quoted": "“{text}”",
  // CreateGatheringReview.tsx: the list above the pledges
  "create.v2.review.missingLabel": "Still needed to publish",

  // CreateGatheringReview.tsx / CreateGatheringPublishParts.tsx: what publishing still needs, the two pledges, Publish
  "create.v2.ready.item.format": "Pick a format",
  "create.v2.ready.item.title": "Name your event",
  "create.v2.ready.item.date": "Date and start time in the future",
  "create.v2.ready.item.joinLink": "Join link starts with http:// or https://",
  "create.v2.ready.item.paymentLink": "Payment link starts with https://",
  "create.v2.ready.item.externalRsvpLink": "RSVP link starts with https://",
  "create.v2.ready.item.recurrence": "Repeat schedule is complete",
  "create.v2.ready.item.hood": "Neighbourhood chosen",
  "create.v2.ready.item.accessibility": "Accessibility answered",
  "create.v2.ready.item.cover": "Cover image added",
  "create.v2.ready.optional": "(optional)",
  "create.v2.ready.itemDone": "Done:",
  "create.v2.ready.itemTodo": "Still to do:",
  "create.v2.ready.go": "Go",
  "create.v2.ready.jumpHint": "Go to this field.",
  "create.v2.ready.pledgesLabel": "Before you publish",
  "create.v2.ready.hintReady":
    "Goes live on the board immediately. You can edit or cancel it from your event page.",
  "create.v2.ready.hintDetails_one": "{count} detail still needed",
  "create.v2.ready.hintDetails_other": "{count} details still needed",
  "create.v2.ready.hintConfirms_one": "{count} confirmation to tick",
  "create.v2.ready.hintConfirms_other": "{count} confirmations to tick",
  "create.v2.ready.publishing": "Publishing…",
  // CreateGatheringReadback.tsx: the host's accessibility answers, read back before publishing
  "create.v2.ready.accessAnswer": "{question}: {answer}",
  "create.v2.ready.accessNoteLabel": "Your note",
  "create.v2.ready.accessUnanswered_one": "{count} question not answered yet",
  "create.v2.ready.accessUnanswered_other":
    "{count} questions not answered yet",
  "create.v2.confirm.codeOfCare":
    "This event follows the QueerPulse Code of Care.",
  "create.v2.confirm.codeOfCareLink": "Read the Code of Care",
  "create.v2.confirm.accessibility":
    "The accessibility answers I gave are accurate to the best of my knowledge.",

  // CreateGatheringMobileBar.tsx: the sticky review and publish bar on small screens
  "create.v2.mobileBar.label": "Publish progress",
  "create.v2.mobileBar.ready": "<strong>Ready to publish</strong>",
  "create.v2.mobileBar.progress":
    "<strong>{met}/{total}</strong> details · <strong>{checked}/{pledges}</strong> confirmed",
  "create.v2.mobileBar.review": "Review",

  // preview/*: the live card, as the board and as confirmed attendees see it
  "create.v2.preview.eyebrow": "How it looks on the board",
  "create.v2.preview.titlePlaceholder": "Your title, said plainly",
  "create.v2.preview.modeLabel": "Preview as",
  "create.v2.preview.modeBoard": "On the board",
  "create.v2.preview.modeAttendees": "Attendees see",
  "create.v2.preview.cardLabel": "Preview of your event card",
  "create.v2.preview.coverFamily": "{family} · cover shows here",
  "create.v2.preview.coverEmpty": "Cover image shows here",
  "create.v2.preview.formatPlaceholder": "Format",
  "create.v2.preview.datePlaceholder": "Date",
  "create.v2.preview.weekdayMonth": "{weekday}, {month}",
  "create.v2.preview.timeWithNote": "{time} {note}",
  "create.v2.preview.dateAndTime": "{date} · {time}",
  "create.v2.preview.venueInHood": "{venue}, {hood}",
  "create.v2.preview.hoodPlaceholder": "Neighbourhood",
  "create.v2.preview.spots_one": "{count} spot",
  "create.v2.preview.spots_other": "{count} spots",
  "create.v2.preview.spotsNoWaitlist_one": "{count} spot · no waitlist",
  "create.v2.preview.spotsNoWaitlist_other": "{count} spots · no waitlist",
  "create.v2.preview.languageBilingual": "PT / EN",
  "create.v2.preview.repeatTag_one": "{cadence} · {count} date",
  "create.v2.preview.repeatTag_other": "{cadence} · {count} dates",
  "create.v2.preview.contentNotes": "Content notes: {notes}",
  "create.v2.preview.hostedBy": "Hosted by <b>{names}</b>",
  "create.v2.preview.hostYou": "You",
  "create.v2.preview.payWhatYouCanAmount": "Pay what you can · {amount}",
  "create.v2.preview.attendeesLabel": "Confirmed attendees also see",
  "create.v2.preview.joinLinkPlaceholder": "Join link (add before it starts)",
  "create.v2.preview.addressPlaceholder": "Full address",
  "create.v2.preview.rsvpsCloseAt": "RSVPs close {date}, {time}",
  "create.v2.preview.rsvpsCloseBefore": "RSVPs close: {cutoff}",
  "create.v2.preview.rsvpsOpenUntilEnd": "RSVPs stay open until it ends",
  "create.v2.preview.withWaitlist": "{line} · waitlist on",
  "create.v2.preview.askedOnRsvp": "Asked on RSVP:",
  "create.v2.preview.askedDietary": "Dietary needs",
  "create.v2.preview.askedPronouns": "Pronouns",
  "create.v2.preview.lockNote":
    "<b>The board shows the neighbourhood.</b> The full address goes to people who confirm.",

  // steps/WhatChapter.tsx, TitleField.tsx, CoverImageField.tsx, titleSuggestions.ts: chapter 1
  "create.v2.what.titleHint":
    "Say plainly what it is: “Thursday supper club, 8 seats” beats “An evening of connection”.",
  "create.v2.what.suggestionsLabel": "Try:",
  "create.v2.what.suggestion.atVenue": "{format} at {venue}",
  "create.v2.what.suggestion.weekday_one":
    "{weekday} {formatLower}, {count} seat",
  "create.v2.what.suggestion.weekday_other":
    "{weekday} {formatLower}, {count} seats",
  "create.v2.what.suggestion.inHood": "{format} in {hood}",
  "create.v2.what.suggestion.firstEdition": "{format}: first edition",
  "create.v2.what.coverLabel": "Cover image",
  "create.v2.what.coverPlaceholder": "Add a cover photo or poster",
  "create.v2.what.coverHint":
    "Cards with a photo get noticed on the board, and a vertical poster shows in full. Without one, your card is tinted in your format's colour.",
  "create.v2.what.themesLabel": "Themes",
  "create.v2.what.themesHint": "Shown on your card. Pick up to three.",
  "create.v2.what.descriptionOverBudget":
    "Board cards show about the first {budget} characters. The rest is still on the event's own page.",

  // steps/SameAsLastTimeStrip.tsx: chapter 2, reusing the last gathering's details
  "create.v2.when.lastTime.title": "Same as last time?",
  "create.v2.when.lastTime.use": "Use these",
  "create.v2.when.lastTime.notNow": "Not now",
  "create.v2.when.lastTime.spots_one": "{count} spot",
  "create.v2.when.lastTime.spots_other": "{count} spots",
  "create.v2.when.lastTime.toast": "Filled from your last event",

  // steps/PlaceFields.tsx: chapter 2, the address only confirmed attendees get
  "create.v2.when.addressLabel": "Full address",
  "create.v2.when.addressNote": "shared only with confirmed attendees",
  "create.v2.when.addressNoteLinkedVenue":
    "public, it's already on the business's page",
  "create.v2.when.addressFromListing": "From the {name} listing",
  "create.v2.when.directionsLabel": "Getting there",

  // steps/DateNotes.tsx: chapter 2, notes on the chosen date
  "create.v2.when.note.holiday":
    "<strong>{name}.</strong> A public holiday: shops close early and some venues shut. Good for a long lunch, harder for a late one.",
  "create.v2.when.note.clash":
    "<strong>{title}</strong> starts at {time} in {hood} that day. Same crowd, same neighbourhood: consider another time or co-hosting.",
  "create.v2.when.note.lateSunday":
    "Late Sunday: the last metro is around 01:00, and evening events draw fewer people on Sundays.",

  // steps/dateNotes.data.ts: fixed-date Portuguese public holidays, plus Santo António
  "create.v2.when.holiday.newYear": "New Year's Day",
  "create.v2.when.holiday.freedomDay": "Freedom Day (25 de Abril)",
  "create.v2.when.holiday.labourDay": "Labour Day",
  "create.v2.when.holiday.portugalDay": "Portugal Day",
  "create.v2.when.holiday.santoAntonio": "Santo António, Lisbon's festas",
  "create.v2.when.holiday.assumption": "Assumption Day",
  "create.v2.when.holiday.republicDay": "Republic Day",
  "create.v2.when.holiday.allSaints": "All Saints' Day",
  "create.v2.when.holiday.restoration": "Restoration of Independence",
  "create.v2.when.holiday.immaculateConception": "Immaculate Conception",
  "create.v2.when.holiday.christmas": "Christmas Day",

  // steps/RepeatsFields.tsx / SeriesPreview.tsx: chapter 2, a repeating gathering
  "create.v2.when.repeatsDescription":
    "A standing weekly or monthly meetup. Each date publishes as its own event, with its own RSVPs.",
  "create.v2.when.series.empty":
    "Set the date above and the series will show here.",
  "create.v2.when.series.summary":
    "<strong>{dates}</strong> · {first}<arrow>to</arrow>{last}. Each publishes as its own event.",
  "create.v2.when.series.listLabel": "Every date in the series",
  "create.v2.when.series.dates_one": "{count} date",
  "create.v2.when.series.dates_other": "{count} dates",
  "create.v2.when.series.weekday.sunday_one": "{count} Sunday",
  "create.v2.when.series.weekday.sunday_other": "{count} Sundays",
  "create.v2.when.series.weekday.monday_one": "{count} Monday",
  "create.v2.when.series.weekday.monday_other": "{count} Mondays",
  "create.v2.when.series.weekday.tuesday_one": "{count} Tuesday",
  "create.v2.when.series.weekday.tuesday_other": "{count} Tuesdays",
  "create.v2.when.series.weekday.wednesday_one": "{count} Wednesday",
  "create.v2.when.series.weekday.wednesday_other": "{count} Wednesdays",
  "create.v2.when.series.weekday.thursday_one": "{count} Thursday",
  "create.v2.when.series.weekday.thursday_other": "{count} Thursdays",
  "create.v2.when.series.weekday.friday_one": "{count} Friday",
  "create.v2.when.series.weekday.friday_other": "{count} Fridays",
  "create.v2.when.series.weekday.saturday_one": "{count} Saturday",
  "create.v2.when.series.weekday.saturday_other": "{count} Saturdays",

  // steps/WhoChapter.tsx, CapacityStepperField.tsx, CostKindField.tsx, CohostPickerField.tsx: chapter 3
  "create.v2.who.capacityDecrease": "Fewer spots",
  "create.v2.who.capacityIncrease": "More spots",
  "create.v2.who.costDetailLabel": "What people should expect to pay",
  "create.v2.who.costPlaceholderPayWhatYouCan":
    "e.g. 5 to 15 EUR sliding scale",
  "create.v2.who.costPlaceholderFixed": "e.g. 8 EUR at the door",
  "create.v2.who.costHint": "Your own words. Nobody pays through QueerPulse.",
  "create.v2.who.cohostsLabel": "Co-hosts",
  "create.v2.who.cohostsPlaceholder": "Search your network",
  "create.v2.who.cohostsHint":
    "They get an invite to co-host once you publish.",
  "create.v2.who.cohostsResultsLabel": "People in your network",
  "create.v2.who.cohostsNoMatch": "No one by that name in your network.",
  "create.v2.who.cohostsNoConnections":
    "Your connections show up here once you have some.",
  "create.v2.who.cohostsLoading": "Loading your network…",
  "create.v2.who.cohostsLoadError": "Your network didn't load.",
  "create.v2.who.cohostsPickedLabel": "Co-hosts you picked",
  "create.v2.who.cohostRemove": "Remove {name}",
  "create.v2.who.waitlistTitle": "Waitlist when full",
  "create.v2.who.waitlistDescription":
    "People queue for a spot and get told the moment one opens.",
  "create.v2.who.rsvpCutoffLabel": "RSVPs close",
  "create.v2.who.communityLabel": "Host it with a community",
  "create.v2.who.runByLabel": "Run by one of your businesses",
  "create.v2.who.runByHint": "Your event page links to the business you pick.",
  "create.v2.who.runByNone": "No business",
  "create.v2.who.runByPrefilled":
    "We filled in the meeting point from {name}. You can change it.",
  "create.v2.who.runByVenueLinked":
    "We set the venue and address to {name}. You can change them.",
  "create.v2.who.runByRefused":
    "This business can't run this event. Pick another, or none.",
  "create.v2.who.paymentLinkLabel": "Payment link",
  "create.v2.who.paymentLinkHint":
    "A page where guests can pay you, such as a Revolut, PayPal or Ko-fi link.",
  "create.v2.who.paymentLinkPlaceholder": "https://revolut.me/yourname",
  "create.v2.who.paymentLinkNotHttps":
    "Payment links need https:// at the start.",
  "create.v2.who.paymentLinkNoDomain":
    "Add the full address, such as revolut.me/yourname.",
  "create.v2.who.paymentLinkTooLong":
    "Payment links can be up to 500 characters long.",
  "create.v2.who.paymentLinkUnparseable":
    "This link has characters a web address can't hold, such as spaces.",
  "create.v2.who.paymentInstructionsLabel": "Payment instructions",
  "create.v2.who.paymentInstructionsPlaceholder":
    "MB WAY to 912 345 678 with your name, or cash at the door",
  "create.v2.who.externalRsvpTitle": "RSVPs happen on another site",
  "create.v2.who.externalRsvpDescription":
    "Guests RSVP on your link, so spots and the waitlist come off this event. They can still mark themselves going here for the address and reminders.",
  "create.v2.who.externalRsvpLinkLabel": "RSVP link",
  "create.v2.who.externalRsvpLinkPlaceholder": "shotgun.live/events/your-event",
  "create.v2.who.externalRsvpLinkEmpty":
    "Add the link where guests RSVP, or switch this off",
  "create.v2.who.externalRsvpLinkNotHttps":
    "The RSVP link must start with https://",
  "create.v2.who.externalRsvpLinkNoDomain":
    "The RSVP link needs a full web address, like shotgun.live/events/your-event",
  "create.v2.who.externalRsvpLinkTooLong":
    "The RSVP link is longer than 500 characters",
  "create.v2.who.externalRsvpLinkUnparseable":
    "That RSVP link is not a web address we can open",

  // steps/AccessChapter.tsx: chapter 4
  "create.v2.access.questionsLabel": "Six questions",
  "create.v2.access.answeredCount": "{answered} of {total} answered",
  "create.v2.access.notesLabel": "Accessibility notes",

  // steps/CareChapter.tsx / careChapter.data.ts: chapter 5
  "create.v2.care.houseRulesLabel": "House rules",
  "create.v2.care.houseRulesPlaceholder": "e.g. No phones at the table",
  "create.v2.care.contentNotesLabel": "Content notes",
  "create.v2.care.askOnRsvpLabel": "Ask on RSVP",
  "create.v2.care.question.dietary.title": "Dietary needs",
  "create.v2.care.question.dietary.description": "Allergies, vegan, halal…",
  "create.v2.care.question.pronouns.title": "Pronouns",
  "create.v2.care.question.pronouns.description":
    "So name tags and introductions land right.",
  "create.v2.care.question.access.title": "Access needs",
  "create.v2.care.question.access.alwaysAsked":
    "Always asked, so nobody has to explain their needs twice.",
  "create.v2.care.customQuestionLabel": "Your own question",
  "create.v2.care.customQuestionPlaceholder": "e.g. What will you bring?",

  // CreateGatheringSuccess.tsx / shareKit/*: the published screen and the share kit
  "create.v2.success.lead":
    "It is on the board now. RSVPs show up in your notifications, and the full address goes only to confirmed attendees.",
  "create.v2.success.leadSeries":
    "{dateCount} dates are on the board. RSVPs show up in your notifications, and the full address goes only to confirmed attendees.",
  "create.v2.success.shareLabel": "Share your event",
  "create.v2.success.copyLink": "Copy link",
  "create.v2.success.linkCopied": "Link copied",
  "create.v2.success.copyFallback": "Copy this link to share it: {url}",
  "create.v2.success.whatsApp": "Share on WhatsApp",
  "create.v2.success.opensInNewTab": "(opens in a new tab)",
  "create.v2.success.storyImage": "Story image",
  "create.v2.success.storyImageBusy": "Making the image",
  "create.v2.success.storyFailed":
    "The story image could not be made. Try again.",
  "create.v2.success.addToCalendar": "Add to calendar",
  "create.v2.success.calendarDownloaded": "Calendar file downloaded",
  "create.v2.success.calendarSeriesNote_one":
    "Google, Outlook and Yahoo add the first date. Apple or the calendar file adds {count} date.",
  "create.v2.success.calendarSeriesNote_other":
    "Google, Outlook and Yahoo add the first date. Apple or the calendar file adds all {count}.",
  "create.v2.success.storyPreviewTitle": "Your story image",
  "create.v2.success.storyPreviewSub":
    "Sized for Instagram and WhatsApp stories.",
  "create.v2.success.storyPreviewAlt": "Story image for {title}",
  "create.v2.success.storySpots_one": "{count} spot",
  "create.v2.success.storySpots_other": "{count} spots",
  "create.v2.success.storyPlaceFallback": "Lisbon",

  // steps/FormatPicker.tsx, TitleField.tsx, WhatChapter.tsx: chapter 1
  "create.step1.typeRequired": "Pick a format to get started.",
  "create.step1.familyRequired": "Pick a kind of event to see its formats.",
  "create.step1.titleLabel": "Event title",
  "create.step1.titlePlaceholder":
    "A clear, specific title that says exactly what it is",
  "create.step1.descLabel": "Short description",
  "create.step1.descPlaceholder":
    "What will people do? What should they expect? What makes this event worth attending?",

  // steps/ScheduleFields.tsx, PlaceFields.tsx: chapter 2, date and place
  "create.step2.dateLabel": "Starts",
  "create.step2.dateRequired":
    "Pick a date and start time in the future so people can plan to come.",
  "create.step2.endTimeLabel": "Ends",
  // Sits under the two time fields and describes the end one, so a screen
  // reader hears the length and the midnight roll-over as part of the field.
  "create.step2.duration": "Runs {duration}",
  "create.step2.endsNextDay": "ends the next day",
  "create.step2.hoodLabel": "Neighbourhood",
  "create.step2.hoodPlaceholder": "Select…",
  "create.step2.venueLabel": "Venue name",
  "create.step2.addressPlaceholder": "Street address",
  "create.step2.directionsPlaceholder":
    "e.g. Ring the bell on the left, 5 min walk from Intendente metro",

  // steps/RepeatsFields.tsx: chapter 2, repeats (MSG-10)
  "create.step2b.toggle": "This event repeats",
  "create.step2b.cadenceLabel": "How often",
  "create.step2b.endTypeLabel": "Ends",
  "create.step2b.endType.count": "After a number of dates",
  "create.step2b.endType.date": "On a date",
  "create.step2b.endCountLabel": "Number of dates",
  "create.step2b.endCountHint": "Between 2 and {max} dates.",
  "create.step2b.endUntilLabel": "Last possible date",
  "create.step2b.invalidHint":
    "Pick a number of dates or an end date after your event's start.",
  "create.repeats.cadence.weekly": "Weekly",
  "create.repeats.cadence.biweekly": "Every 2 weeks",
  "create.repeats.cadence.monthly": "Monthly",

  // steps/CapacityStepperField.tsx, WhoChapter.tsx, AccessChapter.tsx and
  // EditDetailsModal.tsx: chapters 3 and 4
  "create.step3.capLabel": "Capacity",
  "create.step3.capPlaceholder": "No limit",
  "create.step3.langLabel": "Language",
  "create.step3.notesPlaceholder":
    "Anything else attendees should know: steps, parking, sound level…",
  "create.step3.communityLabel": "Host it with a community (optional)",
  "create.step3.communityNone": "No community",
  "create.step3.communityHint":
    "Shows the community's name on the event. Only communities you run or moderate are listed. It doesn't change who can see it; you choose that just below.",

  // AudienceScopeField.tsx: shared by the create wizard (chapter 3) and the
  // manage-gathering edit modal.
  "audienceScope.label": "Who can see this event?",
  "audienceScope.hint":
    "Choose how wide this reaches. You can change it anytime.",
  "audienceScope.members.label": "Public",
  "audienceScope.members.helper":
    "Anyone on QueerPulse can find this and RSVP.",
  "audienceScope.extendedNetwork.label": "Connections of connections",
  "audienceScope.extendedNetwork.helper":
    "People your connections know can find this: friends of friends only.",
  "audienceScope.network.label": "Network only",
  "audienceScope.network.helper": "Only people you're connected to.",
  "audienceScope.community.label": "Community members",
  "audienceScope.community.helper":
    "Only members of the community you're hosting it with.",
  "audienceScope.inviteOnly.label": "Invite only",
  "audienceScope.inviteOnly.helper": "Only the people you invite.",

  // hostPage.data.ts — type cards (step 1)
  "host.typeCard.supperClub.body":
    "Intimate, hosted in your home or borrowed kitchen. 8–14 people. The model Tomás uses, and it works because it's personal.",
  "host.typeCard.studioVisit.body":
    "Open your workspace to people who'd genuinely want to see it. Low logistics, high value. Works especially well for makers.",
  "host.typeCard.skillsSession.body":
    "Teach something you know. An hour of practical knowledge shared is worth more than most workshops that cost money.",
  "host.typeCard.screeningTalk.body":
    "A film, a documentary, a conversation with someone interesting. A projector and a living room is enough.",

  // HostPage.tsx
  "host.hero.eyebrow": "For members",
  "host.hero.title": "Host an event <em>for your people.</em>",
  "host.hero.lead":
    "You don't need a venue budget, a committee, or a plan. You need a date, a few chairs, and something worth gathering for. This guide walks you through the rest.",
  "host.outro.title": "The best events are the ones <em>that happen.</em>",
  "host.outro.sub": "Start small, start soon. The community is here.",
  "host.createGatheringCta": "Create your event",

  // HostSteps.tsx — step 1
  "host.step1.title": "Decide what kind of <em>event</em> you want",
  "host.step1.body":
    "The format shapes everything else. A dinner for eight is a completely different project from a workshop for thirty. Start with what you're actually good at and what feels manageable without help.",
  "host.step1.tip.head": "Start smaller than you think",
  "host.step1.tip.body":
    "Every experienced host will tell you the same thing: your first event should be half the size you're imagining. Six people is plenty. Get the format right, then scale.",

  // HostSteps.tsx — step 2
  "host.step2.title": "Find the <em>right space</em>",
  "host.step2.body":
    "Your home is usually the best option for small events. It's free, flexible, and signals that this is a community event. For larger events, the network has access to several partner spaces across the city.",
  "host.step2.list.small":
    "<b>Under 12 people:</b> home or studio is ideal. Ask the board if you need a kitchen or a projector you don't have.",
  "host.step2.list.medium":
    "<b>12–30 people:</b> partner spaces in Mouraria, Príncipe Real, and Marvila. Post on the board asking for leads.",
  "host.step2.list.large":
    "<b>Over 30:</b> talk to us first. We can help connect you with spaces and potentially co-host.",
  "host.step2.tip.head": "Post on the board",
  "host.step2.tip.body":
    "If you're looking for a space, post it as an Ask. Members regularly offer their studios, kitchens, and rooftops for community events.",

  // HostSteps.tsx — step 3
  "host.step3.title": "Invite people <em>thoughtfully</em>",
  "host.step3.body":
    'Events work because the room is curated, whatever its size. Think about who you\'re inviting and why: focus on "who would get something from being in this room together" over "who do I owe."',
  "host.step3.list.clear":
    "Be clear about what the event is, how long, and what people should bring or expect.",
  "host.step3.list.location":
    "Share the location only with confirmed attendees, keeping it off the public listing.",
  "host.step3.list.cap":
    "Set a realistic cap and stick to it. Turning people away is fine. Overcrowding isn't.",

  // HostSteps.tsx — step 4
  "host.step4.title": "On the <em>day</em>",
  "host.step4.body":
    "What matters most is the atmosphere when people arrive, more than the logistics. The first ten minutes determine whether someone feels welcome or like they've walked into the wrong room.",
  "host.step4.list.greet":
    "Greet people at the door. Introduce people to each other by name and with a reason.",
  "host.step4.list.activity":
    "Have something for people to do or hold in the first five minutes.",
  "host.step4.list.dontManage":
    "Don't try to manage the conversation too much. Open the room; don't run a panel.",
  "host.step4.tip.head": "On safety at events",
  "host.step4.tip.body":
    "If you're hosting at your home, you have the right to ask anyone to leave at any time, for any reason. The QueerPulse Code of Care applies.",

  // HostSteps.tsx — step 5
  "host.step5.title": "After it's <em>over</em>",
  "host.step5.body1":
    "Write a brief note on the event listing: what happened, how it went. This helps people who couldn't make it and gives future hosts a sense of what works.",
  "host.step5.body2":
    "If you want to make it recurring, list it on the QueerPulse events board. We'll help you find attendees and build the kind of trusted event that becomes a fixture in the community's calendar.",
  "host.step5.cta": "Tell us how it went",

  // HostSidebar.tsx
  "host.sidebar.readyTitle": "Ready to list your event?",
  "host.sidebar.readyBody":
    "Once you have a date, a format, and a rough idea of who you're inviting, you can list it on the QueerPulse events page.",
  "host.sidebar.spacesTitle": "Partner spaces",
  "host.sidebar.spacesBody":
    "Spaces that have hosted QueerPulse events and are open to hosting more.",
  "host.sidebar.capacity": "up to {max}",

  // ── Add a month of events (addMonth/) ──────────────────────────────────────
  // /create-gathering/month: many dated events copied from one starting
  // event. `error.*` names each EventBatchFailureReason (eventBatchErrors.ts).
  "addMonth.entry.cta": "Add a month of events",
  "addMonth.entry.fromEventCta": "Add a month from this event",
  "addMonth.page.eyebrow": "Hosting",
  "addMonth.page.title": "Add a month of events",
  "addMonth.page.lede":
    "Set the shared details once, then give each date its own title, description and photo.",
  "addMonth.noAccess.backToHost": "Back to hosting",
  "addMonth.draft.title": "Pick up your month where you left off?",
  "addMonth.draft.label_one": "{count} date",
  "addMonth.draft.label_other": "{count} dates",
  "addMonth.template.heading": "Start from an event",
  "addMonth.template.lede":
    "Pick one of your events. Every date copies its details.",
  "addMonth.template.online": "Online",
  "addMonth.template.changeTemplate": "Use a different event",
  "addMonth.template.loadMore": "Show more events",
  "addMonth.template.loadingMore": "Loading more events",
  "addMonth.template.loadingList": "Loading your events",
  "addMonth.template.loadFailed":
    "We couldn't load your events. Check your connection and try again.",
  "addMonth.template.retry": "Try again",
  "addMonth.template.loading": "Loading the event's details",
  "addMonth.template.empty.title": "No events to start from yet",
  "addMonth.template.empty.body":
    "Create your first event, then come back to add a month from it.",
  "addMonth.template.empty.cta": "Create an event",
  "addMonth.template.summary.heading": "Every date shares",
  "addMonth.template.summary.edit": "Edit place and cost",
  "addMonth.template.summary.doneEditing": "Done editing",
  "addMonth.template.summary.row.format": "Format",
  "addMonth.template.summary.row.place": "Place",
  "addMonth.template.summary.row.times": "Time",
  "addMonth.template.summary.row.cost": "Cost",
  "addMonth.template.summary.row.payment": "How guests pay",
  "addMonth.template.summary.row.rsvpCutoff": "RSVPs close",
  "addMonth.template.summary.row.capacity": "Capacity",
  "addMonth.template.summary.row.visibility": "Who can see it",
  "addMonth.template.summary.row.community": "Community",
  "addMonth.template.summary.row.runBy": "Run by",
  "addMonth.template.summary.row.careNotes": "Care notes",
  "addMonth.template.summary.row.houseRules": "House rules",
  "addMonth.template.summary.row.accessibility": "Accessibility",
  "addMonth.template.summary.noLimit": "No limit",
  "addMonth.template.summary.none": "None",
  "addMonth.template.summary.times": "{start} to {end}",
  "addMonth.template.summary.timesNoEnd": "From {start}",
  "addMonth.template.summary.timesPointer": "Set on the dates below",
  "addMonth.template.summary.accessibilityAnswered":
    "{answered} of {total} questions answered",
  "addMonth.template.summary.editElsewhere":
    "To change anything else, edit {title} first, or edit each event after publishing.",
  "addMonth.template.summary.editElsewhereUnnamed":
    "To change anything else, edit the starting event first, or edit each event after publishing.",
  "addMonth.template.summary.notCopied":
    "Co-hosts, guest communities, quizzes and Go together are set per event after publishing.",
  "addMonth.template.notice.runBy.notManager":
    "These events won't be run by {name}, because you don't manage it.",
  "addMonth.template.notice.runBy.notManagerUnnamed":
    "These events won't be run by the business on the starting event, because you don't manage it.",
  "addMonth.template.notice.runBy.unavailable":
    "These events won't be run by {name}, because it's no longer open in the directory.",
  "addMonth.template.notice.runBy.unavailableUnnamed":
    "These events won't be run by the business on the starting event, because it's no longer open in the directory.",
  "addMonth.template.notice.community.notModerator":
    "These events won't be posted in {name}, because you're not a moderator there.",
  "addMonth.template.notice.community.notModeratorUnnamed":
    "These events won't be posted in the starting event's community, because you're not a moderator there.",
  "addMonth.template.notice.community.unavailable":
    "These events won't be posted in {name}, because that community is no longer active.",
  "addMonth.template.notice.community.unavailableUnnamed":
    "These events won't be posted in the starting event's community, because that community is no longer active.",
  "addMonth.template.notice.venueLink":
    "{venue} left the directory, so these events show the venue name with no directory link.",
  "addMonth.template.notice.venueLinkUnnamed":
    "The starting event's venue left the directory, so these events show the venue name with no directory link.",
  "addMonth.edit.placeHeading": "Place",
  "addMonth.edit.costHeading": "Cost",
  "addMonth.edit.resetToTemplate": "Use the starting event's place and cost",
  "addMonth.dates.heading": "Pick the dates",
  "addMonth.dates.lede":
    "Tap each date you want an event on. You can move on to the next month too.",
  "addMonth.calendar.previousMonth": "Previous month",
  "addMonth.calendar.nextMonth": "Next month",
  "addMonth.calendar.count_one": "{count} date picked",
  "addMonth.calendar.count_other": "{count} dates picked",
  "addMonth.calendar.cap": "You can add up to {limit} dates at a time.",
  "addMonth.calendar.windowHint":
    "Dates from today up to {lastDate} can be picked.",
  "addMonth.times.heading": "Time for every date",
  "addMonth.times.startLabel": "Starts at",
  "addMonth.times.endLabel": "Ends at",
  "addMonth.times.endsNextDay": "Ends the next day",
  "addMonth.times.zoneNote":
    "Times are in {timezone}, the time zone of the event you started from.",
  "addMonth.cover.heading": "Cover photo for every date",
  "addMonth.cover.fromTemplate": "The cover of {title}",
  "addMonth.cover.none":
    "{title} has no cover, so dates without their own photo publish with no cover.",
  "addMonth.cover.replace": "Replace the shared cover",
  "addMonth.cover.useTemplate": "Use the starting event's cover",
  "addMonth.cover.added": "Photo added",
  "addMonth.rows.heading": "One event per date",
  "addMonth.rows.empty":
    "Pick dates on the calendar and a card appears here for each one.",
  "addMonth.row.cardLabel": "Event on {date}",
  "addMonth.row.titleLabel": "Title",
  "addMonth.row.descriptionLabel": "Description",
  "addMonth.row.sameAsTemplate": "Same as the starting event",
  "addMonth.row.titleMissing": "Add a title for this date.",
  "addMonth.row.descriptionMissing": "Add a description for this date.",
  "addMonth.row.startPassed":
    "This start time has already passed. Pick a later time.",
  "addMonth.row.photo.shared": "Shared cover",
  "addMonth.row.photo.useDifferent": "Use a different photo",
  "addMonth.row.photo.closePicker": "Close photo picker",
  "addMonth.row.photo.change": "Change photo",
  "addMonth.row.photo.useShared": "Use the shared cover",
  "addMonth.row.photo.added": "Photo added",
  "addMonth.row.time.shared": "{start} to {end}",
  "addMonth.row.time.sharedNoEnd": "From {start}",
  "addMonth.row.time.nextDay": "ends the next day",
  "addMonth.row.time.change": "Change time for this date",
  "addMonth.row.time.useShared": "Use the shared time",
  "addMonth.row.time.startLabel": "Starts at",
  "addMonth.row.time.endLabel": "Ends at",
  "addMonth.row.remove": "Remove this date",
  "addMonth.publish.heading": "Publish",
  "addMonth.publish.button_one": "Publish {count} event",
  "addMonth.publish.button_other": "Publish {count} events",
  "addMonth.publish.publishing_one": "Publishing {count} event",
  "addMonth.publish.publishing_other": "Publishing {count} events",
  "addMonth.publish.allTogether":
    "Every date publishes together. If one can't, none are published.",
  "addMonth.publish.pledges.codeOfCare":
    "These events follow the QueerPulse Code of Care.",
  "addMonth.publish.pledges.accessibility":
    "The accessibility answers on these events are accurate to the best of my knowledge.",
  "addMonth.publish.block.noTemplate": "Pick an event to start from first.",
  "addMonth.publish.block.templateLoading":
    "The starting event is still loading. Publish once its details show.",
  "addMonth.publish.block.noDates": "Pick at least one date on the calendar.",
  "addMonth.publish.block.sharedInvalid":
    "Fix the place or cost details first.",
  "addMonth.publish.block.rowsInvalid_one":
    "{count} date needs a change before publishing.",
  "addMonth.publish.block.rowsInvalid_other":
    "{count} dates need a change before publishing.",
  "addMonth.publish.block.pledgesOpen": "Tick both pledges to publish.",
  "addMonth.results.title_one": "{count} event <em>published</em>",
  "addMonth.results.title_other": "{count} events <em>published</em>",
  "addMonth.results.lede":
    "Each one is its own event now. Edit, cancel or delete any of them on its own page.",
  "addMonth.results.goToEvents": "Go to your events",
  "addMonth.results.addAnother": "Add another month",
  "addMonth.results.titleUnlisted": "Your month is <em>published</em>",
  "addMonth.results.unlistedLede":
    "Each date is its own event now. Find them all on your events page.",
  "addMonth.failure.title": "Nothing was published",
  "addMonth.failure.markedRow": "We marked the date that needs a change.",
  "addMonth.failure.titleUnconfirmed": "We couldn't confirm your month",
  "addMonth.toast.published_one": "{count} event published",
  "addMonth.toast.published_other": "{count} events published",
  "addMonth.error.noAccess":
    "Adding a month of events is switched on per member while we try it out. Ask our team to switch it on for you.",
  "addMonth.error.templateNotFound":
    "The event you started from can no longer be used. It may have been cancelled or taken down, or you no longer host or co-host it. Pick another event.",
  "addMonth.error.communityOnly":
    "The event you started from is only for members of {communityName}, and only its moderators can post events there. Pick another event.",
  "addMonth.error.communityOnlyUnnamed":
    "The starting event is only for members of a community you can't post in anymore, so these events can't be published.",
  "addMonth.error.tooManyDates":
    "You can add up to {limit} dates at a time. Remove some dates and publish again.",
  "addMonth.error.duplicateDate":
    "{date} appears twice. Each date holds one event.",
  "addMonth.error.dateInPast":
    "The start time on {date} has already passed. Pick a later time or remove that date.",
  "addMonth.error.dateTooFar":
    "{date} is more than 12 months away. The last date you can add is {lastDate}.",
  "addMonth.error.rowInvalid":
    "The times on {date} don't work: the end has to come after the start.",
  "addMonth.error.venueNotFound":
    "The venue you picked is no longer listed in the directory. Pick another venue or type its name.",
  "addMonth.error.restricted":
    "Your account is restricted right now, so you can't publish events. Your notifications explain why.",
  "addMonth.error.membershipInactive":
    "Your membership isn't active right now, so you can't publish events.",
  "addMonth.error.coverNotYours":
    "One of the photos was uploaded by someone else, so nothing was published. Upload that photo yourself and publish again.",
  "addMonth.error.rateLimited":
    "You've published several months in a short time. Wait a few minutes, then publish again.",
  "addMonth.error.invalid":
    "Something on the page didn't pass our checks, most likely the place or payment links, a title or a description, so check those and publish again.",
  "addMonth.error.signedOut":
    "Your session ended. Sign in again, then publish. Your dates are saved on this device.",
  "addMonth.error.offline":
    "You're offline, so this month may not have reached us. Once you're connected, check your events before publishing again.",
  "addMonth.error.unreachable":
    "We couldn't reach QueerPulse, so this month may or may not be published. Check your events before publishing again.",
  "addMonth.error.server":
    "Our server had a problem, so this month may or may not be published. Check your events before publishing again.",
  "addMonth.error.refused":
    "The server refused this request (error {status}). Your dates are saved on this device.",
  "addMonth.error.timedOut":
    "We didn't hear back in time, so this month may already be published. Check your events before publishing again.",
  "addMonth.error.unreadableAnswer":
    "The server answered, but we couldn't read its reply, so this month may already be published. Check your events before publishing again.",
  "addMonth.error.read.offline":
    "We couldn't load the starting event because you're offline. Check your connection and try again.",
  "addMonth.error.read.unreachable":
    "We couldn't load the starting event because QueerPulse could not be reached. Try again.",
  "addMonth.error.read.server":
    "We couldn't load the starting event because our server had a problem. Try again.",
  "addMonth.error.read.signedOut":
    "Your session ended, so we couldn't load the starting event. Sign in again to keep going.",
  "addMonth.error.read.rateLimited":
    "We couldn't load the starting event because of too many requests in a short time. Wait a few minutes, then try again.",
  "addMonth.error.read.refused":
    "The server refused to load the starting event (error {status}). Try again or pick another event.",
  "addMonth.error.read.timedOut":
    "Loading the starting event took too long. Try again.",
  "addMonth.error.plain.duplicateDate":
    "One of the dates appears twice. Each date holds one event.",
  "addMonth.error.plain.dateInPast":
    "The start time on one of the dates has already passed. Pick a later time or remove that date.",
  "addMonth.error.plain.dateTooFar":
    "One of the dates is more than 12 months away. Pick dates within the next 12 months.",
  "addMonth.error.plain.rowInvalid":
    "The times on one of the dates don't work: the end has to come after the start.",
  "addMonth.error.tooLarge":
    "This month has too much text to publish in one go. Shorten a few descriptions, or publish some dates now and the rest after.",

  // ── Host dashboard, manage, cohosts, QR, album ────────────────────────────

  // ── Manage page header (ManageGatheringPage) ────────────────────────────────
  "manage.eyebrow": "Hosting",
  "manage.status.approvedDaysToGo_one": "Approved · {count} day to go",
  "manage.status.approvedDaysToGo_other": "Approved · {count} days to go",
  "manage.actions.editDetails": "Edit details",
  "manage.actions.messageAttendees": "Message attendees",
  "manage.actions.openCheckin": "Open check-in",
  "manage.linkCopiedToast": "Link copied!",
  "manage.linkCopyFailedToast":
    "We couldn't reach your clipboard. Copy the link from the share card instead.",

  // ── Prototype pages: live-mode coming-soon (demo-only, no live gathering) ─────
  "prototypeComingSoon.browseCta": "Browse events",

  // ── Manage: overview tab ─────────────────────────────────────────────────────
  "manage.overview.stat.going": "Going",
  "manage.overview.stat.waitlist": "Waitlist",
  "manage.overview.stat.spotsLeft": "Spots left",
  "manage.overview.statsLoadError":
    "We could not load the guest counts for this event",
  "manage.details.date": "Date",
  "manage.details.time": "Time",
  "manage.details.venue": "Venue",
  "manage.details.runBy": "Run by",
  "manage.details.runByNone": "No business",
  "manage.details.capacity": "Capacity",
  "manage.details.capacityValue_one": "{count} person",
  "manage.details.capacityValue_other": "{count} people",
  "manage.details.capacityUnlimited": "No limit",
  "manage.overview.editCta": "Edit",
  "manage.overview.descriptionLabel": "Description",
  "manage.overview.editAria": "Edit {label}",
  "manage.overview.savedToast": "Saved. It's live on the listing.",
  "manage.overview.lastEdited": "Last edited {time}",

  // ── Manage: attendees tab ────────────────────────────────────────────────────
  "manage.attendees.searchPlaceholder": "Search attendees…",
  "manage.attendees.exportCta": "Export list",
  "manage.attendees.exportedToast": "CSV exported",
  "manage.attendees.inviteCta": "Invite members",
  "manage.attendees.goingHeading_one": "Going ({count})",
  "manage.attendees.goingHeading_other": "Going ({count})",
  "manage.attendees.waitlistHeading_one": "Waitlist ({count})",
  "manage.attendees.waitlistHeading_other": "Waitlist ({count})",
  "manage.attendees.loadMoreCta": "Load more",
  "manage.attendees.loadingMore": "Loading…",
  "manage.attendees.removeAria": "Remove {name} from guest list",
  "manage.attendees.hostTag": "Host",
  "manage.attendees.removeCta": "Remove",
  "manage.attendees.removedToast": "Removed from guest list",
  "manage.attendees.promoteAria": "Promote {name} to guest list",
  "manage.attendees.promoteCta": "Promote",
  "manage.attendees.promotedToast": "{name} promoted to guest list",
  "manage.attendees.actionErrorToast": "That didn't go through. Try again.",
  "manage.attendees.invitedBy": "Invited by {name}",

  // ── Manage: requests (members asking to bring a connection) ─────────────────
  "manage.requests.heading": "Requests",
  "manage.requests.sub":
    "People coming to this event asked to bring a connection. The connection hears nothing unless you approve.",
  "manage.requests.tabBadge_one": "{count} request to review",
  "manage.requests.tabBadge_other": "{count} requests to review",
  "manage.requests.row": "<b>{inviter}</b> wants to bring <b>{invitee}</b>",
  "manage.requests.approveCta": "Approve request",
  "manage.requests.declineCta": "Decline request",
  "manage.requests.approvedToast": "Approved. We sent {name} the invite.",
  "manage.requests.declinedToast": "Request declined",
  "manage.requests.errorToast": "We couldn't save that. Try again.",

  // ── Manage: messages tab ─────────────────────────────────────────────────────
  "manage.messages.composerLabel_one": "Message all attendees ({count} going)",
  "manage.messages.composerLabel_other":
    "Message all attendees ({count} going)",
  "manage.writeUpdatePlaceholder": "Write an update for your guests…",
  "manage.messages.sentHint_one": "Sent to all {count} confirmed attendee.",
  "manage.messages.sentHint_other": "Sent to all {count} confirmed attendees.",
  "manage.messages.sendCta": "Send update",
  "manage.messages.previousHeading": "Previous messages",
  "manage.messages.emptyTitle": "No messages sent yet",
  "manage.messages.emptyDescription":
    "When you send an update, it shows up here. A quick hello or a what-to-expect note helps your guests feel ready.",
  "manage.messages.justNow": "just now",
  "manage.messages.openedOf": "{opened} / {total} opened",
  "manage.messages.sentToast_one": "Update sent to {count} attendee",
  "manage.messages.sentToast_other": "Update sent to {count} attendees",

  // ── Manage: settings tab ─────────────────────────────────────────────────────
  "manage.settings.optionsHeading": "Event options",
  "manage.settings.allowWaitlist.title": "Allow waitlist",
  "manage.settings.allowWaitlist.desc":
    "Members can join a waitlist if the event is full",
  "manage.settings.showAttendeeCount.title": "Show attendee count publicly",
  "manage.settings.showAttendeeCount.desc":
    "Visitors can see how many people are going",
  "manage.settings.dangerZoneHeading": "Danger zone",
  "manage.settings.cancelLabel": "Cancel this event",
  "manage.settings.cancelText":
    "All attendees will be notified and RSVPs will be released. This cannot be undone. A cancellation message will be sent automatically.",
  "manage.settings.cancelCta": "Cancel event",
  "manage.settings.deleteLabel": "Delete this event",
  "manage.settings.deleteText":
    "Removes the event with its RSVPs, photos and announcements for good. Nobody is notified. If people have signed up, cancel it first so they are told.",
  "manage.settings.deleteCta": "Delete event",

  // ── Manage: sidebar ───────────────────────────────────────────────────────────
  "manage.sidebar.coverAlt": "Cover photo for {title}",
  "manage.sidebar.coverPhotoLine1": "event",
  "manage.sidebar.coverPhotoLine2": "cover photo",
  "manage.sidebar.copyCta": "Copy",
  "manage.sidebar.viewListingCta": "View public listing",
  "manage.sidebar.supportText":
    "Need help with your event? <a>Message the QueerPulse team</a>",

  // ── Manage: tab bar ────────────────────────────────────────────────────────────
  "manage.tabs.overview": "Overview",
  "manage.tabs.attendees": "Attendees",
  "manage.tabs.messages": "Messages",
  "manage.tabs.settings": "Settings",
  "manage.tabs.checkin": "Check-in",

  // ── Manage: shared modal chrome ───────────────────────────────────────────────
  "manage.cancelCta": "Cancel",

  // ── Manage: edit-details modal ────────────────────────────────────────────────
  "manage.editModal.title": "Update your event",
  "manage.editModal.sub":
    "Changes go live on the public listing. Attendees are told when the start time or place changes.",
  "manage.editModal.section.gathering": "The event",
  "manage.editModal.section.whenWhere": "When and where",
  "manage.editModal.section.audience": "Who it's for",
  "manage.editModal.section.care": "Taking care",
  "manage.editModal.section.rsvp": "RSVPs",
  "manage.editModal.fieldTitle": "Title",
  "manage.editModal.fieldDateTime": "Date & time",
  "manage.editModal.fieldEndAt": "Ends (optional)",
  "manage.editModal.endSummary": "Runs {date} · {time}",
  "manage.editModal.endBeforeStartError":
    "The end needs to come after the start. Move the start earlier, the end later, or clear the end.",
  "manage.editModal.endSpanError":
    "An event can run for up to {days} days. Bring the end closer to the start.",
  "manage.editModal.capacityLowerHint":
    "Everyone already going keeps their spot. New RSVPs stop at this number.",
  "manage.editModal.capacityRangeError":
    "Choose a number from {min} to {max}, or clear the field for no limit.",
  "manage.editModal.fieldLocation": "Location",
  "manage.editModal.fieldDescription": "Description",
  "manage.editModal.saveCta": "Save changes",
  "manage.editModal.successTitle": "Details <em>updated.</em>",
  "manage.editModal.successSub":
    "Your changes to <b>{title}</b> are live on the listing. Anyone who's RSVP'd will see the update next time they open the event.",
  "manage.editModal.successMeta_one":
    "Saved just now · {count} attendee notified",
  "manage.editModal.successMeta_other":
    "Saved just now · {count} attendees notified",
  "manage.editModal.successMetaSaved": "Saved just now",
  "manage.editModal.notifiedToast_one": "Saved · {count} attendee notified",
  "manage.editModal.notifiedToast_other": "Saved · {count} attendees notified",
  "manage.editModal.navLabel": "Sections",
  "manage.editModal.sectionHint.gathering":
    "What people see first on the listing and the card.",
  "manage.editModal.sectionHint.whenWhere":
    "Attendees are told when the start time or the place changes.",
  "manage.editModal.sectionHint.audience":
    "Who can find it, and how many people can go.",
  "manage.editModal.sectionHint.care":
    "Help people know what to expect before they arrive.",
  "manage.editModal.sectionHint.rsvp":
    "When RSVPs close and what you ask people who say yes.",
  "manage.editModal.sectionEdited": "Edited",
  "manage.editModal.sectionNeedsFix": "Needs a fix",
  "manage.editModal.resetSection": "Undo section changes",
  "manage.editModal.status.clean": "No changes yet",
  "manage.editModal.status.changed_one": "{count} section changed",
  "manage.editModal.status.changed_other": "{count} sections changed",
  "manage.editModal.status.notify": "Attendees will be told",
  "manage.editModal.status.blocked": "Fix one field to save",
  "manage.editModal.titleRequiredError": "Add a title",
  "manage.editModal.startRequiredError": "Pick when it starts",
  "manage.editModal.locationRequiredError": "Add where it happens",
  "manage.editModal.otherFormatRequiredError":
    "Add a few words about your format",
  "manage.editModal.status.showField": "Show the field",
  "manage.editModal.discard.title": "Discard your changes?",
  "manage.editModal.discard.body_one":
    "You changed {count} section. Closing now loses those edits.",
  "manage.editModal.discard.body_other":
    "You changed {count} sections. Closing now loses those edits.",
  "manage.editModal.discard.keepCta": "Keep editing",
  "manage.editModal.discard.discardCta": "Discard changes",
  "manage.editModal.themesPicked": "{count} of {max} picked",
  "manage.editModal.preview.label": "On your card",

  // ── Manage: this-vs-future series scope prompt (MSG-10) ────────────────────
  "manage.seriesScope.eyebrow": "Recurring event",
  "manage.seriesScope.edit.title": "Apply this <em>change</em> to…",
  "manage.seriesScope.edit.sub":
    "This event repeats. Choose whether your edit covers just this date or every date still to come. Every future date takes this date's title, description, audience, format, care and RSVP settings, replacing what it had. Its place, cover, cost, capacity and community change only when you changed them here.",
  "manage.seriesScope.editField.sub":
    "This event repeats. Choose whether this change covers just this date or every date still to come.",
  "manage.seriesScope.edit.thisCta": "Just this date",
  "manage.seriesScope.edit.futureCta": "This and every future date",
  "manage.seriesScope.cancel.title": "Cancel <em>which dates?</em>",
  "manage.seriesScope.cancel.sub":
    "This event repeats. Choose whether to cancel just this date or the whole standing series.",
  "manage.seriesScope.cancel.thisCta": "Just this date",
  "manage.seriesScope.cancel.futureCta": "This and every future date",

  // ── Manage: message-attendees modal ───────────────────────────────────────────
  "manage.messageModal.eyebrow": "Message attendees",
  "manage.messageModal.title": "Write to your guests",
  "manage.messageModal.sub":
    "This reaches everyone who's confirmed for this event. Keep it short: a venue note, a schedule change, or a warm hello.",
  "manage.messageModal.bodyLabel": "Message",
  "manage.messageModal.sendCta_one": "Send to {count} attendee",
  "manage.messageModal.sendCta_other": "Send to {count} attendees",
  "manage.messageModal.sendCtaUncounted": "Send to everyone coming",
  "manage.messageModal.successTitle": "Message <em>sent.</em>",
  "manage.messageModal.successSub_one":
    '"{subject}" went out to all <b>{count} confirmed attendee</b>. They\'ll get it in their QueerPulse notifications.',
  "manage.messageModal.successSub_other":
    '"{subject}" went out to all <b>{count} confirmed attendees</b>. They\'ll get it in their QueerPulse notifications.',
  "manage.messageModal.successMeta_one": "Sent just now · {count} recipient",
  "manage.messageModal.successMeta_other": "Sent just now · {count} recipients",
  "manage.messageModal.successSubUncounted":
    "It went out to everyone coming. They'll get it in their QueerPulse notifications.",
  "manage.messageModal.successMetaUncounted": "Sent just now",

  // ── Manage: invite-members modal ──────────────────────────────────────────────
  "manage.invite.eyebrow": "Invite members",
  "manage.invite.title": "Bring the <em>right people</em> in",
  "manage.invite.sub":
    "Pick the members you'd like at this event. They'll get a warm invite they can accept or pass on, no pressure either way.",
  "manage.invite.searchLabel": "Search members to invite",
  "manage.invite.loadingPeople": "Finding the people you are connected to.",
  "manage.invite.noConnections":
    "You can invite the people you are connected to. Once you have connections, they show up here.",
  "manage.invite.allListedInvited":
    "Everyone who matches is already going or has an invite.",
  "manage.invite.loadMoreError": "We couldn't load more of your connections.",
  "manage.invite.noneSelected": "No one selected yet",
  "manage.invite.selectedCount_one": "<b>{count}</b> selected",
  "manage.invite.selectedCount_other": "<b>{count}</b> selected",
  "manage.invite.capWarning": " · that's the max ({max})",
  "manage.invite.sendDefaultCta": "Send invites",
  "manage.invite.sendCta_one": "Invite {count} member",
  "manage.invite.sendCta_other": "Invite {count} members",
  "manage.invite.sentToast_one": "Invitation sent to {count} member",
  "manage.invite.sentToast_other": "Invitation sent to {count} members",
  "manage.invite.successTitle": "Invitations <em>on their way.</em>",
  "manage.invite.successSub_one":
    "<b>{count} member</b> just got an invite to this event in their QueerPulse notifications. You'll see them appear as they RSVP.",
  "manage.invite.successSub_other":
    "<b>{count} members</b> just got an invite to this event in their QueerPulse notifications. You'll see them appear as they RSVP.",
  "manage.invite.successMeta_one": "Sent just now · {count} invited",
  "manage.invite.successMeta_other": "Sent just now · {count} invited",

  // ── Manage: single-field editors (GatheringFieldEditor) ──────────────────────
  "manage.fieldEditor.scheduleTitle": "Date and time",
  "manage.fieldEditor.scheduleSub":
    "Everyone who RSVP'd or was invited is notified when the start date or time changes.",
  "manage.fieldEditor.venueSub":
    "Everyone who RSVP'd or was invited is notified when the venue changes.",
  "manage.fieldEditor.runBySub": "Pick one of your businesses, or none.",
  "manage.fieldEditor.runByReadOnly":
    "{name} runs this event. Only someone who runs that business can change it.",
  "manage.fieldEditor.capacitySub":
    "Sets how many people can say they're going.",
  "manage.fieldEditor.descriptionSub": "Shows on the public listing.",
  "manage.fieldEditor.descriptionLeft_one": "{count} character left",
  "manage.fieldEditor.descriptionLeft_other": "{count} characters left",
  "manage.fieldEditor.capacityUnlimitedHint":
    "Anyone can RSVP. There's no cap.",
  "manage.fieldEditor.descriptionCount_one": "{length} character",
  "manage.fieldEditor.descriptionCount_other": "{length} characters",
  "manage.fieldEditor.saveShortcut": "<kbd>{keys}</kbd> to save",

  // ── Venue picker (VenuePicker) — used by the manage venue modal and the
  //    create-gathering wizard's place fields (steps/PlaceFields.tsx) ──────
  "venuePicker.searchPlaceholder": "Search the local directory",
  "venuePicker.noResults": "No matches. Try a different search.",
  "venuePicker.enterManually": "Can't find it? Type it in instead",
  "venuePicker.searchInstead": "Search the directory instead",
  "venuePicker.freeTextPlaceholder": "Venue name",
  "venuePicker.fromDirectory": "From the local directory",
  "venuePicker.change": "Change",
  "venuePicker.selectedLabel": "Selected venue",
  "venuePicker.typedByHand": "Typed in by hand",
  "venuePicker.selectedOption": "Selected",
  "venuePicker.useTyped": "Use “{query}” as the venue",
  "venuePicker.typeAnyHint":
    "Not listed? Type any venue name to use it as written.",
  "venuePicker.noDirectoryMatch":
    "Nothing in the local directory matches “{query}”",
  "venuePicker.resultCount_one": "{count} venue found",
  "venuePicker.resultCount_other": "{count} venues found",
  "venuePicker.refusedError":
    "This venue can't be linked to an event any more. Tap Change to pick another or type the name in yourself.",
  "venuePicker.runByHint":
    "Running this as a tour or a visiting service? Pick your business under “Run by one of your businesses” instead.",

  // ── Cohosts (CohostManager / AddCohostModal) ─────────────────────
  "cohost.panelTitle": "Cohosts",
  "cohost.addCta": "Add cohost",
  "cohost.panelDesc":
    "Cohosts can edit this event, message guests and manage RSVPs. You stay the lead host. Cancelling and the host fund stay with you.",
  "cohost.emptyState":
    "No cohosts yet. Adding one means you're not carrying the night alone.",
  "cohost.roleCohost": "Cohost",
  "cohost.inviteSentToast": "Co-host invite sent to {name}",
  "cohost.removedToast": "{name} removed as a cohost",
  "cohost.confirmPrompt": "Remove?",
  "cohost.confirmYes": "Yes, remove",
  "cohost.confirmKeep": "Keep",
  "cohost.removeCta": "Remove",
  "cohost.removeAria": "Remove {name} as a cohost",
  "cohost.addModal.eyebrow": "Add a cohost",
  "cohost.addModal.title": "Share the <em>load</em>",
  "cohost.addModal.sub":
    "A cohost can edit the page, message guests and manage RSVPs alongside you. Pick someone you trust. They'll be asked to accept.",
  "cohost.addModal.searchLabel": "Search members to add as cohost",
  "cohost.addModal.allListedCohosting":
    "Everyone who matches is already cohosting.",
  "cohost.addModal.step2Eyebrow": "Co-host invite",
  "cohost.addModal.step2Title": "Invite <em>{name}</em>",
  "cohost.addModal.step2Sub":
    "Say what you'd like help with and how much time it takes. They can accept or decline, and nothing changes until they accept.",
  "cohost.addModal.roleLabel": "What they'd help with",
  "cohost.addModal.rolePlaceholder": "Choose a role",
  "cohost.addModal.commitmentLabel": "How much time it takes",
  "cohost.addModal.commitmentPlaceholder": "Choose a commitment",
  "cohost.addModal.messageLabel": "A note for them",
  "cohost.addModal.messageHelper":
    "Optional. It sits at the top of their invite.",
  "cohost.addModal.messagePlaceholder":
    "Why you're asking them, and anything they should know before saying yes.",
  "cohost.addModal.replyByLabel": "Reply by",
  "cohost.addModal.replyByHelper":
    "Optional. They see this date on the invite and can still answer sooner.",
  "cohost.addModal.sendCta": "Send invite",
  "cohost.addModal.backCta": "Pick someone else",

  // ── Photo album download (DownloadAlbumModal) ──────────────────────────────────
  "album.loading.title": "Preparing album…",
  "album.loading.sub_one":
    "Zipping {count} photo and applying consent-based blurring.",
  "album.loading.sub_other":
    "Zipping {count} photos and applying consent-based blurring.",
  "album.success.title": "Album <em>ready.</em>",
  "album.success.sub_one":
    "We've zipped all <b>{count} photo</b> into <b>album.zip</b> and started the download. Faces stay blurred unless the person opted in by name. That's baked into the export.",
  "album.success.sub_other":
    "We've zipped all <b>{count} photos</b> into <b>album.zip</b> and started the download. Faces stay blurred unless the person opted in by name. That's baked into the export.",
  "album.success.meta_one": "album.zip · {count} photo",
  "album.success.meta_other": "album.zip · {count} photos",
  "album.success.doneCta": "Done",

  // ── Meet the table (MeetTheTable / TableSeat / AttendeeCard) ──────────────
  "table.title": "Meet the table",
  "table.atTableCount_one": "{count} at the table",
  "table.atTableCount_other": "{count} at the table",
  "table.openCount_one": "{count} open",
  "table.openCount_other": "{count} open",
  "table.aboutSeatAria": "About {name}",
  "table.emptySeatLabel": "Empty",
  "table.emptySeatAria": "Empty seat",
  "table.legend": "Seats fill as more people reserve.",

  // ── Events Hub (EventsHubPage + hub/*) ────────────────────────────────────
  "hub.tabs.ariaLabel": "Discover views",
  "hub.tabs.highlights": "Highlights",
  "hub.tabs.browse": "Browse",
  "hub.tabs.calendar": "Calendar",
  "hub.hero.rsvp": "Take a look",
  "hub.featured.eyebrow": "Next up",
  "hub.bucket.now": "Happening now",
  "hub.bucket.tonight": "Tonight",
  "hub.bucket.weekend": "This weekend",
  "hub.bucket.week": "This week",
  "hub.bucket.later": "Coming up",
  "hub.highlights.heading": "Worth showing up for",
  "hub.browse.heading": "Everything that's on",
  "hub.browse.loadMore": "Show more",
  "hub.browse.monthCount_one": "{count} event",
  "hub.browse.monthCount_other": "{count} events",
  "hub.browse.searchLabel": "Search events",
  "hub.browse.searchPlaceholder": "Search by name or neighbourhood",
  "hub.browse.noMatch.title": "Nothing matches those filters.",
  "hub.browse.noMatch.body":
    "Try a wider stretch of dates, another neighbourhood, or any kind of event.",
  "hub.highlights.browseAll_one": "Browse {count} event",
  "hub.highlights.browseAll_other": "Browse all {count} events",
  "hub.browse.searchPlaceholderShort": "Search events",
  "hub.browse.noSearchMatch.title": "No events match “{query}”",
  "hub.browse.noSearchMatch.body":
    "Check the spelling, or search for a neighbourhood or a kind of event.",
  "hub.browse.clearSearch": "Clear search",
  "hub.browse.clearFilters": "Clear filters",
  "hub.browse.filtersSheetTitle": "Refine events",
  "hub.browse.showResults_one": "Show {count} event",
  "hub.browse.showResults_other": "Show {count} events",
  "hub.browse.showResultsLoading": "Show events",
  "hub.browse.monthRange": "{from} and {to}",
  "hub.calendar.heading": "The month at a glance",
  "hub.host.title": "Hosting <em>something</em>?",
  "hub.host.body":
    "A supper, a reading, a protest, a party: whatever you're hosting, we'll help people find it.",
  "hub.host.cta": "Host an event",
  "hub.ways.heading": "Ways to gather",
  "hub.empty.title": "Nothing on the calendar yet.",
  "hub.empty.body":
    "New events turn up here all the time. You could host the first.",
  "hub.card.cta": "See it",
  "hub.card.moreThemes": "+{count}",
  "hub.card.runBy": "Run by {name}",
  "hub.loading": "Finding what's on…",

  // ── Lineup (GatheringLineupEditor, LineupInviteComposerModal,
  // LineupInvitePage, GatheringLineupViewerPanel). The lineup is
  // invite-based: a host invites, the member accepts or declines, and only
  // accepted rows show publicly. Plus the post-gathering persona nudge
  // (GatheringPerformerNudge).
  "lineup.title": "Lineup",
  "lineup.description":
    "Invite who's performing, hosting or working this event. They show on the lineup once they accept.",
  "lineup.empty": "Nobody's on the lineup yet.",
  "lineup.inviteCta": "Invite to lineup",
  "lineup.roleLabel": "Their role",
  "lineup.removeAria": "Remove {name} from the lineup",
  "lineup.pickerTitle": "Invite to lineup",
  "lineup.pickerSub": "Invite your connections or anyone going to this event.",
  "lineup.pickerSearchPlaceholder": "Search people",
  "lineup.pickerEmpty":
    "Nobody by that name among your connections or people going.",
  "lineup.removedToast": "{name} is off the lineup",
  "lineup.pickerAllListed": "Everyone you can invite is already on the lineup.",
  "lineup.pickerLoadError":
    "We couldn't load your connections. People going are still listed.",
  "lineup.roleStepTitle": "What will they do?",
  "lineup.roleStepBack": "Pick someone else",
  "lineup.sendCta": "Send invite",
  "lineup.sentToast": "Invite sent to {name}",
  "lineup.status.pending": "Invited",
  "lineup.status.accepted": "Confirmed",
  "lineup.status.declined": "Declined",
  "lineup.inviteAgain": "Invite again",
  "lineup.countConfirmed_one": "{count} confirmed",
  "lineup.countConfirmed_other": "{count} confirmed",
  "lineup.countInvited_one": "{count} invited",
  "lineup.countInvited_other": "{count} invited",
  "lineup.atCapHint":
    "The lineup is full at {max}. Remove someone to invite more.",
  "lineup.removeConfirmTitle": "Take {name} off the lineup?",
  "lineup.removeConfirmBody":
    "They accepted, so they'll disappear from the event's page.",
  "lineup.removeConfirmCta": "Remove",
  "lineup.errorToast": "We couldn't save that just now. Try again.",

  "lineupInvite.eyebrow": "Lineup invite",
  "lineupInvite.title": "<em>{host}</em> wants you on the lineup",
  "lineupInvite.titleNoInviter": "You're invited to the lineup",
  "lineupInvite.roleLine": "You'd be on the bill as {role}.",
  "lineupInvite.acceptCta": "Join the lineup",
  "lineupInvite.declineCta": "Decline",
  "lineupInvite.acceptedToast": "You're on the lineup",
  "lineupInvite.declinedToast": "Invite declined",
  "lineupInvite.closedTitle": "This invite is no longer open",
  "lineupInvite.acceptedTitle": "You're on this lineup",
  "lineupInvite.acceptedDescription": "The event's page shows the full lineup.",
  "lineupInvite.declinedTitle": "You declined this invite",
  "lineupInvite.declinedDescription":
    "The host can invite you again if plans change.",
  "lineupInvite.notFoundDescription": "It may have been withdrawn by the host.",
  "lineupInvite.loadErrorTitle": "We couldn't load this invite",
  "lineupInvite.loadErrorDescription":
    "Check your connection and try again in a moment.",
  "lineupInvite.openGathering": "Open the event",
  "lineupInvite.back": "Back to notifications",
  "lineupInvite.bannerText": "You're invited to the lineup as {role}.",
  "lineupInvite.onLineupText": "You're on the lineup as {role}.",
  "lineupInvite.leaveCta": "Leave lineup",
  "lineupInvite.leaveConfirmTitle": "Leave the lineup?",
  "lineupInvite.leaveConfirmBody":
    "You'll disappear from this event's lineup. The host can invite you again.",
  "lineupInvite.leftToast": "You left the lineup",
  "lineupInvite.errorToast": "That didn't go through. Try again.",

  "performerNudge.body":
    "You performed as {name}, {craft}. Want a page for that?",
  "performerNudge.startCta": "Start it",
  "performerNudge.dismissCta": "Not now",
  // ── LOC-18: what a gathering costs (display only, no payment anywhere) ────
  "create.step3.costLabel": "What it costs",
  "events.freeTag": "Free",

  // ── LOC-03: the door ──────────────────────────────────────────────────────
  "door.checkInCta": "Check in",
  "door.checkInAria": "Check in {name}",
  "door.arrivedAt": "Arrived {time}",
  "door.undoCta": "Undo",
  "door.undoAria": "Undo check-in for {name}",
  "door.undoneToast": "Check-in undone",
  "door.failedToast": "That didn't go through. Try again in a moment.",
  "door.checkInRefusedToast": "We couldn't check this person in.",
  "door.checkInWaitlistedToast":
    "This person is on the waitlist. Promote them first, then check them in.",
  "door.checkInMaybeToast": "This person answered maybe and has no seat yet.",
  "door.checkInNotOnListToast": "This person isn't on the guest list.",
  "door.undoRefusedToast": "We couldn't undo this check-in.",
  "door.emptyTitle": "Nobody on the list yet",
  "door.emptyDescription":
    "As people RSVP they show up here, ready to check in at the door.",
  // Shown in place of the arrived count once a gathering is past its
  // attendance retention window. A deliberate privacy choice, so it reads as
  // something the platform does rather than something that went wrong. Zero
  // still means zero, and never uses these.
  "door.checkInsNotKept": "No longer kept",
  "door.checkInsNotKeptNote":
    "Check-ins are no longer kept for past events. We clear them 30 days after an event ends.",
  // The same absence, said once more where the guest list's arrival filters
  // used to be. Deliberately different wording from the note above it: the
  // two sit on one screen, so repeating that sentence verbatim would read as
  // a rendering fault rather than an explanation.
  // Shown in place when the server refuses a check-in on a gathering past its
  // attendance window. The host did nothing wrong, so it states what the
  // platform did rather than reading as a failure, and it offers no retry.
  "door.checkInClosedNotice":
    "Check-in is closed for this event. We cleared its arrival records once the check-in window passed, so no new ones can be added.",
  "door.scan.eyebrow": "Check in",
  "door.scan.title": "Read a membership card",
  "door.scan.viewfinderAria": "Camera view for reading a membership card",
  "door.scan.startingHint": "Waking the camera up…",
  "door.scan.pointHint": "Hold the card's code in the frame",
  "door.scan.deniedHint":
    "This browser hasn't been given the camera. Type the code from the card instead.",
  "door.scan.unsupportedHint":
    "This browser can't read a code from the camera. Type the code from the card instead.",
  "door.scan.failedHint":
    "The camera didn't start. Type the code from the card instead.",
  "door.scan.cardUnreadableHint":
    "That card couldn't be read. Try finding them on the guest list.",
  "door.scan.checkInWaitlistedHint":
    "This person is on the waitlist. Promote them first, then check them in.",
  "door.scan.checkInMaybeHint":
    "This person answered maybe and has no seat yet.",
  "door.scan.checkInNotOnListHint": "This person isn't on the guest list.",
  "door.scan.codeLabel": "Code from the card",
  "door.scan.codeHelper":
    "Every membership card carries this under its code. Paste or type it and it works the same way.",
  "door.scan.codePlaceholder": "Paste or type the code",
  "door.scan.checkInCta": "Check in",
  "door.scan.doneCta": "Done",

  // ── Check-in tab (2026-10-07) ─────────────────────────────────────────────
  "checkin.meter.arrived_one": "{count} of {total} arrived",
  "checkin.meter.arrived_other": "{count} of {total} arrived",
  "checkin.meter.seats_one": "{count} seat",
  "checkin.meter.seats_other": "{count} seats",
  "checkin.meter.people_one": "{count} person",
  "checkin.meter.people_other": "{count} people",
  "checkin.meter.guests_one": "+ {count} guest",
  "checkin.meter.guests_other": "+ {count} guests",
  "checkin.meter.waitlist": "Waitlist",
  "checkin.meter.progressAria": "Arrivals so far",
  "checkin.meter.everyoneHere": "Everyone's here",
  "checkin.state.upcoming": "Starts {date}",
  "checkin.state.startsInHours": "Starts in {hours}h {minutes}m",
  "checkin.state.startsInMinutes_one": "Starts in {count} minute",
  "checkin.state.startsInMinutes_other": "Starts in {count} minutes",
  "checkin.state.live": "Live now",
  "checkin.state.ended": "Ended",
  "checkin.toolbar.searchLabel": "Search guests",
  "checkin.toolbar.searchPlaceholder": "Search guests…",
  "checkin.toolbar.clearSearch": "Clear search",
  "checkin.toolbar.scanCta": "Scan card",
  "checkin.toolbar.focusCta": "Focus mode",
  "checkin.toolbar.exitFocusCta": "Exit focus mode",
  "checkin.focus.regionLabel": "Check-in, focus mode",
  "checkin.groups.expected_one": "Still to arrive ({count})",
  "checkin.groups.expected_other": "Still to arrive ({count})",
  "checkin.groups.arrived_one": "Arrived ({count})",
  "checkin.groups.arrived_other": "Arrived ({count})",
  "checkin.groups.nobodyLeft": "Nobody left to arrive.",
  "checkin.row.guests_one": "+{count} guest",
  "checkin.row.guests_other": "+{count} guests",
  "checkin.row.accessNeeds": "Access needs",
  "checkin.row.checkedInToast": "{name} checked in",
  "checkin.row.detailsAria": "Show details for {name}",
  "checkin.details.eyebrow": "Guest",
  "checkin.details.photoAlt": "Profile photo of {name}",
  "checkin.details.stillToArrive": "Still to arrive",
  "checkin.details.backCta": "Back",
  "checkin.details.checkInCta": "Check in",
  "checkin.notOnList.title": 'No one called "{query}" is going',
  "checkin.notOnList.description":
    "If they haven't RSVPed yet, they can do it now on their own phone.",
  "checkin.notOnList.showCodeCta": "Show RSVP code",
  "checkin.notOnList.codeTitle": "Scan to RSVP",
  "checkin.notOnList.codeLabel": "Code that opens this event's page",
  "checkin.scan.welcome": "Welcome, {name}",
  "checkin.scan.repeat": "{name} arrived at {time}",
  "checkin.scan.refusedTitle": "Can't check in",
  "checkin.scan.ready": "Ready for the next card",
  "checkin.scan.dismiss": "Dismiss",
  "checkin.footer.retention":
    "Event data is deleted 30 days after the event. Attendance records are never shared publicly.",

  // ── LOC-04: where it is, and who can get in ───────────────────────────────
  "gathering.where.heading": "Getting there",
  "gathering.where.placeLabel": "Where",
  "gathering.where.addressLabel": "Address",
  "gathering.where.addressMissing":
    "The exact address hasn't been added yet. The people going will look for it here.",
  "gathering.where.addressWithheld":
    "The exact address is shared with the people who are going. RSVP and it appears here.",
  "gathering.where.arrivalLabel": "Finding the door",
  "gathering.where.languageLabel": "Language",
  "gathering.where.costLabel": "Cost",
  "gathering.where.costFree": "Free",
  "gathering.where.costNote":
    "Whatever you pay happens between you and the host. QueerPulse takes no money.",
  "gathering.where.paymentHeading": "How to pay",
  "gathering.where.paymentLinkCta": "Open payment link",
  "gathering.where.paymentNote":
    "Payments go straight to the host, outside QueerPulse.",
  "gathering.where.paymentLinkHost": "Goes to {host}",
  "gathering.where.opensInNewTab": "(opens in a new tab)",
  "gathering.where.takeMeThere": "Take me there",
  "gathering.where.mapAriaExact": "Map showing the exact location of {name}",
  "gathering.where.mapAriaArea": "Map showing the approximate area of {area}",
  "gathering.access.heading": "Access",
  "gathering.access.lead":
    "What the host has told us about getting in and being comfortable.",

  // ── LOC-06: what the organisers have said ─────────────────────────────────
  "gathering.announcements.heading": "From the hosts",
  "gathering.announcements.lead":
    "Updates the organisers sent to everyone coming.",
  "gathering.announcements.from": "{name}",
  "gathering.announcements.fromOrganiser": "One of the organisers",
  "manage.announcements.composerLabel": "Tell everyone who's coming",
  "manage.announcements.placeholder":
    "We've moved to the back room. The door code is 4471, come up the stairs on the left.",
  "manage.announcements.deliveryHint":
    "Lands as a notification and a push for everyone holding an RSVP or an invite.",
  "manage.announcements.sendCta": "Send it",
  "manage.announcements.sendingCta": "Sending…",
  "manage.announcements.sentToast": "Sent to everyone coming",
  "manage.announcements.errorToast": "That didn't send. Try again in a moment.",
  "manage.announcements.previousHeading": "What you've sent",
  "manage.announcements.emptyTitle": "Nothing sent yet",
  "manage.announcements.emptyDescription":
    "Anything you send lands here too, so people can find it again at the door.",
  "manage.announcements.reached_one": "Reached 1 person",
  "manage.announcements.reached_other": "Reached {count} people",
  "manage.messageModal.bodyHelper":
    "Everyone holding an RSVP or an invite gets this as a notification and a push.",
  "manage.messageModal.sendingCta": "Sending…",
  "manage.messageModal.errorToast": "That didn't send. Try again in a moment.",

  // ── LOC-07: what attendees told the host, and how many seats that is ──────
  "manage.attendees.seatsFilled": "{seats} of {capacity} seats taken",
  "manage.attendees.seatsFromGuests_one": "1 person going, guests included",
  "manage.attendees.seatsFromGuests_other":
    "{count} people going, guests included",
  "manage.attendees.needs.privateLabel": "Private to the hosts",
  "manage.attendees.needs.guests_one": "Bringing 1 guest",
  "manage.attendees.needs.guests_other": "Bringing {count} guests",
  "manage.attendees.needs.accessLabel": "Access:",
  "manage.attendees.needs.dietaryLabel": "Food:",
  "manage.attendees.needs.customAnswerLabel": "Answer to your question:",
  "manage.attendees.needs.hiddenFromGuests":
    "Only the hosts can see they're going",

  // ── LOC-08: the host's own door ───────────────────────────────────────────
  "manage.bans.eyebrow": "This event only",
  "manage.bans.title": "Ban {name} from this event",
  "manage.bans.sub":
    "They won't be told, and they won't be able to RSVP again.",
  "manage.bans.explainer":
    "This covers this event and nothing else. It says nothing about them anywhere else on QueerPulse. If you want them out of your whole space, block them from their profile instead.",
  "manage.bans.reasonLabel": "A note for you",
  "manage.bans.reasonHelper":
    "Only the organisers ever see this. It is never sent to them.",
  "manage.bans.reasonPlaceholder": "What happened, in your own words",
  "manage.bans.barCta": "Ban them",
  "manage.bans.barringCta": "Banning…",
  "manage.bans.barShortCta": "Ban",
  "manage.bans.barAria": "Ban {name} from this event",
  "manage.bans.barredToast": "{name} is banned from this event",
  "manage.bans.errorToast": "That didn't go through. Try again in a moment.",
  "manage.bans.listHeading_one": "Banned (1)",
  "manage.bans.listHeading_other": "Banned ({count})",
  "manage.bans.emptyTitle": "Nobody is banned",
  "manage.bans.emptyDescription":
    "If you ever need to keep someone away from this one event, you can do it from their row above.",
  "manage.bans.barredOn": "Banned {date}",
  "manage.bans.liftCta": "Unban",
  "manage.bans.liftAria": "Unban {name}",
  "manage.bans.liftedToast": "{name} can RSVP again",
  "rsvpControl.refusedToast": "The host has removed you from this event.",
  "rsvpControl.goneToast": "This event isn't there any more.",
  "rsvpControl.errorToast": "That didn't go through. Try again in a moment.",
  // The specific cause behind a failed event action (gatheringActionErrors.ts
  // and rsvpErrors.ts); offline, rate limit and server faults reuse
  // shared:apiError.*.
  "rsvpControl.notOpenToast":
    "This event isn't open for RSVPs. It may have been cancelled or taken offline.",
  "rsvpControl.endedToast":
    "This event has already happened, so it takes no more RSVPs or invites.",
  "rsvpControl.fullToast":
    "This event filled up while you were deciding. Refresh to see whether a waitlist spot is open.",
  "rsvpDetails.notEnoughRoomToast":
    "There aren't enough seats left for that many guests. Lower the number and save again.",
  "rsvpDetails.noActiveRsvpToast":
    "You don't have an active RSVP to this event, so there is nothing to update. RSVP first, then add your details.",
  "rsvpInvites.needRsvpToast":
    "RSVP going or maybe first, then you can invite your connections.",
  "rsvpInvites.withdrawNotOpenToast":
    "That invite was already answered or taken back, so there is nothing to withdraw. Your list will refresh.",
  "actionError.hostAlwaysGoing":
    "You host this event, so you are always going. There is nothing to change here.",
  "actionError.hostOnly":
    "Only the host or a co-host can do this. If your role changed, refresh the page.",
  "actionError.notPublished":
    "Invites can only go out for a published event. This one isn't published, so nothing was sent.",
  "actionError.announceEmpty":
    "Write your message first, then send it. An empty announcement can't go out.",
  "actionError.notOnWaitlist":
    "That person isn't on the waitlist any more, so they can't be promoted. Refresh the list to see where it stands.",
  "actionError.atCapacity":
    "Every seat is taken, so nobody can move up from the waitlist. Raise the capacity or remove a guest first.",
  "actionError.memberOutsideSpace":
    "That person no longer has a role in the space hosting this event, so they can't move up from the waitlist. They keep their place and can move up once they rejoin the space.",
  "actionError.cannotBanYourself":
    "You can't ban yourself from your own event.",
  "actionError.cannotBanHost": "The host can't be banned from their own event.",
  "actionError.cannotBanCohost":
    "They are a co-host. Remove them as a co-host first, then ban them.",
  "actionError.hostSeatHeld":
    "The host's seat is held for the whole event, so it can't be removed or moved.",
  "actionError.requestNotOpen":
    "That request was already answered or withdrawn. The list will update to show where it stands.",
  "sharePlans.errorNotConnected":
    "You can only share plans with accepted connections, and you aren't connected with this person yet.",
  "sharePlans.errorCannotMessage":
    "You can't send a message to this member right now, so your plans didn't go out.",
  "photos.removeNotAllowed":
    "Only the person who uploaded this photo or a host can remove it.",
  "photos.removeGone":
    "That photo was already removed. The album will refresh.",
  "photos.attachHostOnly":
    "Only the host or a co-host can add photos to this album.",
  "photos.attachConflict":
    "That photo is already used on another event or is no longer available. Pick it again to upload a fresh copy.",
  "sharePlans.openCta": "Share my plans",
  "sharePlans.eyebrow": "Just between you two",
  "sharePlans.title": "Tell someone <em>where you'll be</em>",
  "sharePlans.sub":
    "Pick one of your connections. They get it as a normal message you can both read back later.",
  "sharePlans.searchLabel": "Search your connections",
  "sharePlans.loadingConnections": "Finding your connections…",
  "sharePlans.noConnections":
    "You have no connections yet. Connect with someone first and they'll show up here.",
  "sharePlans.recipientLabel": "Who gets it",
  "sharePlans.messageLabel": "What they'll get",
  "sharePlans.messageHint": "Edit this however you like before it goes.",
  "sharePlans.sendCta": "Send it",
  "sharePlans.sendingCta": "Sending…",
  "sharePlans.errorToast": "That didn't send. Try again in a moment.",
  "sharePlans.successTitle": "They <em>know</em>",
  "sharePlans.successSub": "{name} has your plans for this one.",
  "sharePlans.successMeta":
    "It's in your messages if you want to add anything.",
  "sharePlans.template.opening": "I'm going to {title} on {when}.",
  "sharePlans.template.place": "It's at {place}.",
  "sharePlans.template.link": "Details: {link}",

  // ── LOC-17: browse filters ────────────────────────────────────────────────
  "hub.browse.when.groupLabel": "When",
  "hub.browse.when.any": "Any time",
  "hub.browse.when.today": "Today",
  "hub.browse.when.weekend": "This weekend",
  "hub.browse.when.week": "Next 7 days",
  "hub.browse.when.month": "Next 30 days",
  "hub.browse.hoodLabel": "Neighbourhood",
  "hub.browse.hoodAny": "Anywhere in Lisbon",
  "hub.browse.typeLabel": "Format",
  "hub.browse.typeAny": "Any format",
  "hub.browse.cost.groupLabel": "Cost",
  "hub.browse.cost.any": "Any cost",
  "hub.browse.cost.free": "Free",
  "hub.browse.cost.paid": "Has a door price",
  // A filter option's accessible name once its availability count is known:
  // the option, then how many events picking it would show.
  "hub.browse.withCount_one": "{label}, {count} event",
  "hub.browse.withCount_other": "{label}, {count} events",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // PRD-38 — PRD-38 - taking a photo down from a gathering album (live mode). The control, its confirmation, and the two outcomes. Also two accessible names for the album tile link, which had none when a photo carried no caption.
  "photos.removeAriaLabel": "Remove this photo from the album",
  "photos.removeConfirmTitle": "Remove this photo?",
  "photos.removeConfirmBody":
    "This takes the photo out of the album for everyone who can see it. It cannot be undone.",
  "photos.removeConfirmCta": "Remove photo",
  "photos.removedToast": "Photo removed from the album.",
  "photos.removeError":
    "We could not remove that photo. It is still in the album, so try again.",
  "photos.openPhotoAriaLabel": "Open this photo in a new tab",
  "photos.openCaptionedPhotoAriaLabel":
    "Open this photo in a new tab: {caption}",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // PRD-38 — PRD-38 - taking a photo down from a gathering album (live mode). The control, its confirmation, and the two outcomes. Also two accessible names for the album tile link, which had none when a photo carried no caption.

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // PHOTO-REPORT — PHOTO-REPORT - the per-photo report control on a gathering album tile (live mode only). Sits beside the existing photos.removeAriaLabel take-down control. The captioned variant gives each tile a distinct accessible name; the plain one covers a photo with no caption. reportSubjectName is what the report modal calls the subject when the photo carries no caption of its own.
  // PRD-38 — PRD-38 - taking a photo down from a gathering album (live mode). The control, its confirmation, and the two outcomes. Also two accessible names for the album tile link, which had none when a photo carried no caption.
  "photos.reportCta": "Report",
  "photos.reportAriaLabel": "Report this photo",
  "photos.reportCaptionedAriaLabel": "Report the photo captioned {caption}",
  "photos.reportSubjectName": "Photo from {gathering}",

  // ── Deep-scan section 6 (Gatherings), built 2026-09-06 ────────────────────

  // DES-130 — the "Online" neighbourhood label. The card and detail adapters
  // used to emit the English literal while the My Events adapter translated
  // the identical fact, so one gathering read in two languages on two screens.
  "common.online": "Online",

  // PRD-182 — the join link for an online gathering. It rides the same server
  // gate as a street address (organisers and confirmed attendees), so its
  // absence is a fact to state, never a blank line. Two different absences,
  // said differently: the host never added one, or the reader has not earned
  // it yet.
  "gathering.where.joinLinkLabel": "Join link",
  "gathering.where.joinLinkMissing":
    "You haven't added a join link yet. Attendees will look for it here.",
  "gathering.where.joinLinkWithheld":
    "The join link is shared with the people who are going.",
  "gathering.joinLinkHostNote": "Guests get the join link once they're going.",
  "gathering.joinLinkNote":
    "Join link shared with confirmed guests after you RSVP.",

  // PRD-181 / PRD-183 — a gathering nobody can still join. The page used to
  // render an ordinary RSVP button in both states and the server answered it
  // with a 400 the member had no way to read.
  "gathering.cancelledBanner":
    "This event was cancelled. Nothing is happening on this date.",
  "gathering.endedBanner": "This event has already happened. RSVPs are closed.",
  // The host's RSVP cutoff has passed (GatheringRsvpPanels.tsx,
  // GatheringHeroActions.tsx).
  "gathering.rsvpClosedBanner":
    "RSVPs for this event have closed. You can still message the host.",
  // The same cutoff on an event whose guests RSVP on another site: only
  // marking yourself going here closed, the link still works.
  "gathering.rsvpClosedBannerExternal":
    "Marking yourself going here has closed. You can still RSVP on {host}.",
  "gathering.reportCta": "Report this event",
  "gathering.reportAriaLabel": "Report the event {title}",

  // PRD-188 — "Maybe" on the detail page. The API and My Events both supported
  // it while this surface offered only a seat, so a member could not mark
  // interest without committing one.
  "rsvpControl.maybeCta": "Maybe",
  "rsvpControl.maybeTitle": "You're a <em>maybe</em>",
  "rsvpControl.maybeNote":
    "You haven't taken a seat. Switch to going when you know.",
  "rsvpControl.maybeToast": "Marked as maybe",
  "rsvpControl.switchToGoingCta": "I'm going",

  // ENG-140 — the host turned "Show attendee count" off, so the server sends
  // no roster and no numbers to anyone but an organiser. Said plainly rather
  // than rendered as a zero, which would read as "nobody is coming".
  "rsvpControl.goingCountHidden":
    "The host turned off the guest list for this event, so nobody going can see who else is going.",

  // PRD-187 — the plus-one and access needs, reachable from the gathering
  // itself instead of only from a My Events card on another page.
  "rsvpControl.yourDetailsCta": "Your details",

  // PRD-181 / PRD-183 — the sidebar panel for a closed gathering. Someone who
  // was coming is told their plan has changed; someone who was not is simply
  // told the state.
  "rsvpControl.cancelledTitle": "This event was <em>cancelled</em>",
  "rsvpControl.cancelledNote": "The host called it off.",
  "rsvpControl.cancelledAttendingNote":
    "The host called it off, so your place is gone. Nothing else to do.",
  "rsvpControl.endedTitle": "This event has <em>ended</em>",
  "rsvpControl.endedNote": "It already happened.",
  "rsvpControl.endedAttendingNote": "Hope it was good.",

  // RSVP cutoff (rsvpCutoff.ts, rsvpErrors.ts, GatheringRsvpPanels.tsx).
  // {relative} is Intl.RelativeTimeFormat output, used inside the last 24
  // hours. {date} is day + short month and {time} the clock time, both on the
  // gathering's own zone.
  "rsvpControl.closesIn": "RSVPs close {relative}",
  "rsvpControl.closesOn": "RSVPs close on {date} at {time}",
  "rsvpControl.closedForOthersOn":
    "RSVPs closed for everyone else on {date} at {time}",
  "rsvpControl.rsvpClosedTitle": "RSVPs have <em>closed</em>",
  "rsvpControl.rsvpClosedNote":
    "The host stopped taking RSVPs on {date} at {time}.",
  "rsvpControl.maybeClosedNote": "RSVPs have closed, so this stays a maybe.",
  "rsvpControl.closedToast": "RSVPs for this event have closed.",

  // PRD-187 — "Anything we should know?" on the gathering detail
  // (GatheringRsvpDetailsModal). Capacity counts declared guests, so an
  // undeclared plus-one is a place the host never laid.
  "rsvpDetails.eyebrow": "Your RSVP",
  "rsvpDetails.title": "Anything we should <em>know</em>?",
  "rsvpDetails.sub": "The hosts read this. Nobody else has to.",
  "rsvpDetails.guestsLabel": "Guests not on QueerPulse",
  "rsvpDetails.guestOption_one": "Me and {count} other",
  "rsvpDetails.guestOption_other": "Me and {count} others",
  "rsvpDetails.guestsJustMe": "Just me",
  "rsvpDetails.addGuest": "Add a guest",
  "rsvpDetails.removeGuest": "Remove a guest",
  "rsvpDetails.guestsHint":
    "Seats are counted per person. People on QueerPulse can get their own invite.",
  "rsvpDetails.guestsClosedHint":
    "RSVPs have closed. You can still bring fewer people than you told the host.",
  "rsvpDetails.guestsClosedNoneHint":
    "RSVPs have closed, so guests can't be added now.",
  "rsvpDetails.accessLabel": "Access needs",
  "rsvpDetails.accessPlaceholder":
    "Step-free entry, a seat near the door, a quiet corner…",
  "rsvpDetails.dietaryLabel": "Food and drink",
  "rsvpDetails.dietaryPlaceholder": "Vegan, no alcohol, an allergy…",
  // The questions a host switched on (GatheringRsvpDetailsQuestions.tsx).
  "rsvpDetails.pronounsLabel": "Pronouns",
  "rsvpDetails.pronounsPlaceholder": "she/her, they/them…",
  "rsvpDetails.customQuestionHint": "The host asked this one.",
  "rsvpDetails.customAnswerPlaceholder": "Your answer",
  "rsvpDetails.whoSeesLabel": "Who can see you're going?",
  "rsvpDetails.visibility.everyone": "Everyone",
  "rsvpDetails.visibility.connections": "My connections",
  "rsvpDetails.visibility.justMe": "Only the hosts",
  "rsvpDetails.visibility.everyoneDesc": "Members who can see the guest list",
  "rsvpDetails.visibility.connectionsDesc": "Your connections see your name",
  "rsvpDetails.visibility.justMeDesc": "Your name stays off the guest list",
  "rsvpDetails.privacyNote":
    "The hosts always see what you write here and that you're going, whatever you pick above.",
  "rsvpDetails.cancelCta": "Cancel",
  "rsvpDetails.saveCta": "Save",
  "rsvpDetails.savedToast": "Saved",
  "rsvpDetails.saveErrorToast": "That didn't save. Try again in a moment.",

  // rsvpInvites/*: bringing connections from QueerPulse inside the RSVP
  // details modal. Each invitee answers for themselves.
  "rsvpInvites.label": "Bring people from QueerPulse",
  "rsvpInvites.hint_one":
    "You can invite {count} more connection. They answer for themselves.",
  "rsvpInvites.hint_other":
    "You can invite {count} more connections. They answer for themselves.",
  "rsvpInvites.capReachedHint":
    "You're bringing {max} people, the most one RSVP can hold.",
  "rsvpInvites.closedHint":
    "RSVPs have closed, so you can't invite anyone now.",
  "rsvpInvites.openPickerCta": "Invite connections",
  "rsvpInvites.closePickerCta": "Close the list",
  "rsvpInvites.searchLabel": "Search your connections",
  "rsvpInvites.picksTrimmedHint_one":
    "Your guests took a seat, so we unpicked {count} person.",
  "rsvpInvites.picksTrimmedHint_other":
    "Your guests took some seats, so we unpicked {count} people.",
  "rsvpInvites.allInvited": "You've already invited everyone who matches.",
  "rsvpInvites.listLoadError": "Your invites didn't load.",
  "rsvpInvites.sentToast_one": "Invite sent",
  "rsvpInvites.sentToast_other": "{count} invites sent",
  "rsvpInvites.alreadyInvitedToast_one":
    "{count} person already has an invite to this event",
  "rsvpInvites.alreadyInvitedToast_other":
    "{count} people already have an invite to this event",
  "rsvpInvites.notInvitableToast_one":
    "{count} person can't be invited to this event",
  "rsvpInvites.notInvitableToast_other":
    "{count} people can't be invited to this event",
  "rsvpInvites.capToast":
    "That's more than {max} people on one RSVP. Lower your guests or withdraw an invite.",
  "rsvpInvites.sendErrorToast": "We couldn't send those invites. Try again.",
  "rsvpInvites.listLabel": "Your invites",
  "rsvpInvites.withdrawCta": "Withdraw invite",
  "rsvpInvites.withdrawnToast": "Invite withdrawn",
  "rsvpInvites.withdrawErrorToast":
    "We couldn't withdraw that invite. Try again.",
  "rsvpInvites.status.invited": "Invited",
  "rsvpInvites.status.awaiting_host": "Waiting for the hosts",
  "rsvpInvites.status.host_declined": "The hosts said no",
  "rsvpInvites.status.going": "Going",
  "rsvpInvites.status.waitlisted": "On the waitlist",
  "rsvpInvites.status.answered": "Answered",

  // PRD-182 — the join link in the create wizard, asked only for an online
  // gathering (which has no door to describe instead).
  "create.step2.joinLinkLabel": "Join link",
  "create.step2.joinLinkPlaceholder": "https://…",
  "create.step2.joinLinkHint":
    "Shared with the people who are going, never on the public page. You can add it later.",
  "create.step2.joinLinkInvalid":
    "That doesn't look like a link. It needs to start with http:// or https://",

  // PRD-184 — the upcoming list used to stop at the soonest 20 with no way to
  // ask for the rest, so a busy season simply ended.
  "calendar.loadMore": "Show more",
  "calendar.loadingMore": "Loading…",

  // PRD-190 — host tooling: run a gathering again, and take the door list
  // offline. The export button used to raise a toast and produce no file.
  "manage.overview.duplicateCta": "Duplicate event",
  "manage.attendees.exportingCta": "Exporting…",
  "manage.attendees.exportDemoToast":
    "There's no real guest list to export in the demo.",
  "manage.attendees.exportFailedToast":
    "The export didn't come through. Try again in a moment.",

  // ── Host action bar on the public gathering page (GatheringHostBar) ────────
  // A host used to stand on their own gathering with nothing to manage it by.
  // Cancel keeps the evening on the board and tells everyone; delete removes
  // it and tells nobody, so its copy has to make that finality plain.
  "hostBar.label": "Your event",
  "hostBar.editCta": "Edit details",
  "hostBar.manageCta": "Manage",
  "hostBar.cancelCta": "Cancel event",
  "hostBar.deleteCta": "Delete event",
  "hostBar.cancelTitle": "Cancel {title}?",
  "hostBar.cancelBody_one":
    "It stays on the board marked cancelled, and {count} person holding a seat is told.",
  "hostBar.cancelBody_other":
    "It stays on the board marked cancelled, and {count} people holding a seat are told.",
  "hostBar.cancelBodyUncounted":
    "It stays on the board marked cancelled, and everyone holding a seat is told.",
  "hostBar.cancelConfirmCta": "Cancel it",
  "hostBar.cancelKeepCta": "Keep it on",
  "hostBar.deleteTitle": "Delete {title}?",
  "hostBar.deleteBody":
    "This removes the event along with its RSVPs, photos and announcements, for good. Nobody is notified and there is no undo. To tell the people who signed up, cancel it instead.",
  "hostBar.deleteConfirmCta": "Delete for good",
  "hostBar.deleteKeepCta": "Keep it",
  "hostBar.deletedToast": "{title} is deleted.",
  "hostBar.deleteBlockedToast":
    "People have already signed up for this one. Cancel it first so they are told, then delete it.",
  "hostBar.deleteHostOnlyToast":
    "Only the host can delete an event. As a co-host you can cancel it.",
  "hostBar.deleteGoneToast": "That event is already gone.",
  "hostBar.deleteFailedToast":
    "The event couldn't be deleted. Try again in a moment.",
  // The host's actions now sit behind one "more" button in the page header
  // (GatheringHostMenu); these name that button.
  "hostBar.menuAria": "Host tools for {title}",
  "hostBar.menuTooltip": "Host tools",

  // ── Header icon toolbar (GatheringHeaderToolbar) ──────────────────────────
  // Save, add to calendar and share, moved up beside the type label so the
  // RSVP is the one button in the hero.
  "headerToolbar.aria": "Event actions",
  // The shared message (gatheringShareMessage.ts): the title, then these
  // lines, then the link. The place is the public one, venue and
  // neighbourhood; the street address stays with the people going.
  "headerToolbar.share.message.cancelled": "This event has been cancelled",
  "headerToolbar.share.message.when": "{date} · {time}",
  "headerToolbar.share.message.timeWithNote": "{time} {note}",
  "headerToolbar.share.message.venueAndHood": "{venue}, {neighbourhood}",
  // The Instagram story image on the event page (StoryImagePreviewModal).
  // Share and Download also copy the event link, for a link sticker.
  "headerToolbar.share.story.menuItem": "Instagram story",
  "headerToolbar.share.story.previewTitle": "Your Instagram story",
  "headerToolbar.share.story.previewSub":
    "Share it to your Instagram story. We copy the event link for a link sticker.",
  "headerToolbar.share.story.previewSubDownload":
    "Download it, then add it to your Instagram story from your phone. We copy the event link so you can add a link sticker.",
  "headerToolbar.share.story.previewAlt": "Instagram story image for {title}",
  "headerToolbar.share.story.making": "Making your story image",
  "headerToolbar.share.story.ready": "Your story image is ready",
  "headerToolbar.share.story.linkCopiedShared":
    "Event link copied. Paste it into a link sticker on your story",
  "headerToolbar.share.story.downloadedLinkCopied":
    "Story image downloaded and event link copied for a link sticker",
  "headerToolbar.share.story.linkCopyFailed":
    "Your browser blocked copying the event link. Copy it from here: {url}",
  "headerToolbar.share.story.renderFailed":
    "Your browser could not draw the story image. Try again in a moment",

  // ── Taking care panel (GatheringTakingCare.tsx) ───────────────────────────
  // House rules, content notes and themes, as a host set them in chapter 5.
  "detail.care.title": "Taking care",
  "detail.care.houseRulesLabel": "House rules",
  "detail.care.contentNotesLabel": "Content notes",
  "detail.care.themesLabel": "Themes",

  // ── Schedule display (gatheringSchedule.ts) ────────────────────────────────
  // A gathering can run past midnight or across several days, so one shared
  // formatter builds its dates and times for every surface that shows them.
  "common.dateRange": "{start} to {end}",
  "common.timeRange": "{start} – {end}",
  "common.nextDayNote": "(next day)",

  // ── The wizard's four schedule fields (steps/ScheduleFields.tsx) ─────────
  // "Starts" and "Ends" name a PAIR of fields each, so every one of the four
  // controls carries its own hidden label underneath them. The optionality
  // that used to sit on the visible "Ends" label lives on the end time's
  // hidden label, because the end DATE is filled in for the host already.
  "create.step2.startDateLabel": "Start date",
  "create.step2.startTimeLabel": "Start time",
  "create.step2.endDateLabel": "End date",
  "create.step2.endTimeFieldLabel": "End time",
  // Two messages, because they need two different fixes.
  "create.step2.endsBeforeStart":
    "This ends before it starts. Move the end date or time later.",
  "create.step2.spanTooLong":
    "An event can run for up to {days} days. Bring the end closer to the start.",

  // ── Host guest preview (GatheringPreviewBar) ────────────────────────────────
  "preview.menuCta": "Preview as guest",
  "preview.barLabel": "Previewing as",
  "preview.role.member": "Member",
  "preview.role.going": "Going",
  "preview.role.waitlisted": "Waitlisted",
  "preview.exitCta": "Exit preview",
  "preview.caption":
    "Faces and counts are what a member you're not connected to sees.",
  "preview.inertToast": "This is a preview. Guests can tap this.",
  "preview.errorTitle": "The preview didn't load",
  "preview.errorBody":
    "Your event is fine. Try again in a moment, or go back to your host view.",

  // ── Guest communities: editor, wizard, display, collab invite page ────────
  "guestCommunities.label": "Guest communities",
  "guestCommunities.labelOptional": "Guest communities (optional)",
  "guestCommunities.hint":
    "Invite other communities to host this with you. Their team accepts before their name shows on the event.",
  "guestCommunities.lockedHint":
    "Pick the community you host with first. Guest communities join an event that has one.",
  "guestCommunities.lockedHintWithRows":
    "Pick the community you host with to invite more.",
  "guestCommunities.searchPlaceholder": "Search communities by name",
  "guestCommunities.resultsLabel": "Communities you can invite",
  "guestCommunities.listLabel": "Communities invited to this event",
  "guestCommunities.loading": "Looking for communities…",
  "guestCommunities.noMatch": "No community matches that search.",
  "guestCommunities.loadError": "Communities didn't load.",
  "guestCommunities.capReached":
    "This event has {max} guest communities, the most it can have. Remove one to invite another.",
  "guestCommunities.status.pending": "Invited",
  "guestCommunities.status.accepted": "Joined",
  "guestCommunities.status.declined": "Declined",
  "guestCommunities.status.unsentEdit": "Sends when you save",
  "guestCommunities.status.unsentCreate": "Sends when you publish",
  "guestCommunities.removeCta": "Remove community",
  "guestCommunities.saveFailed_one":
    "{count} guest community change didn't save. Open Edit details to try again.",
  "guestCommunities.saveFailed_other":
    "{count} guest community changes didn't save. Open Edit details to try again.",
  "guestCommunities.inviteFailed_one":
    "{count} community invite didn't go out. Invite it again from Edit details.",
  "guestCommunities.inviteFailed_other":
    "{count} community invites didn't go out. Invite them again from Edit details.",
  "guestCommunities.reviewValue": "{names}. Invites go out when you publish.",

  "common.hostedWithList.one": "With {first}",
  "common.hostedWithList.two": "With {first} and {second}",
  "common.hostedWithList.three": "With {first}, {second} and {third}",
  "common.hostedWithList.more_one":
    "With {first}, {second}, {third} and {count} more",
  "common.hostedWithList.more_other":
    "With {first}, {second}, {third} and {count} more",
  "gathering.guestCommunityRole": "Guest community",
  "gathering.leaveCollabCta": "Remove our community",
  "gathering.leaveCollabTitle": "Remove {name} from this event?",
  "gathering.leaveCollabBody":
    "It comes off your community page and your members' Communities feed, and your community can't join this event again. The organisers aren't notified.",
  "gathering.leaveCollabKeepCta": "Keep our community",
  "gathering.leaveCollabToast": "{name} is off this event.",

  "collabInvite.back": "Notifications",
  "collabInvite.eyebrow": "Collab invitation",
  "collabInvite.title":
    "{lead} wants to host <em>together</em> with {community}.",
  "collabInvite.titleNoLead":
    "{community} is invited to host <em>together</em>.",
  "collabInvite.sub":
    "Any owner, co-owner or mod of {community} can answer for it. One answer counts for the whole team.",
  "collabInvite.acceptingTitle": "What <em>accepting</em> does",
  "collabInvite.acceptingListing":
    "Lists on your community page. Your members can see it and RSVP.",
  "collabInvite.acceptingName": "{community} shows on the event beside {lead}.",
  "collabInvite.acceptingNameNoLead":
    "{community} shows on the event as a host.",
  "collabInvite.acceptingRights":
    "The organisers keep running the event. Your team can remove your community from it at any time.",
  "collabInvite.acceptCta": "Accept collab",
  "collabInvite.declineCta": "Decline invite",
  "collabInvite.acceptedToast": "{community} is hosting this event too.",
  "collabInvite.declinedToast":
    "Invite declined. The organisers will see your answer.",
  "collabInvite.cannotRespond":
    "The owners, co-owners and mods of {community} answer this invite.",
  "collabInvite.notFoundTitle": "This invite isn't here anymore",
  "collabInvite.notFoundDescription":
    "The organisers may have removed it, or it belongs to a community you don't help run.",
  "collabInvite.acceptedTitle": "{name} accepted for {community}",
  "collabInvite.acceptedTitleNoName": "{community} accepted this invite",
  "collabInvite.acceptedDescription": "{title} lists on {community}'s page.",
  "collabInvite.declinedTitle": "{name} declined for {community}",
  "collabInvite.declinedTitleNoName": "{community} declined this invite",
  "collabInvite.declinedDescription": "{title} stays off {community}'s page.",
  "collabInvite.cancelledTitle": "This event was cancelled",
  "collabInvite.cancelledDescription":
    "The invite closed when the organisers called {title} off.",
  "collabInvite.pastTitle": "This event already happened",
  "collabInvite.pastDescription": "The invite closed once {title} took place.",
  "collabInvite.viewGatheringCta": "View event",
  "manage.tabs.quizshow": "Live game",
  "create.success.quizshowCta": "Write your quiz",
  "create.toast.quizshowCopyNeedsAdultsEvent":
    "Your event is up. Its quiz has adults rounds, so make the event 18+ and copy the quiz from the Live game tab",
  "create.toast.quizshowCopyFailed":
    "Your event is up. Its quiz didn't come with it, so copy it from the Live game tab",
  // Hidden event communities
  "hub.card.hostedWith": "With {name}",
  "hiddenCommunities.menu.trigger": "More options for {title}",
  "hiddenCommunities.menu.hide": "Hide events from {name}",
  "hiddenCommunities.toast.hidden": "Events from {name} are hidden",
  "hiddenCommunities.toast.undo": "Undo",
  "hiddenCommunities.toast.hiddenEventStays":
    "Events from {name} are hidden. {title} stays because a community you still see co-hosts it",
  "hiddenCommunities.toast.shown": "Events from {name} are showing again",
  "hiddenCommunities.error.notFound":
    "We couldn't find {name}. It may have been deleted, or it is private and you're not in it.",
  "hiddenCommunities.error.limitReached":
    "You've hidden 200 communities, the most you can. Unhide one in Settings to hide another.",
  "hiddenCommunities.error.rateLimited":
    "That's a lot of changes in a row. Wait a minute and try again.",
  "hiddenCommunities.error.hideUnreachable":
    "Couldn't reach QueerPulse to hide events from {name}. Check your connection and try again.",
  "hiddenCommunities.error.unhideUnreachable":
    "Couldn't reach QueerPulse to show events from {name} again. Check your connection and try again.",
  "hiddenCommunities.error.hideFailed": "Couldn't hide events from {name}",
  "hiddenCommunities.error.unhideFailed":
    "Couldn't show events from {name} again",
  "hiddenCommunities.refine.label": "Communities",
  "hiddenCommunities.refine.note":
    "Events hosted by the communities you hide stay off Highlights, Browse and the calendar, unless a community you still see co-hosts them. Their posts in your feed stay as they are.",
  "hiddenCommunities.refine.searchLabel": "Search communities to hide",
  "hiddenCommunities.refine.searchPlaceholder": "Search by community name",
  "hiddenCommunities.refine.hideCta": "Hide events",
  "hiddenCommunities.refine.unhideCta": "Unhide",
  "hiddenCommunities.refine.unhideLabel": "Unhide events from {name}",
  "hiddenCommunities.refine.noMatch": "No community has that name.",
  "hiddenCommunities.refine.searchError":
    "Couldn't load communities. Check your connection and try again.",
  "hiddenCommunities.notice.text_one":
    "Events from {count} community you hid aren't shown here.",
  "hiddenCommunities.notice.text_other":
    "Events from {count} communities you hid aren't shown here.",
  "hiddenCommunities.notice.manage": "Manage hidden communities",
  "addMonth.error.networkHostOnly":
    "This event is limited to the host's network, so only the host can copy it.",
  "addMonth.error.houseMusicHostOnly":
    "QueerPulse Music hosts this event, so only its host can copy it. Staff can add its dates from Music events in Admin.",
  "addMonth.times.endsDaysLater": "Ends {count} days later",
  "addMonth.row.time.daysLater": "ends {count} days later",
  "cohostInviteError.eventCancelled":
    "This event was cancelled, so it can't take new co-hosts.",
  "cohostInviteError.eventTakenDown":
    "Moderators took this event down, so it can't take new co-hosts.",
  "cohostInviteError.eventEnded":
    "This event has already happened, so it can't take new co-hosts.",
  "cohostInviteError.inviteeIsHost": "This member is the host of this event.",
  "cohostInviteError.alreadyCohost": "This member already co-hosts this event.",
  "cohostInviteError.alreadyPending":
    "You've already sent this member an invite that's waiting for an answer.",
};
