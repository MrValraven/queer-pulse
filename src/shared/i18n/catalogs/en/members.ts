import type { Catalog } from "../../types";

/**
 * Members — the member directory + profile pages: browsing/search/filters,
 * a member's own profile (view + edit), the public-profile opt-in, badges &
 * perks (recognition), collections/saved items, vouching, the QR scanner,
 * and the drafts dashboard.
 *
 * Scope: platform chrome only. Mock member names, bios, pronouns,
 * self-described skills/tags, and the self-declared directory-filter
 * vocabulary (professions, disciplines, identities, neighbourhoods,
 * languages) stay in English — in live mode all of that comes over the wire
 * as somebody's own words or their own structured profile data, never
 * translated. The recognition/gamification domain (badge names, level
 * names, perk copy) is likewise content: it's fetched wholesale via
 * `useRecognition()` in live mode. See `docs/i18n/extraction-brief.md` §1.
 */
export const members: Catalog = {
  // ── Directory card (MemberCardBody) ───────────────────────────────────────
  "card.you": "You",
  "card.vouchCount_one": "{count} vouch",
  "card.vouchCount_other": "{count} vouches",
  "card.mutualsCount_one": "{count} mutual",
  "card.mutualsCount_other": "{count} mutuals",

  // ── Coarse "recently active" band (ActivityBandPill) ──────────────────────
  // Three buckets over a value stored as a MONTH. Never a date, never a time,
  // never a live-presence phrasing: the copy must not imply the platform knows
  // more than the month. A member with nothing recorded shows no line at all.
  "activityBand.thisMonth": "Active this month",
  "activityBand.last3Months": "Active in the last 3 months",
  "activityBand.dormant": "Not active recently",

  // ── Upload pipeline error messages (api/uploadProcessing.ts, api/useUploadImage.ts) ──
  "upload.error.unsupportedType":
    "That image type isn't supported. Use a JPEG, PNG, WebP or GIF.",
  "upload.error.tooLarge":
    "That image is still over {maxLabel} after we shrank it. Try a different photo.",
  "upload.error.sourceTooLarge":
    "That photo is over {maxLabel}, more than your browser can open. Try exporting a smaller copy.",
  "upload.error.gifTooLarge":
    "That GIF is over {maxLabel}. Animated GIFs upload exactly as they are, so pick a shorter or smaller one.",
  "upload.error.decodeFailed":
    "We couldn't read that image. Try a different file.",
  "upload.error.tooSmall":
    "This image is too small ({minWidth} × {minHeight}px minimum). Screenshots and photos saved from messaging apps are often shrunk. Try uploading the original photo from your camera roll instead.",
  "upload.error.stripFailed":
    "We couldn't safely process that image, so we didn't upload it. Try a different file.",
  "upload.error.retry": "We couldn't upload that image. Please try again.",
  // Why the upload request or the storage PUT was refused (useUploadImage.ts).
  "upload.error.storageRejectedType":
    "Our storage didn't accept this image's format. Save it as a JPEG or PNG and upload it again.",
  "upload.error.storageTooLarge":
    "This image is bigger than our storage takes. Pick a smaller one and try again.",
  "upload.error.tooManyUploads":
    "You've uploaded a lot of images in a short time. Wait a minute, then try again.",
  "upload.error.linkExpired":
    "The upload link ran out before your image arrived. Try again and we'll make a fresh one.",
  "upload.error.storageFault":
    "Our image storage hit an error on our side. Give it a moment and try again.",

  // ── AvatarEditor ───────────────────────────────────────────────────────────
  "avatar.error.generic": "We couldn't add that photo. Please try again.",
  "avatar.uploading": "Uploading… {percent}%",
  "avatar.change": "Change photo",
  "avatar.add": "Add photo",
  "avatar.remove": "Remove photo",
  "avatar.useGoogle": "Use Google photo",
  "avatar.googleAdded": "Added your Google photo.",

  // ── AvatarEditor · photo picker modal (PhotoPickerModal) ───────────────────
  "avatar.picker.title": "Choose a photo",
  "avatar.picker.upload": "Upload from device",
  "avatar.picker.retry": "Try again",
  "avatar.picker.yourPhotos": "Your photos",
  "avatar.picker.empty":
    "No uploads yet. Upload one from your device or use your Google photo.",
  "avatar.picker.loadError": "We couldn't load your photos. Please try again.",
  "avatar.picker.inUse": "In use",
  "avatar.picker.useThis": "Use this photo",
  "avatar.picker.delete": "Delete photo",
  "avatar.picker.deleteConfirmTitle": "Delete this photo?",
  "avatar.picker.deleteConfirmBody":
    "This removes the upload for good. This can't be undone.",
  "avatar.picker.deleteConfirmBodyInUse":
    "This photo is currently used as your {usedAs}. Deleting it removes it there too. This can't be undone.",
  "avatar.picker.deleteConfirmCta": "Delete photo",
  "avatar.picker.deleted": "Photo deleted.",
  "avatar.picker.deleteError":
    "We couldn't delete that photo. Please try again.",
  "avatar.picker.edit": "Reposition photo",
  "avatar.picker.editInUse":
    "This photo is used as your {usedAs}. The new framing shows there too.",
  "avatar.picker.editError":
    "We couldn't save the new framing. Please try again.",

  // ── WorkItemEditor ─────────────────────────────────────────────────────────
  "workItem.error.generic": "We couldn't add that image. Please try again.",
  "workItem.imagePlaceholder": "Work",
  "workItem.uploading": "Uploading…",
  "workItem.change": "Change",
  "workItem.add": "Add image",
  "workItem.removeImage": "Remove image",
  "workItem.categoryPlaceholder": "Category (e.g. Identity)",
  "workItem.categoryLabel": "Work category",
  "workItem.titlePlaceholder": "Title",
  "workItem.titleLabel": "Work title",
  "workItem.yearPlaceholder": "Year",
  "workItem.yearLabel": "Work year",
  "workItem.linkPlaceholder": "Link (optional, e.g. https://bandcamp.com/…)",
  "workItem.linkLabel": "Work link",
  "workItem.secondLinkPlaceholder":
    "Second link (optional, e.g. https://bandcamp.com/…)",
  "workItem.secondLinkLabel": "Second work link",
  "workItem.linkedNote": "Links to a QueerPulse page. Not editable here.",
  "workItem.addSecondLink": "Add a second link",
  "workItem.removeSecondLink": "Remove second link",
  "workItem.remove": "Remove",

  // ── Profile page states (ProfilePage) ──────────────────────────────────────
  "profile.loading": "Loading profile…",
  "profile.blocked.title": "This profile isn't available",
  "profile.blocked.description":
    "You've blocked this member, so their profile is hidden. You can unblock them from your connections at any time.",
  "profile.blocked.manageAction": "Manage blocked members",
  "profile.goBack": "Go back",
  "profile.notFound.title": "This profile isn't here",
  "profile.notFound.description":
    "It may have been set to private, the member might have left, or this link could be out of date. Nothing's wrong on your end.",
  "profile.notFound.backAction": "Back to Members",
  "profile.loadError.title": "We couldn't load your profile",
  "profile.loadError.description":
    "Something went wrong fetching your profile. Check your connection and try again.",
  "profile.loadError.retryAction": "Try again",
  "profile.backToRoom": "Back to Members",
  // Back-link labels for every other page a profile can be opened from (see
  // profileBackTarget.ts); "generic" covers anything unmapped.
  "profile.backTo.generic": "Back",
  "profile.backTo.home": "Back to the homepage",
  "profile.backTo.communities": "Back to communities",
  "profile.backTo.community": "Back to the community",
  "profile.backTo.forum": "Back to the forum",
  "profile.backTo.thread": "Back to the conversation",
  "profile.backTo.gatherings": "Back to events",
  "profile.backTo.gathering": "Back to the event",
  "profile.backTo.events": "Back to events",
  "profile.backTo.event": "Back to the event",
  "profile.backTo.feed": "Back to the feed",
  "profile.backTo.messages": "Back to messages",
  "profile.backTo.search": "Back to search",
  "profile.backTo.directory": "Back to the directory",
  "profile.backTo.connections": "Back to your connections",
  "profile.backTo.calendar": "Back to the calendar",
  "profile.backTo.changemakers": "Back to changemakers",
  "profile.previewBanner":
    "You're previewing your profile as a <strong>visitor</strong>.",
  "profile.exitPreview": "Exit preview",

  // ── Profile hero (ProfileSections) ─────────────────────────────────────────
  "profile.hero.verifiedBadge": "Verified member",
  "profile.hero.viewPhotoAria": "View photo of {name}",
  "profile.hero.curatorLink": "Cinema curator: view programming profile",
  "profile.hero.memberSince": "Member since {since}",
  "profile.hero.location": "{hood}, Lisbon",
  "profile.hero.editCta": "Edit profile",
  "profile.hero.previewCta": "View as visitor",
  // Short labels for the phone profile's paired action buttons, where
  // each button gets about 11 characters; where the short label is part of the
  // full wording (Edit, Vouch), the full wording is the aria-label.
  "profile.hero.editShort": "Edit",
  "profile.hero.previewShort": "Preview",
  "profile.hero.vouchShort": "Vouch",
  "profile.hero.vouchedShort": "Vouched",
  // The profile hero's top-right toolbar (Edit, View as visitor, "...").
  "profile.hero.toolbarAria": "Profile actions",
  "profile.hero.connectCta": "Connect",
  // PRD-03. When this member has already asked to connect, the hero answers
  // them instead of offering another hello the server would refuse.
  "profile.hero.acceptRequestCta": "Accept {first}'s request",
  "profile.hero.declineRequestCta": "Politely decline",
  "profile.hero.vouchedFor": "Vouched for {first}",
  "profile.hero.withdrawVouchCta": "Withdraw vouch",
  "profile.hero.vouchForCta": "Vouch for {first}",
  // The limited-profile note (PRD-203). ProfilesService.canViewFull limits
  // for exactly two reasons, carried to the client as ProfileCard.visibility,
  // so they get two different sets of words. A boundary being respected, and
  // never a rebuke to the viewer. The private branch must NOT promise more
  // content, because a private profile stays private to connections too: the
  // honest payoff there is messaging.
  // The forwarded-from-an-old-username note (PRD-204). Says BOTH usernames,
  // because the point is that the visitor can tell the address changed under
  // them: someone scanning a months-old membership card would otherwise read
  // the landing address as the one that was always printed. It never promises
  // the old link keeps working, since the forwarding expires with the 30-day
  // reclaim cooldown. `{oldSlug}` is the dead username, `{slug}` the live one;
  // neither carries an @ of its own, so the sigil is in the copy and a
  // translator can move it.
  "profile.moved.body":
    "You followed a link to @{oldSlug}. That username has changed, and this is where it now leads: @{slug}.",
  "profile.moved.announcement": "Forwarded from @{oldSlug} to @{slug}.",
  "profile.moved.ariaLabel": "Forwarded from an old username",
  "profile.moved.dismiss": "Dismiss this note",
  "profile.limited.ariaLabel": "About this profile",
  "profile.limited.network.title": "{name} shares more with their connections",
  "profile.limited.network.body":
    "The rest of this profile opens up once the two of you are connected.",
  "profile.limited.private.title": "{name} keeps their profile private",
  "profile.limited.private.body":
    "This is what everyone sees. {name} reaches out to people when they are ready, so new connection requests are switched off for this profile.",
  // Defensive fallback for an unexpected visibility value. Deliberately
  // vague, because in this branch the client does not know which boundary
  // applies.
  "profile.limited.generic.title": "There is more to this profile",
  "profile.limited.generic.body":
    "{name} shares the rest with a smaller circle.",
  "profile.limited.askToConnect": "Ask to connect",
  "profile.limited.answerRequest": "Answer {name}'s request",
  "profile.limited.requestSent":
    "You have asked to connect. {name} will see it next time they are here.",
  "profile.hero.levelLabel": "Level {number}",
  "profile.hero.badgesChip": "{earned} / {total} badges",
  "profile.hero.perksChip": "{count} perks",
  "profile.hero.perksTitle": "Member perks",
  "profile.hero.hearPronunciation": "Hear how to say {name}'s name",
  "profile.hero.notHereFor.label": "Not here for",
  "profile.hero.writtenBy.en": "{name} wrote this in English",
  "profile.hero.writtenBy.pt": "{name} wrote this in Portuguese",

  // ── Mutual connections card (ProfileMutualsCard) ────────────────────────────
  "profile.mutuals.title": "Mutual connections",
  "profile.mutuals.one": "You both know <strong>{nameA}</strong>.",
  "profile.mutuals.two":
    "You both know <strong>{nameA}</strong> and <strong>{nameB}</strong>.",
  "profile.mutuals.many":
    "You both know <strong>{nameA}</strong>, <strong>{nameB}</strong> and {othersCount} more.",

  // ── "Say hello" modal (ProfileHelloModal) ───────────────────────────────────
  "profile.hello.title": "Say hello to {first}",
  "profile.hello.intro": "Pick what drew you in, or just start typing.",
  "profile.hello.reasonsLabel": "What drew you in",
  "profile.hello.draftTemplate":
    'Hi {first}, I saw you\'re open to "{reason}" and wanted to say hello. ',
  "profile.hello.draftLabel": "Your message",
  "profile.hello.draftPlaceholder": "Say what's on your mind.",
  "profile.hello.cancel": "Cancel",
  "profile.hello.send": "Send",
  "profile.hello.sentToast": "Sent. {first} usually replies soon.",
  "profile.hello.errorToast": "Couldn't open the message. Try again.",

  // ── Profile rail (ProfileRail, Task 3) ──────────────────────────────────────
  "profile.railLabel": "{name}'s profile summary",
  "profile.nav.title": "Sections",
  "profile.nav.label": "Jump to a section",
  "profile.nav.openTo": "Open to",
  "profile.nav.board": "On the board",
  "profile.nav.work": "Selected work",
  "profile.nav.subprofiles": "Also working as",
  "profile.nav.communities": "Communities",
  "profile.nav.places": "Places",
  "profile.nav.placesAwaiting_one":
    "{count} team invite waiting for your answer",
  "profile.nav.placesAwaiting_other":
    "{count} team invites waiting for your answer",
  "profile.nav.skills": "Skills & offerings",
  "profile.nav.groups": "Groups & circles",
  "profile.nav.shapings": "What shaped me",
  "profile.nav.activity": "Recent activity",
  "profile.nav.related": "People close by",
  "profile.nav.events": "Events",
  "profileEvents.selfTitle": "Events <em>you host</em>",
  "profileEvents.visitorTitle": "Events {firstName} <em>hosts</em>",
  "profileEvents.upcomingLabel": "Upcoming events",
  "profileEvents.cohostTag": "Co-host",
  "profileEvents.showMore_one": "Show {count} more",
  "profileEvents.showMore_other": "Show {count} more",
  "profileEvents.showFewer": "Show fewer",
  "profileEvents.pastToggle": "Past events",
  "profileEvents.noUpcoming": "{firstName} has nothing coming up.",
  "profileEvents.selfNoUpcoming": "You have nothing coming up.",
  "profileEvents.selfEmpty":
    "When you host or co-host an event, it shows up here.",
  "profileEvents.hostCta": "Host an event",
  "profileEvents.loadError.title": "We couldn't load <em>these events</em>",
  "profileEvents.loadError.body": "Check your connection and try again.",
  "profileEvents.loadError.serverBody":
    "Our server had trouble loading these events. Try again in a moment.",

  // ── Trust signals row + explainer (ProfileTrustSignals, ProfileTrustModal — Task 4) ──
  "profile.trust.verified": "Verified",
  "profile.trust.staff": "Staff",
  "profile.trust.vouchCount_one": "{count} vouch",
  "profile.trust.vouchCount_other": "{count} vouches",
  "profile.trust.modalTitle": "Trust signals",
  "profile.trust.modalIntro":
    "A quick guide to what you'll see on someone's profile.",
  "profile.trust.verifiedDescription":
    "This member's identity has been confirmed by QueerPulse.",
  "profile.trust.staffDescription":
    "This member is part of the QueerPulse team.",
  "profile.trust.vouchesTerm": "Vouches",
  "profile.trust.vouchesDescription":
    "Other members who have personally vouched for this person joining the community.",

  // ── Owner profile settings menu (ProfileSettingsMenu) ───────────────────────
  "profile.rail.settingsMenuAria": "Profile settings",
  "profile.rail.whoSeesWhat": "Who sees what",
  "profile.rail.bringMeBack": "Bring me back",
  "profile.rail.hideMe24h": "Hide me for 24h",
  "profile.rail.yourData": "Your data",
  "profile.rail.showQr": "Show QR code",
  "profile.rail.hideToast.hidden": "Your profile is hidden for the next 24h.",
  "profile.rail.hideToast.visible": "Your profile is visible again.",
  "profile.rail.hideToast.failedHide":
    "We couldn't save that. Your profile is still visible to other members. Try again in a moment.",
  "profile.rail.hideToast.failedUnhide":
    "We couldn't save that. Your profile is still hidden from other members. Try again in a moment.",

  // ── Profile QR modal (ProfileQrModal) ───────────────────────────────────────
  "profile.qr.title": "Your profile QR code",
  "profile.qr.intro": "Scan this to open your profile.",
  "profile.qr.save": "Save to photos",
  "profile.qr.doneCta": "Done",

  // ── Profile stat row + content tabs (ProfileStatsRow, ProfileTabBar) ───────
  "profile.stats.vouches": "Vouches",
  "profile.stats.communities": "Communities",
  "profile.stats.personas": "Personas",
  "profile.tabs.about": "About",
  "profile.tabs.work": "Work",
  "profile.tabs.community": "Community",
  "profile.tabs.activity": "Activity",
  "profile.tabs.ariaLabel": "Profile sections",
  // Fallback shown inside a mobile profile tab whose sections all rendered
  // nothing (MobileProfileTabEmptyState). Deliberately tab-agnostic: it backs
  // all four tabs from one set of keys, and only the owner is offered a way
  // to act on it.
  "profile.tabs.empty.title": "Nothing here yet",
  "profile.tabs.empty.descriptionSelf":
    "Anything you add here will show up on your profile.",
  "profile.tabs.empty.descriptionPublic":
    "{first} hasn't added anything to this section yet.",
  "profile.tabs.empty.cta": "Edit profile",

  // ── Communities section (ProfileCommunities) ────────────────────────────────
  "profile.communities.title": "Communities",
  "profile.communities.subtitleSelf":
    "Communities you're featuring on your profile.",
  "profile.communities.subtitlePublic": "Communities {first} is part of.",
  "profile.communities.role.owner": "Owner",
  "profile.communities.role.coOwner": "Co-owner",
  "profile.communities.role.mod": "Moderator",
  "profile.communities.role.member": "Member",
  "profile.communities.empty.title": "Feature your communities",
  "profile.communities.empty.description":
    "Show the communities you own or belong to. Pick which ones to highlight in Edit profile.",
  "profile.communities.empty.cta": "Choose communities",

  // ── Profile content sections (ProfileContentSections, WorkEditor) ─────────
  "content.now.title": "Now",
  "content.now.subtitle": "What {first} is in the middle of",
  "content.now.subtitleOpenTo": "What {first} is open to",
  "content.now.openLabel": "Open to",
  "content.now.eyebrow": "Right now",
  "content.now.emptyPrompt": "What are you in the middle of?",
  "content.now.updated": "Updated {relative}",
  "content.now.update": "Update",
  // The Update button's accessible name. Deliberately NOT reusing
  // `content.now.edit.title` (the modal heading): the name must CONTAIN the
  // visible label to satisfy WCAG 2.5.3 Label in Name, and PT's heading
  // ("Atualiza o teu Agora") does not contain PT's label ("Atualizar"), so a
  // voice-control user saying the word on screen could not activate it. Every
  // translation of this key must OPEN with this namespace's own
  // `content.now.update` value, verbatim.
  "content.now.updateAction": "Update your Now",
  "content.now.stats.hellos_one": "hello",
  "content.now.stats.hellos_other": "hellos",
  "content.now.stats.replies_one": "reply",
  "content.now.stats.replies_other": "replies",
  "content.now.stats.window": "{days} days",
  "content.now.visibility.open": "Everyone",
  "content.now.visibility.network": "Your network",
  "content.now.visibility.private": "Only you",
  "content.now.history.label": "Before this",
  "content.now.history.count_one": "{count} status",
  "content.now.history.count_other": "{count} statuses",
  "content.now.history.ran": "{started} to {ended}",
  "content.now.chip.helloCount_one": "{count} hello",
  "content.now.chip.helloCount_other": "{count} hellos",
  "content.now.chip.staleMonths": "No hellos in {months} months, swap it?",
  "content.now.chip.staleNever": "No hellos yet, swap it?",
  "content.now.explainer":
    "These are the doors people can tap to reach you, with the reason already filled in.",
  "content.now.respondsWithin.day": "Usually replies within a day",
  "content.now.respondsWithin.fewDays": "Usually replies within a few days",
  "content.now.respondsWithin.week": "Usually replies within a week or so",
  "content.now.edit.title": "Update your Now",
  "content.now.edit.statusLabel": "What you are in the middle of",
  "content.now.edit.statusPlaceholder":
    "A sentence or two about what has your attention",
  "content.now.edit.notHereForLabel": "Not here for",
  "content.now.edit.notHereForPlaceholder":
    "Anything you would rather not be asked",
  "content.now.edit.openToLabel": "Open to",
  "content.now.edit.save": "Save",
  "content.now.edit.cancel": "Cancel",
  "content.work.title": "Selected work",
  "content.work.subtitle": "A few things, handpicked",
  "content.work.viewLink": "View",
  "content.work.visitLink": "Visit",
  "content.board.title": "On the board",
  "content.board.subtitle": "What {first} is asking for and offering right now",
  "content.board.looking": "Looking",
  "content.board.offering": "Offering",
  // "board" carries the italic accent, so the title is rendered through Trans
  // with an <em>. Keep the tag in the string.
  "content.board.titleRich": "On the <em>board</em>",
  "content.board.countPillOpen_one": "{count} open",
  "content.board.countPillOpen_other": "{count} open",
  "content.board.countPillFound_one": "{count} found this month",
  "content.board.countPillFound_other": "{count} found this month",
  "content.board.postedOn": "Posted {date}",
  "content.board.postLength_one": "{count}-day post",
  "content.board.postLength_other": "{count}-day post",
  "content.board.daysLeft_one": "{count} day left",
  "content.board.daysLeft_other": "{count} days left",
  "content.board.ofWindow": "of {count}",
  "content.board.expiredQuietly": "Expired quietly",
  "content.board.renewCta_one": "Renew {count} day",
  "content.board.renewCta_other": "Renew {count} days",
  "content.board.repostCta": "Repost",
  "content.board.renewLimitReached":
    "This one has been renewed as often as it can be. Write a fresh post.",
  "content.board.error.postGone":
    "That post is closed or no longer there. Refresh to see what's on the board now.",
  "content.board.error.notOpen":
    "This board isn't open to you, so you can't respond to it.",
  "content.board.error.postClosed":
    "This post is closed. Reopen it from the board editor, then renew it.",
  "content.board.respondCta": "Offer to help",
  "content.board.respondedLabel": "You offered to help",
  "content.board.helloCta": "Say hello",
  "content.board.helloSentLabel": "You said hello",
  "content.board.helloAlready": "You have already said hello about this.",
  "content.board.respondNoteLabel": "A line about how you can help",
  "content.board.respondNotePlaceholder": "Add a line (optional)",
  "content.board.respondSend": "Send",
  "content.board.respondCancel": "Cancel",
  "content.board.offeredToHelp_one": "{names} offered to help",
  "content.board.offeredToHelp_other": "{names} offered to help",
  "content.board.offeredOverflow": "{names} +{count} offered to help",
  "content.board.matchOffers":
    "<strong>{name}</strong> offers this on the board",
  "content.board.matchLooking": "<strong>{name}</strong> is looking for this",
  "content.board.footerRule":
    "Looking posts last 30 days, offers 90. They expire quietly.",
  "content.board.postToBoard": "Post to the board",
  // No stats keys here on purpose. The funnel strip renders through the
  // already-built `StatsFunnelLine`, which reads
  // `members:content.now.stats.hellos/replies/window`. Those words are generic
  // enough to serve both sections, and a second set of keys would drift.
  "content.board.respondSuccess": "Sent. {name} will see it on their board.",
  "content.board.respondAlready": "You have already offered to help with this.",
  "content.board.renewSuccess_one": "Renewed. It runs another {count} day.",
  "content.board.renewSuccess_other": "Renewed. It runs another {count} days.",

  // ── Barter board row (BoardRow) ────────────────────────────────────────
  "profile.board.foundIt": "Found, closed",
  "profile.board.foundItWithNote": "Found. {note}",
  "profile.board.markFoundCta": "Mark as found",
  "profile.board.markFoundCancel": "Cancel",
  "profile.board.markFoundConfirm": "Confirm",
  "profile.board.foundNoteLabel": "Note about how it was found",
  "profile.board.foundNotePlaceholder": "Add a note (optional)",
  "content.skills.title": "Skills & offerings",
  "content.skills.subtitle":
    "What {first} can help with, and swap on the barter board",
  "content.skills.barterCta": "See the full barter board",
  "content.groups.title": "Groups & circles",
  "content.groups.subtitle": "Where {first} shows up in the community",
  "content.shapings.title": "What shaped me",
  "content.shapings.subtitle":
    "Not interests. Formative texts, films, moments.",
  "content.activity.title": "Recent activity",
  "content.activity.subtitle": "Public moments from around the platform",
  // Period headings on the activity timeline. "This week" is the last 7 days.
  "content.activity.group.thisWeek": "This week",
  "content.activity.group.thisMonth": "Earlier this month",
  "content.activity.group.earlier": "Earlier",
  // The small line above each row's subject, one per backend `action`.
  "content.activity.verb.persona": "Published a persona",
  "content.activity.verb.join": "Joined",
  "content.activity.verb.rsvp": "RSVP'd to",
  "content.activity.verb.thread": "Started a thread",
  "content.activity.verb.communityPost": "Posted in",
  "content.activity.justNow": "just now",
  "content.activity.unknownTime": "a while ago",
  "content.activity.showMore": "Show {count} more",
  "content.activity.showLess": "Show less",
  "content.related.title": "People close by",
  "content.related.subtitle": "Sharing a craft or a neighbourhood.",
  // The one chip each card carries: why that member is close to THIS profile's
  // owner, never to whoever is reading. Ranked in `relatedCloseness.ts`, which
  // also decides which single one shows. "Both" always means the owner and the
  // member on the card.
  "content.related.closeness.vouchedForOwner": "Vouched for {first}",
  "content.related.closeness.ownerVouchedFor": "{first} vouched for them",
  "content.related.closeness.community": "Both in {name}",
  "content.related.closeness.openTo": "Both open to {label}",
  "content.related.closeness.craft": "Both work in {label}",
  "content.related.closeness.hood": "Neighbours in {name}",

  // ── Shaping-meta labels + visibility labels (profileSections.data) ─────────
  "shaping.film": "A film",
  "shaping.book": "A book or text",
  "shaping.song": "A song or album",
  "shaping.moment": "A moment",
  "visibility.open": "Open to connect",
  "visibility.network": "Network only",
  "visibility.private": "Private",
  "visibility.hint.open": "Anyone on QueerPulse can say hello.",
  "visibility.hint.network": "Only people you're connected to.",
  "visibility.hint.private": "Members must request an intro first.",

  // ── Profile edit fields (EditableProfileHero, profileEditControls) ────────
  "profileEdit.field.statusVisibility": "Status & visibility",
  "profileEdit.field.name": "Name",
  "profileEdit.field.firstNameLabel": "First name",
  "profileEdit.field.firstPlaceholder": "First",
  "profileEdit.field.lastNameLabel": "Last name",
  "profileEdit.field.lastPlaceholder": "Last",
  "profileEdit.field.pronouns": "Pronouns",
  "profileEdit.field.neighbourhood": "Neighbourhood",
  "profileEdit.field.neighbourhoodPlaceholder": "Choose your area",
  "profileEdit.field.neighbourhoodSearchPlaceholder": "Search areas",
  // ── Neighbourhood select. The place names themselves are proper nouns and
  //    are never translated (i18n sweep §6); only the group headings and the
  //    escape hatch below are chrome. "Bairros" are the everyday names, the
  //    freguesias are the official parishes — both are offered because people
  //    say "Príncipe Real", not "Santo António".
  "profileEdit.field.neighbourhoodGroup.bairro": "Neighbourhoods",
  "profileEdit.field.neighbourhoodGroup.freguesia": "Parishes",
  "profileEdit.field.neighbourhoodGroup.other": "Not on the list",
  "profileEdit.field.neighbourhoodOther": "Somewhere else…",
  "profileEdit.field.neighbourhoodOtherPlaceholder": "Where you're based",
  "profileEdit.field.neighbourhoodBackToList": "Choose from the list",
  "profileEdit.field.bio": "Bio",
  "profileEdit.field.bioHelp":
    "The longer version, on your profile page. If you leave your short bio empty, your directory card borrows the opening of this. " +
    "Type @ to mention a member, c/ a community, e/ an event or t/ a forum thread, and it becomes a link.",
  "profileEdit.field.tags": "Tags",
  // ── Field of work / profession picker (WorkFieldPicker) ─────────────────────
  // Rendered in three places — the profile editor, onboarding's "what do you
  // do" step, and Settings → Interests — so the chip vocabulary reads the same
  // wherever a member meets it.
  "profileEdit.work.label": "What you do",
  "profileEdit.work.help":
    "Public. Shown on your profile, and how people find you under “What they do” and “Profession” in the member directory.",
  "workPicker.matchingFieldsHeading": "Matching fields",
  "workPicker.matchingRolesHeading": "Matching roles",
  "workPicker.searchPlaceholder": "Type your job, like nurse or barista",
  "workPicker.searchAriaLabel": "Search fields and roles",
  "workPicker.noMatch":
    "No field or role matches “{query}”. Try another word, or browse by field below.",
  "workPicker.showAll": "Show all fields and roles",
  "workPicker.showOnlyPicks": "Show only my picks",
  "workPicker.picksHeading": "Your picks",
  "workPicker.browseHeading": "Or browse by field",
  "workPicker.groupPickCount_one": "{count} picked",
  "workPicker.groupPickCount_other": "{count} picked",
  "workPicker.group.lifeStage": "Studying, caring or between jobs",
  "workPicker.removePick": "Remove {label}",
  "workPicker.unlistedNote":
    "Only you and your connections see this. Sex work still carries stigma, and a list anyone could search might out you, so it stays out of member search, filters, suggestions and directory cards.",
  "profileEdit.field.addSkillPlaceholder": "Search skills…",
  "profileEdit.field.links": "Links",
  "profileEdit.field.photo": "Photo",
  "profileEdit.field.lookingFor": "Looking for",
  "profileEdit.customPronounPlaceholder": "custom…",
  "profileEdit.customPronounsLabel": "Custom pronouns",
  "profileEdit.searchTagPlaceholder": "Search skills…",
  "profileEdit.popularTagsLabel": "Popular",

  // ── Browse-all-tags modal (ProfileTagBrowserModal) ────────────────────────
  "profileEdit.tagBrowser.open": "Browse all",
  "profileEdit.tagBrowser.title": "All tags",
  "profileEdit.tagBrowser.selectedCount_one": "{count} tag on your profile",
  "profileEdit.tagBrowser.selectedCount_other": "{count} tags on your profile",
  "profileEdit.tagBrowser.searchLabel": "Search tags",
  "profileEdit.tagBrowser.searchPlaceholder": "Search tags…",
  "profileEdit.tagBrowser.noMatches": "No tags match “{query}”.",
  "profileEdit.tagBrowser.done": "Done",
  "profileEdit.tagCategory.design": "Design & visual craft",
  "profileEdit.tagCategory.words": "Words & communication",
  "profileEdit.tagCategory.tech": "Tech",
  "profileEdit.tagCategory.community": "Community, care & organising",
  "profileEdit.tagCategory.practical": "Practical & professional",
  "profileEdit.tagCategory.performance": "Music & performance",
  "profileEdit.addTagLabel": "Add a tag",
  "profileEdit.removeTagLabel": "Remove {tag}",
  "profileEdit.visibilityGroupLabel": "Profile visibility",
  "profileEdit.discardConfirm":
    "You have unsaved changes. Discard them and leave editing?",
  "profileEdit.validation.nameRequired": "Please enter your first name.",
  "profileEdit.validation.invalidUrl":
    "That doesn't look like a valid link or handle.",

  // ── Pronunciation, Portuguese bio, boundary note (ProfileEditDetailFields) ──
  "profileEdit.pronunciation.label": "Name pronunciation",
  "profileEdit.pronunciation.help":
    "Spell it out phonetically so people get it right. Shown next to your name with a 'hear it' button.",
  "profileEdit.pronunciation.placeholder": "e.g. kuh-tuh-REE-nuh",
  "profileEdit.pronunciation.hear": "Hear it",
  "profileEdit.bioPt.label": "Bio in Portuguese",
  "profileEdit.bioPt.help":
    "An optional Portuguese version of your bio. Add one and visitors can switch between languages. " +
    "Type @ to mention a member, c/ a community, e/ an event or t/ a forum thread, and it becomes a link.",
  "profileEdit.bioPt.placeholder":
    "Write it in Portuguese if you'd like people to be able to switch.",
  "profileEdit.notHereFor.label": "Not here for",
  "profileEdit.notHereFor.help":
    "A boundary you'd like people to know about before they reach out.",
  "profileEdit.notHereFor.placeholder": "e.g. Networking for my day job",

  // ── Short bio field (ProfileShortBioField) ─────────────────────────────────
  "profileEdit.shortBio.label": "Short bio",
  "profileEdit.shortBio.help":
    "The line people read in the members directory, before they open your profile.",
  "profileEdit.shortBio.placeholder":
    "A line or two on who you are and what you're around for.",
  "profileEdit.shortBio.counter": "{length} / {max}",
  // Appended after the "{length} / {max}" counter, so it opens with its own
  // separator rather than an em dash.
  "profileEdit.shortBio.overLimit": "· your card shows the first two lines",

  // ── Now status + Open to (ProfileNowField, OpenToEditor) ───────────────────
  "profileEdit.now.label": "Now",
  "profileEdit.now.help":
    "What you're in the middle of. Change it as often as you like. Leave it empty and this section stays off your profile.",
  "profileEdit.now.placeholder":
    "Finishing a zine, learning to weld, looking for a rehearsal room…",
  "profileEdit.openTo.label": "Open to",
  "profileEdit.openTo.help":
    "What you'd welcome right now. People can tap these to reach you about that thing specifically.",
  "profileEdit.openTo.presetsLabel": "Things you're open to",
  "profileEdit.openTo.addPlaceholder": "Or say it your own way…",
  "profileEdit.openTo.addLabel": "Add something you're open to",
  "profileEdit.openTo.removeLabel": "Remove {label}",

  // ── Looking for (LookingForEditor) ──────────────────────────────────────────
  "profileEdit.lookingFor.heading": "What are you looking for here?",
  "profileEdit.lookingFor.helper": "Select as many as you like.",
  "profileEdit.lookingFor.toggleLabel":
    "Show what I'm looking for on my profile",

  // ── Edit bar (ProfileEditBar) ───────────────────────────────────────────────
  "profileEdit.bar.unsaved": "You're editing your profile, unsaved changes",
  "profileEdit.bar.unsavedIn": "Unsaved changes in {sections}",
  "profileEdit.bar.discard": "Discard",
  "profileEdit.bar.goBack": "Go back",
  "profileEdit.bar.saving": "Saving…",
  "profileEdit.bar.tryAgain": "Try again",
  "profileEdit.bar.save": "Save profile",
  "profileEdit.bar.savedBanner":
    "Saved. <strong>Your profile is live.</strong>",

  // ── Social links (SocialLinksRow, SocialLinksEditor) ───────────────────────
  "social.addLinks": "Add links",
  "social.editLinksLabel": "Edit your links",
  "social.editLinks": "Edit",
  "social.platformLabel": "Link platform",
  "social.linkFor": "{platform} link",
  "social.removeLinkFor": "Remove {platform} link",
  "social.addLink": "Add a link",
  "social.other": "Other link",

  // ── Work editor (WorkEditor) ────────────────────────────────────────────────
  "profileEdit.work.add": "Add work",

  // ── Board editor (BoardEditor) ──────────────────────────────────────────────
  "profileEdit.board.subtitle": "What you're asking for and offering right now",
  "profileEdit.board.add": "Add to the board",
  "profileEdit.board.kindLabel": "Looking or offering",
  "profileEdit.board.titlePlaceholder": "e.g. A studio to borrow",
  "profileEdit.board.titleLabel": "What you're looking for or offering",
  "profileEdit.board.removeLabel": "Remove {title}",
  // Board editor: the tag picker added per row.
  "profileEdit.board.tagsLabel": "Tags for matching",
  "profileEdit.board.tagsHelp":
    "Pick a few words. When someone's post matches yours, you both see it.",
  "profileEdit.board.tagsPlaceholder": "Search tags…",

  // ── Skills editor (SkillsEditor) ────────────────────────────────────────────
  "profileEdit.skills.subtitle":
    "What you can help with, and swap on the barter board",
  "profileEdit.skills.add": "Add",
  "profileEdit.skills.namePlaceholder": "A skill or service…",
  "profileEdit.skills.nameLabel": "Skill or service",
  "profileEdit.skills.metaPlaceholder": "Detail (optional)",
  "profileEdit.skills.metaLabel": "Skill detail",
  "profileEdit.skills.removeLabel": "Remove {name}",

  // ── Groups editor (GroupsEditor) ────────────────────────────────────────────
  "profileEdit.groups.subtitle":
    "Groups, circles and collectives you're part of",
  "profileEdit.groups.add": "Add a group",
  "profileEdit.groups.namePlaceholder": "Group or circle name",
  "profileEdit.groups.nameLabel": "Group name",
  "profileEdit.groups.rolePlaceholder": "Your role",
  "profileEdit.groups.roleLabel": "Your role",
  "profileEdit.groups.removeLabel": "Remove {name}",

  // ── Shapings editor (ShapingsEditor) ────────────────────────────────────────
  "profileEdit.shapings.subtitle":
    "Up to one film, book, song and moment that shaped you",
  "profileEdit.shapings.titlePlaceholder": "Title",
  "profileEdit.shapings.titleLabel": "{label} title",
  "profileEdit.shapings.notePlaceholder": "Why it stuck with you",
  "profileEdit.shapings.noteLabel": "{label} note",

  // ── Hero vouch row (HeroVouchRow) ───────────────────────────────────────────
  "hero.vouch.namesPlusYou": "{names}, plus you",
  "hero.vouch.anonymous": "Anonymous",
  "hero.vouch.by": "Vouched for by <b>{names}</b>.",
  "hero.vouch.byYouOnly": "So far, only <b>you</b> have vouched for {first}.",
  // The short caption: a couple of names, then the rest as a button that
  // opens the full roster. `{others}` is that button ("8 others").
  "hero.vouch.byAndOthers": "Vouched for by <b>{names}</b> and {others}.",
  "hero.vouch.byAndOthersPlusYou":
    "Vouched for by <b>{names}</b>, <b>you</b> and {others}.",
  "hero.vouch.others_one": "{count} other",
  "hero.vouch.others_other": "{count} others",
  // The round "+N" bubble at the end of the face stack opens the roster.
  "hero.vouch.showAll_one": "Show the voucher",
  "hero.vouch.showAll_other": "Show all {count} vouchers",
  "hero.vouch.rosterLabel": "Everyone who vouched",
  "hero.vouch.rosterPartial": "Showing {shown} of {total}",
  "hero.vouch.showLess": "Show less",
  "hero.vouch.onlyNumberMatters": "A familiar face vouched for them.",
  "hero.vouch.onlyNumberMattersSelf": "A familiar face vouched for you.",
  // The count-only branch (PRD-201). A member who hides their voucher roster is
  // still served the true count, so the hero states the number rather than
  // falling into the empty branch and telling the viewer there are none while
  // ProfileTrustSignals prints the real figure a few lines below.
  "hero.vouch.countOnly_one": "Vouched for by <b>{count} member</b>.",
  "hero.vouch.countOnly_other": "Vouched for by <b>{count} members</b>.",
  // Shown to a VISITOR. This member has vouches; the viewer simply cannot see
  // who. It must not read as an apology or as a prompt to vouch.
  "hero.vouch.namesHidden": "The names are private. Only the number is public.",
  // Shown to the OWNER, whom the backend exempts from their own roster gate, so
  // they see faces a visitor never will. This is what tells them the row is not
  // what a stranger reads.
  "hero.vouch.namesHiddenSelf":
    "Only you can see who vouched for you. Visitors see the number.",
  "hero.vouch.emptySelf":
    "No vouches yet. They'll appear here as people who know you add their name. The only number that matters.",
  "hero.vouch.emptyOther":
    "No vouches for {first} yet. If you know them, yours could be the first.",
  // The viewer-relative trust cue. Shown only when the count is one or more,
  // and the backend withholds it entirely when this member has hidden their
  // voucher roster.
  "hero.vouch.mutualVouchers_one": "{count} member you know vouched",
  "hero.vouch.mutualVouchers_other": "{count} members you know vouched",

  // ── "Here for" intent line (ProfileHero) ────────────────────────────────────
  "hero.hereFor.label": "Here for",
  "hero.hereFor.hintPublic": "shown on your profile",
  "hero.hereFor.hintPrivate": "only you can see this",

  // ── Hero tags row (ProfileHeroMain) ─────────────────────────────────────────
  "hero.tags.label": "Tags",

  // ── Hero "works in" row (ProfileWorkRow) ────────────────────────────────────
  "hero.worksIn.label": "Works in",

  // ── Public profile page (PublicProfilePage) ─────────────────────────────────
  // ── /public-profile/:slug — the logged-out, indexable public profile ──────
  // The not-found copy is load-bearing: an unpublished profile, a deactivated
  // member and a slug that never existed must all read identically. Nothing
  // here may hint that someone is here but hidden — that would make this page
  // a way to confirm a person is on QueerPulse. It reads like any dead link.
  "publicBySlug.meta.title": "{name} · QueerPulse",
  "publicBySlug.aboutHeading": "About",
  "publicBySlug.linksHeading": "Elsewhere",
  "publicBySlug.workHeading": "Work",
  "publicBySlug.activityHeading": "Recent activity",
  "publicBySlug.activityEmpty": "Nothing public just yet.",
  "publicBySlug.joinTitle": "Come in through a member",
  "publicBySlug.joinBody":
    "A place queer Lisbon gathers: no ads, no algorithm. You need someone to bring you in, or you can ask us directly.",
  "publicBySlug.notFound.metaTitle": "Not found · QueerPulse",
  "publicBySlug.notFound.title": "Nothing at this link",
  "publicBySlug.notFound.description":
    "There's nothing here to show. Worth double-checking the address you followed.",
  "publicBySlug.notFound.backCta": "Go to QueerPulse",

  "publicProfile.hereForTitle": "What I'm <em>here for</em>",
  "publicProfile.visiblePublicly": "Visible publicly",
  "publicProfile.writing.heading": "Public <em>writing</em>",
  "publicProfile.writing.meta_one": "{count} piece · QueerPulse Magazine",
  "publicProfile.writing.meta_other": "{count} pieces · QueerPulse Magazine",
  "publicProfile.hosting.heading": "Public <em>hosting</em>",
  "publicProfile.hosting.meta": "Open events anyone can RSVP to",
  "publicProfile.locked.postsHeading": "Posts & <em>messages</em>",
  "publicProfile.membersOnly": "Members only",
  "publicProfile.locked.postsTitle":
    "Posts, replies, and DMs are <em>members-only.</em>",
  "publicProfile.locked.postsBody":
    "QueerPulse keeps day-to-day community life behind a sign-in to protect members. Become one and {first}'s feed unlocks immediately, including the ability to message {first}.",
  "publicProfile.locked.connectionsHeading": "Connections",
  "publicProfile.locked.connectionsTitle":
    "Who {first} knows, <em>privately.</em>",
  "publicProfile.locked.connectionsBody":
    "To protect members' networks, we don't show connection lists publicly. Sign in to see your mutuals with {first}.",
  "publicProfile.bottomCta.title": "Want the <em>full picture?</em>",
  "publicProfile.bottomCta.body":
    "QueerPulse grows by vouching. {firstName} can vouch for you if you've met in person. Or join QueerPulse directly through our team.",

  // ── Public profile sections (PublicProfileSections) ─────────────────────────
  "publicProfile.preview.ownerLabel":
    "Preview of your public profile · this is how non-members would see you",
  "publicProfile.preview.notYet":
    "Public profiles aren't open yet. This preview is only visible to you.",
  "publicProfile.pill.live": "On",
  "publicProfile.pill.off": "Off",
  "publicProfile.preview.backToProfile": "Back to your profile",
  "publicProfile.preview.guestLabel":
    "You're not signed in · viewing the <b>public version</b> of this profile",
  "publicProfile.head.eyebrow": "Public profile · @{slug}",
  "publicProfile.head.location": "<b>{hood}</b>, Lisbon",
  "publicProfile.head.memberSince": "Member since <b>{since}</b>",
  "publicProfile.head.vouchedFor": "<b>Vouched-for</b> by {count} members",
  "publicProfile.head.ctaNote":
    "{firstName}'s full profile, posts, and direct-message access open up once you're a member.",

  // ── Public profile control (PublicProfileModal) ──────────────────────────
  "publicProfile.control.locked.eyebrow": "Public profile · locked",
  "publicProfile.control.locked.title":
    "A public profile is something you <em>grow into.</em>",
  "publicProfile.control.locked.lede":
    "Public profiles are for members who help carry the public side of QueerPulse: writers, hosts, organisers. Here's where you are:",
  "publicProfile.control.unlocked.eyebrow": "Public profile · unlocked",
  "publicProfile.control.unlocked.title":
    "You can share a <em>public profile.</em>",
  "publicProfile.control.unlocked.lede":
    "A public profile will let people who aren't members yet find your writing, your events, and a way to reach you, without opening the rest of the community.",
  "publicProfile.control.notYet":
    "Public profiles aren't open yet, so nothing here is published anywhere and nobody outside QueerPulse can see you. We're remembering what you choose, and it's what we'll turn on for you the day they open.",
  "publicProfile.control.switchLabel": "Show a public profile",
  "publicProfile.control.statusOn": "On: saved for when public profiles open.",
  "publicProfile.control.statusOff": "Off: nothing of yours goes public.",
  "publicProfile.control.viewCta": "Preview your public profile",
  "publicProfile.control.toast.hidden":
    "Saved: your profile stays members-only",
  "publicProfile.control.toast.live":
    "Saved: we'll turn this on when public profiles open",
  "publicProfile.control.toast.failed":
    "We couldn't save that. Your preference is unchanged. Try again in a moment.",
  "publicProfile.control.checking.title": "Checking <em>where you are</em>",
  "publicProfile.control.checking.body":
    "One moment. We're totting up your contributions, vouches, and time here.",
  "publicProfile.control.error.title": "We couldn't check just now",
  "publicProfile.control.error.body":
    "Something got in the way of loading your progress. It's not you. Try again in a moment.",
  "publicProfile.control.error.retry": "Try again",

  // ── Public-profile hero badge (PublicProfileBadge) ──────────────────────────
  "publicProfile.badge.label": "Go public",

  // ── Public-eligibility criteria (publicFigure.ts) ───────────────────────────
  "publicProfile.eligibility.verified.hint":
    "Confirm your identity so people know it's really you.",
  "publicProfile.eligibility.tenure.label": "A season on QueerPulse",
  "publicProfile.eligibility.tenure.hint":
    "Public profiles open up after your first 90 days here.",
  "publicProfile.eligibility.tenure.remaining_one": "{count} day to go",
  "publicProfile.eligibility.tenure.remaining_other": "{count} days to go",
  "publicProfile.eligibility.family.contribution.label": "Public contribution",
  "publicProfile.eligibility.family.contribution.hint":
    "Publishing pieces, hosting open events & personas",
  "publicProfile.eligibility.family.trust.label": "Community trust",
  "publicProfile.eligibility.family.trust.hint":
    "Vouches, endorsements & connections from other members",
  "publicProfile.eligibility.family.participation.label":
    "Sustained participation",
  "publicProfile.eligibility.family.participation.hint":
    "Attending events, posting & staying active recently",
  "publicProfile.eligibility.progress.pct":
    "{pct}% of the way to a public profile",
  "publicProfile.eligibility.gates.heading": "First, the essentials",
  "publicProfile.eligibility.families.heading": "Then, how it adds up",
  "publicProfile.eligibility.actions.heading": "What moves you forward",
  "publicProfile.eligibility.action.verify": "Verify your identity",
  "publicProfile.eligibility.action.tenure":
    "Keep showing up. Time does this one",
  "publicProfile.eligibility.action.host":
    "Publish a piece or host an open event",
  "publicProfile.eligibility.action.vouch":
    "Ask a member who knows you to vouch",
  "publicProfile.eligibility.action.attend": "Come to an event or two",
  "publicProfile.eligibility.action.points": "+{points}",
  "publicProfile.eligibility.family.amount": "{points} / {cap}",
  "publicProfile.eligibility.standing.blocked":
    "This can't open right now. Nothing else to do here. It'll sort itself out.",

  // ── Public-profile contribution stat labels (currentUserPublic.data) ──────
  "publicProfile.stat.poemsPublished": "Poems published",
  "publicProfile.stat.eventsHosted": "Events hosted",
  "publicProfile.stat.yearsOnPlatform": "Year on QueerPulse",
  "publicProfile.stat.membersReached": "Members reached",

  // ── Public-profile preview, live mode: nothing is published yet ─────────────
  //    (`GET /public/profiles/:slug` answers 404 until the member turns the
  //    public profile on, so this is the ordinary state, never an error).
  "publicProfile.previewOff.title": "Your public profile isn't on yet",
  "publicProfile.previewOff.description":
    "Turn it on and the open web sees your name, pronouns, tagline, bio, the links and work you chose to show, and your recent public activity. Nothing else leaves the members' side.",
  "publicProfile.previewOff.cta": "Open profile settings",

  // ── Global search (SearchPage) ──────────────────────────────────────────────
  "search.type.member": "Members",
  "search.type.community": "Communities",
  "search.type.event": "Events",
  "search.type.forum": "Forum",
  // Reply BODIES, kept apart from thread titles: a hit here is an answer
  // someone already wrote, which is a different thing to find (SOC-08).
  "search.type.forumPost": "Forum replies",
  "search.type.business": "Businesses",
  "search.type.magazine": "Magazine",
  "search.type.job": "Jobs",
  "search.type.housing": "Housing",
  "search.type.resource": "Resources",
  "search.type.subprofile": "Subprofiles",
  "search.type.board": "Board",
  "search.type.topic": "Topics",
  "search.type.page": "Pages",
  "search.type.all": "All",
  // ── Sign-in prompt (SearchResults) — shown to logged-out members in live mode ──
  "search.signInRequired.badge": "Sign in",
  "search.signInRequired.title": "Search is for <em>members</em>",
  "search.signInRequired.body":
    "Sign in to search people, communities, events, the forum, and local businesses.",
  "search.recentSearches": "Recent searches",
  "search.browseTopics": "Browse topics",
  "search.upcomingEvents": "Upcoming events",
  "search.jumpTo": "Jump to <b>{name}</b>",
  "search.seeAllIn": "See all in {category}",
  // ── Paging one category past the first page (SearchLoadMore, SOC-08) ──
  "search.loadMore.action": "Load more results",
  "search.loadMore.loading": "Loading…",
  "search.loadMore.retry": "Try again",
  "search.loadMore.failed": "That page did not load.",
  "search.loadMore.end": "That is everything for this search.",
  "search.resultCount_one": `<b>{count}</b> result for "<b>{query}</b>"`,
  "search.resultCount_other": `<b>{count}</b> results for "<b>{query}</b>"`,
  "search.empty.title": "Nothing found",
  "search.empty.body":
    "Try a different word: member name, neighbourhood, skill, or type of event.",
  // Search page rows, topic sub line and empty-state actions (search.data.ts, SearchResults.tsx).
  "search.page.members.name": "Members",
  "search.page.members.sub": "Find people in the community",
  "search.page.communities.name": "Communities",
  "search.page.communities.sub": "Groups to join and belong to",
  "search.page.events.name": "Events",
  "search.page.events.sub": "What's coming up near you",
  "search.page.forum.name": "Forum",
  "search.page.forum.sub": "Conversations across the community",
  "search.page.directory.name": "Local Business directory",
  "search.page.directory.sub": "Queer-friendly places and businesses",
  "search.page.safeSpaces.name": "Verified safe spaces",
  "search.page.safeSpaces.sub":
    "Places reviewed and vouched for by the community",
  "search.page.messages.name": "Messages",
  "search.page.messages.sub": "Your direct conversations",
  "search.page.notifications.name": "Notifications",
  "search.page.notifications.sub": "What you've missed",
  "search.page.profile.name": "My profile",
  "search.page.profile.sub": "How others see you",
  "search.page.settings.name": "Settings",
  "search.page.settings.sub": "Account, privacy and preferences",
  "search.page.saved.name": "Saved",
  "search.page.saved.sub": "Everything you've bookmarked",
  "search.page.myEvents.name": "My events",
  "search.page.myEvents.sub": "What you're going to",
  "search.page.connections.name": "Connections",
  "search.page.connections.sub": "The people you're linked with",
  "search.page.subprofiles.name": "Browse subprofiles",
  "search.page.subprofiles.sub": "The persona directory",
  "search.page.mySubprofiles.name": "My subprofiles",
  "search.page.mySubprofiles.sub": "Your professional personas",
  "search.page.magazine.name": "Magazine",
  "search.page.magazine.sub": "Stories, culture and voices",
  "search.page.resources.name": "Resources",
  "search.page.resources.sub": "Guides, support and care",
  "search.page.cinema.name": "Cinema",
  "search.page.cinema.sub": "Queer film, watched together",
  "search.page.studio.name": "Studio",
  "search.page.studio.sub": "Music from the community",
  "search.page.housing.name": "Housing",
  "search.page.housing.sub": "Homes, flatmates and co-ops",
  "search.page.about.name": "About",
  "search.page.about.sub": "What QueerPulse is and who's behind it",
  "search.page.roadmap.name": "Roadmap",
  "search.page.roadmap.sub": "What we're building next",
  "search.page.changelog.name": "Changelog",
  "search.page.changelog.sub": "What's new lately",
  "search.page.governance.name": "Governance",
  "search.page.governance.sub": "How decisions get made",
  "search.topicPosts_one": "{posts} post · curated",
  "search.topicPosts_other": "{posts} posts · curated",
  "search.empty.clear": "Clear search",
  "search.empty.browseMembers": "Browse members",
  // Zero results on a filtered tab widens the search to everything.
  "search.empty.searchEverything": "Search everything",
  "search.loadError.title": "We couldn't run <em>that search</em>",
  "search.loadError.body":
    "The request didn't come back. This is on our side, and your words were fine. Try again in a moment.",
  "search.hero.label": "Search",
  "search.hero.title": "Find anyone, anything <em>in the community.</em>",
  "search.hero.placeholder": "Members, events, communities, board posts…",

  // ── Member directory filter (MemberDirectoryFilterPage) ────────────────────
  "directory.eyebrow": "Members · advanced filter",
  "directory.findPrefix": "Find",
  "directory.memberCountSuffix_one": "member,",
  "directory.memberCountSuffix_other": "members,",
  "directory.findSuffix": "exactly.",
  "directory.filters.ambassadors.title": "Ambassadors",
  "directory.filters.ambassadors.switchLabel": "Show ambassadors only",
  "directory.filters.ambassadors.chipLabel": "Ambassadors",
  "directory.filters.ambassadors.focusCaption": "Focus area",
  "directory.lead":
    "Filter by what they offer, where they're based, what they're <b>open to</b>. The same data goes both ways. Members appear here because they opted in to be findable for these reasons.",
  "directory.showingPrefix": "Showing",
  "directory.showingOf": "of",
  "directory.memberCountLabel_one": "member",
  "directory.memberCountLabel_other": "members",
  "directory.sortLabel": "Sort",
  "directory.sort.recentlyJoined": "Recently joined",
  "directory.sort.recentlyActive": "Recently active",
  "directory.sort.closestMutuals": "Closest mutuals",
  "directory.sort.aToZ": "A to Z",
  "directory.sort.mostVouched": "Most vouched",
  "directory.removeChipLabel": "Remove {label}",
  // The field's ACCESSIBLE NAME (PRD-205). SearchInput renders no visible
  // <label>, so this is the only name a screen reader and the BUDGET=0 a11y
  // gate ever see. It must read as a label, never as a hint, and must not be
  // shortened to "Search". The placeholder deliberately says something else.
  "directory.searchLabel": "Search members by name, profession or field",
  "directory.searchPlaceholder": "Name, profession or field",
  // Reworded because the name search now feeds hasActiveFilters, so this is
  // also where a search matching nobody lands. The old copy said "your
  // filters" to a member who may have typed a name and touched no filter.
  // The backend matches a substring, so "fewer letters" is real advice.
  "directory.emptyFiltered.title": "Nothing matches yet",
  "directory.emptyFiltered.description":
    "Nobody matches that name and those filters right now. Try fewer letters, or loosen a filter, and more people will show up.",
  "directory.clearFiltersCta": "Clear filters",
  "directory.emptyAll.title": "No members here yet",
  "directory.emptyAll.description":
    "This directory is still filling up. As people join QueerPulse and opt in to being findable, they'll show up here. Check back soon.",
  "directory.error.title": "We couldn't load the directory",
  "directory.error.description":
    "Something went wrong finding members just now. This isn't an empty directory. Give it another try in a moment.",
  "directory.error.retry": "Try again",
  "directory.loadingMore": "Loading…",
  "directory.loadMoreCta": "Load more members",
  "directory.filtersCta": "Filters",
  "directory.hideFiltersCta": "Hide filters",
  "directory.filtersSheetLabel": "Filter members",
  "directory.showResultsCta_one": "Show {count} member",
  "directory.showResultsCta_other": "Show {count} members",

  // ── Directory filter sidebar (MemberFilterCards) ────────────────────────────
  "directory.filter.openToTitle": "What they're open to",
  "directory.filter.hoodTitle": "Where they're based",
  "directory.filter.identityTitle": "Identity · self-declared",
  "directory.filter.languagesTitle": "Languages",
  // The accessible name of a filter option that carries an availability count.
  // The visible badge is aria-hidden precisely so this can be a sentence: a
  // screen reader hearing the raw markup would get "Mentoring 7", which reads
  // as a quantity of Mentorings rather than as how many members are there.
  "directory.filter.optionWithCount_one": "{label}, {count} member",
  "directory.filter.optionWithCount_other": "{label}, {count} members",
  "directory.clearAllFiltersCta": "Clear all filters",
  "directory.appliedCount_one": "{count} applied",
  "directory.appliedCount_other": "{count} applied",

  // ── Profession filter (FilterProfessions) ───────────────────────────────────
  "directory.filter.whatTheyDoTitle": "What they do",
  "directory.filter.searchPlaceholder": "Search a field or profession…",
  "directory.filter.searchAriaLabel": "Search fields and professions",
  "directory.filter.noFieldMatch": 'No field matches "{query}".',
  "directory.filter.professionTitle": "Profession",
  "directory.filter.noProfessionMatch": 'No profession matches "{query}".',
  "directory.filter.matchingSearch": "Matching your search across every field.",
  "directory.filter.showingWithinField_one":
    "Showing professions within your selected field.",
  "directory.filter.showingWithinField_other":
    "Showing professions within your selected fields.",
  "directory.filter.pickField":
    "Pick a field above, or search to find any profession.",

  // ── "What they do" field chips (memberDirectoryFilter.data → DISCIPLINES).
  //    The chip's *stored* value is the stable id (`design`, `tech`, …); this
  //    label is resolved at render only — never compared against or stored
  //    (i18n §5.1: translating these must never change what a member matches).
  "directory.discipline.design": "Design",
  "directory.discipline.fashion": "Fashion",
  "directory.discipline.editorial": "Writing & publishing",
  "directory.discipline.languages": "Languages & translation",
  "directory.discipline.marketing": "Marketing & communications",
  "directory.discipline.tech": "Tech",
  "directory.discipline.engineering": "Engineering",
  "directory.discipline.science": "Science & research",
  "directory.discipline.architecture": "Architecture & planning",
  "directory.discipline.healthcare": "Healthcare",
  "directory.discipline.care": "Care",
  "directory.discipline.education": "Education",
  "directory.discipline.legal": "Legal",
  "directory.discipline.finance": "Finance, banking & insurance",
  "directory.discipline.people": "People & HR",
  "directory.discipline.operations": "Operations & admin",
  "directory.discipline.management": "Management & consulting",
  "directory.discipline.sales": "Sales & business development",
  "directory.discipline.customerService": "Customer service & support",
  "directory.discipline.realEstate": "Real estate",
  "directory.discipline.retail": "Retail",
  "directory.discipline.food": "Food & drink",
  "directory.discipline.hospitality": "Hospitality & tourism",
  "directory.discipline.nightlife": "Events & nightlife",
  "directory.discipline.photo": "Photo",
  "directory.discipline.film": "Film, TV & radio",
  "directory.discipline.performance": "Performance",
  "directory.discipline.music": "Music",
  "directory.discipline.curation": "Museums, libraries & heritage",
  "directory.discipline.craft": "Art & craft",
  "directory.discipline.beauty": "Hair & Beauty",
  "directory.discipline.wellness": "Fitness & Wellness",
  "directory.discipline.sport": "Sport",
  "directory.discipline.animals": "Animal care",
  "directory.discipline.trades": "Construction & trades",
  "directory.discipline.manufacturing": "Manufacturing & production",
  "directory.discipline.transport": "Transport & logistics",
  "directory.discipline.farming": "Farming, forestry & fishing",
  "directory.discipline.facilities": "Cleaning & facilities",
  "directory.discipline.security": "Security & emergency services",
  "directory.discipline.community": "Social work & community",
  "directory.discipline.publicSector": "Government & public sector",
  "directory.discipline.faith": "Faith & spiritual care",
  "directory.discipline.ownBusiness": "Own business",
  "directory.discipline.games": "Games & fandom",
  "directory.discipline.adultWork": "Sex work & adult content",
  "directory.discipline.lifeStage": "Right now",

  // ── "Profession" chips (memberDirectoryFilter.data → PROFESSIONS_BY_FIELD).
  //    Same stored-id / rendered-label split as the disciplines above.
  "directory.profession.graphicDesigner": "Graphic Designer",
  "directory.profession.uxDesigner": "UX Designer",
  "directory.profession.illustrator": "Illustrator",
  "directory.profession.artDirector": "Art Director",
  "directory.profession.editor": "Editor",
  "directory.profession.journalist": "Journalist",
  "directory.profession.copywriter": "Copywriter",
  "directory.profession.translator": "Translator",
  "directory.profession.poet": "Poet",
  "directory.profession.therapist": "Therapist",
  "directory.profession.psychologist": "Psychologist",
  "directory.profession.nurse": "Nurse",
  "directory.profession.gp": "GP",
  "directory.profession.physiotherapist": "Physiotherapist",
  "directory.profession.peerCounsellor": "Peer Counsellor",
  "directory.profession.communityHealthWorker": "Community Health Worker",
  "directory.profession.immigrationLawyer": "Immigration Lawyer",
  "directory.profession.familyLawyer": "Family Lawyer",
  "directory.profession.paralegal": "Paralegal",
  "directory.profession.legalAdvocate": "Legal Advocate",
  "directory.profession.teacher": "Teacher",
  "directory.profession.workshopFacilitator": "Workshop Facilitator",
  "directory.profession.researcher": "Researcher",
  "directory.profession.tutor": "Tutor",
  "directory.profession.softwareEngineer": "Software Engineer",
  "directory.profession.backendEngineer": "Backend Engineer",
  "directory.profession.dataScientist": "Data Scientist",
  "directory.profession.productManager": "Product Manager",
  "directory.profession.marketingManager": "Marketing Manager",
  "directory.profession.brandStrategist": "Brand Strategist",
  "directory.profession.socialMediaManager": "Social Media Manager",
  "directory.profession.contentStrategist": "Content Strategist",
  "directory.profession.prCommunications": "PR & Communications",
  "directory.profession.growthMarketer": "Growth Marketer",
  "directory.profession.communityManager": "Online Community Manager",
  "directory.profession.mediaPlanner": "Media Planner",
  "directory.profession.marketResearcher": "Market Researcher",
  "directory.profession.operationsManager": "Operations Manager",
  "directory.profession.projectManager": "Project Manager",
  "directory.profession.programmeCoordinator": "Programme Coordinator",
  "directory.profession.officeManager": "Office Manager",
  "directory.profession.executiveAssistant": "Executive Assistant",
  "directory.profession.eventOperations": "Event Operations",
  "directory.profession.hrGeneralist": "People & HR Generalist",
  "directory.profession.recruiter": "Recruiter",
  "directory.profession.hrBusinessPartner": "HR Business Partner",
  "directory.profession.learningDevelopment": "Learning & Development",
  "directory.profession.deiLead": "DEI & Inclusion Lead",
  "directory.profession.payrollBenefits": "Payroll & Benefits",
  "directory.profession.hrAdministrator": "HR Administrator",
  "directory.profession.accountant": "Accountant",
  "directory.profession.bookkeeper": "Bookkeeper",
  "directory.profession.financialAnalyst": "Financial Analyst",
  "directory.profession.fundraiser": "Fundraiser & Grant Writer",
  "directory.profession.accountExecutive": "Account Executive",
  "directory.profession.businessDevelopment": "Business Development",
  "directory.profession.customerSuccessManager": "Customer Success Manager",
  "directory.profession.portraitPhotographer": "Portrait Photographer",
  "directory.profession.photojournalist": "Photojournalist",
  "directory.profession.retoucher": "Retoucher",
  "directory.profession.documentaryFilmmaker": "Documentary Filmmaker",
  "directory.profession.filmmaker": "Filmmaker",
  "directory.profession.cinematographer": "Cinematographer",
  "directory.profession.filmEditor": "Film Editor",
  "directory.profession.choreographer": "Choreographer",
  "directory.profession.dancer": "Dancer",
  "directory.profession.theatreMaker": "Theatre Maker",
  "directory.profession.performanceArtist": "Performance Artist",
  "directory.profession.musicProducer": "Music Producer",
  "directory.profession.dj": "DJ",
  "directory.profession.sessionMusician": "Session Musician",
  "directory.profession.soundDesigner": "Sound Designer",
  "directory.profession.musicIndustryAR": "Music Industry A&R",
  "directory.profession.architect": "Architect",
  "directory.profession.urbanDesigner": "Urban Designer",
  "directory.profession.interiorArchitect": "Interior Architect",
  "directory.profession.communityOrganiser": "Community Organiser",
  "directory.profession.housingOrganiser": "Housing Organiser",
  "directory.profession.housingAdvocate": "Housing Advocate",
  "directory.profession.supportCoordinator": "Support Coordinator",
  "directory.profession.accessibilityAdvocate": "Accessibility Advocate",
  "directory.profession.activist": "Activist",
  "directory.profession.curator": "Curator",
  "directory.profession.archivist": "Archivist",
  "directory.profession.galleryDirector": "Gallery Director",
  "directory.profession.chef": "Chef",
  "directory.profession.barista": "Barista",
  "directory.profession.baker": "Baker",
  "directory.profession.supperClubHost": "Supper Club Host",
  "directory.profession.bartender": "Bartender",
  "directory.profession.waiter": "Waiter",
  "directory.profession.ceramicist": "Ceramicist",
  "directory.profession.woodworker": "Woodworker",
  "directory.profession.textileArtist": "Textile Artist",
  "directory.profession.barber": "Barber",
  "directory.profession.hairdresser": "Hairdresser",
  "directory.profession.makeupArtist": "Makeup Artist",
  "directory.profession.nailTechnician": "Nail Technician",
  "directory.profession.beautician": "Beautician",
  "directory.profession.tattooArtist": "Tattoo Artist",
  "directory.profession.piercer": "Piercer",
  "directory.profession.electrician": "Electrician",
  "directory.profession.plumber": "Plumber",
  "directory.profession.carpenter": "Carpenter",
  "directory.profession.mechanic": "Mechanic",
  "directory.profession.painterDecorator": "Painter & Decorator",
  "directory.profession.constructionWorker": "Construction Worker",
  "directory.profession.gardener": "Gardener",
  "directory.profession.homeCareWorker": "Home Care Worker",
  "directory.profession.childcareWorker": "Childcare Worker",
  "directory.profession.disabilitySupportWorker": "Disability Support Worker",
  "directory.profession.personalTrainer": "Personal Trainer",
  "directory.profession.yogaTeacher": "Yoga Teacher",
  "directory.profession.massageTherapist": "Massage Therapist",
  "directory.profession.shopAssistant": "Shop Assistant",
  "directory.profession.receptionist": "Receptionist",
  "directory.profession.cleaner": "Cleaner",
  "directory.profession.securityGuard": "Security Guard",
  "directory.profession.customerSupport": "Customer Support",
  "directory.profession.driver": "Driver",
  "directory.profession.deliveryRider": "Delivery Rider",
  "directory.profession.warehouseWorker": "Warehouse Worker",
  "directory.profession.biologist": "Biologist",
  "directory.profession.ecologist": "Ecologist",
  "directory.profession.labResearcher": "Lab Researcher",
  "directory.profession.gameMaster": "Game master (DM/GM)",
  "directory.profession.ttrpgWriter": "TTRPG writer",
  "directory.profession.gameDesigner": "Game designer",
  "directory.profession.boardGameReviewer": "Board game reviewer",
  "directory.profession.gameNightHost": "Game night host",
  "directory.profession.larpOrganiser": "LARP organiser",
  "directory.profession.miniaturePainter": "Miniature painter",
  "directory.profession.cosplayer": "Cosplayer",
  "directory.profession.streamer": "Streamer",
  "directory.profession.tournamentOrganiser": "Tournament organiser",
  "directory.profession.podcaster": "Podcaster",
  "directory.profession.voiceActor": "Voice actor",
  "directory.profession.productDesigner": "Product Designer",
  "directory.profession.webDesigner": "Web Designer",
  "directory.profession.motionDesigner": "Motion Designer",
  "directory.profession.animator": "Animator",
  "directory.profession.comicArtist": "Comic Artist",
  "directory.profession.uxResearcher": "UX Researcher",
  "directory.profession.industrialDesigner": "Industrial Designer",
  "directory.profession.author": "Author & Novelist",
  "directory.profession.contentCreator": "Content Creator",
  "directory.profession.zinester": "Zine Maker",
  "directory.profession.publisher": "Publisher",
  "directory.profession.interpreter": "Interpreter",
  "directory.profession.signLanguageInterpreter":
    "Portuguese Sign Language Interpreter",
  "directory.profession.subtitler": "Subtitler",
  "directory.profession.localisationSpecialist": "Localisation Specialist",
  "directory.profession.psychiatrist": "Psychiatrist",
  "directory.profession.hospitalDoctor": "Hospital Doctor",
  "directory.profession.pharmacist": "Pharmacist",
  "directory.profession.midwife": "Midwife",
  "directory.profession.doula": "Doula & Birth Worker",
  "directory.profession.dentist": "Dentist",
  "directory.profession.occupationalTherapist": "Occupational Therapist",
  "directory.profession.speechTherapist": "Speech Therapist",
  "directory.profession.nutritionist": "Nutritionist & Dietitian",
  "directory.profession.sexTherapist": "Sex Therapist",
  "directory.profession.sexualHealthWorker":
    "Sexual Health & HIV Outreach Worker",
  "directory.profession.harmReductionWorker": "Harm Reduction Worker",
  "directory.profession.paramedic": "Paramedic",
  "directory.profession.healthcareAssistant": "Healthcare Assistant",
  "directory.profession.radiographer": "Radiographer",
  "directory.profession.clinicalLabTechnician": "Clinical Lab Scientist",
  "directory.profession.pharmacyTechnician": "Pharmacy Technician",
  "directory.profession.dentalHygienist": "Dental Hygienist",
  "directory.profession.optometrist": "Optometrist & Optician",
  "directory.profession.audiologist": "Audiologist",
  "directory.profession.osteopath": "Osteopath",
  "directory.profession.acupuncturist": "Acupuncturist & TCM Practitioner",
  "directory.profession.humanRightsLawyer": "Human Rights Lawyer",
  "directory.profession.employmentLawyer": "Employment Lawyer",
  "directory.profession.criminalLawyer": "Criminal Lawyer",
  "directory.profession.notary": "Notary",
  "directory.profession.mediator": "Mediator",
  "directory.profession.solicitor": "Solicitor (solicitador)",
  "directory.profession.judge": "Judge & Prosecutor",
  "directory.profession.corporateLawyer": "Corporate & Commercial Lawyer",
  "directory.profession.complianceOfficer": "Compliance Officer",
  "directory.profession.legalSecretary": "Legal Secretary",
  "directory.profession.lecturer": "Lecturer & Professor",
  "directory.profession.sexEducator": "Sex & Relationships Educator",
  "directory.profession.languageTeacher": "Language Teacher",
  "directory.profession.earlyYearsEducator": "Early Years Educator",
  "directory.profession.specialNeedsTeacher":
    "Special Educational Needs Teacher",
  "directory.profession.vocationalTrainer": "Trainer (formador)",
  "directory.profession.teachingAssistant": "Teaching Assistant",
  "directory.profession.schoolLeader": "Head Teacher & School Leader",
  "directory.profession.careersAdviser": "Careers Adviser",
  "directory.profession.frontendEngineer": "Frontend Engineer",
  "directory.profession.fullStackEngineer": "Full-Stack Engineer",
  "directory.profession.mobileEngineer": "Mobile Engineer",
  "directory.profession.devOpsEngineer": "DevOps Engineer",
  "directory.profession.qaEngineer": "QA Engineer",
  "directory.profession.securityEngineer": "Security Engineer",
  "directory.profession.dataAnalyst": "Data Analyst",
  "directory.profession.machineLearningEngineer": "Machine Learning Engineer",
  "directory.profession.itSupport": "IT Support",
  "directory.profession.technicalWriter": "Technical Writer",
  "directory.profession.engineeringManager": "Engineering Manager & CTO",
  "directory.profession.dataEngineer": "Data Engineer",
  "directory.profession.sysAdmin": "Systems & Network Administrator",
  "directory.profession.databaseAdministrator": "Database Administrator",
  "directory.profession.erpConsultant": "ERP & SAP Consultant",
  "directory.profession.gameDeveloper": "Game Developer",
  "directory.profession.hardwareTechnician": "Computer Repair Technician",
  "directory.profession.logisticsCoordinator": "Logistics Coordinator",
  "directory.profession.adminAssistant": "Administrative Assistant",
  "directory.profession.dataEntryClerk": "Data Entry Clerk",
  "directory.profession.procurementSpecialist":
    "Buyer & Procurement Specialist",
  "directory.profession.qualityManager": "Quality Manager",
  "directory.profession.healthSafetyOfficer": "Health & Safety Officer",
  "directory.profession.managingDirector": "Managing Director & CEO",
  "directory.profession.businessAnalyst": "Business Analyst",
  "directory.profession.strategyLead": "Strategy & Transformation Lead",
  "directory.profession.financialAdviser": "Financial Adviser",
  "directory.profession.taxAdviser": "Tax Adviser",
  "directory.profession.auditor": "Auditor",
  "directory.profession.bankClerk": "Bank Clerk & Teller",
  "directory.profession.bankRelationshipManager": "Bank Relationship Manager",
  "directory.profession.creditAnalyst": "Credit Analyst",
  "directory.profession.insuranceAgent": "Insurance Agent & Broker",
  "directory.profession.claimsHandler":
    "Insurance Claims Handler & Underwriter",
  "directory.profession.actuary": "Actuary",
  "directory.profession.financialController": "Financial Controller",
  "directory.profession.salesRepresentative": "Sales Representative",
  "directory.profession.estateAgent": "Estate Agent",
  "directory.profession.salesManager": "Sales Manager",
  "directory.profession.keyAccountManager": "Key Account Manager",
  "directory.profession.medicalRep": "Medical Sales Rep",
  "directory.profession.callCentreAgent": "Call Centre Agent",
  "directory.profession.contactCentreTeamLead": "Contact Centre Team Leader",
  "directory.profession.technicalSupportAgent": "Technical Support Agent",
  "directory.profession.propertyManager": "Property Manager",
  "directory.profession.propertyValuer": "Property Valuer",
  "directory.profession.condominiumManager": "Condominium Manager",
  "directory.profession.eventPhotographer": "Event & Wedding Photographer",
  "directory.profession.fashionPhotographer": "Fashion Photographer",
  "directory.profession.screenwriter": "Screenwriter",
  "directory.profession.filmProducer": "Film & TV Producer",
  "directory.profession.videographer": "Videographer",
  "directory.profession.radioPresenter": "Radio & TV Presenter",
  "directory.profession.cameraOperator": "Camera Operator",
  "directory.profession.actor": "Actor",
  "directory.profession.dragPerformer": "Drag Performer",
  "directory.profession.comedian": "Comedian",
  "directory.profession.burlesquePerformer": "Burlesque Performer",
  "directory.profession.circusArtist": "Circus & Aerial Artist",
  "directory.profession.hostEmcee": "Host & Emcee",
  "directory.profession.voguer": "Ballroom & Vogue Performer",
  "directory.profession.poleDancer": "Pole Dancer & Instructor",
  "directory.profession.spokenWordArtist": "Spoken Word Artist",
  "directory.profession.danceTeacher": "Dance Teacher",
  "directory.profession.stageManager": "Stage Manager",
  "directory.profession.singer": "Singer & Vocalist",
  "directory.profession.songwriter": "Songwriter",
  "directory.profession.composer": "Composer",
  "directory.profession.musicTeacher": "Music Teacher",
  "directory.profession.soundEngineer": "Sound & Live Engineer",
  "directory.profession.landscapeArchitect": "Landscape Architect",
  "directory.profession.landSurveyor": "Land Surveyor",
  "directory.profession.draughtsperson": "Draughtsperson & BIM Technician",
  "directory.profession.quantitySurveyor": "Quantity Surveyor & Estimator",
  "directory.profession.interiorDesigner": "Interior Designer",
  "directory.profession.communityCentreCoordinator":
    "Community Centre Coordinator",
  "directory.profession.socioculturalAnimator": "Sociocultural Animator",
  "directory.profession.interculturalMediator": "Intercultural Mediator",
  "directory.profession.socialCareTechnician": "Social Care Technician",
  "directory.profession.librarian": "Librarian",
  "directory.profession.historian": "Historian",
  "directory.profession.conservator": "Conservator",
  "directory.profession.artCritic": "Art Critic",
  "directory.profession.exhibitionDesigner": "Exhibition Designer",
  "directory.profession.museumEducator": "Museum Educator & Guide",
  "directory.profession.archaeologist": "Archaeologist",
  "directory.profession.culturalProgrammer": "Cultural Programmer",
  "directory.profession.cook": "Cook",
  "directory.profession.sommelier": "Sommelier",
  "directory.profession.brewer": "Brewer & Distiller",
  "directory.profession.caterer": "Caterer",
  "directory.profession.restaurantManager": "Restaurant Manager",
  "directory.profession.kitchenAssistant": "Kitchen Assistant",
  "directory.profession.pastryChef": "Pastry Chef",
  "directory.profession.butcher": "Butcher",
  "directory.profession.counterAssistant": "Counter & Café Assistant",
  "directory.profession.jeweller": "Jeweller",
  "directory.profession.printmaker": "Printmaker",
  "directory.profession.leatherworker": "Leatherworker",
  "directory.profession.visualArtist": "Visual Artist (painter, sculptor)",
  "directory.profession.tilePainter": "Azulejo & Ceramic Painter",
  "directory.profession.furnitureRestorer": "Furniture Restorer",
  "directory.profession.bookbinder": "Bookbinder",
  "directory.profession.luthier": "Instrument Maker",
  "directory.profession.wigMaker": "Wig Maker & Stylist",
  "directory.profession.lashBrowTechnician": "Lash & Brow Technician",
  "directory.profession.welder": "Welder",
  "directory.profession.tiler": "Tiler",
  "directory.profession.handyperson": "Handyperson",
  "directory.profession.mason": "Mason & Bricklayer",
  "directory.profession.metalworker": "Metalworker & Locksmith",
  "directory.profession.hvacTechnician": "HVAC & Refrigeration Technician",
  "directory.profession.maintenanceTechnician":
    "Maintenance Technician & Electromechanic",
  "directory.profession.siteManager": "Site Manager & Foreman",
  "directory.profession.telecomsInstaller": "Telecoms Installer",
  "directory.profession.solarInstaller": "Solar & Renewables Installer",
  "directory.profession.productionOperator": "Production Operator",
  "directory.profession.cncOperator": "CNC & Machine Operator",
  "directory.profession.assembler": "Assembler",
  "directory.profession.productionSupervisor": "Production Supervisor",
  "directory.profession.productionManager": "Production Manager",
  "directory.profession.qualityInspector": "Quality Control Inspector",
  "directory.profession.sewingMachinist": "Sewing Machinist",
  "directory.profession.foodProductionOperator": "Food Production Operator",
  "directory.profession.plantOperator": "Plant & Process Operator",
  "directory.profession.mouldMaker": "Mould & Toolmaker",
  "directory.profession.funeralDirector": "Funeral Director & Death Doula",
  "directory.profession.careHomeAssistant": "Care Home Assistant",
  "directory.profession.nanny": "Nanny & Babysitter",
  "directory.profession.lifeCoach": "Life Coach",
  "directory.profession.pilatesInstructor": "Pilates Instructor",
  "directory.profession.meditationTeacher": "Meditation Teacher",
  "directory.profession.astrologer": "Astrologer & Tarot Reader",
  "directory.profession.florist": "Florist",
  "directory.profession.bookseller": "Bookseller",
  "directory.profession.storeManager": "Store Manager",
  "directory.profession.visualMerchandiser": "Visual Merchandiser",
  "directory.profession.cashier": "Cashier",
  "directory.profession.marketTrader": "Market Trader",
  "directory.profession.ecommerceManager": "E-commerce Manager",
  "directory.profession.pilot": "Pilot",
  "directory.profession.flightAttendant": "Flight Attendant",
  "directory.profession.truckDriver": "Truck & HGV Driver",
  "directory.profession.busDriver": "Bus & Tram Driver",
  "directory.profession.trainDriver": "Train & Metro Driver",
  "directory.profession.forkliftOperator": "Forklift Operator",
  "directory.profession.postalWorker": "Postal Worker",
  "directory.profession.stockController": "Stock Controller",
  "directory.profession.supplyChainManager": "Supply Chain Manager",
  "directory.profession.freightForwarder": "Freight Forwarder & Customs Broker",
  "directory.profession.seafarer": "Seafarer & Ship Crew",
  "directory.profession.drivingInstructor": "Driving Instructor",
  "directory.profession.chemist": "Chemist",
  "directory.profession.physicist": "Physicist",
  "directory.profession.environmentalScientist": "Environmental Scientist",
  "directory.profession.mathematician": "Mathematician",
  "directory.profession.statistician": "Statistician",
  "directory.profession.geologist": "Geologist",
  "directory.profession.marineScientist": "Marine Scientist & Oceanographer",
  "directory.profession.socialScientist": "Sociologist & Anthropologist",
  "directory.profession.economist": "Economist",
  "directory.profession.labTechnician": "Lab Technician",
  "directory.profession.clinicalResearchAssociate":
    "Clinical Research Associate",
  "directory.profession.actualPlayPerformer": "Actual Play Performer",
  "directory.profession.fantasyCartographer": "Fantasy Map Maker",
  "directory.profession.diceMaker": "Dice Maker",
  "directory.profession.propMaker": "Prop & Armour Maker",
  "directory.profession.puzzleDesigner": "Puzzle & Escape Room Designer",
  "directory.profession.speedrunner": "Speedrunner",
  "directory.profession.modder": "Modder",
  "directory.profession.fanficWriter": "Fanfic Writer",
  "directory.profession.gameCritic": "Video Game Critic",
  "directory.profession.fashionDesigner": "Fashion Designer",
  "directory.profession.stylist": "Stylist",
  "directory.profession.model": "Model",
  "directory.profession.costumeDesigner": "Costume Designer",
  "directory.profession.tailor": "Tailor & Dressmaker",
  "directory.profession.patternCutter": "Pattern Cutter",
  "directory.profession.fashionBuyer": "Fashion Buyer",
  "directory.profession.vintageReseller": "Vintage & Secondhand Reseller",
  "directory.profession.shoemaker": "Shoemaker & Footwear Maker",
  "directory.profession.civilEngineer": "Civil Engineer",
  "directory.profession.mechanicalEngineer": "Mechanical Engineer",
  "directory.profession.electricalEngineer": "Electrical Engineer",
  "directory.profession.environmentalEngineer": "Environmental Engineer",
  "directory.profession.aerospaceEngineer": "Aerospace Engineer",
  "directory.profession.biomedicalEngineer": "Biomedical Engineer",
  "directory.profession.industrialEngineer": "Industrial & Production Engineer",
  "directory.profession.chemicalEngineer": "Chemical Engineer",
  "directory.profession.telecomsEngineer": "Telecoms Engineer",
  "directory.profession.energyEngineer": "Energy Engineer",
  "directory.profession.qualityEngineer": "Quality Engineer",
  "directory.profession.engineeringTechnician": "Engineering Technician",
  "directory.profession.founder": "Founder",
  "directory.profession.smallBusinessOwner": "Small Business Owner",
  "directory.profession.freelancer": "Freelancer",
  "directory.profession.consultant": "Consultant",
  "directory.profession.coopMember": "Co-op Member",
  "directory.profession.promoter": "Promoter",
  "directory.profession.eventProducer": "Event Producer",
  "directory.profession.eventPlanner": "Event & Wedding Planner",
  "directory.profession.venueManager": "Venue Manager",
  "directory.profession.doorHost": "Door Host",
  "directory.profession.stageTechnician": "Lighting & Stage Technician",
  "directory.profession.celebrant": "Wedding & Ceremony Celebrant",
  "directory.profession.eventStaff": "Event Staff & Host",
  "directory.profession.socialWorker": "Social Worker",
  "directory.profession.youthWorker": "Youth Worker",
  "directory.profession.policyAdvisor": "Policy Advisor",
  "directory.profession.civilServant": "Civil Servant",
  "directory.profession.nonprofitDirector": "Nonprofit Director",
  "directory.profession.ngoProgrammeLead": "NGO Programme Lead",
  "directory.profession.volunteerCoordinator": "Volunteer Coordinator",
  "directory.profession.electedOfficial": "Elected Official",
  "directory.profession.diplomat": "Diplomat",
  "directory.profession.firefighter": "Firefighter",
  "directory.profession.policeOfficer": "Police Officer",
  "directory.profession.taxCustomsOfficer": "Tax & Customs Officer",
  "directory.profession.publicInspector":
    "Public Inspector (ASAE, ACT and similar)",
  "directory.profession.clergy":
    "Minister of Religion (priest, pastor, imam, rabbi)",
  "directory.profession.chaplain": "Chaplain & Spiritual Carer",
  "directory.profession.pastoralWorker": "Pastoral & Faith Community Worker",
  "directory.profession.hotelManager": "Hotel Manager",
  "directory.profession.frontDeskAgent": "Hotel Front Desk",
  "directory.profession.housekeeper": "Housekeeper",
  "directory.profession.tourGuide": "Tour Guide",
  "directory.profession.travelAgent": "Travel Agent",
  "directory.profession.guesthouseHost": "Guesthouse & Hostel Host",
  "directory.profession.concierge": "Concierge",
  "directory.profession.reservationsAgent": "Reservations Agent",
  "directory.profession.tourismAnimator": "Tourism & Leisure Animator",
  "directory.profession.farmer": "Farmer",
  "directory.profession.winemaker": "Winemaker",
  "directory.profession.permacultureDesigner": "Permaculture Designer",
  "directory.profession.beekeeper": "Beekeeper",
  "directory.profession.fisher": "Fisher & Aquaculture Worker",
  "directory.profession.forestryWorker": "Forestry Worker & Forest Sapper",
  "directory.profession.agronomist": "Agronomist",
  "directory.profession.farmWorker": "Farm Worker",
  "directory.profession.domesticWorker": "Domestic Worker",
  "directory.profession.laundryWorker": "Laundry & Dry-cleaning Worker",
  "directory.profession.buildingCaretaker": "Building Caretaker & Porter",
  "directory.profession.facilitiesManager": "Facilities Manager",
  "directory.profession.wasteWorker": "Waste & Recycling Worker",
  "directory.profession.militaryPersonnel": "Armed Forces",
  "directory.profession.prisonOfficer": "Prison Officer",
  "directory.profession.lifeguard": "Lifeguard",
  "directory.profession.emergencyDispatcher":
    "Emergency Dispatcher & Civil Protection",
  "directory.profession.vet": "Vet",
  "directory.profession.vetNurse": "Vet Nurse",
  "directory.profession.dogWalker": "Dog Walker & Pet Sitter",
  "directory.profession.petGroomer": "Pet Groomer",
  "directory.profession.dogTrainer": "Dog Trainer",
  "directory.profession.animalShelterWorker": "Animal Shelter Worker",
  "directory.profession.athlete": "Athlete",
  "directory.profession.sportsCoach": "Sports Coach",
  "directory.profession.referee": "Referee",
  "directory.profession.surfInstructor": "Surf Instructor",
  "directory.profession.climbingInstructor": "Climbing Instructor",
  "directory.profession.swimmingInstructor": "Swimming Instructor",
  "directory.profession.sexWorker": "Sex Worker",
  "directory.profession.adultContentCreator": "Adult Content Creator",
  "directory.profession.camPerformer": "Cam Performer",
  "directory.profession.exoticDancer": "Stripper & Exotic Dancer",
  "directory.profession.professionalDominant": "Professional Dominant",
  "directory.profession.adultFilmPerformer": "Adult Film Performer",
  "directory.profession.student": "Student",
  "directory.profession.apprentice": "Apprentice or Intern",
  "directory.profession.betweenJobs": "Between Jobs",
  "directory.profession.fullTimeCarer": "Full-time Parent or Carer",
  "directory.profession.retired": "Retired",

  // ── Shared "open to" vocabulary (openTo.data → OPEN_TO_PRESETS). One id →
  //    label, reused by the profile chips (content.now.openLabel), the
  //    directory filter's checkbox rows (directory.filter.openToTitle), and
  //    the connect form's reason select (connect:form.reasonOpenToGroup).
  //    Phrased as the member would say it, not a marketplace category.
  "openTo.collaborating": "Collaborating",
  "openTo.mentoring": "Mentoring",
  "openTo.casualMeetups": "Coffee and long dinners",
  "openTo.commissions": "Commissions",
  "openTo.clientWork": "New clients",
  "openTo.referrals": "Referrals",
  "openTo.swaps": "Skill swaps",
  "openTo.studioVisits": "Studio visits",
  "openTo.interviewees": "Being interviewed",

  // ── "Where they're based" hood filter (memberDirectoryFilter.data →
  //    NEIGHBOURHOODS). Real neighbourhood names are proper nouns and are
  //    rendered directly, with no labelKey — only this "show everyone"
  //    convenience option is chrome and needs one.
  "directory.hood.all": "All of Lisbon",

  // ── "Identity · self-declared" filter chips (memberDirectoryFilter.data →
  //    IDENTITY_OPTIONS). Same stored-id / rendered-label split. NOTE:
  //    "qpoc" is deliberately left untranslated pending native pt-PT review
  //    of race/POC terminology (i18n sweep §6) — see the sweep report.
  "directory.identity.transNonBinary": "Trans & non-binary",
  "directory.identity.lesbian": "Lesbian",
  "directory.identity.gay": "Gay",
  "directory.identity.biPan": "Bi / Pan",
  "directory.identity.aroAce": "Aro / ace spectrum",
  "directory.identity.qpoc": "QPOC / queer of colour",
  "directory.identity.disabledChronicIllness": "Disabled / chronic illness",

  // ── Directory card preview (DirectoryCardPreview) ───────────────────────────
  "directory.preview.caption": "How your card reads in the directory",
  "directory.preview.borrowedNote":
    "Nothing here yet, so your card borrows the opening of your bio. Write a short bio and it'll use that instead.",
  "directory.preview.reposition.open": "Reposition photo",
  "directory.preview.reposition.toolbarAria": "Photo position",
  "directory.preview.reposition.hint":
    "Drag your photo to move it, and zoom with the slider. Directory and feed cards show it this way on larger screens.",
  "directory.preview.reposition.save": "Save position",
  "directory.preview.reposition.saving": "Saving position",
  "directory.preview.reposition.cancel": "Cancel",
  "directory.preview.reposition.saved": "Photo position saved",
  "directory.preview.reposition.frameAria": "Your photo on the directory card",
  "directory.preview.reposition.frameHint":
    "Drag to move the photo. Arrow keys move it too, plus or minus zooms, and Escape cancels.",
  "directory.preview.reposition.zoomAria": "Zoom your photo",
  "directory.preview.reposition.zoomValue": "{zoom}x",
  "directory.preview.reposition.unsavedPhotoNote":
    "Save your new photo first, then you can reposition it.",
  "directory.preview.reposition.error.noPhoto":
    "Your profile has no photo right now, so there is nothing to reposition.",
  "directory.preview.reposition.error.photoChanged":
    "Your photo changed in another tab. Save or close your profile edit, reload, then reposition it.",
  "directory.preview.reposition.error.notFound":
    "We could not find your profile, so the position was not saved. Reload the page and try again.",
  "directory.preview.reposition.error.invalid":
    "That position was out of range. Reload the page and try again.",
  "directory.preview.reposition.error.signedOut":
    "Your session ended. Sign in again, then save the position.",
  "directory.preview.reposition.error.rateLimited":
    "Too many saves in a short time. Wait a minute, then save again.",
  "directory.preview.reposition.error.offline":
    "You're offline. Your change is still here, so save again once you're connected.",
  "directory.preview.reposition.error.unreachable":
    "QueerPulse could not be reached. Your change is still here, try saving again.",
  "directory.preview.reposition.error.server":
    "Our server had a problem saving the position. Your change is still here, try again.",
  "directory.preview.reposition.error.notYours":
    "This photo belongs to another account, so its position can't be saved here.",
  "directory.preview.reposition.error.refused":
    "The server refused this save (error {status}). Your change is still here.",

  // ── Command palette (CommandPalette) ────────────────────────────────────────
  "commandPalette.ariaLabel": "Search QueerPulse",
  "commandPalette.escKey": "esc",
  "commandPalette.placeholder": "Search members, events, communities…",
  "commandPalette.signInBody": "Sign in to search across QueerPulse.",
  "commandPalette.noMatches": "No matches. Try another word.",
  "commandPalette.searching": "Searching…",
  "commandPalette.seeAllResults": "See all results for “<b>{query}</b>”",
  "commandPalette.openFullSearch": "Open full search",

  // ── Vouch-for-a-member relationship options (vouchMember.data.ts) ──────────
  "vouch.relationship.collaborated": "We've collaborated",
  "vouch.relationship.friends": "We're friends",
  "vouch.relationship.group": "Same collective or group",
  "vouch.relationship.metThroughQueerPulse": "Met through QueerPulse",
  "vouch.relationship.neighbours": "We're neighbours",

  // ── Read-only relationship "texture" chips (HeroVouchRow) — short
  // third-person noun phrases, not the first-person form copy above; these
  // describe a voucher's relationship to the profile being viewed. ─────────
  "vouch.relationshipChip.collaborated": "Collaborated",
  "vouch.relationshipChip.friends": "Friends",
  "vouch.relationshipChip.group": "Same collective",
  "vouch.relationshipChip.met_through": "Met through QueerPulse",
  "vouch.relationshipChip.neighbours": "Neighbours",

  // ── Vouch-for-a-member modal (VouchMemberModal, VouchMemberModalParts) ─────
  "vouch.modal.ariaLabel": "Vouch for {first}",
  "vouch.modal.close": "Close",
  "vouch.modal.success.title": "That's <em>{first}</em>, backed.",
  "vouch.modal.success.body":
    "Your face just joined <b>{first}</b>'s circle of vouches. That's how trust travels here. Member by member, name by name.",
  "vouch.modal.success.doneCta": "Done",
  "vouch.modal.form.eyebrow": "Add your vouch",
  "vouch.modal.form.title": "Stand behind <em>{first}</em>",
  "vouch.modal.form.sub":
    "A vouch is you, publicly, saying you know {first} and trust them in community spaces. It carries weight here. QueerPulse grows by vouching, and your name goes on their profile beside the others who've backed them.",
  "vouch.modal.form.relationshipLabel": "How do you know {first}?",
  "vouch.modal.form.relationshipHint": "select all that apply",
  // The skill-endorsement chip row was removed (nothing recorded the picks),
  // so its `endorseLabel` / `optional` keys went with it.
  "vouch.modal.form.noteLabel": "Your note",
  "vouch.modal.form.notePlaceholder":
    "How do you know {first}, and what should other members know?",
  "vouch.modal.form.noteOptional": "Optional, but a note means more",
  "vouch.modal.form.charsCount_one": "{count} character",
  "vouch.modal.form.charsCount_other": "{count} characters",
  "vouch.modal.form.cancel": "Cancel",
  "vouch.modal.form.sending": "Sending your vouch…",
  "vouch.modal.form.anonymousLabel":
    "Vouch anonymously. Your name stays hidden from other members",
  "vouch.modal.error": "We couldn't save your vouch. Please try again.",
  "vouch.modal.error.alreadyVouched": "You've already vouched for this member.",
  "vouch.modal.error.unavailable":
    "This member isn't available to vouch for right now.",
  "vouch.modal.error.blocked": "You can't vouch for this member right now.",
  "vouch.modal.error.dailyCap":
    "You've reached today's vouching limit. Try again tomorrow.",

  // ── Drafts tabs/sort/status vocab (drafts.data.tsx) ─────────────────────────
  "drafts.tabs.all": "All",
  "drafts.tabs.posts": "Posts & replies",
  "drafts.tabs.articles": "Articles & pitches",
  "drafts.tabs.applications": "Applications",
  "drafts.tabs.grants": "Grant applications",
  "drafts.sort.edited": "Recently edited",
  "drafts.sort.deadline": "Closest deadline",
  "drafts.sort.progress": "Least complete",
  "drafts.sort.title": "Alphabetical",
  "drafts.status.draft": "Draft",
  "drafts.status.ready": "Ready",
  "drafts.status.stale": "Stale",
  "drafts.status.atrisk": "At risk",

  // ── Draft row action buttons (drafts.data.tsx / DraftRow) ───────────────────
  "drafts.action.resume": "Resume",
  "drafts.action.delete": "Delete",
  "drafts.action.send": "Send",
  "drafts.action.review": "Review",
  "drafts.action.keep30": "Keep 30 more days",
  "drafts.action.deleteNow": "Delete now",
  "drafts.action.sendReply": "Send reply",
  "drafts.action.edit": "Edit",

  // ── "Start something" create menu (drafts.data.tsx CREATE_ITEMS) ───────────
  "drafts.create.newPost.label": "New post",
  "drafts.create.newPost.sub": "Share to a community",
  "drafts.create.pitchStory.label": "Pitch a story",
  "drafts.create.pitchStory.sub": "To QueerPulse Magazine",
  "drafts.create.startApplication.label": "Start an application",
  "drafts.create.startApplication.sub": "From a saved job",

  // ── "Kept" override meta (drafts.data.tsx KEPT_META) ────────────────────────
  "drafts.keptMeta.resetNote": "Kept · resets 90-day timer",

  // ── Drafts header (DraftsHeader) ────────────────────────────────────────────
  "drafts.header.eyebrow": "Drafts · only visible to you",
  "drafts.header.title": "Things you <em>started.</em>",
  "drafts.header.lead":
    "Posts, articles, applications, and pitches you haven't sent yet. <em>Auto-saved every 8 seconds.</em> Drafts older than 90 days get a polite reminder, then a polite second one, then quietly delete.",
  "drafts.header.startCta": "Start something",

  // ── Search + sort controls (DraftsControls) ─────────────────────────────────
  "drafts.controls.searchPlaceholder": "Search your drafts…",
  "drafts.controls.searchAriaLabel": "Search drafts",
  "drafts.controls.clearSearchLabel": "Clear search",
  "drafts.controls.sortLabel": "Sort",

  // ── Drafts page chrome (DraftsPage) ──────────────────────────────────────────
  "drafts.tabsAriaLabel": "Draft types",
  "drafts.selectAllAriaLabel": "Select all visible drafts",
  "drafts.selectAll": "Select all",
  "drafts.visibleCount_one": "{visible} of {count} draft",
  "drafts.visibleCount_other": "{visible} of {count} drafts",
  "drafts.empty.defaultTitle": "Nothing here yet.",
  "drafts.empty.defaultText":
    "No drafts in this category. Switch tabs, or start something new.",
  "drafts.empty.noMatchTitle": "No matches.",
  "drafts.empty.noMatchText":
    'Nothing in your drafts matches "{query}". Try a different word, or clear the search.',
  "drafts.empty.allCaughtUpTitle": "All caught up.",
  "drafts.empty.allCaughtUpText":
    "No drafts left. Nothing half-written waiting on you. When you start something and step away, it'll be saved here.",
  "drafts.empty.startCta": "Start something new",
  "drafts.toast.deleted_one": "Draft deleted",
  "drafts.toast.deleted_other": "{count} drafts deleted",
  "drafts.toast.undo": "Undo",
  "drafts.toast.kept": "Draft kept: 30 more days",
  "drafts.dangerNote":
    "<b>About the 90-day rule:</b> drafts you haven't touched in 87+ days get an email reminder, then auto-delete on day 90. You can extend any draft 30 days at a time. <em>This keeps your drafts list honest while protecting your work.</em>",

  // ── Draft row (DraftRow) ─────────────────────────────────────────────────────
  "drafts.row.selectAriaLabel": "Select draft",
  // Relative-time meta lines. `{time}` is `fmt.relativeTime()`'s own output
  // (already a full phrase, e.g. "2 days ago" / pt "há 2 dias") — never a
  // hand-rolled "X days ago" string (a real bug found NINE times in this repo).
  "drafts.meta.startedAgo": "Started {time}",
  "drafts.meta.lastEditedAgo": "Last edited {time}",
  "drafts.meta.savedAgo": "Saved {time}",
  "drafts.meta.daysLeft_one": "{count} day",
  "drafts.meta.daysLeft_other": "{count} days",
  "drafts.meta.closesOn": "Closes {date} · {daysPhrase}",
  "drafts.meta.deletesIn": "Deletes in {daysPhrase} · 90-day rule",

  // ── Bulk-selection bar (DraftsBulkBar) ───────────────────────────────────────
  "drafts.bulkBar.ariaLabel": "Bulk actions",
  "drafts.bulkBar.selectedCount_one": "<b>{count}</b> selected",
  "drafts.bulkBar.selectedCount_other": "<b>{count}</b> selected",
  "drafts.bulkBar.deleteCta": "Delete selected",
  "drafts.bulkBar.cancel": "Cancel",
  "savedItem.unavailable.label": "No longer available",
  "savedItem.unavailable.hint": "You can take it out whenever you like.",

  // ── Places (PlacesSection) ───────────────────────────────────────────────────
  // Same registry-status vocabulary as My Places above, reused on the
  // profile-facing section that shows both the owner and their visitors what
  // this member runs in the directory.
  "places.status.review": "In review",
  "places.status.question": "Quick question",
  "places.status.live": "Live",
  "places.selfTitle": "Places <em>you run</em>",
  "places.visitorTitle": "Places {firstName} <em>runs</em>",
  "places.selfSubtitle":
    "Listings you've added to the directory. Each is read by the community team before it goes live.",
  "places.refLabel": "Ref · {ref}",
  "places.quickEditCta": "Quick edit",
  "places.editCta": "Full editor",
  "places.deleteCta": "Delete",
  "places.deletedNamed": "{name} was deleted.",
  "places.viewListingCta": "View listing",
  "places.awaitingReview": "Awaiting review",
  "places.coManaging": "Co-managing",

  // ── Invitations to help run somebody else's place, answered here because
  //    this is where an accepted one lands.
  "places.coManagerInvites.title_one": "1 invitation waiting",
  "places.coManagerInvites.title_other": "{count} invitations waiting",
  "places.coManagerInvites.sub":
    "Someone asked you to help run their place. Take your time: nothing changes until you answer.",
  "places.coManagerInvites.fromNamed": "Invitation from <b>{name}</b>.",
  "places.coManagerInvites.from": "An invitation to help run this place.",
  "places.coManagerInvites.acceptCta": "Accept",
  "places.coManagerInvites.declineCta": "Decline",
  "places.coManagerInvites.acceptedToast": "You now help run {listing}.",
  "places.coManagerInvites.declinedToast": "Invitation declined.",
  "places.coManagerInvites.error": "We couldn't send your answer. Try again.",
  // Team invites from businesses that want to list this member on their page.
  "places.teamInvites.invites.heading": "Team invites",
  "places.teamInvites.invites.intro":
    "A business wants to list you on its team. You appear on its page only after you accept.",
  "places.teamInvites.invites.countSpoken_one":
    "{count} invite waiting for your answer",
  "places.teamInvites.invites.countSpoken_other":
    "{count} invites waiting for your answer",
  "places.teamInvites.accepted.heading": "Teams you are on",
  "places.teamInvites.roleLine": "Role: {role}",
  "places.teamInvites.listingHidden": "Hidden from the directory right now",
  "places.teamInvites.acceptCta": "Accept invite",
  "places.teamInvites.acceptAria": "Accept invite: {listing}",
  "places.teamInvites.declineCta": "Decline invite",
  "places.teamInvites.declineAria": "Decline invite: {listing}",
  "places.teamInvites.leaveCta": "Leave team",
  "places.teamInvites.leaveAria": "Leave team: {listing}",
  "places.teamInvites.leaveConfirm.title": "Leave the team at {listing}?",
  "places.teamInvites.leaveConfirm.body":
    "The business is not told. You can be invited again later.",
  "places.teamInvites.toast.accepted": "Invite accepted",
  "places.teamInvites.toast.declined": "Invite declined",
  "places.teamInvites.toast.left": "You left the team",
  // Ownership offers. Staff can write up a place in the directory and put it
  // in a member's name; this is where that member answers. Accepting is also
  // where they agree to the affirming pledge, so the row opens a second step
  // and waits for a real answer to it.
  "places.ownerOffers.title_one": "1 place put in your name",
  "places.ownerOffers.title_other": "{count} places put in your name",
  "places.ownerOffers.sub":
    "Someone on the team added a place to the directory and put it in your name. Nothing changes until you answer.",
  "places.ownerOffers.fromNamed": "Offered to you by <b>{name}</b>.",
  "places.ownerOffers.from": "Offered to you by the QueerPulse team.",
  "places.ownerOffers.note": "They wrote: {note}",
  "places.ownerOffers.acceptCta": "Accept",
  "places.ownerOffers.declineCta": "Decline",
  "places.ownerOffers.acceptCloseCta": "Never mind",
  "places.ownerOffers.pledgeLead":
    "Say yes and <b>{listing}</b> is yours to run, with one promise attached. Every place in the directory has made the same one.",
  "places.ownerOffers.agreeTitle": "I agree to this, for this place",
  "places.ownerOffers.agreeSub":
    "Your agreement is recorded with your name and the date you accept.",
  "places.ownerOffers.pledgeBackCta": "Not yet",
  "places.ownerOffers.pledgeAcceptCta": "Agree and accept",
  "places.ownerOffers.acceptedToast": "{listing} is yours now.",
  "places.ownerOffers.declinedToast": "Offer declined.",
  "places.ownerOffers.error": "We couldn't send your answer. Try again.",
  "places.empty.title": "No places yet",
  "places.empty.description":
    "Run a studio, shop, clinic or space in Lisbon? List it in the directory. Once it's live, it'll show up here too.",
  "places.empty.action": "List my business",
  "places.empty.titleWithSuggestions": "You don't run any places yet",
  "places.loadError.title": "We couldn't load <em>these places</em>",
  "places.loadError.body":
    "The list didn't come back. This is on our side. Try again in a moment.",

  "places.quickEdit.title": "Quick edit",
  "places.quickEdit.sub": "Update the basics for {name}.",
  "places.quickEdit.blurbLabel": "Short description",
  "places.quickEdit.blurbHelper": "Shown under your listing's name.",
  "places.quickEdit.hoursNoteLabel": "Hours note",
  "places.quickEdit.hoursNoteHelper":
    'A short line shown under your opening hours, for example "Closed public holidays."',
  "places.quickEdit.websiteLabel": "Website",
  "places.quickEdit.phoneLabel": "Phone",
  "places.quickEdit.cancel": "Cancel",
  "places.quickEdit.save": "Save changes",
  "places.quickEdit.saving": "Saving…",
  "places.quickEdit.savedToast": "Listing updated.",
  "places.quickEdit.errorToast": "Couldn't save your changes. Try again.",
  "places.quickEdit.error.invalid":
    "The website or phone number wasn't accepted. Check them and save again.",
  "places.quickEdit.error.notFound":
    "This place isn't under your account any more, so we couldn't save. Refresh your places to see what's there now.",
  "places.quickEdit.moreLink":
    "Need to change categories, address, or photos? <a>Open the full editor.</a>",
  "places.suggestions.title": "Places you <em>suggested</em>",
  "places.suggestions.subtitle":
    "Places you suggested for the directory. QueerPulse holds each one until its business claims it, and the team reviews it before it goes live.",
  "places.suggestions.state.in_review": "In review",
  "places.suggestions.state.needs_info": "Question for you",
  "places.suggestions.state.published": "Published",
  "places.suggestions.state.with_business": "With its business",
  "places.suggestions.state.closed": "Closed",
  "places.suggestions.meta":
    "{city} · Ref. {ref} · <when>Suggested {date}</when>",
  "places.suggestions.note.in_review":
    "The team reads every suggestion before it goes live in the directory.",
  "places.suggestions.note.needs_info":
    "The team asked you something about this place. Their question is in your notifications, and you can answer by sending a correction.",
  "places.suggestions.note.published":
    "It is live in the directory. QueerPulse holds it until its business claims it.",
  "places.suggestions.note.claimed":
    "Its business has claimed it and looks after the listing now.",
  "places.suggestions.note.claimedByYou":
    "You claimed it, so you run its listing now.",
  "places.suggestions.note.closed":
    "The business has told us it closed for good. Its page stays up so people can see what happened.",
  "places.suggestions.correctionCta": "Send a correction",
  "places.suggestions.loadError":
    "Your suggestions did not load. Try again in a moment.",
  "places.suggestions.loadMoreError":
    "More suggestions did not load. Try again.",
  "places.suggestions.loadMore": "Show more suggestions",
  "places.suggestions.loadingMore": "Loading more…",

  // ── Badges page chrome (BadgesPage, BadgesSections) ─────────────────────────
  // Badge names, categories, rarity and level names are recognition-domain
  // content (fetched wholesale via useRecognition() in live mode) — only the
  // surrounding chrome below is translated. See the header comment.
  "badges.backToProfile": "Back to profile",
  "badges.pageTitle": "Badges & <em>level</em>",
  "badges.howToEarnXp": "How to earn XP",
  "badges.loading": "Loading your badges…",
  "badges.errorTitle": "We couldn't load your badges",
  "badges.errorDescription":
    "Something went wrong reaching your recognition. Please try again in a moment.",
  "badges.emptyTitle": "No badges yet",
  "badges.emptyDescription":
    "Show up, host, and take part. Your first badges land here as you go.",

  // ── XP breakdown ("what you did to earn it") — the backend returns a
  //    stable `key` per source (unlike badge names above), so these labels
  //    ARE translated client-side. See xpBreakdown.data.ts. ──
  "badges.xpBreakdown.heading": "What <em>earned</em> it",
  "badges.xpBreakdown.sub": "Every source of XP, earned or still open.",
  "badges.xpBreakdown.progress": "{units} of {cap}",
  "badges.xpBreakdown.perUnitAmount": "+{xp} XP each",
  "badges.xpBreakdown.sources.profile": "Profile complete",
  "badges.xpBreakdown.sources.profileDesc":
    "A photo and a bio on your profile.",
  "badges.xpBreakdown.sources.communities": "Communities joined",
  "badges.xpBreakdown.sources.communitiesDesc":
    "Joining a community that other people are in.",
  "badges.xpBreakdown.sources.personas": "Personas published",
  "badges.xpBreakdown.sources.personasDesc": "Publishing a persona.",
  "badges.xpBreakdown.sources.vouches": "Vouches given",
  "badges.xpBreakdown.sources.vouchesDesc": "Vouching for someone else.",
  "badges.xpBreakdown.sources.connections": "Connections made",
  "badges.xpBreakdown.sources.connectionsDesc":
    "Connecting with another member.",
  "badges.xpBreakdown.sources.events": "Events attended",
  "badges.xpBreakdown.sources.eventsDesc":
    "Attending an event someone else is hosting.",
  "badges.xpBreakdown.sources.posts": "Community posts",
  "badges.xpBreakdown.sources.postsDesc":
    "Posting where other people are, or replying to someone.",
  "badges.xpBreakdown.sources.endorsements": "Endorsements received",
  "badges.xpBreakdown.sources.endorsementsDesc":
    "Being endorsed by another member.",
  "badges.xpBreakdown.sources.tenure": "Days on QueerPulse",
  "badges.xpBreakdown.sources.tenureDesc":
    "Being part of QueerPulse, one day at a time.",
  "badges.xpBreakdown.sources.verified": "Verified",
  "badges.xpBreakdown.sources.verifiedDesc": "Verifying your account.",
  "badges.xpBreakdown.sources.gettingStarted": "Getting-started steps",
  "badges.xpBreakdown.sources.gettingStartedDesc":
    "Finishing a Getting Started step.",
  // ── The contribution side (SUS-05). These five count work that keeps the
  //    platform running, so each carries a high per-unit value and a low cap
  //    in the backend's XP_RULES. Every description below states exactly what
  //    the backend counts: read `recognition.scoring.ts` before editing one. ──
  "badges.xpBreakdown.sources.volunteering": "Volunteer sessions",
  "badges.xpBreakdown.sources.volunteeringDesc":
    "A volunteer session confirmed by the person who posted it.",
  "badges.xpBreakdown.sources.hosting": "Events hosted",
  "badges.xpBreakdown.sources.hostingDesc":
    "Hosting an event that happened and drew people.",
  "badges.xpBreakdown.sources.magazine": "Magazine pieces published",
  "badges.xpBreakdown.sources.magazineDesc":
    "A piece of yours published in the magazine.",
  "badges.xpBreakdown.sources.resources": "Resources approved",
  "badges.xpBreakdown.sources.resourcesDesc":
    "A resource you suggested that was approved.",
  "badges.xpBreakdown.sources.badges": "Badge bonuses",
  "badges.xpBreakdown.sources.badgesDesc":
    "The badges you've earned along the way.",
  "badges.xpBreakdown.sources.other": "Other",
  "badges.xpBreakdown.sources.otherDesc": "Other activity on QueerPulse.",

  // ── Badges v2: hero + level dial ─────────────────────────────────────────
  "badges.hero.levelWord": "Level",
  "badges.hero.statEarnedLabel": "In the case",
  "badges.hero.statRareLabel": "Rarest held",
  "badges.hero.statNearLabel": "Closest badge",
  "badges.hero.statNearAllEarned": "All of them",
  "badges.hero.statRareNone": "None yet",
  // Was "Print your case", but the dialog it opens has no print, export or
  // share action — only a Close button — so the label promised an artifact that
  // does not exist. Rename it back the day one does.
  "badges.hero.viewCase": "View your case",
  "badges.hero.xpProgress": "{xp} / {xpMax} XP",
  "badges.hero.xpToNextName": "{xp} XP to <b>{nextName}</b>",
  "badges.hero.maxLevel": "You've reached the top of the ladder.",
  "badges.hero.youAreHere": "You are here",
  "badges.hero.seeAllLevels": "See all seven levels",
  "badges.hero.toGo": "{count} to go",

  // ── Badges v2: momentum ("closest to earning") ───────────────────────────
  "badges.momentum.eyebrow": "Momentum",
  "badges.momentum.heading": "Closest to <em>earning</em>",
  "badges.momentum.previewEarn": "Preview the earn moment",
  "badges.momentum.progress": "{units} of {target}",
  "badges.momentum.cannotBeChased": "Comes from another member",
  "badges.momentum.xpReward": "+{xp} XP",
  "badges.momentum.allEarnedDesc":
    "Everything in your unmuted categories is earned.",
  "badges.momentum.unmuteCategory": "Unmute a category",
  "badges.momentum.fastestXp": "Fastest XP",

  // ── Badges v2: the case (grid + controls) ────────────────────────────────
  "badges.case.eyebrow": "The case",
  "badges.case.heading": "Your <em>badges</em>",
  "badges.case.sub": "{earned} earned · {remaining} still out there",
  "badges.case.showLocked": "Show locked",
  "badges.case.notForMe": "Not for me",
  "badges.case.muteTitle": "Mute a category",
  "badges.case.muteDesc":
    "Muted categories are never suggested to you. No nudges, no counting against you.",
  "badges.case.sortLabel": "Sort badges",
  "badges.case.sortClosest": "Closest first",
  "badges.case.sortRarest": "Rarest first",
  "badges.case.sortXp": "Most XP",
  "badges.case.sortCategory": "By category",
  "badges.case.filterAll": "Everything",
  "badges.case.mutedNoteSingle":
    "{category} is muted. Nothing from it will be suggested to you.",
  "badges.case.mutedNotePlural":
    "{categories} are muted. Nothing from them will be suggested to you.",
  "badges.case.hiddenFlag": "Hidden",
  "badges.case.rarestFlag": "Rarest in your case",
  "badges.case.rarityCommon": "Common",
  "badges.case.rarityRare": "Rare",
  "badges.case.rarityLegendary": "Legendary",
  "badges.case.emptyTitle": "Nothing in the case <em>yet</em>.",
  "badges.case.emptyDesc":
    "That's exactly right for week one. A few of these are within reach without leaving the sofa. The rest arrive by being here.",

  // ── Badges v2: badge detail drawer ───────────────────────────────────────
  "badges.drawer.whatItTakes": "What it takes",
  "badges.drawer.rarity": "Rarity",
  "badges.drawer.worth": "Worth",
  "badges.drawer.checkedBy": "Checked by",
  "badges.drawer.checkedBySystem": "System",
  "badges.drawer.checkedByHost": "Host",
  "badges.drawer.checkedByPerson": "A person",
  "badges.drawer.checkedByMember": "A member",
  "badges.drawer.howCheckedHeading": "How it's checked",
  "badges.drawer.verifyAutoTitle": "Counted automatically",
  "badges.drawer.verifyAutoBody":
    "Counted automatically from your own activity. Nothing is logged that isn't already yours.",
  "badges.drawer.verifyHostTitle": "Confirmed at the door",
  "badges.drawer.verifyHostBody":
    "Confirmed by the host checking you in at the door.",
  "badges.drawer.verifyReviewTitle": "Read by a person",
  "badges.drawer.verifyReviewBody":
    "Someone on the community team reads it before it counts. That delay is the point.",
  "badges.drawer.verifyPeerTitle": "Given in someone else's words",
  "badges.drawer.verifyPeerBody":
    "Given by another member, in their own words. It can't be requested, bought, or farmed.",
  "badges.drawer.noteHeading": "Your note on this one",
  "badges.drawer.notePlaceholder":
    "One line for yourself. What was this actually about?",
  "badges.drawer.noteHelp": "Only you can see this.",
  "badges.drawer.visibleOnProfile": "Visible on your profile",
  "badges.drawer.privateToYou": "Private to you",
  "badges.drawer.visibilityNote":
    "Hide it and other members stop seeing it on your profile. It stays here for you either way.",
  "badges.drawer.visibilityErrorToast":
    "We couldn't change that badge's visibility. Please try again in a moment.",
  "badges.drawer.visibilityError.notEarned":
    "You haven't earned that badge yet, so there's no visibility to change. Refresh to see your current badges.",
  "badges.drawer.earnedThisWeek": "this week",
  "badges.drawer.progressCount": "{units} of {target} done",
  "badges.drawer.previous": "Previous badge",
  "badges.drawer.next": "Next badge",
  "badges.drawer.count": "{index} of {total}",
  "badges.drawer.seasonalTag": "Seasonal",
  "badges.drawer.close": "Close",

  // ── Badges v2: seasonal band ──────────────────────────────────────────────
  "badges.seasonal.eyebrow": "Seasonal",
  "badges.seasonal.heading": "Only <em>this year</em>",
  "badges.seasonal.sub":
    "Badges that won't be earnable again once their window closes. They expire, but the memory stays.",

  // ── Badges v2: ladder ─────────────────────────────────────────────────────
  "badges.ladderV2.eyebrow": "The ladder",
  "badges.ladderV2.heading": "What each level <em>opens</em>",
  "badges.ladderV2.sub":
    "Almost everything QueerPulse offers is open from Level 1. These rungs list what each level adds on top of that, and nothing that isn't built.",
  "badges.ladderV2.passed": "Passed",
  "badges.ladderV2.ahead": "Ahead",
  "badges.ladderV2.beyondTitle": "After {name}",
  "badges.ladderV2.beyondBody": "The ladder stops. The community keeps going.",

  // ── Badges v2: XP ledger / receipts ──────────────────────────────────────
  "badges.ledger.eyebrow": "Receipts",
  "badges.ledger.heading": "Where the <em>points</em> came from",
  "badges.ledger.subWithCount":
    "{count} events. Your level is derived from this list, never stored.",
  "badges.ledger.subEmpty":
    "Your level is derived from this list, never stored.",
  "badges.ledger.sparkXp": "{xp} XP",
  "badges.ledger.sparkAriaLabel": "XP over time, ending at {xp} XP",
  "badges.ledger.colDate": "Date",
  "badges.ledger.colWhat": "What happened",
  "badges.ledger.colXp": "XP",
  "badges.ledger.colTotal": "Total",
  "badges.ledger.showAll": "Show all {count} events",
  "badges.ledger.showLess": "Show less",
  "badges.ledger.emptyTitle": "No history yet.",
  "badges.ledger.emptyBody":
    "Every point lands here with a date and a description, so you can always see where your level came from.",

  // Badge and XP-ledger display strings (DES-141, DES-143). The backend
  // catalog keeps STABLE MACHINE IDS, which are persisted on
  // recognition_awards.badge_key under a unique constraint, so renaming one
  // would orphan real members' awards. The words live here instead, the same
  // shape XP_SOURCE_META and RARITY_LABEL_KEY already use in this feature.
  // Mapped by src/features/members/badgeCatalog.data.ts and
  // xpLedgerReasons.data.ts, both of which fall back rather than ever letting
  // a raw id or reason code reach a member.
  "badges.ledger.reason.moderationRemoval":
    "Recount after a moderation takedown",
  "badges.ledger.reason.moderationRemovalWhy":
    "A moderator takedown stands against your account, so the content it removed has stopped counting. It counts again from the next recount after the takedown is lifted.",
  "badges.ledger.reason.rebase": "Points rebalanced",
  "badges.ledger.reason.rebaseWhy":
    "Points now come only from activity another person was part of. This row is the one-off correction that brought your total into line.",
  "badges.ledger.reason.adjustment": "Correction to your total",
  "badges.ledger.reason.adjustmentWhy":
    "This row was written by the platform. Ask the community team if you want the detail behind it.",
  "perks.sidebar.explainBody":
    "Perks are how the members who keep showing up get a little more back. Each level stands for something real: time here, events attended, people connected. What you unlock is a bigger share of what the platform can already do.",
  "perks.sidebar.suggestLabel":
    "What would make being a long-term member worth more to you?",
  "badges.case.categoryToggleLabel": "Show {category} badges",
  "badges.category.attendance": "Attendance",
  "badges.category.community": "Community",
  "badges.category.culture": "Culture",
  "badges.category.exploration": "Exploration",
  "badges.category.hosting": "Hosting",
  "badges.category.milestones": "Milestones",
  "badges.category.platform": "Platform",
  "badges.category.quizNights": "Quiz nights",
  "badges.quiz.count": "×{count}",
  "badges.quiz.countLabel_one": "Won once",
  "badges.quiz.countLabel_other": "Won {count} times",
  "badges.quiz.winsHeading": "Wins",
  "badges.quiz.maskedEvent": "QueerPulse quiz night",
  "badges.quiz.winLine": "{event}, game {number}",
  "badges.quiz.howChecked":
    "Given to the winner of a game at an official QueerPulse quiz night",
  "badges.quiz.adultsDefaultHidden":
    "Wins at 18+ events start hidden from your profile",
  "badges.catalog.localScout.name": "Local Scout",
  "badges.catalog.localScout.locked": "Save 3 places in the Local directory",
  "badges.catalog.localScout.earned": "Saved 3 places in the Local directory",
  "badges.catalog.wellRead.name": "Well-Read",
  "badges.catalog.wellRead.locked": "Save 5 articles or resources",
  "badges.catalog.wellRead.earned": "Saved 5 articles or resources",
  "badges.catalog.firstGathering.name": "First Event",
  "badges.catalog.firstGathering.locked": "Attend your first event",
  "badges.catalog.firstGathering.earned": "Attended a QueerPulse event",
  "badges.catalog.threeCompany.name": "Three's Company",
  "badges.catalog.threeCompany.locked": "Attend 3 events",
  "badges.catalog.threeCompany.earned": "3 events attended",
  "badges.catalog.regularAttendee.name": "Regular",
  "badges.catalog.regularAttendee.locked": "Attend 5 events in one year",
  "badges.catalog.regularAttendee.earned": "5 events in one year",
  "badges.catalog.decade.name": "Anniversary",
  "badges.catalog.decade.locked": "Be a member for 1 year",
  "badges.catalog.decade.earned": "Member for 1 year",
  "badges.catalog.connector.name": "Connector",
  "badges.catalog.connector.locked": "Make 10 connections",
  "badges.catalog.connector.earned": "10 connections made",
  "badges.catalog.vouch.name": "Vouch",
  "badges.catalog.vouch.locked": "Vouch for a new member",
  "badges.catalog.vouch.earned": "Vouched for a new member",
  "badges.catalog.threadStarter.name": "Thread Starter",
  "badges.catalog.threadStarter.locked": "Start a community thread",
  "badges.catalog.threadStarter.earned": "Started a community thread",
  "badges.catalog.networker.name": "Networker",
  "badges.catalog.networker.locked": "Connect with 50 members",
  "badges.catalog.networker.earned": "Connected with 50 members",
  "badges.catalog.contributor.name": "Contributor",
  "badges.catalog.contributor.locked": "Submit a member story",
  "badges.catalog.contributor.earned": "Submitted a member story",
  "badges.catalog.twoHomes.name": "Two Homes",
  "badges.catalog.twoHomes.locked": "Join a second community",
  "badges.catalog.twoHomes.earned": "Joined a second community",
  "badges.catalog.foundingMember.name": "Founding Member",
  "badges.catalog.foundingMember.locked": "Join in the first 500 members",
  "badges.catalog.foundingMember.earned": "Joined in the first 500",
  "badges.catalog.sustainer.name": "Rooted",
  "badges.catalog.sustainer.locked": "Be a member for 6 months",
  "badges.catalog.sustainer.earned": "Member for 6 months",
  "badges.catalog.workReady.name": "Work Ready",
  "badges.catalog.workReady.locked":
    "Fill out your Work Profile (skills and focus areas)",
  "badges.catalog.workReady.earned": "Completed the Work Profile",
  "badges.catalog.eventHost.name": "Event Host",
  "badges.catalog.eventHost.locked": "Host a QueerPulse event",
  "badges.catalog.eventHost.earned": "Hosted a QueerPulse event",
  "badges.catalog.serialHost.name": "Serial Host",
  "badges.catalog.serialHost.locked": "Host 3 approved events",
  "badges.catalog.serialHost.earned": "Hosted 3 approved events",
  "badges.catalog.firstSteps.name": "First Steps",
  "badges.catalog.firstSteps.locked": "Finish your getting started checklist",
  "badges.catalog.firstSteps.earned": "Completed the getting started checklist",
  "badges.catalog.pride2026.name": "Pride 2026",
  "badges.catalog.pride2026.locked": "March with the QueerPulse block",
  "badges.catalog.pride2026.earned": "Marched with the QueerPulse block",
  "badges.catalog.firstTable2026.name": "New Year, First Table",
  "badges.catalog.firstTable2026.locked": "Attend the first event of the year",
  "badges.catalog.firstTable2026.earned":
    "Attended the first event of the year",
  "badges.catalog.winterWarmth2026.name": "Winter Warmth",
  "badges.catalog.winterWarmth2026.locked":
    "Bring someone new to a December event",
  "badges.catalog.winterWarmth2026.earned":
    "Brought someone new to a December event",

  "badges.catalog.pride2026.window": "Open until {date}",
  "badges.catalog.firstTable2026.window": "January only",
  "badges.catalog.winterWarmth2026.window": "Opens {date}",

  // The seven rungs of the XP ladder. The backend served these as English
  // words on `LevelDTO.name` and they rendered on eleven surfaces, the
  // profile hero among them. NOTHING persists a level name (recognition_stats
  // is user_id, xp, updated_at and every rung derives from xp), so the NUMBER
  // is the stable id and the words live here. Resolved through
  // `levelNameKeyFor()` in features/members/levelLadder.data.ts.
  //
  // Level 3 is "Regular" and so is the `regular-attendee` BADGE. They are
  // different things, one a rung and one a thing earned once, and a member can
  // hold the badge while standing on another rung, so the PT keeps them apart
  // deliberately: this is "Sempre Por Cá", the badge is "Presença Habitual".
  "levels.newcomer": "Newcomer",
  "levels.explorer": "Explorer",
  "levels.regular": "Regular",
  "levels.familiar": "Familiar",
  "levels.trusted": "Trusted",
  "levels.anchor": "Anchor",
  "levels.pillar": "Pillar",

  // The perks ladder. BASE_PERKS_BY_LEVEL and PERK_CATALOG used to reach the
  // client as one untyped list of ENGLISH SENTENCES, so a Portuguese member
  // read the whole ladder in English. The wire now carries stable ids with
  // the English kept as a fallback.
  //
  // PERK_CATALOG keys are PERSISTED on recognition_perk_claims.perk_key under
  // a unique constraint, and are also the claim endpoint's path segment, so
  // they must never be renamed. The base.* ids reach no table: a baseline
  // capability is descriptive and can never be claimed. Both kinds land in
  // ONE ladder list, so their ids must not collide.
  "perks.group.available": "Available to claim",
  "perks.group.coming": "Coming at Level {level} · {name}",
  "perks.group.claimed": "Already claimed",
  "perks.ladder.statusDone": "Done",
  "perks.ladder.statusCurrent": "Current",
  "perks.ladder.statusXpAway_one": "{count} XP away",
  "perks.ladder.statusXpAway_other": "{count} XP away",
  "perks.ladder.statusLocked": "Locked",
  "perks.claim.unlocksAt": "Unlocks at Level {level} · {name}",
  "perks.claim.claimedOn": "Claimed {date}",
  "perks.claim.higherAllowanceCta": "Claim the higher allowance",
  "perks.claim.higherAllowanceToast":
    "Claimed. Your monthly invite allowance is higher from now on",
  "perks.category.community": "Community",
  "perks.category.membership": "Membership",
  "perks.catalog.vouchAccess.title": "Vouch access",
  "perks.catalog.vouchAccess.desc":
    "The ability to vouch for other members, a trust signal that helps them stand out. Every active member has it from day one.",
  "perks.catalog.vouchAccess.autoLabel": "Available to every active member",
  "perks.catalog.inviteQuotaLevel4.title": "More invites each month",
  "perks.catalog.inviteQuotaLevel4.desc":
    "Claim it and your monthly invite allowance goes from {base} to {total}. Invites reset on the first of each month.",
  "perks.catalog.inviteQuotaLevel5.title": "The highest invite allowance",
  "perks.catalog.inviteQuotaLevel5.desc":
    "Claim it and your monthly invite allowance goes from {base} to {total}. The community grows because of people like you.",
  "perks.catalog.inviteQuotaAtLimit.desc":
    "Your monthly invite allowance is {total}.",
  "perks.catalog.invitePaused.desc":
    "Your invites are paused right now. You can still claim this, and the bigger allowance starts when our team turns your invites back on.",
  "perks.base.browseDirectory": "Browse the member directory",
  "perks.base.joinGatherings": "Join events and RSVP",
  "perks.base.directMessages": "Message other members directly",
  "perks.base.saveArticles": "Save articles and resources",
  "perks.base.joinCommunities": "Join communities",
  "perks.base.hostGathering": "Host an event",

  "badges.ledger.integrityHeading": "Why this can be trusted",
  "badges.ledger.integrity1Title": "Counted from what you already did.",
  "badges.ledger.integrity1Body":
    "Attendance comes from your own RSVP on an event that has already started. There is nothing extra to file.",
  "badges.ledger.integrity2Title": "Every point has a row.",
  "badges.ledger.integrity2Body":
    "Each increase lands in this list with a date and a description, so the total can be checked against it.",
  // Was "Points are never taken back.", an absolute promise sitting directly
  // above a real negative row that printed the raw code `moderation_removal`.
  // The mechanism is at recognition-awarding.service.ts:226-234 and :321-328:
  // the no-regression floor is lifted only while a moderation takedown stands
  // against the account, and it is reversible. XP buys real invite quota, so
  // a deduction has a material consequence and the member is owed the
  // specifics rather than either an absolute or a vague reassurance. DES-141.
  "badges.ledger.integrity3Title": "Points are only taken back in one case.",
  "badges.ledger.integrity3Body":
    "Your own edits and deletions never lower it: a withdrawn vouch or a post you tidied away leaves your total where it was. While a moderation takedown stands against your account, the content it removed stops counting, and the extra monthly invitations your level buys go with it. Lift the takedown and the next recount restores whatever your activity still supports.",
  "badges.ledger.integrity4Title": "You choose what shows.",
  "badges.ledger.integrity4Body":
    "Any badge you earn can be hidden from your profile, one at a time. A hidden badge stays on this page for you.",
  "badges.ledger.integrity5Title": "No leaderboard.",
  "badges.ledger.integrity5Body":
    "Members are never ranked against each other. Rarity describes the badge itself.",
  "badges.ledger.footnoteCount":
    "{badges} badges · {levels} levels · one ledger you can audit.",
  "badges.ledger.footnoteContact":
    "Something look wrong? Ask the community team.",

  // ── Badges v2: earn moment + case card ───────────────────────────────────
  "badges.earn.kickerBadge": "Badge earned",
  "badges.earn.kickerGiven": "Given to you",
  "badges.earn.body":
    "That's +{xp} XP, and it's yours whether or not you ever show it.",
  "badges.earn.putInCase": "Put it in the case",
  "badges.earn.footnote":
    "Level {level} · {name} · private until you say otherwise",
  "badges.caseCard.title": "Your case",
  "badges.caseCard.subtitle": "QueerPulse · Lisbon",
  "badges.caseCard.emptyDesc": "An empty case. Come back in a month.",
  "badges.caseCard.footStats": "{count} badges · {xp} XP",
  "badges.caseCard.close": "Close",

  // ── Perks page chrome (PerksPage, PerksSections) ────────────────────────────
  "perks.page.backToBadges": "Badges & level",
  "perks.page.title": "Your <em>bonuses</em>",
  "perks.page.availableToRedeem_one": "{count} perk available to redeem",
  "perks.page.availableToRedeem_other": "{count} perks available to redeem",
  "perks.page.loading": "Loading your perks…",
  "perks.page.errorTitle": "We couldn't load your perks",
  "perks.page.errorDescription":
    "Something went wrong reaching your recognition. Please try again in a moment.",
  "perks.page.emptyTitle": "No perks yet",
  "perks.page.emptyDescription":
    "Level up and your member benefits will show up here to redeem.",
  "perks.sidebar.yourLevelTitle": "Your level",
  "perks.sidebar.xpSummary":
    "{xp} / {xpMax} XP · {xpToNext} to Level {nextLevel}",
  "perks.sidebar.nextUnlockNote":
    "Your next rung is <strong>Level {nextLevel} · {nextName}</strong>. What it opens is listed on the ladder.",
  "perks.sidebar.seeAllBadgesCta": "See all badges & levels",
  "perks.sidebar.explainedTitle": "Perks explained",
  "perks.sidebar.suggestTitle": "Suggest a perk",
  "perks.sidebar.suggestPlaceholder": "Share an idea…",
  "perks.sidebar.sendSuggestionCta": "Send suggestion",
  "perks.sidebar.suggestUnavailableNote":
    "Perk suggestions aren't open yet. Check back here later.",
  "perks.claim.alreadyActive": "Already active",
  "perks.claim.active": "Active",
  "perks.claim.claimed": "Claimed",
  "perks.claim.claiming": "Claiming…",
  "perks.claim.errorToast":
    "We couldn't claim that perk. Please try again in a moment.",
  "perks.claim.error.levelNotReached":
    "You haven't reached the level this perk unlocks at yet. Keep going and it will open up for you.",

  // ── Your network (ProfileNetworkStats chips + NetworkListModal) — owner-only ─
  "network.title": "Your network",
  "network.group.connected": "Connected",
  "network.group.vouchedGiven": "You vouched for",
  "network.group.vouchedReceived": "Vouched for you",
  "network.row.connected": "connected {time}",
  "network.row.connectedNoTime": "connected",
  "network.row.vouchedGiven": "you vouched {time}",
  "network.row.vouchedGivenNoTime": "you vouched",
  "network.row.vouchedReceived": "vouched for you {time}",
  "network.row.vouchedReceivedNoTime": "vouched for you",
  "network.viewAllAria": "View all {count} in {group}",
  "network.modalSub_one": "{count} person",
  "network.modalSub_other": "{count} people",
  "network.searchPlaceholder": "Search by name",
  "network.searchAria": "Search this list by name",
  "network.noMatches": "No one here matches “{query}”.",

  // ── "Who sees what" sheet (WhoSeesWhatSheet + Presets/FieldToggles/Identities/HiddenFrom/Reports/NameChange) ──
  "profile.whoSeesWhat.title": "Who sees what",

  "profile.whoSeesWhat.presets.heading": "Quick presets",
  "profile.whoSeesWhat.presets.sub":
    "One tap sets your photo, neighbourhood, vouchers and what you're looking for together.",
  "profile.whoSeesWhat.presets.findable.label": "Findable",
  "profile.whoSeesWhat.presets.findable.desc":
    "Photo, neighbourhood, vouchers and what you're looking for are all visible.",
  "profile.whoSeesWhat.presets.careful.label": "Careful",
  "profile.whoSeesWhat.presets.careful.desc":
    "Photo and neighbourhood stay private. Vouchers and what you're looking for are visible.",
  "profile.whoSeesWhat.presets.closed.label": "Closed",
  "profile.whoSeesWhat.presets.closed.desc":
    "Photo, neighbourhood, vouchers and what you're looking for all stay private.",

  "profile.whoSeesWhat.activity.heading": "How recently you were here",
  "profile.whoSeesWhat.activity.sub":
    "Other members can see roughly how recently you were around. We keep the month and nothing finer: no dates, no times, no dot saying you are online right now.",
  "profile.whoSeesWhat.activity.hideLabel": "Hide this from other members",
  "profile.whoSeesWhat.activity.hideDesc":
    "Turns the line off for everyone else and takes you out of the Recently active sort. You will still see it here.",
  "profile.whoSeesWhat.activity.current": "Right now you read as: {band}.",
  "profile.whoSeesWhat.activity.none":
    "Nothing recorded yet, so your profile shows no line at all.",
  "profile.whoSeesWhat.activity.error": "That did not save. Try again.",
  "profile.whoSeesWhat.activity.demo":
    "This is the demo. Sign in to change the setting for real.",
  "profile.whoSeesWhat.fields.heading": "Visibility switches",
  "profile.whoSeesWhat.fields.sub": "Each of these takes effect right away.",
  "profile.whoSeesWhat.fields.photo.label": "Photo",
  "profile.whoSeesWhat.fields.photo.desc":
    "Show your photo on your profile, your directory card and your membership cards.",
  "profile.whoSeesWhat.fields.hood.label": "Neighbourhood",
  "profile.whoSeesWhat.fields.hood.desc":
    "Show which Lisbon neighbourhood you're in.",
  "profile.whoSeesWhat.fields.vouchers.label": "Vouchers",
  "profile.whoSeesWhat.fields.vouchers.desc": "Show who has vouched for you.",
  "profile.whoSeesWhat.fields.intent.label": "What you're looking for",
  "profile.whoSeesWhat.fields.intent.desc":
    "Show what you're open to on your profile.",
  "profile.whoSeesWhat.fields.ambassador.label": "Ambassador tag",
  "profile.whoSeesWhat.fields.ambassador.desc":
    "Show your Ambassador tag beside your name, in the Ambassadors filter and to the people you invite. Your perks stay either way.",

  "profile.whoSeesWhat.identities.heading": "Identities",
  "profile.whoSeesWhat.identities.sub":
    "Choose which of your identities show up in search and the directory.",
  "profile.whoSeesWhat.identities.empty":
    "You haven't added any identities yet.",
  "profile.whoSeesWhat.identities.emptyLink": "Add identities",

  "profile.whoSeesWhat.hiddenFrom.heading": "Hidden from",
  "profile.whoSeesWhat.hiddenFrom.sub":
    "Your profile stays invisible to anyone on this list, even if you're connected.",
  "profile.whoSeesWhat.hiddenFrom.demoNote":
    "This is a demo account, so hiding your profile from someone isn't simulated here.",
  "profile.whoSeesWhat.hiddenFrom.empty":
    "You haven't hidden your profile from anyone.",
  "profile.whoSeesWhat.hiddenFrom.addButton": "Hide from someone",
  "profile.whoSeesWhat.hiddenFrom.remove": "Remove",
  "profile.whoSeesWhat.hiddenFrom.removeAria": "Remove {name}",
  "profile.whoSeesWhat.hiddenFrom.pickerTitle": "Hide your profile from",
  "profile.whoSeesWhat.hiddenFrom.pickerSearchPlaceholder": "Search by name",
  "profile.whoSeesWhat.hiddenFrom.pickerNoResults":
    "Nobody by that name. Try a different spelling.",
  "profile.whoSeesWhat.hiddenFrom.pickerLoadMore": "Show more people",
  "profile.whoSeesWhat.hiddenFrom.pickerLoadingMore": "Loading…",
  "profile.whoSeesWhat.hiddenFrom.toast.hidden":
    "Hidden. They won't see your profile.",
  "profile.whoSeesWhat.hiddenFrom.toast.unhidden":
    "Unhidden. They can see your profile again.",
  "profile.whoSeesWhat.hiddenFrom.toast.error":
    "Something went wrong. Please try again.",
  "profile.whoSeesWhat.hiddenFrom.error.self":
    "You can't hide your profile from yourself. Pick another member.",
  "profile.whoSeesWhat.hiddenFrom.error.notFound":
    "We couldn't find that member, so nothing changed. They may have left or changed their profile address.",
  "profile.whoSeesWhat.hiddenFrom.error.notHidden":
    "Your profile isn't hidden from that member any more. Refresh to see your current list.",

  "profile.whoSeesWhat.reports.heading": "Reports you've filed",
  "profile.whoSeesWhat.reports.sub":
    "A record of what you've reported and where it stands.",
  "profile.whoSeesWhat.reports.empty": "You haven't filed any reports.",
  "profile.whoSeesWhat.reports.error": "We couldn't load your reports.",
  "profile.whoSeesWhat.reports.viewAll": "See all your reports",

  "profile.whoSeesWhat.nameChange.heading": "Your username",
  "profile.whoSeesWhat.nameChange.sub":
    "Your username is @{handle}. Change it any time.",
  "profile.whoSeesWhat.nameChange.button": "Change your username",

  "profile.whoSeesWhat.toast.saved": "Saved.",
  "profile.whoSeesWhat.toast.error": "Couldn't save that. Please try again.",

  // ── "Your data" sheet (AccountDataSheet + Export/StepAway/Dsar) ──────────────
  "profile.accountData.title": "Your data",

  "profile.accountData.export.title": "Download your data",
  "profile.accountData.export.intro":
    "Request a copy of everything QueerPulse holds on you. We'll build it in the background, and it can take a few minutes.",
  "profile.accountData.export.cta": "Request export",
  "profile.accountData.export.requesting": "Requesting…",
  "profile.accountData.export.status.queued": "Queued",
  "profile.accountData.export.status.processing": "Building",
  "profile.accountData.export.status.ready": "Ready",
  "profile.accountData.export.status.failed": "Failed",
  "profile.accountData.export.status.expired": "Expired",
  "profile.accountData.export.statusNote":
    "We're putting your archive together. This page updates on its own, so there's no need to refresh.",
  "profile.accountData.export.downloadCta": "Download archive",
  "profile.accountData.export.expiresNote": "This link expires {date}.",
  "profile.accountData.export.retryCta": "Try again",
  "profile.accountData.export.toast.startError":
    "We couldn't start your export. Please try again.",

  "profile.accountData.stepAway.title": "Step away",
  "profile.accountData.stepAway.hide.title": "Hide me",
  "profile.accountData.stepAway.hide.body":
    "Your profile becomes invisible and you stop receiving notifications. It's fully reversible: sign back in any time to reactivate. While hidden, other members see you listed as a deactivated member.",
  "profile.accountData.stepAway.hide.cta": "Hide me",
  "profile.accountData.stepAway.hide.confirm.title": "Hide your profile?",
  "profile.accountData.stepAway.hide.confirm.body":
    "You'll be signed out and your profile hidden right away. Sign back in whenever you're ready. Nothing is deleted.",
  "profile.accountData.stepAway.hide.confirm.cta": "Yes, hide me",
  "profile.accountData.stepAway.erase.title": "Erase me",
  "profile.accountData.stepAway.erase.body":
    "Permanently delete your account. There's a 30-day grace period to change your mind before erasure is irreversible.",
  "profile.accountData.stepAway.erase.cta": "Erase me",
  "profile.accountData.stepAway.erase.disabledHint":
    "Erase me becomes available as soon as we've checked what your account hands on.",
  "profile.accountData.stepAway.erase.confirm.title":
    "Request account erasure?",
  "profile.accountData.stepAway.erase.confirm.body":
    "This starts a 30-day grace period. Your profile at {profile} disappears right away, you'll be signed out now, and everything is permanently erased at the end of the 30 days unless you cancel first.",
  "profile.accountData.stepAway.erase.confirm.cta": "Request erasure",
  "profile.accountData.stepAway.erase.confirm.reasonLabel":
    "Tell us why, if you'd like (optional)",
  "profile.accountData.stepAway.erase.confirm.reasonPlaceholder":
    "Optional, and it helps us do better",
  "profile.accountData.stepAway.dependency.deleteCta": "Delete listing",
  "profile.accountData.stepAway.dependency.checkFailed":
    "We couldn't check whether any of your communities or listings still depend on you. You can still ask for erasure, and we'll sort out anything you own when your account is erased.",
  "profile.accountData.stepAway.dependency.informationalIntro":
    "While your account isn't active, you can't hand these over or close them yourself, and you can still ask for erasure. When your account is erased, each community you own passes to its longest-standing co-owner, or to its longest-standing mod if it has none. A space with neither passes to the owner of its parent community, and a community nobody can take on is flagged for our team to review. Your listings stay live without an owner, and whoever runs the place can claim them.",
  "profile.accountData.stepAway.pending.banner":
    "<strong>Your account is scheduled for deletion.</strong> Everything is hidden now and will be permanently erased on <strong>{date}</strong>. Changed your mind? You can still cancel.",
  "profile.accountData.stepAway.pending.cancelling": "Cancelling…",
  "profile.accountData.stepAway.pending.cancelCta": "Cancel deletion",
  "profile.accountData.stepAway.pending.cancelledToast":
    "Deletion cancelled. Welcome back.",
  "profile.accountData.stepAway.pending.cancelErrorToast":
    "We couldn't cancel that. Please try again.",
  "profile.accountData.stepAway.toast.actionError":
    "Something went wrong. Please try again.",

  "profile.accountData.dsar.article.access": "Access (Art. 15)",
  "profile.accountData.dsar.article.rectification": "Rectification (Art. 16)",
  "profile.accountData.dsar.article.erasure": "Erasure (Art. 17)",
  "profile.accountData.dsar.article.objection": "Objection (Art. 21)",
  "profile.accountData.dsar.title": "Request something else",
  "profile.accountData.dsar.intro":
    "Access, correct, or object to how we use your data: anything beyond what Download and Erase already cover.",
  "profile.accountData.dsar.articleGroupLabel": "Which right?",
  "profile.accountData.dsar.detailsLabel": "What do you need?",
  "profile.accountData.dsar.detailsPlaceholder":
    "Describe what you'd like us to do",
  "profile.accountData.dsar.submitting": "Sending…",
  "profile.accountData.dsar.submitCta": "Send request",
  "profile.accountData.dsar.pastTitle": "Past requests",
  "profile.accountData.dsar.pastHint":
    "We answer every request with a QueerPulse notification, and the status here updates when we do.",
  "profile.accountData.dsar.pastLoading": "Loading your requests…",
  "profile.accountData.dsar.pastError": "We couldn't load your past requests.",
  "profile.accountData.dsar.pastEmpty": "You haven't filed a request yet.",
  "profile.accountData.dsar.pastRowDueBy": "Reply by {date}",
  "profile.accountData.dsar.toast.submitted":
    "Request received, reference {ref}. We'll answer with a QueerPulse notification by {date}.",
  "profile.accountData.dsar.toast.submitError":
    "We couldn't send that request. Please try again.",

  // --- Saved lists (SOC-12) -------------------------------------------------
  // Collections became saved lists so a list can be handed to somebody. The
  // copy below is deliberate about one thing above all: who can open a share
  // link, and the member reads that sentence before a link exists.
  "savedLists.header.eyebrow": "Your saves",
  "savedLists.header.title": "Lists worth <em>passing on</em>",
  "savedLists.header.lead":
    "Everything you save lands in one list. Make others for the reasons you saved things: a first date, somewhere open late, the clinics you would send a friend to.",
  "savedLists.header.newCta": "New list",

  "savedLists.empty.title": "Nothing saved yet",
  "savedLists.empty.description":
    "Save an article, a place or an event and it will show up here. You can group your saves into lists whenever you want to.",

  "savedLists.newCard.title": "New list",
  "savedLists.newCard.subtitle": "Group saves by the reason you kept them",

  "savedLists.card.meta_one": "1 thing · updated {time}",
  "savedLists.card.meta_other": "{count} things · updated {time}",

  "savedLists.state.private": "Private",
  "savedLists.state.shared": "Link on",

  "savedLists.recent.heading": "Recently saved",
  "savedLists.recent.count_one": "1 save",
  "savedLists.recent.count_other": "{count} saves",
  "savedLists.recent.fileCta": "Add to a list",

  "savedLists.new.eyebrow": "New list",
  "savedLists.new.title": "Name your list",
  "savedLists.new.nameLabel": "List name",
  "savedLists.new.namePlaceholder": "Trans-friendly healthcare",
  "savedLists.new.privateNote":
    "New lists are private. You can create a share link later, from inside the list.",
  "savedLists.new.cancel": "Cancel",
  "savedLists.new.submit": "Create list",

  "savedLists.file.eyebrow": "Add to a list",
  "savedLists.file.title": "Which list?",
  "savedLists.file.cancel": "Cancel",
  "savedLists.file.filing": "Adding…",
  "savedLists.file.empty":
    "You have no lists yet. Create one and this save can go straight into it.",
  "savedLists.file.success.title": "Added",
  "savedLists.file.success.body":
    "It is in {name} now, and still in your saves.",
  "savedLists.file.success.done": "Done",

  "savedLists.detail.rename": "Rename",
  "savedLists.detail.renameLabel": "List name",
  "savedLists.detail.renameSave": "Save",
  "savedLists.detail.renameCancel": "Cancel",
  "savedLists.detail.removeItem": "Take {title} out of this list",
  "savedLists.detail.delete": "Delete list",
  "savedLists.detail.close": "Close",
  "savedLists.detail.empty": "Nothing in this list yet.",
  "savedLists.detail.defaultNote":
    "This list holds everything you have saved. To take something out of it, unsave it.",
  "savedLists.detail.deleteConfirm.title": "Delete {name}?",
  "savedLists.detail.deleteConfirm.body":
    "The list goes. Everything in it stays saved, and stays in any other list you filed it under. Any share link for this list stops working.",
  "savedLists.detail.deleteConfirm.cta": "Delete list",

  "savedLists.share.private.heading": "This list is private",
  "savedLists.share.private.body":
    "Only you can see it. If you want to hand it to someone, you can create a link.",
  "savedLists.share.private.warning":
    "Anyone who has the link and a QueerPulse account can open this list. Only send it to people you trust with it.",
  "savedLists.share.private.cta": "Create a share link",
  "savedLists.share.points.accountRequired":
    "They need a QueerPulse account and have to be signed in to open it.",
  "savedLists.share.points.anonymous":
    "They see the list name and what is in it. They do not see your name, your profile or your photo.",
  "savedLists.share.points.revocable":
    "You can turn the link off at any time. Every copy of it stops working straight away.",

  "savedLists.share.live.heading": "Members with this link can open it",
  "savedLists.share.live.body":
    "The link only works for signed-in members. It shows the list name and what is in it, and nothing about you.",
  "savedLists.share.live.fieldLabel": "Share link for this list",
  "savedLists.share.live.copy": "Copy",
  "savedLists.share.live.copied": "Copied",
  "savedLists.share.live.copiedToast": "Link copied",
  "savedLists.share.live.copyErrorToast": "Could not copy the link",
  "savedLists.share.live.revoke": "Turn the link off",
  "savedLists.share.live.since": "On since {time}",

  "savedLists.shared.metaTitle": "A shared list",
  "savedLists.shared.loading": "Opening the list…",
  "savedLists.shared.eyebrow": "Shared with you",
  "savedLists.shared.count_one": "1 thing",
  "savedLists.shared.count_other": "{count} things",
  "savedLists.shared.note":
    "Someone made this list on QueerPulse and sent you the link. They can turn it off whenever they want to, and this page will stop working when they do.",
  // Shown when every single thing on a shared list has become unopenable. The
  // list still renders in full: the sender meant to hand it over, and a reader
  // deserves to know the page worked rather than guess that it broke.
  "savedLists.shared.allUnavailable":
    "None of these can be opened any more. Whoever sent you the list may have a newer one.",
  "savedLists.shared.gone.title": "This list is not available",
  "savedLists.shared.gone.body":
    "The link may have been turned off, or it may never have been a real one. Ask whoever sent it to you for a new link.",

  "savedLists.toast.created": "List created",
  "savedLists.toast.createError": "Could not create the list",
  "savedLists.toast.renamed": "List renamed",
  "savedLists.toast.renameError": "Could not rename the list",
  "savedLists.toast.deleted": "List deleted",
  "savedLists.toast.deleteError": "Could not delete the list",
  "savedLists.toast.shared": "Share link created",
  "savedLists.toast.shareError": "Could not create the link",
  "savedLists.toast.revoked": "Link turned off",
  "savedLists.toast.revokeError": "Could not turn the link off",
  "savedLists.toast.fileError": "Could not add it to that list",
  "savedLists.toast.unfiled": "Taken out of the list",
  "savedLists.toast.unfileError": "Could not take it out of the list",
  "savedLists.error.nameInvalid":
    "A list name needs 1 to 60 characters. Give it a name that fits and try again.",
  "savedLists.error.nameTaken":
    "You already have a list with that name. Pick a different one.",
  "savedLists.error.listLimit":
    "You've reached the limit of 30 lists. Delete one you no longer need, then create the new one.",
  "savedLists.error.listGone":
    "That list no longer exists. Refresh your saved lists to see what's there now.",
  "savedLists.error.defaultNotDeletable":
    "Your main list holds everything you've saved, so it can't be deleted.",
  "savedLists.error.unfileDefault":
    "To take something out of your main list, unsave it instead.",
  "drafts.error.idExists":
    "A draft with this id already exists, so we kept the one you have. Refresh to see it.",
  "drafts.error.gone":
    "That draft was already deleted somewhere else. Refresh to see your current drafts.",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // PRD-34c — PRD-34c - /search category tabs. The tab strip now asks the backend (GET /search/types) which result types are actually live, so a closed surface no longer gets a tab that can only show the empty state. These two keys cover the case where that lookup itself fails: the strip falls back to the categories that need no feature flag (All, Pages) and this compact panel says why, with a retry. Search itself still works, so the copy must not read as a search failure. Rendered through the shared LoadErrorState in SearchPage.tsx.
  "search.tabsError.title": "We couldn't load <em>the categories</em>",
  "search.tabsError.body":
    "Search still works and the results below are complete. We just could not check which categories are open, so the filters above are short. Try again in a moment.",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // PRD-34c — PRD-34c - /search category tabs. The tab strip now asks the backend (GET /search/types) which result types are actually live, so a closed surface no longer gets a tab that can only show the empty state. These two keys cover the case where that lookup itself fails: the strip falls back to the categories that need no feature flag (All, Pages) and this compact panel says why, with a retry. Search itself still works, so the copy must not read as a search failure. Rendered through the shared LoadErrorState in SearchPage.tsx.

  // Messaging inbox and entry points (scan section 5, 2026-09-15)
  "profile.hello.sendErrorToast":
    "Couldn't send your message. Check your connection and try again.",
  "profile.hello.openThreadCta": "Open the conversation",
  "profile.hello.sending": "Sending…",
  // ── Studio v2 (2026-10-13): the profile's Studio playlists block ──────────
  "studioPlaylists.title": "{firstName}'s playlists",
  "studioPlaylists.titleSelf": "Your playlists",
  "studioPlaylists.listLabel": "Playlists in Studio",
  "studioPlaylists.trackCount_one": "{count} track",
  "studioPlaylists.trackCount_other": "{count} tracks",
  "studioPlaylists.libraryCta": "Open your Studio library",
  "profile.accountData.stepAway.dependency.listingsStayLive":
    "Your listings stay live without an owner when your account is erased, and whoever runs the place can claim them. You can delete one first if you want it gone.",
  "profile.hero.recognitionLimited":
    "Their level and badges are part of the full profile",
  "profile.limited.private.incomingBody":
    "This is what everyone sees. {name} asked to connect with you, so you can answer their request below.",
  "profile.accountData.stepAway.dependency.communitiesPassOn":
    "Erasing your account doesn't wait on these. When your account is erased, each community you own passes to its longest-standing co-owner, or to its longest-standing mod if it has none. A space with neither passes to the owner of its parent community, and a community nobody can take on is flagged for our team to review. To choose who takes one on, offer them ownership first.",
  // Cinema follow-ups: film search results
  "search.type.film": "Films",
};
