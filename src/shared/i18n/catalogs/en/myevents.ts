import type { Catalog } from "../../types";

/**
 * My Events — the "your events" dashboard (pills/toolbar/agenda/calendar,
 * event-card chrome, and the RSVP/report/block modals). Scope: platform
 * chrome only. Mock event titles, venues, community names, and
 * organiser/attendee names stay in English in the data files — in live mode
 * those arrive over the wire as the organizer's/member's own authored text.
 * See `docs/i18n/extraction-brief.md` §1.
 */
export const myevents: Catalog = {
  // ── Global events header (EventsHeader) ───────────────────────────────────
  "eventsHeader.title": "Events",
  "eventsHeader.hostCta": "Host an event",
  // Choice dialog the Host action opens (HostChoiceModal)
  "eventsHeader.hostChoice.title": "How do you want to start?",
  "eventsHeader.hostChoice.sub":
    "Read the hosting guide first, or create your event right away.",
  "eventsHeader.hostChoice.learn.title": "Learn how to host an event",
  "eventsHeader.hostChoice.learn.body":
    "Read the guide on picking a format, finding a space and inviting people.",
  "eventsHeader.hostChoice.host.title": "Create an event",
  "eventsHeader.hostChoice.host.body":
    "Go straight to the form and set the date, place and details.",
  "eventsHeader.hostChoice.cancelCta": "Cancel",

  // ── Top-level My events | Discover switch (EventsTopTabs) ─────────────────
  "topTabs.mine": "My events",
  "topTabs.discover": "Discover",
  "topTabs.ariaLabel": "Events views",

  // ── Primary bucket pills (EventPills) ─────────────────────────────────────
  "pills.groupLabel": "Showing",
  "pills.upcoming": "All upcoming",
  "pills.going": "Going",
  "pills.hosting": "Hosting",
  "pills.waitlisted": "Waitlisted",
  "pills.past": "Past",
  "pills.saved": "Saved & invites",

  // ── Toolbar (EventToolbar) ─────────────────────────────────────────────────
  "toolbar.searchPlaceholder": "Search your events",
  "toolbar.searchAria": "Search your events",
  "toolbar.filter.inperson": "In person",
  "toolbar.filter.online": "Online",
  "toolbar.filter.free": "Free",
  "toolbar.filter.paid": "Ticketed",
  "toolbar.filter.month": "This calendar month",
  "toolbar.filter.groupLabel": "Filters",
  "toolbar.sortAria": "Sort events",
  "toolbar.sort.label": "Sort",
  "toolbar.sort.date": "By date",
  "toolbar.sort.community": "By community",
  "toolbar.sort.status": "By status",
  "toolbar.density.compactView": "Compact view",
  "toolbar.select.select": "Select",
  "toolbar.select.done": "Done",
  "toolbar.filtersSheetTitle": "Refine your events",
  "toolbar.showResults_one": "Show {count} event",
  "toolbar.showResults_other": "Show {count} events",
  "toolbar.showResultsLoading": "Show events",
  "toolbar.tzNote": "Times shown in Lisbon time",

  // ── Day filter chip (DayFilterChip) ────────────────────────────────────────
  "dayFilter.showing": "Showing <strong>{label}</strong>",
  "dayFilter.showAll": "Show all",

  // ── Mobile list/calendar toggle (MobileViewToggle) ────────────────────────
  "mobileView.list": "List",
  "mobileView.calendar": "Calendar",
  "mobileView.groupAria": "Show events as",

  // ── Offline banner ─────────────────────────────────────────────────────────
  "offline.banner":
    "You're offline. Showing your saved events. We'll sync any changes when you're back.",

  // ── Agenda grouping (myEvents.agenda.ts → EventAgenda) ────────────────────
  "agenda.today": "Today",
  "agenda.thisWeek": "This week",
  "agenda.later": "Later",
  "agenda.hosting": "Hosting",
  "agenda.going": "Going",
  "agenda.waitlisted": "Waitlisted",
  "agenda.recentlyAttended": "Recently attended",
  "agenda.invitesWaiting": "Invites waiting on you",
  "agenda.savedForLater": "Saved for later",
  "agenda.invitesSent": "Invites you've sent",
  "agenda.otherCommunity": "Other",
  "agenda.ended": "Already happened",
  "agenda.endedSub": "These events have already gone by.",
  "agenda.showMore_one": "Show {count} more",
  "agenda.showMore_other": "Show {count} more",
  // Distinct error/retry state when the live events fetch fails (never a false
  // "no events" — see EventAgenda).
  "agenda.error.title": "We couldn't load your <em>events</em>",
  "agenda.error.description":
    "Something went wrong reaching your calendar. Your events are safe. This is just a hiccup on our side.",
  "agenda.error.retry": "Try again",

  // ── Empty states (empties.data.tsx, Pattern B) ────────────────────────────
  "empties.upcoming.title": "Nothing on the calendar <em>yet</em>",
  "empties.upcoming.sub":
    "When you say yes to an event or host one of your own, it'll land right here. There's always something on. Have a look when you're ready.",
  "empties.upcoming.browseCta": "Browse events",
  "empties.upcoming.hostCta": "Host your own",
  "empties.going.title": "No RSVPs <em>right now</em>",
  "empties.going.sub":
    "You haven't said yes to anything coming up. Browse what's on (a film night, a picnic, a quiet book club) and say yes to one.",
  "empties.going.cta": "See what's on",
  "empties.hosting.title": "You're not hosting <em>anything</em>",
  "empties.hosting.sub":
    "The best events start with one person deciding to make space. Yours could be a small dinner or a whole picnic. We'll help you run it.",
  "empties.hosting.cta": "Create an event",
  "empties.waitlisted.title": "No waitlists <em>right now</em>",
  "empties.waitlisted.sub":
    "When an event you want is full, join its waitlist and we'll keep your place. We'll let you know if a spot opens.",
  "empties.waitlisted.cta": "Browse events",
  "empties.past.title": "No history <em>here</em>, but you're early",
  "empties.past.sub":
    "Once you've been to your first event, it'll live here as a quiet record of where you've been and who you met.",
  "empties.past.cta": "Find your first one",
  "empties.saved.title": "Nothing saved or <em>pending</em>",
  "empties.saved.sub":
    "Bookmark events you're not sure about yet, and any invites from other members will wait for you here. No rush, no pressure.",
  "empties.saved.cta": "Browse events",
  "empties.day.title": "Nothing on <em>this day</em>",
  "empties.day.sub":
    "You've nothing planned here. Pick another day with a dot, or clear the filter to see everything coming up.",
  "empties.day.cta": "Show everything",
  "empties.search.title": "No events <em>match</em>",
  "empties.search.sub":
    "Nothing here fits your search and filters right now. Try a different word, or loosen a filter.",
  "empties.search.cta": "Clear search & filters",

  // ── Event card: select checkbox + meta line (EventCard, EventCardParts) ───
  "card.selectAria": "Select {title}",
  "card.joinLinkCta": "Join link",
  "card.directionsCta": "Directions",
  // PRD-182 — the "Join link" button now opens the host's real room. It used
  // to fire a toast and nothing else, so an attendee of an online gathering
  // had no way to reach it and a host no way to hand it over. The three
  // outcomes it can have, said in words: no server to ask (demo), the host
  // never added one, and the request fell over.
  "card.joinLinkDemoToast": "There's no real room to join in the demo.",
  "card.joinLinkMissingToast":
    "The host hasn't added a join link yet. It shows up here once they do.",
  "card.joinLinkErrorToast":
    "Couldn't fetch the join link. Try again in a moment.",
  "card.directionsToast": "Opening directions to {venue}",
  // A gathering can run across several days. The card's meta line prints the
  // clock with no date beside it, so a three-day festival says how far it
  // runs. The overnight case says "(next day)" instead, from
  // `gatherings:common.nextDayNote`.
  "card.untilDate": "(until {date})",

  // ── Live-data labels (api/myEvents.adapters.ts) ───────────────────────────
  // Platform chrome the live adapter fills in where the API sends a flag
  // rather than authored text: an online gathering has no venue string, and a
  // pending invite row can arrive without its event summary.
  "card.online": "Online",
  "invite.defaultTitle": "Event invitation",

  // ── Urgency / friends chips (EventCardParts) ──────────────────────────────
  "card.soldOut": "Sold out",
  "card.spotsOpen_one": "{count} spot open",
  "card.spotsOpen_other": "{count} spots open",
  "card.friendsGoing_one": "{count} of your connections are going",
  "card.friendsGoing_other": "{count} of your connections are going",
  "card.friendsShort_one": "{count} connection",
  "card.friendsShort_other": "{count} connections",
  "card.friendsToast": "Showing connections who are going…",

  // ── "Happening now / starts in" bar (myEvents.helpers.ts soonLabel) ───────
  "soon.happeningNow": "Happening now",
  "soon.startsInMins_one": "Starts in {mins}m",
  "soon.startsInMins_other": "Starts in {mins}m",
  "soon.startsInHours": "Starts in {hours}h",
  "soon.startsInHoursMins": "Starts in {hours}h {mins}m",
  "soon.checkInCta": "Check in",
  "soon.checkedInToast": "Checked in. Have a lovely time",
  "soon.ticketCta": "Ticket",

  // ── Status badges (EventCardBadges) ───────────────────────────────────────
  "badges.maybe": "Maybe",
  "badges.going": "Going",
  "badges.hosting": "Hosting",
  "badges.coHosting": "Co-hosting",
  "badges.waitlistedPosition": "Waitlisted · #{position}",
  "badges.goingCount_one": "{count} going",
  "badges.goingCount_other": "{count} going",
  "badges.goingFull": "{count} going · full",
  "badges.didntMakeIt": "Didn't make it",
  "badges.cancelled": "Cancelled",
  "badges.attended": "Attended",
  "badges.inPhotos_one": "You're in {count} photo",
  "badges.inPhotos_other": "You're in {count} photos",
  "badges.saved": "Saved",
  "badges.invitedTakeYourTime": "Invited. Take your time",
  "badges.youInvited": "You invited {invitee}",
  "badges.waitlistSuffix_one": " · {count} waitlist",
  "badges.waitlistSuffix_other": " · {count} waitlist",

  // ── Attendee footer line (EventCardBadges EventFoot) ──────────────────────
  "foot.coHostingWith": "Co-hosting with {name}",
  "foot.aheadOfYou":
    "<strong>{count} people before you.</strong> We'll let you know if a spot opens.",
  "foot.invitedYou": "<strong>{from}</strong> invited you",
  "foot.waitingOnReply": "Waiting on <strong>{invitee}</strong> to reply",

  // ── Right-hand action column (EventCardActions EventSide) ────────────────
  "side.findSimilar": "Find similar",
  "side.viewTicket": "View ticket",
  "side.eventDetailsCta": "Event details",
  "side.manageCta": "Manage",
  "side.viewListingCta": "View listing",
  "side.seePhotosCta": "See photos",
  "side.leaveNoteCta": "Leave a note",
  "side.leaveNoteToast": "Opening your note…",
  "side.receiptCta": "Receipt",
  "side.joinWaitlistCta": "Join waitlist",
  "side.joinWaitlistToast": "Added to the waitlist. We'll be in touch",
  "side.rsvpCta": "RSVP",
  "side.removeCta": "Remove",
  "side.removedFromSavedToast": "Removed from saved",
  "side.acceptCta": "Accept",
  "side.declineCta": "Decline",
  "side.manageInviteCta": "Manage",

  // ── Bookmark / save toggle (gathering detail — GatheringBookmarkButton) ────
  "bookmark.save": "Save",
  "bookmark.saved": "Saved",
  "bookmark.saveAria": "Save this event",
  "bookmark.savedAria": "Saved. Remove from your events",
  "bookmark.savedToast": "Saved to your events",
  "bookmark.removedToast": "Removed from saved",

  // ── Card tools row (EventCardActions EventTools) ──────────────────────────
  "tools.reminderOn": "Reminder on",
  "tools.reminderOnShort": "Reminder on",
  "tools.reminderInfoTooltip":
    "You'll get a reminder in the app before this starts",
  "tools.addToCalendar": "Add to calendar",
  "tools.addToCalendarShort": "Add date",
  "tools.addedToCalendarToast": "Added to your calendar",
  "tools.moreOptionsAria": "More options for {title}",
  "tools.more": "More",
  "tools.switchToGoing": "Switch to going",
  "tools.yourDetails": "Your details",
  "tools.cantMakeIt": "Can't make it",
  "tools.inviteCoHost": "Invite a co-host",
  "tools.inviteCoHostShort": "Add co-host",
  "tools.dayOfDetails": "Day-of details",
  "tools.leaveWaitlist": "Leave waitlist",
  "tools.tellHostWhy": "Tell the host why",
  "tools.tellHostToast": "Opening a note to the host…",
  "tools.thankHost": "Thank the host",
  "tools.thankedToast": "Thank-you sent to the host",
  "tools.connectWithMet": "Connect with who you met",
  "tools.connectWithMetToast": "Showing people you met here…",
  "tools.sendNudge": "Send a nudge",
  "tools.nudgeSentToast": "Nudge sent to {invitee}",
  "tools.withdraw": "Withdraw",
  "tools.withdrawnToast": "Invitation withdrawn",
  "tools.askQuestion": "Ask a question",
  "tools.askQuestionToast": "Opening a message to the host…",

  // ── Access + safety chip labels (myEvents.data.ts ACCESS_LABEL_KEYS) ──────
  "access.label.sober": "Sober space",
  "access.label.stepfree": "Step-free access",
  "access.label.quiet": "Quiet corner",
  "access.label.interpret": "PT / EN",
  "access.label.bsl": "LGP interpreted",
  "access.label.masks": "Masks encouraged",

  // ── Access + edge-case notes (EventCardExtras) ────────────────────────────
  "access.contentNote": "Content note",
  "access.contentNoteFallbackToast": "This event carries a content note",
  "access.saferSpacePolicy": "Safer-space policy",
  "access.saferSpaceToast":
    "This event follows the QueerPulse safer-space policy",
  "alert.plansChanged": "Plans changed.",
  "alert.seeWhatChanged": "See what changed",
  "alert.seeWhatChangedToast": "Showing the full change history",
  "conflict.clashesWith": "Clashes with {title}",
  "conflict.body":
    "at the same time. You can only be in one place. You might want to let one go.",
  "edge.cancelledTitle": "The host cancelled this event.",
  "edge.cancelledBody": "Your RSVP was released.",
  "edge.cancelledHostingTitle": "This event is cancelled.",
  "edge.reviewTitle": "Under review.",
  "edge.reviewBody":
    "A report came in, so this event is being checked by our team. It stays up while we look.",
  "edge.seeStatus": "See status",
  "edge.seeStatusToast": "Opening the review status…",
  "edge.blockedBody":
    "Someone you've blocked is going to this. They won't see you, and you won't see them on the night.",
  "series.upcomingDatesToast": "Upcoming dates · {dates}",
  // MSG-16 — live recurring-series line (SeriesLine), populated from the
  // real backend series instead of only the demo mock.
  "series.cadenceWeekly": "Repeats weekly",
  "series.cadenceBiweekly": "Repeats every 2 weeks",
  "series.cadenceMonthly": "Repeats monthly",
  "series.position": "{position} of {total}",
  "series.positionToast": "{label} · {position}",
  "dayof.runOfShow": "Run of show",
  "dayof.whatToBring": "What to bring",
  "dayof.gettingIn": "Getting in",
  "dayof.meetingPoint": "Meeting point:",
  "dayof.doorCode": "Door code:",
  "dayof.doorCodeNote": "(shown because it starts soon)",

  // ── Calendar aside (CalendarCard, CalendarGrid) ───────────────────────────
  "calendar.today": "Today",
  "calendar.prevAria": "Previous",
  "calendar.nextAria": "Next",
  "calendar.view.month": "Month",
  "calendar.view.week": "Week",
  "calendar.view.year": "Year",
  "calendar.legend.hosting": "Hosting",
  "calendar.legend.going": "Going",
  "calendar.legend.pending": "Saved · waitlist · invite",
  "calendar.legend.past": "Past",
  "calendar.gridAria": "Event calendar",
  "calendar.nothingPlanned": "Nothing planned",
  // A later day of a multi-day gathering in the week grid. The start time
  // belongs to the day it opened, so repeating it here would print an hour
  // that has already passed.
  "calendar.stillOn": "Still on",
  "calendar.cellEventCount_one": "{count} event",
  "calendar.cellEventCount_other": "{count} events",
  "calendar.cellNoEvents": "no events",
  "calendar.cellAriaToday": ", today",

  // ── Subscribe / export (CalendarSubscribe) ────────────────────────────────
  "calSubscribe.feedTitle": "Subscribe to your feed",
  "calSubscribe.feedSub": "Auto-syncs with Google or Apple Calendar",
  "calSubscribe.feedToast":
    "Feed link copied. Add it in Google or Apple Calendar",
  "calSubscribe.feedCopyFailToast":
    "Couldn't copy automatically. Try again from a supported browser.",
  "calSubscribe.feedErrorToast": "Couldn't create your feed link. Try again.",
  "calSubscribe.exportTitle": "Export this month",
  "calSubscribe.exportSub": "Download a one-time .ics file",
  "calSubscribe.exportToast": "{month} events downloaded as .ics",

  // ── .ics export (myEvents.ics.ts) ─────────────────────────────────────────
  // The DESCRIPTION line every exported VEVENT carries, so the calendar entry
  // links back to the event page for details and changes.
  "ics.description": "See the details and any updates on QueerPulse: {url}",

  // ── Recommendations strip (Discovery) ─────────────────────────────────────
  "discovery.title": "You might <em>like</em>",

  // ── "Your year so far" (InsightsCard) ─────────────────────────────────────
  "insights.eyebrow": "Your year so far",
  "insights.emptyStat": "Your year <em>starts</em> here",
  "insights.emptySub":
    "Once you go to your first event, it'll gather here: a quiet count of where you've been this year.",
  "insights.emptyCta": "Find your first one",
  "insights.stat_one": "<em>{count}</em> event",
  "insights.stat_other": "<em>{count}</em> events",
  "insights.sub": "Every event you've shown up for this year.",
  "insights.streak_one": "month in a row",
  "insights.streak_other": "months in a row",
  "insights.topCircle": "your top circle",
  "insights.hosted": "you hosted",

  // ── Overflow menu (MoreMenu) ───────────────────────────────────────────────
  "moreMenu.share": "Share this event",
  "moreMenu.sheetEyebrow": "Event options",
  "moreMenu.hideDayOf": "Hide day-of details",
  "moreMenu.shareToast": "Event link copied. Share it anywhere",
  "moreMenu.shareCopyFailToast": "Couldn't copy the link. Try again",
  "moreMenu.inviteFriend": "Invite a friend",
  "moreMenu.invitePickerTitle": "Invite a friend",
  "moreMenu.invitePickerSub": "Send them the event so they can join you",
  "moreMenu.inviteMessageText": "Come to {title} with me: {link}",
  "moreMenu.messageHost": "Message the host",
  "moreMenu.openGroupChat": "Open group chat",
  "moreMenu.changeToGoing": "Change to going",
  "moreMenu.markAsMaybe": "Mark as maybe",
  "moreMenu.transferTicket": "Transfer ticket",
  "moreMenu.transferToast": "Choose who to transfer your ticket to…",
  "moreMenu.requestRefund": "Request a refund",
  "moreMenu.refundToast": "Refund requested: 3–5 days back to your card",
  "moreMenu.connectWithMet": "Connect with who you met",
  "moreMenu.connectWithMetToast": "Showing people you met here…",
  "moreMenu.reportEvent": "Report this event",
  "moreMenu.blockHost": "Block the host",

  // ── Bulk-select bar (BulkBar) ──────────────────────────────────────────────
  "bulk.selected_one": "{count} selected",
  "bulk.selected_other": "{count} selected",
  "bulk.addToCalendar": "Add to calendar",
  "bulk.export": "Export",
  "bulk.cancelRsvps": "Cancel RSVPs",
  "bulk.doneAria": "Done selecting",
  "bulk.addedToCalendarToast_one": "{count} event added to your calendar",
  "bulk.addedToCalendarToast_other": "{count} events added to your calendar",
  "bulk.exportedToast_one": "{count} event exported as .ics",
  "bulk.exportedToast_other": "{count} events exported as .ics",
  "bulk.needsCommittedToast":
    "Select events you're going to or waitlisted for first",
  "bulk.droppedToast_one": "Dropped {count} event",
  "bulk.droppedToast_other": "Dropped {count} events",
  "bulk.undoCta": "Undo",
  "bulk.broughtBackToast": "Brought it back",

  // ── Modal aria-labels (MyEventsBody → ModalShell) ─────────────────────────

  // ── Accept-invite confirmation panel (AcceptInviteConfirm) ────────────────
  "acceptConfirm.eyebrow": "You're going",
  "acceptConfirm.title": "You said <em>yes.</em>",
  "acceptConfirm.addToCalendarCta": "Add to calendar",
  "acceptConfirm.doneCta": "Done",
  "acceptConfirm.waitlistedTitle": "You're on the <em>waitlist.</em>",
  "acceptConfirm.waitlistedEyebrow": "On the waitlist",

  // ── Accept-invite modal (AcceptInviteModal): visibility choice first ──────
  "acceptModal.eyebrow": "Your invite",
  "acceptModal.title": "One step before you're <em>in</em>",
  "acceptModal.sub": "Choose who sees you're going. The hosts read the rest.",
  "acceptModal.acceptCta": "Accept invite",
  "acceptModal.cancelCta": "Cancel",
  "acceptModal.fullToast": "This event is full, so we couldn't add you.",
  "acceptModal.errorToast": "We couldn't accept the invite. Try again.",
  "acceptModal.noLongerOpenToast": "This invite is no longer open.",
  "acceptModal.eventCancelledToast":
    "This event was cancelled after the invite went out, so it can't be accepted.",
  "acceptModal.notYoursToast":
    "This invite was sent to someone else, so your account can't accept it.",
  "acceptModal.chooseVisibilityToast":
    "Choose who can see you are going, then accept the invite again.",

  // ── RSVP details modal (RsvpDetailsModal) ─────────────────────────────────
  "rsvpModal.eyebrow": "Your RSVP",
  "rsvpModal.title": "Anything we should <em>know?</em>",
  "rsvpModal.whosComing": "Who's coming",
  "rsvpModal.bringingGuest": "Bringing a +1",
  "rsvpModal.guestHint": "Add a name so the host can welcome them too",
  "rsvpModal.guestClosedHint": "RSVPs have closed, so a +1 can't be added now.",
  "rsvpModal.guestNamePlaceholder": "Your guest's name (optional)",
  "rsvpModal.contributionLabel": "Your contribution",
  "rsvpModal.slidingHint":
    "This one's pay-what-you-can. Choose what works for you, no questions asked.",
  "rsvpModal.contribution.free": "€0: I need this to be free right now",
  "rsvpModal.contribution.supported": "€5: supported rate",
  "rsvpModal.contribution.standard": "€10: standard",
  "rsvpModal.contribution.payItForward": "€15: pay it forward",
  "rsvpModal.accessNeeds": "Access needs",
  "rsvpModal.accessPlaceholder":
    "Step-free route, a quiet spot, LGP, anything that helps you be there comfortably…",
  "rsvpModal.dietaryNeeds": "Dietary needs",
  "rsvpModal.dietaryPlaceholder":
    "Allergies, vegan, halal, kosher, for events where food is shared…",
  "rsvpModal.pronouns": "Pronouns",
  "rsvpModal.pronounsPlaceholder": "she/her, they/them…",
  "rsvpModal.customQuestionHint": "The host asked this one.",
  "rsvpModal.customAnswerPlaceholder": "Your answer",
  "rsvpModal.privacyNote":
    "The hosts always see what you write here and that you're going. You can change all of this any time.",
  "rsvpModal.cancelCta": "Cancel",
  "rsvpModal.saveCta": "Save",
  "rsvpModal.savedToast": "Saved",
  "rsvpModal.saveErrorToast": "That didn't save. Try again.",
  "rsvpModal.closedToast": "RSVPs for this event have closed.",

  // ── Ticket modal (EventTicketModal) ───────────────────────────────────────
  "ticketModal.eyebrow": "Your ticket",
  "ticketModal.dateLine": "{weekday} {day} {month}",
  "ticketModal.statusLabel": "Status",
  "ticketModal.whereLabel": "Where",
  "ticketModal.online": "Online",
  "ticketModal.priceLabel": "Price",
  "ticketModal.withLabel": "Who's coming",
  "ticketModal.addToCalendarCta": "Add to calendar",
  "ticketModal.addedToCalendarToast": "Added to your calendar",

  // ── Series-scope modal (SeriesScopeModal) ─────────────────────────────────
  "seriesModal.eyebrow": "Stepping out",
  "seriesModal.title": "Just this one, or the <em>whole series?</em>",
  "seriesModal.justThisDate": "Just this date",
  "seriesModal.justThisDateSub": "You'll stay in the series for future dates",
  "seriesModal.leaveWholeSeries": "Leave the whole series",
  "seriesModal.leaveWholeSeriesSub": "Drop out of every upcoming date",
  "seriesModal.neverMindCta": "Never mind",

  // ── Report modal (ReportEventModal) ───────────────────────────────────────
  "reportModal.eyebrow": "Report",
  "reportModal.title": "What's <em>wrong?</em>",
  "reportModal.whyReporting": "Why are you reporting this?",
  // Ordered severity-descending in reportEventModal.data.ts, which is where
  // the code mapping and the reasoning live. `reason.hate` used to read "Hate
  // speech or harassment" and `reason.unsafe` "Unsafe or threatening
  // behaviour"; both absorbed the harassment report that now has its own
  // option, so both were narrowed to the thing they actually store.
  "reportModal.reason.harassment": "Someone is being harassed or threatened",
  "reportModal.reason.unsafe": "Something unsafe happened at this event",
  "reportModal.reason.hate": "Hate speech or a slur",
  "reportModal.reason.discrimination": "Discrimination or misgendering",
  "reportModal.reason.spam": "Spam, scam, or misleading",
  "reportModal.reason.shouldntBeHere": "This event shouldn't be here",
  "reportModal.reason.somethingElse": "Something else",
  "reportModal.noteLabel": "Anything we should know?",
  "reportModal.noteOptional": "(optional)",
  "reportModal.notePlaceholder":
    "Share what happened in your own words. Only the safety team sees this.",
  "reportModal.privacyNote":
    "Reports are confidential. The host is never told who reported them.",
  "reportModal.cancelCta": "Cancel",
  "reportModal.sendCta": "Send report",
  "reportModal.sentToast": "Report sent. Our safety team takes it from here",

  // ── Block-host confirm (BlockHostConfirm) ─────────────────────────────────
  "blockModal.titleNamed": "Block <em>{host}?</em>",
  "blockModal.titleFallback": "Block <em>this host?</em>",
  "blockModal.bodyNamed":
    "You won't see events from everyone from {host} again, and they won't be able to invite you. You can undo this any time in your settings.",
  "blockModal.bodyFallback":
    "You won't see events from this host again, and they won't be able to invite you. You can undo this any time in your settings.",
  "blockModal.cancelCta": "Cancel",
  "blockModal.confirmCta": "Block",
  "blockModal.blockedToast": "Blocked. You won't see their events again",
  "blockModal.alreadyBlockedToast":
    "You already have this host blocked. Nothing changed.",

  // ── Toasts from RSVP/notification lifecycle (useMyEventsState.ts) ────────
  "toast.markedMaybe": "Marked as maybe. The host can see you're tentative",
  "toast.fullyIn": "You're fully in. See you there",
  "toast.rsvpGoing": "You're going. See you there",
  "toast.invitationDeclined": "Invitation declined. That's okay.",
  "toast.placeReleased":
    "Your place was released. The next person on the waitlist will hear from us.",
  "toast.leftWaitlist": "You've left the waitlist.",
  "toast.skippedThisOne": "Skipped this one. You're still in the series.",
  "toast.leftWholeSeries": "Left the whole series.",
  "card.joinLinkReadyToast":
    "Your link is ready. Press Join link again to open the room",
  "calSubscribe.resetTitle": "Reset calendar link",
  "calSubscribe.resetSub": "Calendars on your old link stop updating",
  "calSubscribe.resetConfirmTitle": "Reset your calendar link?",
  "calSubscribe.resetConfirmBody":
    "Every calendar app that uses your current link stops updating right away. You get a new link copied to your clipboard, and you add it again in Google or Apple Calendar.",
  "calSubscribe.resetConfirmLabel": "Reset calendar link",
  "calSubscribe.resetToast":
    "New feed link copied. Calendars on your old link no longer update.",
  "calSubscribe.resetMintFailToast":
    "Your old calendar link is switched off, but we could not create a new one. Choose Subscribe to your feed to get a new link.",
};
