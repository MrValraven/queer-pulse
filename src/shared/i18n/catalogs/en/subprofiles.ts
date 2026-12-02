import type { Catalog } from "../../types";

/**
 * Subprofiles — the persona directory, the main-profile "Also as…" block, and
 * the nav/command entries. Headlines that carry a coral `<em>` stay as JSX
 * literals in their components; the plain supporting copy lives here.
 */
export const subprofiles: Catalog = {
  // Directory hero (SubprofileCreditsHero, SubprofileCreditsHeroSearch,
  // SubprofileCreditsQuickChips)
  "directory.hero.eyebrow": "The people directory",
  "directory.hero.title":
    "Find the people you will want to <em>work with again</em>",
  "directory.hero.lead":
    "Every persona belongs to a member of our community. Look through the work, follow what moves you and reach out when you want to make something together.",
  "directory.hero.searchLabel": "Search personas",
  "directory.hero.searchPlaceholder": "A DJ, a therapist, Rust…",
  "directory.hero.searchSubmit": "Find people",
  "directory.hero.quickFiltersLabel": "Quick filters",
  "directory.hero.quick.therapists": "Therapists",
  "directory.hero.quick.djs": "DJs for your event",
  "directory.searchChip": "Search: {term}",

  // Directory wall of personas
  "directory.wall.label": "Some of the people in the directory",

  // Directory (SubprofileDirectoryPage)
  "directory.loading": "Loading personas…",
  "directory.empty.title": "No personas here yet",
  "directory.empty.description":
    "Nothing matches this just now. Try another profession, or clear your search and see everyone.",
  "directory.empty.clear": "Clear filters",
  "directory.error.title": "We couldn't load the directory",
  "directory.error.description":
    "Something went wrong reaching the server. This isn't an empty directory. Try again in a moment.",
  "directory.error.retry": "Try again",
  "directory.openToCollabsChip": "Open to collabs",

  // Directory "Made together" strip: recent work where personas credited each
  // other.
  "directory.madeTogether.title": "Made together",
  "directory.madeTogether.lead":
    "Recent work where personas credited each other. Good collaborators tend to know other good collaborators.",
  "directory.madeTogether.pair": "{author} with {partner}",
  "directory.madeTogether.metaTwo": "{first}, {second} · {month}",
  "directory.madeTogether.metaOne": "{kind} · {month}",
  "directory.madeTogether.previous": "Show previous collaborations",
  "directory.madeTogether.next": "Show next collaborations",
  "directory.madeTogether.loading": "Loading recent collaborations…",

  // Directory browse section heading and sort control
  "directory.sectionTitle": "Browse personas",
  "directory.sort.label": "Sort",
  "directory.sort.recent": "Recently updated",
  "directory.sort.followed": "Most followed",
  "directory.sort.name": "Name, A to Z",

  // Refine drawer (SubprofileDirectoryToolbar / SubprofileDirectoryRefinePanel).
  // The Profession band is headed by work field, and those headings reuse the
  // onboarding's own `members:directory.discipline.*` keys. Kinds with no
  // single field close the band under professionOtherGroup.
  "directory.refine.professionLabel": "Profession",
  "directory.refine.professionOtherGroup": "Something else",
  "directory.refine.availabilityLabel": "Availability",
  "directory.refine.availabilityAny": "Any availability",
  "directory.refine.tagsLabel": "Tags",
  "directory.refine.tableLabel": "At the table",
  "directory.refine.tableFormatLabel": "Format",
  "directory.refine.tableVibeLabel": "Vibe",
  // Whole accessible name for a counted chip: the badge itself is aria-hidden,
  // so "Poet 4" would be heard as a quantity of Poets.
  "directory.refine.optionWithCount_one": "{label}, {count} persona",
  "directory.refine.optionWithCount_other": "{label}, {count} personas",
  // Rides the active-filter chip row, so it only appears once something is
  // narrowing the grid.
  "directory.resultCount_one": "{count} persona",
  "directory.resultCount_other": "{count} personas",
  "directory.filtersSheetLabel": "Filter personas",
  "directory.showResultsCta_one": "Show {count} persona",
  "directory.showResultsCta_other": "Show {count} personas",
  // CLDR has no "zero" plural category for en/pt, so `_zero` would never
  // resolve; the hero picks this key itself when nothing matches.
  "directory.showResultsCtaNone": "No personas match yet, see your options",
  "directory.showMore": "Show more",
  "directory.shownOfTotal": "{shown} of {total}",
  "directory.showMoreLoading": "Loading…",
  "directory.showMoreError": "We couldn't load more personas.",
  // Shown only when a browser-side facet is active AND further pages exist.
  // The endpoint has no `tags` param and its `kind` takes one value, so those
  // three chips cut the pages already fetched rather than the whole
  // directory, and a partial count must never read as a total one. Retire
  // this the moment the endpoint grows tags, repeated kind and facets.

  // The "personas you follow" tab on the persona hub (PRD-208). Following used
  // to give the follower nothing: the only consumer of a follow was one
  // notification to the persona OWNER, so the follower got a "Following" pill
  // and never heard from that persona again. This is the list half.
  "directory.tabs.ariaLabel": "Personas",
  "directory.tabs.browse": "Everyone",
  "directory.tabs.following": "You follow",
  "following.loading": "Loading the personas you follow",
  "following.error.title": "We couldn't load the personas you follow",
  "following.error.description":
    "Something went wrong on our side. Try again in a moment.",
  "following.empty.title": "You're not following anyone yet",
  "following.empty.description":
    "Follow a persona and its new work turns up here, and in your notifications.",
  "following.empty.cta": "Browse personas",
  "following.countLine_one": "Following {count} persona",
  "following.countLine_other": "Following {count} personas",
  // The note on each card, "Following since Mar 2026"; `since` is its
  // shorter wording on a compact phone card.
  "following.cardSince": "Following since {date}",
  "following.since": "Since {date}",

  // Forwarded-from-an-old-handle note on `/p/:handle` (PRD-204). Its own keys
  // rather than the `members:profile.moved.*` set, for two reasons: that
  // component names its destination from `useParams().slug` and this route has
  // no `slug`, and the member copy says "username", which a persona handle is
  // not. Both handles here belong to the SAME persona and neither is a member
  // username, so the note never links a persona to a person. The NESTED route
  // `/members/:slug/:subslug` forwards on an OWNER rename, which really is a
  // username change, and reuses the members keys unchanged.
  "page.moved.body":
    "You followed a link to @{oldHandle}. That handle has changed, and this is where it now leads: @{handle}.",
  "page.moved.announcement": "Forwarded from @{oldHandle} to @{handle}.",
  "page.moved.ariaLabel": "Forwarded from an old handle",
  "page.moved.dismiss": "Dismiss this note",
  "page.rehomed.body":
    "You followed an old link to this persona. It has a new address, so we brought you here.",
  "page.rehomed.announcement": "Forwarded to this persona's new address.",
  "page.rehomed.ariaLabel": "Forwarded to a new persona address",
  "page.rehomed.dismiss": "Dismiss this note",

  // Directory closing section
  "directory.closing.title": "Your work belongs on this wall <em>too</em>",
  "directory.closing.lead":
    "Every persona here was made by a member of our community. Set up a page for your craft and credit the people you make things with.",
  "directory.closing.cta": "Make your persona",

  // Directory card (credit lines, view link, follow errors)
  "directory.card.creditLine_one": "Credited with {count} person",
  "directory.card.creditLine_other": "Credited with {count} people",
  "directory.card.creditShort_one": "{count} credit",
  "directory.card.creditShort_other": "{count} credits",
  "directory.card.viewPersona": "View persona",
  "directory.card.viewPersonaNamed": "View persona {name}",
  "directory.card.byOwner": "by {name}",
  "directory.card.followError.notFollowable":
    "This persona is no longer taking follows.",
  "directory.card.followError.ownPersona":
    "You run this persona, so you cannot follow it.",

  // Directory card affordances (SubprofileCard)
  "card.openToCollabs": "Open to collabs",
  "card.linkCount_one": "{count} link",
  "card.linkCount_other": "{count} links",
  "card.followerCount_one": "{count} follower",
  "card.followerCount_other": "{count} followers",
  "card.openPersona": "Open this persona",

  // Main-profile "Also as…" block (ProfileSubprofilesSection)
  "alsoAs.title": "Also working as",
  "alsoAs.subtitlePublic": "Professional personas linked to this profile.",
  "alsoAs.subtitleSelf": "The professional personas you've linked here.",
  "alsoAs.subtitleEmpty": "Another persona for your work can live here.",
  "alsoAs.viewPersona": "Visit",
  "alsoAs.previewLabel": "Persona preview",
  "alsoAs.featuredEyebrow": "Featured",
  "alsoAs.addAnother": "Add another persona",
  "alsoAs.manage": "Manage your personas",
  "alsoAs.edit": "Edit",
  "alsoAs.empty.title": "Show more of what you <em>make</em>",
  "alsoAs.empty.description":
    "Your music, your code, your writing, linked here or standing on its own.",
  "alsoAs.empty.cta": "Create a persona",

  // Stronger self+empty prompt (SidesPrompt, in ProfileSubprofilesSection —
  // personas discovery Phase 5, Moment 1). Shown before this nudge is
  // dismissed or the shared cap is hit; falls back to the plain `alsoAs.empty.*`
  // copy above once it is.
  "alsoAs.sidesPrompt.eyebrow": "A quiet suggestion",
  "alsoAs.sidesPrompt.heading": "You do more than <em>one thing</em>.",
  "alsoAs.sidesPrompt.description":
    "A persona gives that other craft its own page, linked here, or standing entirely on its own.",
  "alsoAs.sidesPrompt.cta": "Create a persona",
  "alsoAs.sidesPrompt.notNow": "Not now",

  // Nav + command palette

  // Kind display labels — `kind` is a PERSISTED field (stored on the
  // subprofile), so these are label-key indirection: the canonical English id
  // (developer/writer/…) never changes, only the rendered label does.
  "kind.developer": "Developer",
  "kind.writer": "Writer",
  "kind.musician": "Musician",
  "kind.visual_artist": "Visual artist",
  "kind.filmmaker": "Filmmaker",
  "kind.designer": "Designer",
  "kind.maker": "Maker",
  "kind.drag": "Drag performer",
  "kind.dj": "DJ",
  "kind.dancer": "Dancer",
  "kind.performer": "Performer",
  "kind.photographer": "Photographer",
  "kind.videomaker": "Videomaker",
  "kind.video_creator": "Video creator / YouTuber",
  "kind.short_form_creator": "Short-form creator",
  "kind.chef": "Chef",
  "kind.mixologist": "Mixologist",
  "kind.therapist": "Therapist",
  "kind.astrologer": "Astrologer",
  "kind.generic": "Other",
  // Expanded kind labels (personas expansion — 75 new crafts)
  "kind.comedian": "Comedian",
  "kind.vocalist": "Vocalist",
  "kind.burlesque": "Burlesque performer",
  "kind.circus": "Circus & aerial",
  "kind.spoken_word": "Spoken word artist",
  "kind.host": "Host & emcee",
  "kind.voguer": "Ballroom & vogue",
  "kind.illustrator": "Illustrator",
  "kind.tattoo_artist": "Tattoo artist",
  "kind.animator": "Animator",
  "kind.comic_artist": "Comic artist",
  "kind.game_designer": "Game designer",
  "kind.artist_3d": "3D artist",
  "kind.printmaker": "Printmaker",
  "kind.architect": "Architect",
  "kind.journalist": "Journalist",
  "kind.poet": "Poet",
  "kind.editor": "Editor",
  "kind.screenwriter": "Screenwriter",
  "kind.translator": "Translator",
  "kind.zinester": "Zinester",
  "kind.academic": "Academic",
  "kind.ceramicist": "Ceramicist",
  "kind.jeweler": "Jeweller",
  "kind.textile_artist": "Textile artist",
  "kind.woodworker": "Woodworker",
  "kind.florist": "Florist",
  "kind.data_scientist": "Data scientist",
  "kind.coach": "Coach",
  "kind.bodyworker": "Bodyworker & massage",
  "kind.yoga_teacher": "Yoga & movement teacher",
  "kind.nutritionist": "Nutritionist",
  "kind.doula": "Doula & birth worker",
  "kind.personal_trainer": "Personal trainer",
  "kind.sex_educator": "Sexual health educator",
  "kind.peer_support": "Peer support & social work",
  "kind.baker": "Baker & pastry chef",
  "kind.barista": "Barista",
  "kind.brewer": "Brewer & distiller",
  "kind.sommelier": "Sommelier",
  "kind.caterer": "Caterer & supper club",
  "kind.hair_stylist": "Hair stylist",
  "kind.barber": "Barber",
  "kind.makeup_artist": "Makeup artist",
  "kind.nail_artist": "Nail artist",
  "kind.esthetician": "Esthetician",
  "kind.piercer": "Piercer",
  "kind.fashion_designer": "Fashion designer",
  "kind.stylist": "Stylist",
  "kind.model": "Model",
  "kind.costume_designer": "Costume designer",
  "kind.curator": "Curator",
  "kind.gallerist": "Gallerist",
  "kind.art_dealer": "Art dealer",
  "kind.archivist": "Archivist",
  "kind.conservator": "Conservator",
  "kind.registrar": "Registrar",
  "kind.exhibition_designer": "Exhibition designer",
  "kind.art_critic": "Art critic",
  "kind.docent": "Docent & gallery guide",
  "kind.preparator": "Preparator & art handler",
  "kind.historian": "Historian",
  "kind.art_historian": "Art historian",
  "kind.oral_historian": "Oral historian",
  "kind.genealogist": "Genealogist",
  "kind.heritage": "Heritage & preservation",
  "kind.archival_researcher": "Archival researcher",
  "kind.memory_keeper": "Cultural memory keeper",
  "kind.organizer": "Organiser",
  "kind.activist": "Activist",
  "kind.event_producer": "Event producer",
  "kind.promoter": "Promoter",
  "kind.teacher": "Teacher",
  "kind.facilitator": "Workshop facilitator",
  "kind.tutor": "Tutor",
  "kind.lecturer": "Lecturer",
  "kind.pole_dancer": "Pole dancer",
  "kind.game_master": "Game master (DM/GM)",
  "kind.ttrpg_designer": "TTRPG writer",
  "kind.board_game_reviewer": "Board game reviewer",
  "kind.game_night_host": "Game night host",
  "kind.larp_organizer": "LARP organiser",
  "kind.miniature_painter": "Miniature painter",
  "kind.cartographer": "Fantasy map maker",
  "kind.dice_maker": "Dice maker",
  "kind.tournament_organizer": "Tournament organiser",
  "kind.actual_play": "Actual play performer",
  "kind.streamer": "Streamer / VTuber",
  "kind.speedrunner": "Speedrunner",
  "kind.modder": "Modder",
  "kind.cosplayer": "Cosplayer",
  "kind.prop_maker": "Prop and armour maker",
  "kind.puzzle_designer": "Puzzle and escape room designer",
  "kind.podcaster": "Podcaster",
  "kind.podcast_producer": "Podcast producer",
  "kind.radio_host": "Radio host",
  "kind.voice_actor": "Voice actor",
  "kind.fanfic_writer": "Fanfic writer",
  "kind.game_critic": "Video game critic",

  // Section display labels — `section` is also persisted (SubprofileItemDTO.section).
  "section.projects": "Projects",
  "section.open_source": "Open source",
  "section.publications": "Publications",
  "section.readings": "Readings",
  "section.discography": "Discography",
  "section.gigs": "Gigs",
  "section.portfolio": "Portfolio",
  "section.exhibitions": "Exhibitions",
  "section.filmography": "Filmography",
  "section.screenings": "Screenings",
  "section.selected_work": "Selected work",
  "section.clients": "Clients",
  "section.collections": "Collections",
  "section.workshops": "Workshops",
  "section.shows": "Shows",
  "section.looks": "Looks",
  "section.mixes": "Mixes",
  "section.performances": "Performances",
  "section.reel": "Reel",
  "section.appearances": "Appearances",
  "section.series": "Series",
  "section.videos": "Videos",
  "section.menus": "Menus",
  "section.residencies": "Residencies",
  "section.cocktails": "Cocktails",
  "section.specialisms": "Specialisms",
  "section.credentials": "Credentials",
  "section.charts": "Chart work",
  "section.sky": "In the sky",
  "section.showcase": "Showcase",
  "section.links": "Links",
  "section.gallery": "Photo gallery",
  // Expanded section labels (personas expansion — 81 new sections)
  "section.sets": "Sets",
  "section.tour": "Tour dates",
  "section.recordings": "Recordings",
  "section.acts": "Acts",
  "section.pieces": "Pieces",
  "section.hosted": "Nights hosted",
  "section.balls": "Balls & categories",
  "section.flash": "Flash",
  "section.healed": "Healed work",
  "section.books": "Books",
  "section.strips": "Strips & zines",
  "section.games": "Games",
  "section.jams": "Jams & prototypes",
  "section.models": "Models & renders",
  "section.editions": "Editions",
  "section.reporting": "Reporting",
  "section.bylines": "Where I've published",
  "section.poems": "Poems",
  "section.edited": "Edited",
  "section.scripts": "Scripts",
  "section.productions": "Produced",
  "section.translations": "Translations",
  "section.languages": "Languages I work between",
  "section.zines": "Zines",
  "section.distros": "Where to find them",
  "section.papers": "Papers",
  "section.teaching": "Teaching",
  "section.wares": "Wares",
  "section.firings": "Firings & residencies",
  "section.commissions": "Commissions",
  "section.builds": "Builds",
  "section.arrangements": "Arrangements",
  "section.events": "Events",
  "section.analyses": "Analyses",
  "section.programmes": "Programmes",
  "section.treatments": "Treatments",
  "section.classes": "Classes",
  "section.trainings": "Trainings",
  "section.support": "How I support you",
  "section.training": "Training",
  "section.resources": "Resources",
  "section.groups": "Groups",
  "section.bakes": "Bakes",
  "section.markets": "Markets & stockists",
  "section.brews": "Brews",
  "section.releases": "Releases",
  "section.taprooms": "Where to drink it",
  "section.lists": "Wine lists",
  "section.pairings": "Pairings & dinners",
  "section.services": "Services",
  "section.cuts": "Cuts",
  "section.nail_sets": "Sets",
  "section.aftercare": "Aftercare",
  "section.piercings": "Piercings",
  "section.editorials": "Editorials",
  "section.book": "Book",
  "section.campaigns": "Campaigns",
  "section.sketches": "Sketches & builds",
  "section.texts": "Texts & catalogues",
  "section.programme": "Programme",
  "section.artists": "Artists represented",
  "section.available": "Available works",
  "section.advisory": "Advisory",
  "section.finding_aids": "Finding aids",
  "section.loans": "Loans & logistics",
  "section.installations": "Installations",
  "section.reviews": "Reviews",
  "section.tours": "Tours",
  "section.talks": "Talks",
  "section.installs": "Installs",
  "section.research": "Research",
  "section.lectures": "Lectures",
  "section.testimonies": "Testimonies",
  "section.findings": "Findings",
  "section.sites": "Sites",
  "section.actions": "Actions & dates",
  "section.writing": "Writing & talks",
  "section.nights": "Nights",
  "section.roster": "Who plays",
  "section.courses": "Courses",
  "section.subjects": "Subjects",
  "section.sessions": "Sessions",
  "section.playthroughs": "Playthroughs",
  "section.library": "Game library",
  "section.larps": "LARPs",
  "section.minis": "Minis",
  "section.maps": "Maps",
  "section.dice": "Dice",
  "section.results": "Results",
  "section.streams": "Streams",
  "section.runs": "Runs",
  "section.mods": "Mods",
  "section.cons": "Conventions",
  "section.puzzles": "Puzzles",
  "section.episodes": "Episodes",
  "section.roles": "Roles",
  "section.works": "Works",
  "section.built_work": "Built work",
  "section.competitions": "Competitions & awards",

  // Status / link-visibility badges — also persisted fields.
  "status.draft": "Draft",
  "status.published": "Published",
  "link.linked": "Linked",
  "link.standalone": "Standalone",
  "link.help.linked":
    "Shown on your main profile as another persona of yours. People can see the two are the same person.",
  "link.help.unlinked":
    "Stands on its own. Nothing here points back to your main profile, so you can keep this work separate from the rest of your life. You choose its public handle.",
  "link.creatorOnlyHint":
    "Only the creator can link this persona to their profile, because it would show their name.",

  // Gig-state / work-state chips (ItemRow, stage + studio/workshop skins) and
  // dietary-mark legend (Table skin) — persisted `gigState`/`workState`
  // fields and structured dish marks (`v`/`ve`/`gf`), so these are
  // label-key indirection like `kind.*`/`section.*` above.
  "gigState.sold_out": "Sold out",
  "gigState.cancelled": "Cancelled",
  "gigState.guest": "Guest set",
  "workState.shipped": "Shipped",
  "workState.archived": "Archived",
  "workState.in_progress": "In progress",
  "dietary.v": "vegetarian",
  "dietary.ve": "vegan",
  "dietary.gf": "no gluten",

  // Visibility options (useSubprofileMetaEditor, rendered by
  // SubprofileLinkFields) — persisted `visibility` field.
  "visibility.open.label": "Open to everyone",
  "visibility.open.help":
    "Anyone in the community can find and view this persona.",
  "visibility.network.label": "Your network",
  "visibility.network.help": "Only people you're connected with can see it.",
  "visibility.private.label": "Just you",
  "visibility.private.help": "Kept to yourself while you shape it.",

  // Presence — accent swatches (SubprofilePresenceFields) and availability
  // status (SubprofileAvailability, SubprofileCard, SubprofilePresenceFields)
  // — both persisted fields.
  "accent.plum": "Plum",
  "accent.coral": "Coral",
  "accent.jade": "Jade",
  "accent.amber": "Amber",
  "accent.violet": "Violet",
  "availability.openToCollabs": "Open to collabs",
  "availability.booking": "Taking bookings",
  "availability.notAvailable": "Not available right now",

  // Item-editor field labels/placeholders (SubprofileItemDrawerFields, in
  // the SubprofileItemDrawer)
  "field.title.label": "Title",
  "field.title.placeholder": "What's it called?",
  "field.subtitle.label": "Subtitle",
  "field.subtitle.placeholder": "A label, venue or publisher",
  "field.description.label": "Description",
  "field.description.placeholder": "A sentence or two",
  "field.url.label": "Link",
  "field.url.placeholder": "https://",
  "field.date.label": "Date",
  "field.date.placeholder": "e.g. 2025",
  "field.meta.label": "Detail",
  "field.meta.placeholder": "A short note",
  "field.tags.label": "Tags",
  "field.tags.placeholder": "e.g. React, TypeScript",

  // Publish checklist (PublishChecklist + publishChecklist.data.ts)
  "checklist.title": "Almost <em>there</em>",
  "checklist.ledeUnknown":
    "We couldn't publish this just yet. Run through these and try again.",
  "checklist.ledeDefault":
    "A few things to finish before this persona can stand on its own.",
  "checklist.jumpAction": "Take me there",
  "checklist.statePass": "Done",
  "checklist.stateFail": "Needs attention",
  "checklist.stateUnknown": "Still to check",
  "checklist.reqHandleTitle": "A handle that's yours",
  "checklist.reqHandleMet":
    "This is where people will find you: queerpulse.app/p/your-handle.",
  "checklist.reqHandleFailInvalid":
    "Handles are 3–30 characters: lowercase letters, numbers and hyphens.",
  "checklist.reqHandleFailTaken":
    "Someone already has that handle. Try another.",
  "checklist.reqHandleFailReserved":
    "That handle is reserved. Pick a different one.",
  "checklist.reqHandleFailNamesOwner":
    "This handle includes the creator's username, so it would show who runs this persona. Pick another.",
  "checklist.reqHandleFailIsKind":
    "That handle is only the persona type. Give it a name of its own.",
  "checklist.reqAvatarTitle": "A photo or image",
  "checklist.reqAvatarMet": "Your avatar helps people recognise this persona.",
  "checklist.reqAvatarFail":
    "Add an avatar so people can put a face, or a mark, to the name.",
  "checklist.reqBioTitle": "A bio of at least 80 characters",
  "checklist.reqBioMet": "Enough for someone to get who you are at a glance.",
  "checklist.reqBioFail":
    "Tell people a little more. Your bio needs at least 80 characters.",
  "checklist.reqLanguageTitle": "Language that keeps everyone welcome",
  "checklist.reqLanguageMet": "Nothing flagged.",
  "checklist.reqLanguageFail":
    "A word in your name, handle or bio might not sit right with everyone. Mind rewording it?",

  // Publish-checklist polish nudges (non-blocking, PublishChecklist.tsx)
  "checklist.polishTitle": "A little more polish",
  "checklist.polishItems": "A few things to show",
  "checklist.polishCover": "A cover image",
  "checklist.polishSocials": "A social link",
  "checklist.polishAvailability": "Your availability",
  "checklist.polishDone": "Looking polished",

  // Owner dashboard (MySubprofilesPage + SideCard)
  "mine.title": "Your other <em>personas</em>",
  "mine.sub":
    "A professional persona of yours for each thing you do, linked to your main profile, or standing on its own.",
  "mine.newCta": "New persona",
  "mine.newSideTile": "New persona",
  "mine.count": "{n} of {max}",
  "mine.atCap": "You've reached the most personas one account can hold.",
  "mine.untitled": "Untitled persona",
  "mine.toastDeleted": "{name} deleted",
  "mine.toastDeleteError": "We couldn't delete that just now. Try again.",
  "mine.toastDeleteCreatorOnly":
    "Only the person who created this persona can delete it. As a co-owner you can leave it instead.",
  "mine.toastDeleteGone":
    "This persona was already deleted. Reload your personas to see the current list.",
  "mine.deleteModalTitle": "Delete this persona?",
  "mine.deleteModalSub": "“{name}” and everything on it will be gone for good.",
  "mine.deleteModalDefaultName": "This persona",
  "mine.deleteModalKeep": "Keep it",
  "mine.deleteModalConfirm": "Delete",
  "mine.deleteModalDeleting": "Deleting…",
  "mine.deleteModalBody": "This can't be undone.",
  // Counts everyone ELSE. The reader is always the creator, the only member who
  // can reach this modal, so the superseded `mine.deleteModalBodyShared`
  // counted them among the co-owners they were taking the persona from.
  // PRD-207.
  "mine.deleteModalBodyCoOwned_one":
    "This removes {name} for you and 1 other co-owner. It can't be undone.",
  "mine.deleteModalBodyCoOwned_other":
    "This removes {name} for you and {count} other co-owners. It can't be undone.",
  "mine.rowEdit": "Edit",
  "mine.rowDelete": "Delete",
  "mine.endorsementCount_one": "{count} endorsement",
  "mine.endorsementCount_other": "{count} endorsements",
  "mine.followerCount_one": "{count} follower",
  "mine.followerCount_other": "{count} followers",

  // Persona order (MySubprofilesBoard + ReorderableSideCard). The grip is
  // `aria-hidden`, so the two move buttons carry the persona's own name: a
  // screen reader moving through the grid otherwise hears the same
  // "Move earlier" on every card with nothing to tell them apart.
  "mine.order.groupTitle": "On your profile",
  "mine.order.groupHint":
    "Drag a persona, or use the arrows, to set the order these appear on your profile.",
  "mine.order.dragToReorder": "Drag to reorder",
  "mine.order.position": "{position} of {total}",
  "mine.order.moveEarlier": "Move {name} earlier",
  "mine.order.moveLater": "Move {name} later",
  "mine.order.emptyGroup":
    "Nothing is on your profile yet. Publish a persona and tie it to your profile to list it here.",
  "mine.order.saveError": "We couldn't save that order. Try again.",
  "mine.order.saveErrorStale":
    "Your personas changed while you were reordering, so the new order didn't save. Reload the page and try again.",
  "ownerAction.notOwner":
    "Only this persona's owners can change it. If you were removed as a co-owner, reload to see your current access.",
  "ownerAction.conflict":
    "A co-owner saved changes to this persona just before you. Reload the page to pick up their changes, then try again.",

  // Cards / List switch on the dashboard (PersonaViewToggle), and the named
  // icon-only actions on a list row (SideCardFooter's row variant).
  "mine.view.label": "Show personas as",
  "mine.view.cards": "Cards",
  "mine.view.list": "List",
  "mine.rowEditNamed": "Edit {name}",
  "mine.rowViewNamed": "View {name}",
  "mine.rowShareNamed": "Share {name}",
  "mine.rowDeleteNamed": "Delete {name}",
  "mine.rowLeaveNamed": "Leave {name}",
  "mine.rowActions": "Actions",
  "mine.rowActionsFor": "Actions for {name}",
  "mine.stat.endorsements_one": "endorsement",
  "mine.stat.endorsements_other": "endorsements",
  "mine.stat.followers_one": "follower",
  "mine.stat.followers_other": "followers",

  // Personas the profile doesn't list (NotShownPersonas). One reason and one
  // link each, deep-linked to the editor pane where that work happens.
  "mine.notShown.title": "Not shown on your profile",
  "mine.notShown.sub":
    "These are yours too. Your profile just doesn't list them, so they have no place in the order above.",
  "mine.notShown.draftReason": "Still a draft, so only you can see it.",
  "mine.notShown.draftAction": "Get it live",
  "mine.notShown.standaloneReason": "Standalone, so it lives on its own page.",
  "mine.notShown.standaloneAction": "Change where it lives",

  // Dashboard loading / empty / error states (SubprofileDashboardStates,
  // Phase 2 Task 2) — built standalone, wired into MySubprofilesPage later.
  "mine.loadingAria": "Loading your personas…",
  "mine.empty.eyebrow": "Your personas",
  "mine.empty.title": "You have one profile. <em>You are not one thing.</em>",
  "mine.empty.sub":
    "Every craft you practice can have its own page, tied to your name, or standing entirely on its own. Start with the first.",
  "mine.empty.newCta": "Start your first persona",
  "mine.empty.browseCta": "See what other people made",
  "mine.emptySamples.stage.name": "Hot Mess Express",
  "mine.emptySamples.stage.line": "DJ duo · queer parties",
  "mine.emptySamples.practice.name": "Sofia Neves",
  "mine.emptySamples.practice.line":
    "Psychotherapy for LGBTQ+ adults · EN / PT",
  "mine.emptySamples.table.name": "Casa Corvo",
  "mine.emptySamples.table.line":
    "Supper club for people who arrive hungry and leave late",
  "mine.error.title": "We couldn't load your",
  "mine.error.em": "personas",
  "mine.error.description":
    "Something went wrong reaching the server. Nothing here is lost. Try again in a moment.",
  "mine.error.retry": "Try again",

  // Editor page (SubprofileEditorPage)
  "editor.loading": "Loading your persona…",
  "editor.notFoundTitle": "We couldn't find that persona",
  "editor.notFoundDescription":
    "It may have been removed, or the link isn't quite right.",
  "editor.notFoundAction": "Back to your personas",

  // Meta editor (useSubprofileMetaEditor, fed to the Identity/Presence/
  // Address rail panes)
  "metaForm.avatarLabel": "Avatar",
  "metaForm.avatarPlaceholder": "Avatar",
  "metaForm.displayNameLabel": "Display name",
  "metaForm.displayNameError": "This persona needs a name to go live.",
  "metaForm.displayNamePlaceholder": "How this persona is known",
  "metaForm.taglineLabel": "Tagline",
  "metaForm.taglineHelper": "One line on what you make.",
  "metaForm.taglinePlaceholder":
    "e.g. After-hours electronics for queer dancefloors",
  "metaForm.bioLabel": "Bio",
  "metaForm.bioHelper":
    "At least 80 characters to publish a standalone persona. Type @ to mention a member, c/ a community, e/ an event or t/ a forum thread, and it becomes a link.",
  "metaForm.bioPlaceholder": "A few sentences in your own words.",
  "metaForm.linkLabel": "Link to your main profile",
  "metaForm.handleLabel": "Handle",
  "metaForm.addressFieldLabel": "Address",
  "metaForm.standalonePlaceholder": "persona-name",
  "metaForm.linkedHandleHint": "Leave it empty and we'll use {handle}.",
  "metaForm.handleNamesOwner":
    "This handle includes @{creator}, so it would show who runs this persona. Pick another.",
  "metaForm.handleRequired":
    "A standalone persona needs its own address. Give it a name.",
  "metaForm.handleRequiredPublished":
    "A published persona needs an address. Type a new one, or unpublish it to take it offline.",
  "metaForm.handleIsKind":
    "“{handle}” is what this persona does. Give the address a name of its own.",
  "metaForm.visibilityLabel": "Who can see it",

  // Presence fields (SubprofilePresenceFields): cover, accent, availability, CTA
  "metaForm.coverLabel": "Cover image",
  "metaForm.coverHelper":
    "A wide banner across the top of your persona page. Frame it at 3:1 (at least 1500 × 500px); the page keeps whatever you centre in the frame, and trims a little from the top and bottom on wide screens.",
  "metaForm.coverPlaceholder": "Cover image",
  "metaForm.accentLabel": "Accent colour",
  "metaForm.bannerEdgeLabel": "Banner edge",
  "metaForm.bannerEdgeHelper":
    "Choose how the cover meets the page. Add a cover image to enable this.",
  "metaForm.bannerEdgeContained": "Contained",
  "metaForm.bannerEdgeBleed": "Bleed into page",
  "metaForm.studioHero.label": "Studio page layout",
  "metaForm.studioHero.helper":
    "Choose what shows at the top of your Studio page.",
  "metaForm.studioHero.banner": "Banner",
  "metaForm.studioHero.bannerEffect":
    "Your cover photo fills the top of your Studio page with your name over it.",
  "metaForm.studioHero.portrait": "Avatar",
  "metaForm.studioHero.portraitEffect":
    "Your round avatar sits at the top of your Studio page with your name.",
  "metaForm.studioHero.both": "Banner and avatar",
  "metaForm.studioHero.bothEffect":
    "Your cover photo fills the top of your Studio page with your round avatar on it.",
  "metaForm.availabilityLabel": "Availability",
  "metaForm.availabilityUnset": "Not set",
  "metaForm.ctaLabelLabel": "Button label",
  "metaForm.ctaLabelPlaceholder": "e.g. Book a session",
  "metaForm.ctaUrlLabel": "Button link",
  "metaForm.ctaUrlPlaceholder": "https://",
  "metaForm.ctaHelper":
    "Add both a label and a link to show a button on your page.",
  "metaForm.ctaMismatch": "Add both a label and a link, or leave both blank.",

  "metaForm.leaveConfirm":
    "You have unsaved changes to this profile. Leave without saving them?",

  // Item drawer (SubprofileItemDrawerFields, opened by SubprofileItemDrawer)
  // Fallback label in a reorder row for an image-only item with no title
  // (e.g. a photo-gallery photo) — sits beside its thumbnail preview.
  "itemEditor.untitledPhoto": "Photo",
  "itemEditor.moveUp": "Move up",
  "itemEditor.moveDown": "Move down",
  "itemEditor.dragToReorder": "Drag to reorder",
  "itemEditor.remove": "Remove",
  "itemEditor.tagsHelper": "Separate with commas",
  "itemEditor.feature": "Make this the spotlight",
  "itemEditor.unfeature": "Remove from spotlight",
  // Spotlight switch in the item drawer's settings rail (ItemDrawerSettings)
  "itemEditor.spotlightLabel": "Spotlight",
  "itemEditor.spotlightOffHelp":
    "Show this first on your page, in a bigger card. Only one piece can hold the spotlight.",
  "itemEditor.spotlightOnHelp":
    "Visitors see this first. Turning it on here moves the spotlight off anything else.",

  // Collaborator picker (CollaboratorPicker, in the item drawer's settings
  // rail). Only your connections can be credited.
  "itemEditor.collaboratorsLabel": "Collaborators",
  "itemEditor.collaboratorsCount": "{taken} of {max}",
  "itemEditor.collaboratorsPlaceholder": "Search your connections",
  "itemEditor.collaboratorsEmpty": "None of your connections match that.",
  "itemEditor.collaboratorsHelper":
    "Credit people who made this with you. You can tag anyone you're connected with.",
  "itemEditor.collaboratorsCapHint":
    "That's the most collaborators you can add.",
  "itemEditor.collaboratorsLoading": "Looking through your connections…",
  "itemEditor.collaboratorsLoadError": "Your connections didn't load.",
  "itemEditor.collaboratorsNoConnections":
    "You're not connected with anyone yet. Once someone accepts, you can credit them here.",
  "itemEditor.collaboratorsFindPeople": "Find your people",
  "itemEditor.collaboratorsResultsLabel": "Your connections",
  "itemEditor.collaboratorsAdd": "Credit {name}",
  "itemEditor.collaboratorsPickedLabel": "Credited",
  "itemEditor.collaboratorsRemove": "Remove {name}",

  // Social links editor (SubprofileSocialLinksEditor)
  "socialEditor.title": "Social links",
  "socialEditor.add": "Add a link",
  "socialEditor.platformLabel": "Link platform",
  "socialEditor.linkFor": "{platform} link",
  "socialEditor.removeLinkFor": "Remove {platform} link",
  "socialEditor.other": "Other link",
  "socialEditor.capHint": "That's the most links you can add.",

  // Per-item links editor (projects / open-source items)
  "itemLinks.label": "Links",
  "itemLinks.helper": "Add a repo, live demo, or docs link.",
  "itemLinks.add": "Add link",

  // Section editor (SubprofileSectionEditor)
  "sectionEditor.empty": "Nothing here yet. Add your first when you're ready.",
  "sectionEditor.add": "Add",
  "sectionEditor.addTo": "Add to {section}",
  "sectionEditor.removedAnnounce": "Removed {title}",
  "sectionEditor.removedPhotoAnnounce": "Photo removed",
  "sectionEditor.addedExamplesAnnounce_one": "Added {count} example",
  "sectionEditor.addedExamplesAnnounce_other": "Added {count} examples",
  "sectionEditor.capHint": "That's the most you can add to one section.",
  // Studio-backed music chapters (Discography, Mixes): StudioSectionPanel.
  "studioSection.upload.title": "Releases come from Studio",
  "studioSection.upload.body":
    "Upload a release in Studio and it shows on this page by itself.",
  "studioSection.upload.cta": "Upload in Studio",
  "studioSection.noAccess.title": "Not available yet",
  "studioSection.noAccess.body":
    "Releases are uploaded in Studio, and your account has no Studio access yet. Request it and our team will review your request.",

  // Publish panel (SubprofilePublishPanel)
  "publishPanel.successTitle": "You're",
  "publishPanel.successEm": "live",
  "publishPanel.closeLabel": "Keep editing",
  "publishPanel.viewLive": "See it live",
  "publishPanel.successLinked":
    "This persona now shows on your main profile as one of your personas.",
  "publishPanel.successUnlinked":
    "This persona stands on its own now. People can find it by its handle and in the directory.",
  "publishPanel.copyPublished":
    "This persona is live. Your edits save as you go.",
  "publishPanel.copyLinkedUnpublished":
    "Publish to show this persona on your main profile.",
  "publishPanel.copyUnlinkedUnpublished":
    "Publish to give this persona its own handle and a directory listing.",
  "publishPanel.moveToDraft": "Move to draft",
  "publishPanel.working": "Working…",
  "publishPanel.publish": "Publish",
  "publishPanel.publishing": "Publishing…",
  "publishPanel.recheck": "Re-check & publish",
  "publishPanel.toastLive": "Your persona is live",
  "publishPanel.toastPublishError":
    "We couldn't publish. Check the requirements below.",
  "publishPanel.toastUnpublished": "Back to draft. Only you can see it now.",
  "publishPanel.toastError": "We couldn't do that just now. Try again.",

  // New persona wizard, two steps (NewSideModal + NewSideStepCraft +
  // NewSideStepIdentity). Step 1 picks the craft; step 2 names it and
  // chooses linked-vs-unlinked.
  "newModal.stepCraftTitle": "Start a new <em>persona</em>",
  "newModal.sub":
    "Each one is a professional persona of yours. Pick what it's for.",
  "newModal.stepIdentityTitle": "Give it a <em>name</em>",
  "newModal.stepIdentitySub":
    "How it's known, and whether people can tell it's you.",
  "newModal.stepOf": "Step {step} of {total}",
  "newModal.cancel": "Cancel",
  "newModal.back": "Back",
  "newModal.continue": "Continue",
  "newModal.create": "Create draft",
  "newModal.creating": "Creating…",
  "newModal.craftSummary":
    "A {kind} persona gets a {skin} page with {sections}.",
  "newModal.displayNameLabel": "Display name",
  "newModal.displayNameHelper":
    "Optional. Leave it blank to be known by the profession.",
  "newModal.displayNamePlaceholderDefault": "How this persona is known",
  "newModal.displayNamePlaceholderExample": "e.g. {kind}",
  "newModal.linkChoiceLabel": "Linked to your profile, or its own address?",
  "newModal.linkedAddressNote":
    "Starts from @{creator} and this persona's name. You can change it below.",
  "newModal.linkedAddressNoteCreate":
    "Starts from @{creator} and this persona's name. You can change it later in Address.",
  "newModal.standaloneNote":
    "Its own address, with nothing pointing back to you. Yours to keep separate.",
  "newModal.handleStateClaim":
    "Yours if you publish first. Handles are first come, first served.",
  "newModal.handleStateIsKind":
    "Give this persona a name above. Its address can't be only the profession.",
  "newModal.toastError": "We couldn't start that one. Try again.",
  // Craft search above the family picker (KindFamilyPicker).
  "newModal.searchPlaceholder": "Search crafts, e.g. tattoo, DJ, therapist",
  "newModal.searchAria": "Search crafts",
  "newModal.searchResultCount_one": "{count} craft matches",
  "newModal.searchResultCount_other": "{count} crafts match",
  "newModal.searchEmptyTitle": "Nothing called “{query}” yet",
  "newModal.searchEmptyDescription":
    "Pick the craft closest to yours. You can rename the persona and shape every section once you're in.",
  "newModal.searchEmptyClear": "Clear search",
  "newModal.suggestedLabel": "From your work",
  "newModal.suggestedNote":
    "Picked from the work on your profile. Any craft below works too.",

  // Duplicate a persona — start-method picker (StartMethodPicker) and
  // copy-source/mode picker (CopySourcePicker, CopyModePreview), both used
  // from the create flow when the owner already has other personas.
  "start.label": "How do you want to start?",
  "start.helper": "Pick a starting point. You can change everything later.",
  "start.copyDisabledHelper":
    "Create a persona first, then you can copy it here.",
  "start.template": "By craft",
  "start.copy": "Copy one",
  "copy.noSources": "You don't have any personas to copy yet.",
  "copy.sourceLabel": "Choose a persona to copy",
  "copy.modeLabel": "What to copy",
  "copy.modeFull": "Everything",
  "copy.modeContent": "Content only",
  "copy.summaryCounts": "{items} items · {links} links",
  "copy.summaryAffiliations": "{affiliations} affiliations",
  "copy.summaryIdentity": "· plus name, bio & style",
  "copy.summaryNoIdentity": "· identity left blank",

  // Craft families (kindFamilies.data.ts) — the create flow's "By craft"
  // step groups the 17 kinds under these six shared page families.
  "family.stage.label": "Stage",
  "family.stage.note": "For crafts that happen in front of an audience.",
  "family.studio.label": "Studio",
  "family.studio.note": "Work first, captions second.",
  "family.page.label": "Page",
  "family.page.note": "A book column. Words carry it.",
  "family.workshop.label": "Workshop",
  "family.workshop.note": "Built things, listed plainly.",
  "family.practice.label": "Practice",
  "family.practice.note": "Calm, credible, no display type.",
  "family.table.label": "Table",
  "family.table.note": "A menu sheet for what you make and pour.",
  "family.chart.label": "Chart",
  "family.chart.note": "An ephemeris page, read by the sky.",
  // Expanded craft families (personas expansion — 6 new page families)
  "family.chair.label": "Chair",
  "family.chair.note":
    "A lit mirror and a price list that never asks your gender.",
  "family.runway.label": "Runway",
  "family.runway.note":
    "A lookbook spread: enormous name, tiny credits, tall images.",
  "family.gallery.label": "Gallery",
  "family.gallery.note": "Museum air. Every item is a wall label.",
  "family.history.label": "Record",
  "family.history.note":
    "Aged paper and a timeline: dates in the margin, sources named.",
  "family.collective.label": "Poster",
  "family.collective.note":
    "Riso ink on cheap paper: a demand at the top, dates you read across a room.",
  "family.classroom.label": "Classroom",
  "family.classroom.note":
    "A board and a handout: numbered weeks, fees stated before you ask.",
  "family.quest.label": "Quest",
  "family.quest.note":
    "Tabletop, streaming and fandom: the tables you run and the worlds you build.",
  "quest.format.online": "Online",
  "quest.format.in_person": "In person",
  "quest.format.both": "Online and in person",
  "quest.vibe.queer_led": "Queer-led",
  "quest.vibe.trans_led": "Trans-led",
  "quest.vibe.beginner_friendly": "Open to learners",
  "quest.vibe.adults_only": "18+",
  "quest.vibe.neurodivergent_friendly": "Neurodivergent-friendly",
  "quest.vibe.accessible_venue": "Accessible venue",
  "quest.safety.session_zero": "Session zero",
  "quest.safety.lines_and_veils": "Lines and veils",
  "quest.safety.x_card": "X-card",
  "quest.safety.open_door": "Open door",
  "quest.safety.check_ins": "Check-ins",
  "quest.safety.content_warnings": "Content warnings",

  // Starter templates (Phase 4a) — create-time picker (NewSideModal)
  // and the in-editor "Insert examples" affordance (SubprofileSectionEditor).
  // Section-item copy reads as friendly, editable placeholders — a creator
  // is meant to replace them with their own work, not keep them as-is.
  "template.insertExamples": "Insert examples",

  // Per-kind suggested taglines — applied alongside the section templates,
  // but left fully editable.
  "template.tagline.developer": "Building things, mostly for people I love.",
  "template.tagline.writer": "Words I couldn't keep to myself.",
  "template.tagline.musician": "Sound for queer nights and quiet mornings.",
  "template.tagline.visual_artist": "Images that hold what words can't.",
  "template.tagline.filmmaker": "Stories told frame by frame.",
  "template.tagline.designer":
    "Making things easier, and a little more beautiful.",
  "template.tagline.maker": "Made by hand, made with care.",
  "template.tagline.drag": "Glamour with a point to make.",
  "template.tagline.dj": "Sets built for the dancefloor.",
  "template.tagline.dancer": "Movement as another way of speaking.",
  "template.tagline.performer": "On stage, for whoever needs it.",
  "template.tagline.photographer": "Holding still what usually moves too fast.",
  "template.tagline.videomaker": "Moving pictures, made with intention.",
  "template.tagline.chef": "Cooking for queer tables, one plate at a time.",
  "template.tagline.mixologist": "Drinks mixed for the night ahead.",
  "template.tagline.therapist": "An affirming space to think things through.",
  "template.tagline.astrologer":
    "Charts read slowly, for the life you're living.",
  "template.tagline.pole_dancer":
    "On the pole and in the room: I perform, and I teach.",
  "template.tagline.generic": "A few things I've made, gathered here.",
  "template.tagline.architect":
    "Buildings and places made for the people who live in them.",

  // Per-section example items (used by both the create-time template and
  // the "Insert examples" button) — one or two items per section, matching
  // that section's actual fields.
  "template.section.projects.item1.title": "My standout project",
  "template.section.projects.item1.desc":
    "A line or two on what you built and why it matters.",
  "template.section.projects.item2.title": "Another project worth showing",
  "template.section.projects.item2.desc":
    "What it does, who it's for, and what you learned building it.",
  "template.section.open_source.item1.title": "A project I contribute to",
  "template.section.open_source.item1.desc":
    "What it does, and how you're involved: maintainer, contributor, or just started.",
  "template.section.publications.item1.title": "Something I wrote",
  "template.section.publications.item1.subtitle": "Where it was published",
  "template.section.publications.item1.desc":
    "A line on what it's about and why you wrote it.",
  "template.section.readings.item1.title": "A reading or event",
  "template.section.readings.item1.subtitle": "Where it happened",
  "template.section.discography.item1.title": "A release",
  "template.section.discography.item1.subtitle": "Track, EP or album",
  "template.section.gigs.item1.title": "A gig",
  "template.section.gigs.item1.subtitle": "Where you played",
  "template.section.portfolio.item1.title": "A piece I made",
  "template.section.portfolio.item1.desc":
    "What it is and what went into making it.",
  "template.section.portfolio.item2.title": "Another piece",
  "template.section.portfolio.item2.desc":
    "A second example. Swap in whatever shows your range.",
  "template.section.exhibitions.item1.title": "An exhibition",
  "template.section.exhibitions.item1.subtitle": "Where it showed",
  "template.section.filmography.item1.title": "A film I made",
  "template.section.filmography.item1.subtitle": "Your role on it",
  "template.section.filmography.item1.desc":
    "What it's about, in a sentence or two.",
  "template.section.screenings.item1.title": "A screening",
  "template.section.screenings.item1.subtitle": "Where it played",
  "template.section.selected_work.item1.title": "A project I'm proud of",
  "template.section.selected_work.item1.subtitle": "The client or brief",
  "template.section.selected_work.item1.desc":
    "What you made and the problem it solved.",
  "template.section.clients.item1.title":
    "A client or brand you've worked with",
  "template.section.collections.item1.title": "A collection",
  "template.section.collections.item1.desc":
    "What it's made of and what inspired it.",
  "template.section.workshops.item1.title": "A workshop I ran",
  "template.section.workshops.item1.subtitle": "Where it happened",
  "template.section.shows.item1.title": "A show",
  "template.section.shows.item1.subtitle": "Where you performed",
  "template.section.looks.item1.title": "A look",
  "template.section.looks.item1.desc": "What inspired it and how you built it.",
  "template.section.mixes.item1.title": "A mix",
  "template.section.mixes.item1.subtitle": "Where you played it",
  "template.section.mixes.item2.title": "Another mix",
  "template.section.mixes.item2.subtitle": "A second example to swap in",
  "template.section.performances.item1.title": "A performance",
  "template.section.performances.item1.subtitle": "Where it happened",
  "template.section.classes.item1.title": "A class I teach",
  "template.section.classes.item1.subtitle": "Level · studio",
  "template.section.classes.item1.desc": "What it covers and who it's for.",
  "template.section.reel.item1.title": "My reel",
  "template.section.reel.item1.desc": "What it shows and where it's from.",
  "template.section.appearances.item1.title": "An appearance",
  "template.section.appearances.item1.subtitle": "The show, event or stage",
  "template.section.series.item1.title": "A series",
  "template.section.series.item1.desc":
    "What it's about and what ties it together.",
  "template.section.videos.item1.title": "A video",
  "template.section.videos.item1.subtitle": "Where it's from",
  "template.section.videos.item1.desc": "What it shows, in a line or two.",
  "template.section.showcase.item1.title": "Something I made",
  "template.section.showcase.item1.subtitle": "A short label for it",
  "template.section.showcase.item1.desc": "What it is and why it's here.",
  "template.section.built_work.item1.title": "A building I designed",
  "template.section.built_work.item1.subtitle": "Where it stands",
  "template.section.built_work.item1.desc":
    "What it is, who uses it, and what the brief asked of you.",
  "template.section.competitions.item1.title": "A competition I entered",
  "template.section.competitions.item1.subtitle": "Who ran it",
  "template.section.competitions.item1.desc":
    "What the brief asked for and what you proposed.",
  // An architect's own starter items for the shared Projects section.
  "template.kindSection.architect.projects.item1.title":
    "Competition entry for a library in Marvila",
  "template.kindSection.architect.projects.item1.desc":
    "Unbuilt, and the project I learned most from: a reading garden under a timber roof.",
  "template.kindSection.architect.projects.item2.title":
    "Study for a shared courtyard in Mouraria",
  "template.kindSection.architect.projects.item2.desc":
    "In progress with the neighbours: shade, benches and somewhere to hang the washing.",
  "template.section.menus.item1.title": "A menu or signature dish",
  "template.section.menus.item1.subtitle": "The event or venue",
  "template.section.menus.item1.desc":
    "What's on it and the story behind the plate.",
  "template.section.residencies.item1.title": "A residency or pop-up",
  "template.section.residencies.item1.subtitle": "Where it happened",
  "template.section.cocktails.item1.title": "A signature cocktail",
  "template.section.cocktails.item1.subtitle": "The base spirit",
  "template.section.cocktails.item1.desc": "What's in it and what inspired it.",
  "template.section.specialisms.item1.title": "An area I work with",
  "template.section.specialisms.item1.desc":
    "Who it's for and how you approach it.",
  "template.section.credentials.item1.title": "A qualification or training",
  "template.section.credentials.item1.subtitle": "The awarding body",
  "template.section.charts.item1.title": "A reading you offer",
  "template.section.charts.item1.subtitle": "Length · price",
  "template.section.charts.item1.desc": "What it covers, and who it's for.",
  "template.section.sky.item1.title": "A circle or workshop",
  "template.section.sky.item1.subtitle": "Where it happens",
  "template.section.sky.item1.desc":
    "What to expect. No prior knowledge assumed.",

  // Image upload field (ImageUploadField)
  "imageUpload.defaultPlaceholder": "Image",
  "imageUpload.change": "Change",
  "imageUpload.add": "Add image",
  "imageUpload.remove": "Remove image",
  "imageUpload.removeConfirm.title": "Remove this image?",
  "imageUpload.removeConfirm.body":
    "It'll be cleared from this field. You can add another one anytime.",
  "imageUpload.removeConfirm.confirm": "Remove",
  "imageUpload.removeConfirm.cancel": "Keep it",

  // Certificate photo on a credentials/trainings item: the editor field's
  // placeholder and privacy note (SubprofileItemDrawerFields), and the public
  // row thumbnail with its full-size viewer (CredentialProofThumb).
  "credentialPhoto.placeholder": "Photo of your certificate",
  "credentialPhoto.privacyNote":
    "Anyone who visits this page can see this photo. Before you upload it, cover any ID numbers and any name you don't want shown.",
  "credentialPhoto.alt": "Certificate for {title}",
  "credentialPhoto.openAria": "Open the certificate for {title} full-screen",

  // Banner reposition (PersonaCoverReposition) — the owner's in-page control
  // for where the cover image sits vertically inside the band.
  "cover.reposition.cta": "Reposition",
  "cover.reposition.hint": "Drag the banner up or down",
  "cover.reposition.save": "Save position",
  "cover.reposition.saving": "Saving…",
  "cover.reposition.cancel": "Cancel",
  "cover.reposition.saved": "Banner position saved",
  "cover.reposition.error":
    "We couldn't save the banner position. Try again in a moment.",
  "cover.reposition.noRoomAria":
    "Reposition banner. This image already fits the banner exactly, so there's nothing to move.",
  "cover.reposition.sliderAria":
    "Banner position. Drag, or use the arrow keys. Enter saves, Escape cancels.",
  "cover.reposition.valueText": "{percent}% down the image",

  // Persona hero (SubprofileHero)
  "hero.message": "Message",
  "hero.edit": "Edit persona",
  "hero.viewAsVisitor": "View as visitor",
  "hero.openStudioPage": "Open Studio page",
  "hero.report.cta": "Report this persona",
  "hero.more.ariaLabel": "More actions for {name}",
  "hero.viewPhotoAria": "View photo of {name}",
  "hero.standalone": "Standalone · {address}",
  "hero.noAddressYet": "No address yet: set a handle to give it one",

  // Workshop-skin title block (SubprofileTitleBlock) — decorative dl shown
  // only on the workshop skin (CSS-gated); `state` reads "Draft" in preview
  // mode (the Phase-3 editor), "Published" everywhere else — a persona page
  // is only reachable once published.
  "hero.titleblock.craft": "Craft",
  "hero.titleblock.address": "Address",
  "hero.titleblock.sections": "Sections",
  "hero.titleblock.state": "State",

  // Endorse control (SubprofileEndorse)
  "hero.endorse.cta": "Endorse",
  "hero.endorse.endorsed": "Endorsed",
  "hero.endorse.count_one": "{count} endorsement",
  "hero.endorse.count_other": "{count} endorsements",
  "hero.endorse.error": "We couldn't save that just now. Try again.",
  "hero.endorse.errorOwnPersona":
    "You can't endorse a persona you own or co-own.",
  "hero.endorse.errorGone":
    "This persona isn't available to endorse any more. Reload the page to see its current state.",
  "hero.endorse.endorsedByNames": "Endorsed by {names}",

  // Endorse-with-note modal (EndorseSubprofileModal, EndorseSubprofileModalParts)
  "hero.endorse.modal.ariaLabel": "Endorse {name}",
  "hero.endorse.modal.eyebrow": "Add your endorsement",
  "hero.endorse.modal.title": "Endorse <em>{name}</em>",
  "hero.endorse.modal.sub":
    "An endorsement is you, publicly, backing {name}'s work. Add a note if you like. A word on what they're great at means more than the number alone.",
  "hero.endorse.modal.noteLabel": "Your note",
  "hero.endorse.modal.optional": "optional",
  "hero.endorse.modal.notePlaceholder":
    "What makes {name} worth endorsing? What should other people know?",
  "hero.endorse.modal.noteOptional": "Optional, but a note means more",
  "hero.endorse.modal.charsCount_one": "{count} character",
  "hero.endorse.modal.charsCount_other": "{count} characters",
  "hero.endorse.modal.cancel": "Cancel",
  "hero.endorse.modal.save": "Save note",
  "hero.endorse.modal.withdraw": "Withdraw endorsement",
  "hero.endorse.modal.sending": "Saving…",
  "hero.endorse.modal.you": "You",
  "hero.endorse.modal.savedToast": "Your note is saved.",
  "hero.endorse.modal.withdrawnToast": "Your endorsement was withdrawn.",
  "hero.endorse.modal.success.title":
    "Thank you for your <em>endorsement</em>.",
  "hero.endorse.modal.success.body":
    "Your face just joined <b>{name}</b>'s endorsers. That's how good work travels here. Person by person, name by name.",
  "hero.endorse.modal.success.doneCta": "Done",

  // Follow control (SubprofileFollow)
  "hero.follow.cta": "Follow",
  "hero.follow.following": "Following",
  "hero.follow.count_one": "{count} follower",
  "hero.follow.count_other": "{count} followers",
  "hero.follow.error": "We couldn't save that just now. Try again.",

  // Share control (SubprofileShare, MySubprofilesPage)
  "share.cta": "Share",
  "share.ariaLabel": "Share this persona",
  // Toast of last resort when the share URL resolves to null, and the
  // accessible name of the DISABLED Share button on an addressless persona.
  // The aria one REPLACES the name, so it reads as a whole label. PRD-206.
  "share.noAddressYet":
    "This persona has no address yet, so there is nothing to share.",
  "share.noAddressAria":
    "Share this persona. Unavailable until it has an address.",
  "share.draftAria": "Share this persona. Unavailable until it's published.",
  "share.draftNotLive":
    "This persona is still a draft, so its link doesn't open for anyone else yet. Publish it to share it.",
  "share.copied": "Link copied",
  "share.copyFailed":
    "Your browser wouldn't let us copy that. The link is right there, select it and copy it by hand.",
  "share.copyFailedWithUrl":
    "Your browser wouldn't let us copy that. Here is the link: {url}",
  "share.resolvingAddress":
    "One moment, we're looking up this persona's address.",

  // Share-card modal (SubprofileShareCard) + QR code (SubprofileQR) —
  // entry points in SubprofileHero (public) and MySubprofilesPage (owner).
  "shareCard.title": "Take it with you",
  "shareCard.subtitle":
    "Scan to open {name}'s page on another device, or save the details below.",
  "shareCard.download": "Download contact card",
  "shareCard.qrAria": "QR code linking to {name}'s persona page",
  "shareCard.copyLink": "Copy link",
  "qr.error": "Couldn't generate a QR code. Here's the link instead.",

  // Featured item spotlight (SubprofileSpotlight)
  "spotlight.eyebrow": "Start here",
  "spotlight.open": "Open",
  "spotlight.nextEvent": "Next event",
  "spotlight.fromArchive": "From the archive",
  "spotlight.comingUp": "Coming up",
  "spotlight.eventDetails": "See the event",

  // Collaborator credits on a public item (ItemCollaborators, in
  // SubprofileSections; also SubprofileSpotlight's featured-item credits)
  "collab.with": "with",

  // Section item rows (SubprofileItemRow) — stage-skin gig details.
  "row.doors": "Doors {doors}",
  "row.ticketAria": "Buy tickets for {title}",
  "row.played": "Played",

  // Section item tiles (SubprofileItemTile) — visual-section grid; the
  // "plate" number is studio-skin decoration (CSS-hidden elsewhere).
  "tile.plate": "Pl. {number}",

  // Caption-less gallery section (SubprofileSections) — per-photo alt text,
  // since these tiles carry no title/subtitle of their own.
  galleryPhotoAlt: "{name}, gallery photo {number}",
  // Clickable gallery cell + the full-screen gallery lightbox (GalleryLightbox).
  galleryPhotoOpen: "Open {name}'s photo {number} full-screen",
  galleryLightboxLabel: "{name}'s photos",

  // Gallery-section editor cap (SubprofileSectionEditor) — shown in place of
  // the Add affordance once the universal gallery section hits its 6-photo max.
  galleryFull: "6 photos maximum",

  // Add-photos-to-gallery modal (multi-add) — device upload + past-uploads
  // picker, shown from the gallery section's Add affordance.
  "gallery.addTitle": "Add photos",
  "gallery.remaining": "Add up to {count} more",
  "gallery.fromDevice": "Upload from device",
  "gallery.uploading": "Uploading… {percent}%",
  "gallery.pastUploads": "Your past uploads",
  "gallery.empty": "Nothing uploaded yet. Add from your device above.",
  "gallery.loadError": "Couldn't load your uploads.",
  "gallery.retry": "Try again",
  "gallery.selectPhoto": "Add this photo",
  "gallery.deselectPhoto": "Remove this photo",
  "gallery.inUse": "In use",
  "gallery.addCta": "Add {count} to gallery",
  "gallery.someSkipped": "Only {count} could be added. The gallery holds 6.",

  // Public persona page (SubprofilePage.tsx)
  "page.loading": "Loading persona…",
  "page.ownerTie": "Another persona from <em>{name}</em>",
  "page.notFoundTitle": "This persona isn't here",
  "page.notFoundMetaTitle": "Persona not found · QueerPulse",
  "page.notFoundDescription":
    "It may have been unpublished, kept private, or this link could be out of date. Nothing's wrong on your end.",
  "page.notFoundAction": "Browse personas",
  "page.previewBanner":
    "You're seeing this persona as a <strong>visitor</strong> does.",
  "page.exitPreview": "Exit preview",

  // The other three "can't show you this" walls (SubprofilePageStates) —
  // built and ready, not yet reachable from the current data layer (see
  // subprofilePageStates.data.ts for why).
  "pageState.private.title": "This persona is private",
  "pageState.private.description":
    "Its owner keeps this one to themselves for now. Nothing's wrong on your end.",
  "pageState.private.action": "Browse the directory",
  "pageState.membersOnly.title": "Members only",
  "pageState.membersOnly.description":
    "This persona is visible to signed-in members of the community.",
  "pageState.membersOnly.action": "Sign in",
  "pageState.removed.title": "This persona was taken down",
  "pageState.removed.description":
    "It no longer meets our community guidelines and isn't visible anymore.",
  "pageState.removed.action": "Read the guidelines",

  // Owner-viewing-own-draft banner (SubprofileDraftBanner) — built, not yet
  // wired (see the component's own doc comment for why).
  "draftBanner.message": "Draft. Nobody else can open this address yet.",
  "draftBanner.readiness": "{ready} of {total} ready to publish",
  "draftBanner.edit": "Edit",
  "draftBanner.publish": "Publish",
  // CreatorDraftNotice in the persona editor while the persona is a draft
  "creatorDraftNote.body":
    "Our team can see this persona while it's a draft, so we can help if you get stuck",

  // Dashboard card's draft-readiness ring (SideReadinessRing, Phase 2) —
  // accessible name for the `.ring`; the visible `<i>` shows the bare
  // number, this spells out what it means.
  "ring.ariaLabel": "{pct}% complete",

  // Dashboard card (SideCard, Phase 2 Task 5) — copy not already covered by
  // `mine.*` (name fallback, endorsement/follower counts, Edit/Delete),
  // `share.*` (Share), `status.*` (Draft), or `link.*`/`availability.*` (the
  // tie/avail pill labels).
  "side.noTagline": "No line yet",
  "side.statusLive": "Live",
  "side.viewCta": "View",
  // Above the dashboard card action row when View and Share are disabled,
  // and the `aria-describedby` target for both. "View" and "Share" here must
  // match `side.viewCta` and `share.cta` in each language. PRD-206.
  "side.noAddressNote":
    "No address yet. Give it a handle and publish it, and View and Share come alive.",
  "side.thingsLeft_one": "{count} thing left",
  "side.thingsLeft_other": "{count} things left",
  "side.readyToPublish": "Ready to publish",
  "side.coOwners": "{count} co-owners",

  // Affiliations ("Part of") — public section (SubprofileAffiliations) and
  // the owner editor (SubprofileAffiliationsEditor, SubprofileAffiliationRow).
  // `role` is a PRESET, PERSISTED field (AFFILIATION_ROLE_KEYS in
  // affiliations.data.ts) — label-key indirection, same pattern as `kind`.
  // Foot endorser-quote preview (SubprofileAffiliations) — "See all N" opens
  // SubprofilePeopleModal in its endorsements mode.
  "foot.seeAllEndorsements_one": "See all {count} endorsement",
  "foot.seeAllEndorsements_other": "See all {count} endorsements",

  "affiliation.heading": "Part of",
  "affiliation.type.event": "Event",
  "affiliation.type.community": "Community",
  "affiliation.role.performing": "Performing",
  "affiliation.role.attending": "Attending",
  "affiliation.role.hosting": "Hosting",
  "affiliation.role.member": "Member",
  "affiliation.role.mod": "Mod",
  "affiliation.role.founder": "Founder",

  "affiliationsEditor.title": "Part of",
  "affiliationsEditor.note":
    "Link this persona to communities you're in and events you're going to.",
  "affiliationsEditor.empty":
    "Nothing linked yet. Add an event or community below.",
  "affiliationsEditor.typeLabel": "Type",
  "affiliationsEditor.roleLabel": "Role",
  "affiliationsEditor.targetLabel.event": "Event",
  "affiliationsEditor.targetLabel.community": "Community",
  "affiliationsEditor.targetPlaceholder.event": "Choose an event",
  "affiliationsEditor.targetPlaceholder.community": "Choose a community",
  "affiliationsEditor.optionsLoading": "Loading your events and communities…",
  "affiliationsEditor.optionsError":
    "We couldn't load your events and communities.",
  "affiliationsEditor.optionsUnavailable": "Not available right now",
  "affiliationsEditor.retry": "Try again",
  "affiliationsEditor.noOptions.community":
    "You're not in any communities yet.",
  "affiliationsEditor.noOptions.event": "You're not going to any events yet.",
  "affiliationsEditor.allLinked.community":
    "You've linked every community you're in.",
  "affiliationsEditor.allLinked.event":
    "You've linked every event you're going to.",
  "affiliationsEditor.browse.community": "Browse communities",
  "affiliationsEditor.browse.event": "Browse events",
  "affiliationsEditor.eventOptionLabel": "{name} ({date})",
  "affiliationsEditor.add": "Add a link",
  "affiliationsEditor.capHint": "That's the most links you can add.",

  // Co-owners panel (SubprofileOwnersPanel, in the editor)
  "owners.title": "Co-owners",
  "owners.note": "Everyone here can edit this persona together.",
  "owners.creatorTag": "Creator",
  "owners.youTag": "You",
  "owners.pendingHeading": "Pending invites",
  "owners.inviteCta": "Invite a co-owner",
  "owners.revokeAria": "Revoke the invite to {name}",
  "owners.toastRevoked": "Invite revoked",
  "owners.toastRevokeError": "We couldn't revoke that just now. Try again.",
  "owners.leaveCta": "Leave persona",
  "owners.leaveModalTitle": "Leave this persona?",
  "owners.leaveModalBody":
    "You'll lose the ability to edit it. The other co-owners keep everything as it is.",
  "owners.leaveModalBodyCreator":
    "You'll lose editing access. The co-owner who's been here longest becomes the creator and can change its address or visibility, or delete it.",
  "owners.leaveModalBodyCreatorHandleNamed":
    "You'll lose editing access. The co-owner who's been here longest becomes the creator. Because /p/{handle} includes @{creator}, the persona moves to an address under their name, and links to /p/{handle} stop working.",
  "owners.leaveModalKeep": "Stay",
  "owners.leaveModalConfirm": "Leave",
  "owners.leaveModalLeaving": "Leaving…",
  "owners.toastLeft": "You've left this persona",
  "owners.toastLeaveError": "We couldn't do that just now. Try again.",
  "owners.removeAria": "Remove {name} as a co-owner",
  "owners.removeConfirmTitle": "Remove {name}?",
  "owners.removeConfirmBody":
    "{name} loses every bit of access to this persona: editing, publishing, invites. They keep nothing. You can invite them back later if you want to.",
  "owners.removeConfirmAction": "Remove co-owner",
  "owners.toastRemoved": "{name} no longer co-owns this persona",
  "owners.toastRemoveError": "We couldn't remove them just now. Try again.",

  // Invite-a-co-owner modal (InviteCoOwnerModal)
  "invite.title": "Invite a co-owner",
  "invite.sub": "They'll need to accept before they can manage this persona.",
  "invite.searchPlaceholder": "Search your connections",
  "invite.allListedTaken":
    "Everyone who matches is already a co-owner or invited.",
  "invite.inviting": "Inviting…",
  "invite.toastSent":
    "Invite sent. They'll need to accept before they can manage this persona.",
  "invite.toastError": "We couldn't send that invite. Try again.",
  "invite.toastBlocked": "You can't invite this member. Try someone else.",

  // Invite-a-co-owner modal — disclosure/confirm step (IDN-2): shown before
  // the invite actually sends, so accepting a co-owner invite is never a
  // surprise about how much access it grants or, for an Unlinked persona,
  // what it reveals.
  "invite.confirmTitle": "Before you send this invite",
  "invite.confirmBack": "Back",
  "invite.confirmSend": "Send invite",
  "invite.disclosureAccessTitle": "Full management access",
  "invite.disclosureAccessBody":
    "Once {name} accepts, they'll be able to edit, publish and manage every part of this persona, the same as you can. This is the only access level co-owners get.",
  "invite.disclosureIdentityTitle": "This reveals your identity",
  "invite.disclosureIdentityBody":
    "This persona is Unlinked, so people who follow it can't tell it's yours. Accepting this invite is different: {name} will be able to see your real account the moment they accept.",
  "invite.acknowledgeLinked":
    "I understand {name} will get full management access to this persona.",
  "invite.acknowledgeUnlinked":
    "I understand {name} will get full management access to this persona, and will be able to see my real identity.",

  // Incoming co-owner invites banner (PersonaInvitesBanner, on MySubprofilesPage)
  "invites.regionLabel": "Invitations to co-own a persona",
  "invites.message": "{inviter} invited you to co-own <em>{persona}</em>",
  "invites.accept": "Accept",
  "invites.accepting": "Accepting…",
  "invites.decline": "Decline",
  "invites.declining": "Declining…",
  "invites.toastAccepted": "You now co-own {name}",
  "invites.toastAcceptError": "We couldn't accept that invite. Try again.",
  "invites.toastAcceptBlocked": "This invite is no longer available.",
  "invites.toastDeclined": "Invite declined",
  "invites.toastDeclineError": "We couldn't decline that invite. Try again.",

  // Accept-invite disclosure/confirm step (IDN-2): shown before an incoming
  // co-owner invite is actually accepted, the invitee-side twin of
  // InviteCoOwnerModal's send-side confirm step above. Accepting is never a
  // surprise about the access it grants or, for an Unlinked persona, what it
  // reveals about the person accepting.
  "invites.confirmTitle": "Before you accept",
  "invites.confirmSub": "About co-owning {name}",
  "invites.confirmCancel": "Not yet",
  "invites.confirmAccept": "Accept invite",
  "invites.disclosureAccessTitle": "Full management access",
  "invites.disclosureAccessBody":
    "Accepting gives you the same full access as {name}'s other co-owners: you'll be able to edit, publish and manage every part of it. This is the only access level co-owners get, there's no view-only tier.",
  "invites.disclosureIdentityTitle": "This reveals your identity",
  "invites.disclosureIdentityBody":
    "{name} is Unlinked, so people who follow it can't tell who runs it. Accepting this invite is different: your real account becomes visible to its other co-owners the moment you accept, and theirs becomes visible to you.",
  "invites.acknowledgeLinked":
    "I understand accepting gives me full management access to {name}.",
  "invites.acknowledgeUnlinked":
    "I understand accepting gives me full management access to {name}, and reveals my real identity to its other co-owners.",

  // Report modal (SubprofileReportModal) + persona-specific reasons
  // (subprofileReportModal.data.ts) — every reason still maps to a stable,
  // existing ReasonCode (see that file's own doc comment), so this is purely
  // display copy layered over the shared /reports taxonomy.
  "reportModal.title": "Report {name}?",
  "reportModal.lead":
    "Reports are reviewed by our moderation team. Your name is never shared with the person you're reporting.",
  "reportModal.reasonLabel": "What's the concern?",
  "reportModal.reasons.impersonating": "Impersonating",
  "reportModal.reasons.paymentNeverConfirmed":
    "Took my payment and did not confirm it",
  "reportModal.reasons.hateOrHarassment": "Hate or harassment",
  "reportModal.reasons.discrimination": "Discrimination or misgendering",
  "reportModal.reasons.notReal": "Not a real practice or service",
  "reportModal.reasons.sexualContent": "Sexual content without a warning",
  "reportModal.reasons.spam": "Spam",
  "reportModal.reasons.somethingElse": "Something else",
  "reportModal.noteLabel": "Anything else? (optional)",
  "reportModal.notePlaceholder":
    "Add any detail that might help a moderator review this.",
  "reportModal.cancelCta": "Cancel",
  "reportModal.submitCta": "Send report",
  "reportModal.submitting": "Sending…",
  "reportModal.error": "We couldn't send that report. Try again.",
  "reportModal.success.title": "Report sent",
  "reportModal.success.body":
    "Thank you. A moderator will review this persona. We may contact you for more detail, but we'll never share your report with them.",
  "reportModal.success.doneCta": "Done",

  // People modal (SubprofilePeopleModal) — followers / endorsers list,
  // opened from the hero's ".pp-meta" buttons and the foot's "See all N".
  "peopleModal.followersTitle_one": "{count} follower",
  "peopleModal.followersTitle_other": "{count} followers",
  "peopleModal.endorsementsTitle_one": "{count} endorsement",
  "peopleModal.endorsementsTitle_other": "{count} endorsements",
  "peopleModal.loading": "Loading…",
  "peopleModal.noEndorsements": "No endorsements yet",
  "peopleModal.noFollowers": "No followers yet",
  "peopleModal.noNote": "Endorsed without a note",
  "peopleModal.removeAriaLabel": "Remove your endorsement of {name}",
  "peopleModal.removeError": "We couldn't remove that just now. Try again.",
  "peopleModal.followersPrivateTitle": "Followers are private",
  "peopleModal.followersPrivateBody":
    "Only the owner of {name} can see who follows. For everyone else, following stays anonymous. Your name never shows up here.",

  // Skin-specific extras (SubprofileSkinExtras + skins/*.tsx) — the
  // per-family blocks the Phase-1 design tree calls SkinExtras.
  "skinExtras.stage.nextUpLabel": "Next up",
  "skinExtras.stage.bookerTitle": "For bookers",
  "skinExtras.stage.bookerFee": "Fee",
  "skinExtras.stage.bookerRider": "Rider",
  "skinExtras.stage.bookerPress": "Press",
  "skinExtras.stage.bookerContact": "Contact",

  "skinExtras.studio.checklistTitle": "Checklist",
  "skinExtras.studio.plateLabel": "Plate {n}",
  "skinExtras.studio.previous": "Previous work",
  "skinExtras.studio.next": "Next work",

  "skinExtras.page.excerptFrom": "From",

  "skinExtras.workshop.scaleLabel": "Not to scale",

  "skinExtras.practice.fee": "Fee",
  "skinExtras.practice.sliding": "Sliding scale",
  "skinExtras.practice.length": "Session length",
  "skinExtras.practice.languages": "Languages",
  "skinExtras.practice.mode": "Format",
  "skinExtras.practice.next": "Next availability",
  "skinExtras.practice.firstSessionTitle": "What a first session looks like",
  "skinExtras.practice.accessTitle": "The room itself",
  "skinExtras.practice.referralsNote":
    "No public testimonials. Client confidentiality comes first. These are simply people who've referred others here.",
  "skinExtras.practice.approachTitle": "How I work",
  "skinExtras.practice.trainingTitle": "Training & qualifications",
  "skinExtras.practice.feesTitle": "Fees",
  "skinExtras.practice.venueTitle": "Where I practise",
  "skinExtras.practice.availabilityTitle": "Availability",
  "skinExtras.practice.availabilitySlot": "Sessions usually start at {time}",
  "skinExtras.practice.availabilityOpen": "Open",
  "skinExtras.practice.availabilityFull": "Full",
  "skinExtras.practice.vouchesTitle": "Vouched for by the community",

  "skinExtras.chart.skyNowLabel": "The sky today",
  "skinExtras.chart.birthDataTitle": "What I need from you",
  "skinExtras.chart.birthDate": "Date",
  "skinExtras.chart.birthTime": "Time",
  "skinExtras.chart.birthPlace": "Place",
  "skinExtras.chart.ethicsTitle": "What a reading is not",
  // Expanded skin extras (personas expansion — chair/runway/gallery/history/collective/classroom render blocks)
  "skinExtras.chair.rate": "Price",
  "skinExtras.chair.walkins": "Walk-ins",
  "skinExtras.chair.where": "Where",
  "skinExtras.chair.quiet": "Quiet hours",
  "skinExtras.chair.beforeYouSitTitle": "Before you sit down",
  "skinExtras.runway.creditsTitle": "Credits",
  "skinExtras.runway.press": "Press",
  "skinExtras.runway.stockists": "Stocked at",
  "skinExtras.runway.made": "Made",
  "skinExtras.runway.contact": "Direct",
  "skinExtras.gallery.onViewLabel": "Now on view",
  "skinExtras.gallery.visitTitle": "Visiting",
  "skinExtras.gallery.hours": "Hours",
  "skinExtras.gallery.address": "Address",
  "skinExtras.gallery.access": "Access",
  "skinExtras.gallery.admission": "Admission",
  "skinExtras.history.recordTitle": "The record itself",
  "skinExtras.history.held": "Held at",
  "skinExtras.history.access": "Access",
  "skinExtras.history.consent": "Consent",
  "skinExtras.history.gapsLabel": "Where the record is thin",
  "skinExtras.collective.nextLabel": "Next",
  "skinExtras.collective.principlesTitle": "How we work",
  "skinExtras.classroom.cost": "Cost",
  "skinExtras.classroom.materials": "Materials",
  "skinExtras.classroom.where": "Where & when",
  "skinExtras.classroom.extras": "Also",
  "skinExtras.classroom.promisesTitle": "What you leave with",
  "skinExtras.quest.title": "At the table",
  "skinExtras.quest.format": "Format",
  "skinExtras.quest.where": "Where",
  "skinExtras.quest.systems": "Systems",
  "skinExtras.quest.price": "Price",
  "skinExtras.quest.safetyTitle": "Safety tools",

  // Rich poem editor + reader (poet kind, page skin) — structured stanza/
  // break/note blocks with inline italic/bold formatting.
  "poem.editor.label": "Poem",
  "poem.editor.stanzaPlaceholder": "Write a stanza. Press Enter for a new line",
  "poem.editor.notePlaceholder": "An epigraph or dedication",
  "poem.editor.addStanza": "Stanza",
  "poem.editor.addBreak": "Section break",
  "poem.editor.addNote": "Note",
  "poem.editor.moveUp": "Move block up",
  "poem.editor.moveDown": "Move block down",
  "poem.editor.remove": "Remove block",
  "poem.editor.dragToReorder": "Drag to reorder",
  "poem.editor.blockLabel.stanza": "Stanza {index} of {total}",
  "poem.editor.blockLabel.note": "Note",
  "poem.editor.blockLabel.break": "Section break",
  "poem.editor.italic": "Italic",
  "poem.editor.bold": "Bold",
  "poem.editor.toolbarAria": "Text formatting",
  "poem.editor.tabEdit": "Edit",
  "poem.editor.tabPreview": "Preview",
  "poem.editor.paneToggleAria": "Editor view",
  "poem.editor.resplit.title": "This poem's line breaks may have been lost",
  "poem.editor.resplit.body":
    "This looks like an older poem saved as one long line. We can suggest new line breaks from its punctuation. You'll still be able to edit them afterwards.",
  "poem.editor.resplit.action": "Re-split into lines",
  "poem.row.openAria": "Read the poem “{title}”",
  "poem.row.openPrefix": "Read the poem",
  "event.row.openPrefix": "Open event",
  "poem.reader.withLabel": "With {names}",
  "poem.reader.sectionBreak": "Section break",
  "poem.reader.copyLinkAria": "Copy link to the poem “{title}”",
  "poem.reader.copy": "Copy poem",
  "poem.reader.copied": "Poem copied",
  "poem.reader.previous": "Previous poem",
  "poem.reader.next": "Next poem",
  "poem.reader.position": "{index} of {total}",
  "poem.reader.textSize": "Text size",
  "poem.reader.textSmaller": "Make the text smaller",
  "poem.reader.textLarger": "Make the text larger",
  "poem.reader.poemsBy": "Poems by {name}",
  "poem.reader.allPoems": "All poems",
  "poem.reader.byName": "by {name}",
  // Event detail sheet (collective events/nights)
  "event.sheet.dialogLabel": "{title}, event details",
  "event.sheet.close": "Close",
  "event.sheet.lineup": "Line-up",
  "event.sheet.addToCalendar": "Add to calendar",
  "event.sheet.calendarBlocked":
    "Your browser would not let us save the calendar file. Check that downloads are allowed for this site.",
  "event.sheet.eventPage": "Event page",
  "event.sheet.tickets": "Tickets",
  "event.sheet.previous": "Previous event",
  "event.sheet.next": "Next event",
  "event.sheet.position": "{index} of {total}",

  // Poem translations/versions — several versions of one poem (e.g. original +
  // translations), cycled through tabs in the editor and the reader.
  "poem.versions.add": "Add a translation",
  "poem.versions.untitled": "Version {index}",
  "poem.versions.namePlaceholder": "e.g. Português, English, Original",
  "poem.versions.nameAria": "Translation name",
  "poem.versions.makeDefault": "Make default",
  "poem.versions.remove": "Remove translation",
  "poem.versions.tablistAria": "Poem translations",
  "poem.versions.readerAria": "Choose a translation",

  // Public copyright + provenance footer (WorkRightsFooter, protect-your-work Task 3)
  "rights.copyright": "© {year}. All rights reserved.",
  "rights.firstPublished": "First published on QueerPulse · {date}",
  // The Poster skin's page foot (PersonaPosterColophon)
  "colophon.poster.producingSince": "producing since {year}",
  "colophon.poster.organisingSince": "organising since {year}",
  "colophon.poster.eventCount_one": "{count} event",
  "colophon.poster.eventCount_other": "{count} events",

  // Skin-blocks editor (personas expansion — page-block editor pane, rail entry & field labels)
  "editorRail.skinBlocks": "Page blocks",
  "editorPane.skinBlocks.title": "Page blocks",
  "editorPane.skinBlocks.lede":
    "Everything on your page, in the order visitors read it. Work through it a chapter at a time.",
  "pending.area.skin": "Page blocks",
  "pending.skinEdited": "{field} updated",
  "skinBlock.addItem": "Add",
  "skinBlock.moveUp": "Move up",
  "skinBlock.moveDown": "Move down",
  "skinBlock.lineLabel": "{label} {index}",
  "skinBlock.stage.booker.title": "For bookers",
  "skinBlock.stage.booker.fee": "Fee",
  "skinBlock.stage.booker.rider": "Rider",
  "skinBlock.stage.booker.press": "Press",
  "skinBlock.stage.booker.contact": "Contact",
  "skinBlock.page.excerpt.title": "Excerpt",
  "skinBlock.page.excerpt.from": "Attribution",
  "skinBlock.page.excerpt.lines": "Excerpt lines",
  "skinBlock.page.colophon.title": "Colophon",
  "skinBlock.table.menuMeta.title": "Menu details",
  "skinBlock.table.menuMeta.no": "Heading",
  "skinBlock.table.menuMeta.when": "Hours",
  "skinBlock.table.menuMeta.practical": "Practical notes",
  "skinBlock.practice.practical.title": "Practical details",
  "skinBlock.practice.practical.fee": "Fee",
  "skinBlock.practice.practical.sliding": "Sliding scale",
  "skinBlock.practice.practical.length": "Session length",
  "skinBlock.practice.practical.languages": "Languages",
  "skinBlock.practice.practical.mode": "Format",
  "skinBlock.practice.practical.next": "Next availability",
  "skinBlock.practice.practical.feeRetiredHelper":
    "Older field. Move this into Fees, then clear it.",
  "skinBlock.practice.practical.slidingRetiredHelper":
    "Older field. Move this into Fees, then clear it.",
  "skinBlock.practice.practical.nextRetiredHelper":
    "Older field. Move this into the availability calendar, then clear it.",
  "skinBlock.practice.training.retiredHelper":
    "Older field. Move this into Credentials, then clear it.",
  "skinBlock.practice.training.retiredHelperTrainings":
    "Older field. Move this into Trainings, then clear it.",
  "skinBlock.practice.firstSession.title": "What a first session looks like",
  "skinBlock.practice.firstSession.stepTitle": "Step title",
  "skinBlock.practice.firstSession.body": "What happens",
  "skinBlock.practice.access.title": "The room itself",
  "skinBlock.practice.referrals.title": "Referrals",
  "skinBlock.practice.referrals.name": "Name",
  "skinBlock.practice.referrals.note": "Note",
  "skinBlock.practice.approach.title": "How I work",
  "skinBlock.practice.training.title": "Training & qualifications",
  "skinBlock.practice.feeSchedule.title": "Fees",
  "skinBlock.practice.feeSchedule.label": "Label",
  "skinBlock.practice.feeSchedule.value": "Amount",
  "skinBlock.practice.venue.title": "Where I practise",
  "skinBlock.practice.venue.name": "Place name",
  "skinBlock.practice.venue.lines": "Address lines",
  "skinBlock.practice.availability.title": "Availability",
  "skinBlock.practice.availability.startDate": "Calendar starts (a Monday)",
  "skinBlock.practice.availability.slotTime": "Session start time",
  "skinBlock.practice.availability.help":
    "Tap a day to cycle it: free, then full, then no sessions.",
  "skinBlock.practice.availability.cellLabel": "Slot {slot}: {state}",
  "skinBlock.practice.availability.state_open": "free",
  "skinBlock.practice.availability.state_full": "full",
  "skinBlock.practice.availability.state_off": "no sessions",
  "skinBlock.chart.sky.title": "The sky today",
  "skinBlock.chart.sky.moon": "Moon",
  "skinBlock.chart.sky.phase": "Phase",
  "skinBlock.chart.sky.note": "Note",
  "skinBlock.chart.birthData.title": "What I need from you",
  "skinBlock.chart.birthData.date": "Date",
  "skinBlock.chart.birthData.time": "Time",
  "skinBlock.chart.birthData.place": "Place",
  "skinBlock.chart.birthData.note": "Note",
  "skinBlock.chart.ethics.title": "What a reading is not",
  "skinBlock.chair.chair.title": "At the chair",
  "skinBlock.chair.chair.rate": "Rate",
  "skinBlock.chair.chair.walkins": "Walk-ins",
  "skinBlock.chair.chair.where": "Where",
  "skinBlock.chair.chair.quiet": "Quiet hours",
  "skinBlock.chair.beforeYouSit.title": "Before you sit down",
  "skinBlock.runway.credits.title": "Credits",
  "skinBlock.runway.credits.press": "Press",
  "skinBlock.runway.credits.stockists": "Stockists",
  "skinBlock.runway.credits.made": "Made with",
  "skinBlock.runway.credits.contact": "Direct",
  "skinBlock.gallery.onView.title": "Now on view",
  "skinBlock.gallery.onView.showTitle": "Title",
  "skinBlock.gallery.onView.artist": "Artist",
  "skinBlock.gallery.onView.dates": "Dates",
  "skinBlock.gallery.onView.room": "Room",
  "skinBlock.gallery.visit.title": "Visiting",
  "skinBlock.gallery.visit.hours": "Hours",
  "skinBlock.gallery.visit.address": "Address",
  "skinBlock.gallery.visit.access": "Access",
  "skinBlock.gallery.visit.admission": "Admission",
  "skinBlock.history.record.title": "The record itself",
  "skinBlock.history.record.held": "Held at",
  "skinBlock.history.record.access": "Access",
  "skinBlock.history.record.consent": "Consent",
  "skinBlock.history.record.gaps": "Gaps",
  "skinBlock.collective.nextAction.title": "Next",
  "skinBlock.collective.nextAction.what": "What",
  "skinBlock.collective.nextAction.when": "When",
  "skinBlock.collective.nextAction.where": "Where",
  "skinBlock.collective.principles.title": "How we work",
  "skinBlock.classroom.fees.title": "Fees",
  "skinBlock.classroom.fees.cost": "Cost",
  "skinBlock.classroom.fees.materials": "Materials",
  "skinBlock.classroom.fees.where": "Where",
  "skinBlock.classroom.fees.extras": "Extras",
  "skinBlock.classroom.fees.note": "Note",
  "skinBlock.classroom.promises.title": "What you leave with",

  // Editor rail (EditorRail, editorRail.data.ts) — Phase 3's grouped left
  // nav: This side / Content / People / Publish.
  "editorRail.navLabel": "Persona editor navigation",
  "editorRail.backLink": "Back to your personas",
  "editorRail.collapse": "Collapse sidebar",
  "editorRail.expand": "Expand sidebar",
  "editorRail.collapseShort": "Collapse",
  "editorRail.thisSide": "This persona",
  "editorRail.identity": "Identity",
  "editorRail.presence": "Presence & contact",
  "editorRail.address": "Address & reach",
  "editorRail.content": "Content",
  "editorRail.people": "People",
  "editorRail.publishGroup": "Publish",
  "editorRail.getItLive": "Get it live",
  "editorRail.dangerGroup": "Danger zone",
  "editorRail.deletePersona": "Delete persona",

  // Mobile pane switcher (EditorPaneSwitcher, EditorPaneSheet) — the sticky bar
  // that replaces the rail on phones, and the sheet listing every pane.
  "editorSwitch.title": "Jump to a section",
  "editorSwitch.previous": "Previous section",
  "editorSwitch.next": "Next section",

  // Editor pane headers (EditorPaneRouter, editorPaneHeaders.data.ts) — the
  // h2 + lede shown above each rail pane, except the per-section Content
  // panes, which title themselves off the section's own `section.*` label.
  "editorPane.identity.title": "Identity",
  "editorPane.identity.lede":
    "The name, avatar, tagline and bio that introduce this persona.",
  "editorPane.presence.title": "Presence",
  "editorPane.presence.lede":
    "Cover image, accent colour, availability and social links.",
  "editorPane.address.title": "Address",
  "editorPane.address.lede":
    "Choose how people find this persona, and who can see it.",
  "editorPane.content.lede":
    "Add the pieces of work that make up this section.",
  "editorPane.publish.title": "Publish",
  "editorPane.publish.lede": "Check what's left, then take this persona live.",
  "editorPane.danger.title": "Delete persona",
  "editorPane.danger.lede":
    "The actions here cannot be undone. Nothing on this page changes until you confirm.",

  // Docked live preview (EditorPreview) — mirrors the persona's public page
  // inside the editor shell.
  "editorPreview.label": "Live preview",
  "editorPreview.chapterEmpty":
    "{title} isn't on your page yet. Add something and it shows up here.",
  "editorPreview.chapterEmptyStudio":
    "{title} isn't on your page yet. Upload a release in Studio and it shows up here.",
  "editorPreview.openLive": "Open live",
  "editorPreview.openDraftPage": "Open draft page",
  // Mobile / Desktop switch in the preview bar (PreviewDeviceToggle).
  "editorPreview.device.label": "Preview size",
  "editorPreview.device.mobile": "Mobile",
  "editorPreview.device.desktop": "Desktop",

  // Sticky savebar (EditorSavebar) — owns only the preview toggle; every
  // pane still saves with its own button (see the component's doc comment).
  "editorSavebar.status": "No unsaved changes",
  "editorSavebar.hidePreview": "Hide preview",
  "editorSavebar.showPreview": "Show preview",

  // Global "Save all" pending-changes list (EditorSavebar) — replaces the
  // per-section save buttons with one running list of everything unsaved
  // across the editor, grouped by rail area, plus a single save/discard pair.
  "pending.area.meta": "This side",
  "pending.area.socials": "Social links",
  "pending.area.affiliations": "Part of",
  "pending.metaEdited": "{field} edited",
  "pending.metaImage": "{field} changed",
  "pending.metaImageRemoved": "{field} removed",
  "pending.rowSummary": "{area}: {summary}",
  "pending.count.added": "{count} added",
  "pending.count.removed": "{count} removed",
  "pending.count.edited": "{count} edited",
  "pending.count.reordered": "reordered",
  "pending.more": "+{count} more",
  "pending.savedToast": "Saved {count} changes",
  "pending.saveAll": "Save all changes ({count})",
  "pending.saving": "Saving…",
  "pending.discardAll": "Discard all",
  "pending.saveError": "Couldn't save {areas}",
  "pending.heading": "Unsaved changes",
  // Phone savebar: the collapsed one-line stand-in for the itemized list.
  "pending.compactSummary": "{count} unsaved",
  "pending.compactSave": "Save",
  "pending.compactDiscard": "Discard",
  "pending.field.displayName": "Name",
  "pending.field.tagline": "Tagline",
  "pending.field.bio": "Bio",
  "pending.field.avatarUrl": "Avatar",
  "pending.field.coverUrl": "Cover image",
  "pending.field.slug": "Address",
  "pending.field.handle": "Handle",
  "pending.field.link": "Visibility (linked)",
  "pending.field.visibility": "Who can see it",
  "pending.field.accent": "Accent",
  "pending.field.availability": "Availability",
  "pending.field.ctaLabel": "Button label",
  "pending.field.ctaUrl": "Button link",
  "pending.field.coverBleed": "Banner edge",
  "pending.field.studioHero": "Studio page layout",

  // Item drawer (SubprofileItemDrawer, EditorItemRow) — the collapsed row
  // list + right-anchored drawer that replaced the old always-open item
  // cards (formerly `SubprofileItemEditor`, now retired).
  "itemDrawer.addTitle": "Add to {section}",
  "itemDrawer.editTitle": "Edit this {section} item",
  "itemDrawer.cancel": "Cancel",
  "itemDrawer.discardTitle": "Throw this away?",
  "itemDrawer.discardBody":
    "You've written something here and it hasn't been saved yet. Close this and it's gone.",
  "itemDrawer.discardConfirm": "Throw it away",
  "itemDrawer.discardKeep": "Keep editing",
  "itemDrawer.saveNew": "Add",
  "itemDrawer.saveChanges": "Save changes",
  "itemDrawer.settingsLabel": "How it's shown and who's credited",
  // Live save-status line in the drawer footer (ItemDrawerFooter)
  "itemDrawer.status.new": "Not added yet",
  "itemDrawer.status.dirty": "Unsaved changes",
  "itemDrawer.status.clean": "No changes yet",
  "itemDrawer.status.needsTitle": "Add a title to save",
  "itemDrawer.status.needsPhoto": "Add a photo to save",
  "itemRow.edit": "Edit",

  // Protect this work (ProtectWorkSection): owner-only download/copy/email
  // of the item's authorship record, shown in the drawer once the item is
  // saved (see `authorshipRecord.ts` for the record content itself).
  "protect.heading": "Protect this work",
  "protect.blurb":
    "Download a dated record of your work and email it to yourself. It is independent proof you can keep.",
  "protect.download": "Download authorship record",
  "protect.copy": "Copy record",
  "protect.copied": "Copied to clipboard",
  "protect.email": "Email it to me",
  "protect.failed": "Could not generate the record. Please try again.",
  "protect.failedBuild":
    "Your browser can't build the record on this page, because it needs a secure (https) connection. Open the site over https and try again.",
  "protect.failedAction":
    "Your browser blocked that. Allow clipboard access or downloads for this site, then try again.",
  "protect.emailSubject": "Authorship record: {title}",
  // The downloadable/emailed record's own wording (rights/authorshipRecord.ts).
  // Only the labels translate; the values beside them (title, author,
  // timestamp, hash) are data, and the hash covers the work itself, so a
  // translated record verifies exactly like an English one.
  "protect.record.heading": "AUTHORSHIP RECORD: QueerPulse",
  "protect.record.work": "Work",
  "protect.record.author": "Author",
  "protect.record.firstPublished": "First published",
  "protect.record.contentHash": "Content SHA-256",
  "protect.record.canonicalForm":
    "Canonical form: title + plain-text body, LF-normalized, trimmed",

  // Version history (ItemRevisionHistoryModal): saved-revision list + view +
  // restore, opened from the "History" button in the item editor drawer once
  // an item is saved (Task 9's `useItemRevisions`/`useRestoreItemRevision`).
  "history.button": "History",
  "history.heading": "Version history",
  "history.view": "View",
  "history.restore": "Restore",
  "history.empty": "No earlier versions yet. Saved edits will appear here.",
  "history.restored": "Version restored",
  "history.restoreFailed": "Could not restore this version. Please try again.",
  "history.restoreGone":
    "That version no longer exists, so it can't be restored. Close this window and open the history again.",

  // Rich per-section fields (richFields.data.ts, rendered by
  // SubprofileItemDrawerFields) — gig details, visual-work medium/edition,
  // and project status/snippet, layered on top of the base `field.*` set.
  "richField.gigState.label": "Status",
  "richField.gigState.option.none": "Standard",
  "richField.gigState.option.sold_out": "Sold out",
  "richField.gigState.option.cancelled": "Cancelled",
  "richField.gigState.option.guest": "Guest set",
  "richField.venue.label": "Venue",
  "richField.venue.placeholder": "e.g. The Yard",
  "richField.doors.label": "Doors",
  "richField.doors.placeholder": "e.g. 9pm",
  "richField.ticketUrl.label": "Ticket link",
  "richField.ticketUrl.placeholder": "https://",
  "itemField.quickPicks": "Quick answers for {label}",
  "itemField.ownWords": "{label}, in your own words",
  "itemField.ownWordsPlaceholder": "Or write your own",
  "itemField.gameMaster.campaigns.title.placeholder": "e.g. The Thornwood Debt",
  "itemField.gameMaster.campaigns.subtitle.label": "Table status",
  "itemField.gameMaster.campaigns.subtitle.placeholder": "e.g. 2 seats open",
  "itemField.gameMaster.campaigns.subtitle.pick.recruiting": "Recruiting",
  "itemField.gameMaster.campaigns.subtitle.pick.oneSeat": "1 seat open",
  "itemField.gameMaster.campaigns.subtitle.pick.twoSeats": "2 seats open",
  "itemField.gameMaster.campaigns.subtitle.pick.full": "Full table",
  "itemField.gameMaster.campaigns.subtitle.pick.waitlist": "Waitlist open",
  "itemField.gameMaster.campaigns.subtitle.pick.break": "On a break",
  "itemField.gameMaster.campaigns.date.label": "When you play",
  "itemField.gameMaster.campaigns.date.placeholder":
    "e.g. Sundays, fortnightly",
  "itemField.gameMaster.campaigns.description.placeholder":
    "The premise, the system, and who it's a good fit for.",
  "itemField.gameMaster.sessions.title.placeholder":
    "e.g. One-shot night: Thirsty Sword Lesbians",
  "itemField.gameMaster.sessions.url.label": "Session page",
  "itemField.gameMaster.sessions.url.helper":
    "Optional. Where players read more. The sign-up link goes below.",
  "itemField.gameMaster.sessions.description.placeholder":
    "What you'll play, how long it runs, and whether characters are ready-made.",
  "itemDrawer.section.campaigns.add": "Add a campaign",
  "itemDrawer.section.campaigns.edit": "Edit campaign",
  "itemDrawer.section.sessions.add": "Add a session",
  "itemDrawer.section.sessions.edit": "Edit session",
  "richField.session.state.label": "Seats",
  "richField.session.state.open": "Seats open",
  "richField.session.state.full": "Table full",
  "richField.session.venue.label": "Where",
  "richField.session.venue.placeholder":
    "e.g. Biblioteca dos Anjos, or Foundry VTT",
  "richField.session.doors.label": "Starts at",
  "richField.session.ticketUrl.label": "Sign-up link",
  "gigState.tableFull": "Table full",
  "richField.medium.label": "Medium",
  "richField.medium.placeholder": "e.g. Oil on canvas",
  "richField.dimensions.label": "Dimensions",
  "richField.dimensions.placeholder": "e.g. 40 × 60 cm",
  "richField.edition.label": "Edition",
  "richField.edition.placeholder": "e.g. 3 of 10",
  "richField.workState.label": "Status",
  "richField.workState.option.none": "Standard",
  "richField.workState.option.shipped": "Shipped",
  "richField.workState.option.archived": "Archived",
  "richField.workState.option.in_progress": "In progress",
  "richField.snippet.label": "Code snippet",
  "richField.snippet.placeholder": "One line per snippet",

  // Address-change warning (AddressChangeWarningModal) — shown before a
  // PUBLISHED persona's address actually changes: switching linked/standalone,
  // or editing an already-live slug/handle.
  "addressWarning.switchTitle": "Change how this persona is found?",
  "addressWarning.editTitle": "Change this persona's address?",
  "addressWarning.noticeTitle": "This address is live",
  "addressWarning.noticeBody":
    "People already have links to {from}. Once you confirm, this persona moves to {to}.",
  "addressWarning.noticeBodyNewHandle":
    "This persona leaves {from}. It gets its new address once you choose a handle.",
  "addressWarning.oldLinksDie": "Old links to {path} stop working",
  "addressWarning.renameOldLinksForward":
    "Links to {path} forward to the new address for 30 days, then stop working",
  "addressWarning.handleReleased":
    "Your handle is held for 30 days, even from you, then anyone can claim it",
  "addressWarning.followersKept":
    "Your followers and endorsements stay exactly as they are",
  "addressWarning.cancel": "Keep the current address",
  "addressWarning.confirm": "Change address",
  "addressWarning.unlinkLossTitle":
    "Your followers and endorsements are removed for good",
  "addressWarning.unlinkLossTitleCounts":
    "{followers} and {endorsements} are removed for good",
  "addressWarning.unlinkLossBody":
    "That way nothing ties the new address back to you. This can't be undone.",
  "addressWarning.unlinkBackToDraft":
    "It goes back to draft until you choose a new handle and publish it again",
  "addressWarning.confirmUnlink": "Switch and remove followers",
  "addressWarning.renameNoticeTitle":
    "Your page moves to {to} as soon as you confirm",
  "editConflict.title": "This persona changed while you were editing",
  "editConflict.body":
    "Reload clears your unsaved edits here, so copy what you want to keep first.",
  "editConflict.reload": "Reload",
  "editConflict.reloading": "Reloading…",
  "editConflict.reloadedToast": "Loaded the latest saved version.",
  "editConflict.reloadFailed":
    "Couldn't reload. Check your connection and try again.",

  // Publish panel additions (SubprofilePublishPanel) — the danger-zone delete
  // row. The readiness estimate that used to sit here is gone: the pane now
  // shows the live `checklist.*` itself, which is also what gates the button.
  "publishPanel.deleteCopy":
    "Deleting this persona removes it, and everything on it, for good.",
  "publishPanel.deleteCta": "Delete this persona",
  // Danger zone copy. A co-owner gets leaveCopy; the creator gets deleteCopy, plus creatorLeaveCopy when others share the persona.
  // Offers the action that applies rather than explaining a permission, so
  // it does not read as a scolding. CTA beside it is `owners.leaveCta`.
  "publishPanel.leaveCopy":
    "You co-own this persona. Deleting it stays with the member who created it, and you can step away whenever you like: the others keep everything as it is.",
  "publishPanel.creatorLeaveCopy":
    "Prefer to keep it going? Leaving hands it to the co-owner who's been here longest, who can then change its address or visibility, or delete it.",

  // Publish-checklist meter (PublishChecklist) — the `.meter` progress bar
  // alongside the pass/fail rows above.
  "checklist.meterAria": "{passed} of {total} requirements met",
  "checklist.meterLabel": "{passed}/{total}",

  // Type-to-confirm delete (SubprofileDeleteModal, editor danger zone) — the
  // "what you'll lose" list plus the typed-name confirmation gate.
  "deleteConfirm.losingItems_one": "{count} item across your sections",
  "deleteConfirm.losingItems_other": "{count} items across your sections",
  "deleteConfirm.losingEndorsements_one": "{count} endorsement",
  "deleteConfirm.losingEndorsements_other": "{count} endorsements",
  "deleteConfirm.losingFollowers_one": "{count} follower",
  "deleteConfirm.losingFollowers_other": "{count} followers",
  "deleteConfirm.losingHandle":
    "Your handle, @{handle}, released back into the pool",
  "deleteConfirm.typeLabel": 'Type "{name}" to confirm',
  "deleteConfirm.typeHelper": "This makes sure you mean it.",

  // Persona audit remediation (2026-08-11)
  "section.countLabel_one": "{count} item",
  "section.countLabel_other": "{count} items",
  "section.poemsCaption_one": "{count} poem · {span}",
  "section.poemsCaption_other": "{count} poems · {span}",
  "section.yearSpan": "{from} to {to}",
  "section.poemsUndated": "Undated",
  "section.poemsEmptyOwner": "Your poems will be listed here",
  "section.poemsAdd": "Add a poem",
  // Poster (collective) events, nights, clients and roster
  "section.eventsPast": "Past events",
  "section.nightsPast": "Past nights",
  "section.eventsUpcomingCount_one": "{count} coming up",
  "section.eventsUpcomingCount_other": "{count} coming up",
  "section.eventsPastCount_one": "{count} past",
  "section.eventsPastCount_other": "{count} past",
  "section.eventsSince": "since {year}",
  "section.clientsCount_one": "{count} client",
  "section.clientsCount_other": "{count} clients",
  "section.rosterCount_one": "{count} artist",
  "section.rosterCount_other": "{count} artists",
  "section.eventsEmptyOwner": "Your first event goes here",
  "section.eventsAdd": "Add an event",
  "page.ogImageAlt": "{name}, {craft} on QueerPulse",
  "peopleModal.followersCountOnlyTitle": "Followers stay private",
  "peopleModal.followersCountOnlyBody":
    "{name} has {count} followers, but following is anonymous. We show the count and keep every name private.",
  "publishPanel.saveFirstHint":
    "Save your changes first. Publish checks your saved profile.",
  // Why Publish is disabled when something above is still outstanding. Points
  // at the list rather than restating it: every row up there is clickable.
  "publishPanel.blockedHint_one":
    "One thing left above. Pick it to go straight to it.",
  "publishPanel.blockedHint_other":
    "{count} things left above. Pick one to go straight to it.",
  "editor.errorTitle": "Couldn't load this persona",
  "editor.errorDescription":
    "Something went wrong reaching the server. Nothing's lost. Check your connection and try again.",
  "editor.errorRetry": "Try again",
  "metaForm.ctaLabelError": "Add a label so people know what this button does.",
  "metaForm.ctaUrlError": "Add a link for this button to point to.",
  "metaForm.bioMinRemaining_one": "{count} character more to publish",
  "metaForm.bioMinRemaining_other": "{count} characters more to publish",
  "metaForm.bioMinMet": "Long enough to publish",
  "pending.blockedName":
    "This persona needs a name. Add it on the Identity tab.",
  "pending.blockedHandle":
    "That address is taken. Pick another on the Address tab.",
  "pending.blockedHandleMissing":
    "This persona needs an address. Add it on the Address tab.",
  "pending.blockedHandleKind":
    "The address needs a name of its own. Change it on the Address tab.",
  "pending.blockedHandleMissingHere":
    "This persona needs an address. Type one in the address field.",
  "pending.blockedHandleKindHere":
    "The address needs a name of its own. Change it in the address field.",
  "pending.blockedHandleHere":
    "That address is taken. Pick another in the address field.",
  "newModal.toastHandleClaimFailed":
    "That handle got taken just now. We've kept this linked to your profile for the moment. You can claim a new address from the editor.",
  "newModal.toastAffiliationsDropped_one":
    '1 "Part of" link didn\'t carry over. Only your own communities and events come with a copy.',
  "newModal.toastAffiliationsDropped_other":
    '{count} "Part of" links didn\'t carry over. Only your own communities and events come with a copy.',
  "newModal.toastAffiliationsSaveFailed":
    'We couldn\'t copy the "Part of" links. Add them from the editor.',

  "editorSavebar.mobilePreview": "Preview",
  "mobilePreview.ariaLabel": "Live preview of your persona page",

  // Therapist profile (t1)
  "therapist.completeness.portrait": "Portrait",
  "therapist.completeness.quote": "Pull quote",
  "therapist.completeness.approach": "Approach",
  "therapist.completeness.specialties": "Specialties",
  "therapist.completeness.fees": "Fees",
  "therapist.completeness.availability": "Availability",
  "therapist.completeness.faq": "Questions people ask",
  "therapist.completeness.firstSession": "First session",
  "therapist.completeness.access": "Accessibility",
  // Therapist profile (t3)
  "therapist.approach.label": "How {name} works",
  "therapist.approach.heading": "Approach",
  "therapist.approach.styleLabel": "Working style, in {name}'s words",
  "therapist.approach.notForLabel": "Probably not for you if",
  "therapist.approach.notForNote":
    "Written by {name}. Honest self-exclusion saves everyone a first session.",
  "therapist.approach.boundariesLabel": "What {name} doesn't do",
  "therapist.specialties.label": "What {name} can help with",
  "therapist.specialties.heading": "Specialties, and *who* the door is open to",
  "therapist.specialties.contextsLabel": "Also speaks the language of",
  "therapist.specialties.contextsNote":
    "Marked by {name}. Contexts {name} knows from the inside or has worked in for years.",
  "therapist.firstSession.labelFifty": "The first 50 minutes",
  "therapist.firstSession.label": "The first session",
  "therapist.firstSession.heading": "What *actually* happens",
  "therapist.vouches.label": "Community vouches",
  "therapist.vouches.heading": "People who have *actually* worked with {name}",
  "therapist.vouches.headingHidden": "Who vouched stays private",
  "therapist.vouches.count_one": "Vouched for by {count} member",
  "therapist.vouches.count_other": "Vouched for by {count} members",
  "therapist.vouches.quiet_one": "{count} vouched without a note",
  "therapist.vouches.quiet_other": "{count} vouched without a note",
  "therapist.vouches.notes_one": "{count} left a note",
  "therapist.vouches.notes_other": "{count} left a note",
  "therapist.vouches.breakdown": "{quiet}, {notes}.",
  "therapist.vouches.empty":
    "No vouches yet. Members who have worked with {name} can add the first one.",
  "therapist.vouches.footer":
    "Seen {name} yourself? Your vouch shows your name, and adding a note is up to you. Vouches are never paid for.",
  "therapist.vouches.cta": "Vouch for {name}",
  "therapist.vouches.vouched": "You vouched",
  "therapist.faq.label": "Questions {name} gets asked",
  "therapist.faq.heading": "Answered *before* you have to ask",
  "therapist.referrals.label": "Care beyond one person",
  "therapist.referrals.heading": "Who else is *in the picture*",
  "therapist.referrals.recommendsLabel": "If {name} is full, {name} recommends",
  "therapist.referrals.note": "Chosen by {name}. Nobody pays to be here.",
  "therapist.referrals.alongsideLabel": "Works alongside",
  "therapist.referrals.kind.psychiatrist": "Psychiatrist",
  "therapist.referrals.kind.group": "Group",
  "therapist.referrals.kind.community": "Community",
  "therapist.referrals.kind.clinic": "Clinic",
  "therapist.referrals.kind.therapist": "Therapist",
  // Therapist profile (t4)
  "therapist.practical.label": "The practical bits",
  "therapist.practical.heading": "Money, time and *getting in the door*",
  "therapist.practical.amount": "{amount}€",
  "therapist.practical.range": "{low}–{high}€",
  "therapist.practical.sessions.title": "Sessions",
  "therapist.practical.sessions.modeBoth": "in person or online",
  "therapist.practical.sessions.modeOnline": "online only",
  "therapist.practical.sessions.modeInPerson": "in person",
  "therapist.practical.sessions.frequency": "How often",
  "therapist.practical.sessions.inPerson": "In person",
  "therapist.practical.sessions.online": "Online",
  "therapist.practical.sessions.onlineVideo": "Video",
  "therapist.practical.sessions.onlineNo": "Not offered",
  "therapist.practical.sessions.onlineUnknown": "Not said",
  "therapist.practical.fees.title": "Fees",
  "therapist.practical.fees.perSession": "per session",
  "therapist.practical.fees.sliding": "Sliding scale",
  "therapist.practical.fees.placesOpen_one":
    "{open} of {places} sliding-scale places open",
  "therapist.practical.fees.placesOpen_other":
    "{open} of {places} sliding-scale places open",
  "therapist.practical.fees.placesFull":
    "Sliding-scale places are full right now",
  "therapist.practical.fees.rulesLabel": "How the sliding scale works:",
  "therapist.practical.fees.missing": "Not shared yet.",
  "therapist.practical.smallPrint.title":
    "Insurance, receipts & the small print",
  "therapist.practical.smallPrint.receiptTime": "Receipts",
  "therapist.practical.smallPrint.payment": "Payment",
  "therapist.practical.smallPrint.cancellation": "Cancelling",
  "therapist.practical.smallPrint.unknown":
    "Unknown. Ask when you make contact.",
  "therapist.practical.availability.title": "Availability",
  "therapist.practical.availability.untilFirst": "to a first session",
  "therapist.practical.availability.slotsLabel": "Next open slots",
  "therapist.practical.availability.slotsNote":
    "{name} updates these by hand. Mention one in your message.",
  "therapist.practical.availability.waitlistLabel": "Waitlist right now",
  "therapist.practical.availability.waiting": "waiting",
  "therapist.practical.availability.position":
    "You'd be about number {position} in line",
  "therapist.practical.availability.positionMoves":
    "You'd be about number {position} in line · moves {moves}",
  "therapist.practical.availability.waitNote":
    "An estimate from {name}. You can stay on other waitlists.",
  "therapist.practical.availability.missing": "Not shared yet.",
  "therapist.practical.calculator.title": "What you'd actually pay",
  "therapist.practical.calculator.sessionsLabel": "Sessions a month",
  "therapist.practical.calculator.insurerLabel": "Reimbursed by",
  "therapist.practical.calculator.noInsurance": "No insurance",
  "therapist.practical.calculator.perMonth": "Per month",
  "therapist.practical.calculator.gross": "{sessions} × {fee}€ = {gross}€",
  "therapist.practical.calculator.reimbursed":
    "− {sessions} × ~{amount}€ back from {insurer}",
  "therapist.practical.calculator.noReimbursement": "No reimbursement",
  "therapist.practical.calculator.sliding":
    "Sliding scale would bring it to {low}–{net}€",
  "therapist.practical.calculator.hint":
    'Reimbursement amounts are typical and depend on your plan. Check your insurer\'s table for "psicologia clínica".',
  "therapist.practical.travel.title": "Getting there",
  "therapist.practical.travel.metro": "Metro:",
  "therapist.practical.travel.bus": "Bus:",
  "therapist.practical.travel.bike": "Bike:",
  "therapist.practical.travel.entrance": "Entrance:",
  "therapist.practical.access.title": "Accessibility",
  "therapist.practical.access.offered": "Offered:",
  "therapist.practical.access.missing": "Not offered:",
  // Therapist profile (t5)
  "therapist.side.contact.label": "Getting in touch",
  "therapist.side.contact.title.open": "Get in touch",
  "therapist.side.contact.title.wait": "Waitlist, {waitNote}",
  "therapist.side.contact.title.waitBare": "Waitlist",
  "therapist.side.contact.title.closed": "Not taking new clients right now",
  "therapist.side.contact.body.open":
    "A short call to see if it fits, with no commitment. Most people book a first session from there.",
  "therapist.side.contact.body.wait":
    "Message {name} to join the waitlist. You can stay on other waitlists meanwhile.",
  "therapist.side.contact.body.closed":
    "{name} can still answer a question, and the referrals on this page take new people.",
  "therapist.side.contact.body.closedBare":
    "{name} can still answer a question.",
  "therapist.side.contact.message": "Message {name}",
  "therapist.side.contact.introCall": "Book the free intro call",
  "therapist.side.contact.emailAria": "Email {name} at {email}",
  "therapist.side.contact.websiteAria":
    "{name}'s website, {website} (opens in a new tab)",
  "therapist.side.contact.crisis": "In a crisis, <a>go here instead</a>.",
  "therapist.side.goodToKnow.label": "Good to know",
  "therapist.side.similar.label": "Also worth a look",
  "therapist.side.similar.open": "Open",
  "therapist.side.similar.full": "Full",
  "therapist.side.similar.note":
    "Other therapists listed on QueerPulse. Nobody pays to appear here.",
  "therapist.side.links.report": "Report a concern",
  "therapist.side.links.reportHint": "Private",
  "therapist.side.links.share": "Share this page",
  // Therapist profile (t6)
  "skinBlock.therapist.therapist.title": "Core facts",
  "skinBlock.therapist.therapist.status": "Status",
  "skinBlock.therapist.therapist.status_open": "Taking new clients",
  "skinBlock.therapist.therapist.status_wait": "Waitlist",
  "skinBlock.therapist.therapist.status_closed": "Not taking new clients",
  "skinBlock.therapist.therapist.waitNote": "Waitlist note",
  "skinBlock.therapist.therapist.waitNotePlaceholder": "About 6 weeks",
  "skinBlock.therapist.therapist.waitNoteHelper":
    "Shown while your status is Waitlist.",
  "skinBlock.therapist.therapist.jobTitle": "Professional title",
  "skinBlock.therapist.therapist.jobTitlePlaceholder":
    "Clinical psychologist and psychotherapist",
  "skinBlock.therapist.therapist.registration": "Registration number",
  "skinBlock.therapist.therapist.registrationPlaceholder": "OPP 21044",
  "skinBlock.therapist.therapist.quote": "Quote",
  "skinBlock.therapist.therapist.quotePlaceholder":
    "I've been on the other side of the couch too, and I know what it takes to walk in.",
  "skinBlock.therapist.therapist.quoteHelper":
    "Wrap a word in *asterisks* to set it in coral italics.",
  "skinBlock.therapist.therapist.languages": "Languages",
  "skinBlock.therapist.therapist.languagesPlaceholder": "Choose languages",
  "skinBlock.therapist.therapist.where": "Where",
  "skinBlock.therapist.therapist.wherePlaceholder":
    "Arroios, Lisbon · and online",
  "skinBlock.therapist.therapist.online": "Online sessions",
  "skinBlock.therapist.therapist.online_yes": "Yes",
  "skinBlock.therapist.therapist.online_no": "No",
  "skinBlock.therapist.therapist.online_unsaid": "Not said",
  "skinBlock.therapist.therapist.timezone": "Time zone note",
  "skinBlock.therapist.therapist.timezonePlaceholder":
    "Portugal time (WET/WEST)",
  "skinBlock.therapist.therapist.email": "Email",
  "skinBlock.therapist.therapist.website": "Website",
  "skinBlock.therapist.therapist.goodToKnow": "Good to know",
  "skinBlock.therapist.therapist.goodToKnowHelper":
    "Anything a client should know before booking, such as a conflict of interest.",
  "skinBlock.therapist.lived.title": "Lived experience",
  "skinBlock.therapist.lived.helper":
    "Pick from the list or add your own words. Share only what you want on the page.",
  "skinBlock.therapist.contexts.title": "Also speaks the language of",
  "skinBlock.therapist.modalities.title": "Modalities",
  "skinBlock.therapist.workingStyle.title": "Working style",
  "skinBlock.therapist.notFor.title": "Probably not for you if",
  "skinBlock.therapist.boundaries.title": "Boundaries",
  "skinBlock.therapist.whoFor.title": "Who you work with",
  "skinBlock.therapist.therapyFees.title": "Fees",
  "skinBlock.therapist.therapyFees.standard": "Standard fee (euros)",
  "skinBlock.therapist.therapyFees.standardPlaceholder": "65",
  "skinBlock.therapist.therapyFees.slidingMin": "Sliding scale from (euros)",
  "skinBlock.therapist.therapyFees.slidingMinPlaceholder": "40",
  "skinBlock.therapist.therapyFees.slidingMax": "Sliding scale up to (euros)",
  "skinBlock.therapist.therapyFees.slidingMaxPlaceholder": "65",
  "skinBlock.therapist.therapyFees.slidingPlaces":
    "Sliding-scale places in total",
  "skinBlock.therapist.therapyFees.slidingPlacesPlaceholder": "4",
  "skinBlock.therapist.therapyFees.slidingOpen":
    "Sliding-scale places open now",
  "skinBlock.therapist.therapyFees.slidingOpenPlaceholder": "2",
  "skinBlock.therapist.therapyFees.slidingRules": "How the sliding scale works",
  "skinBlock.therapist.therapyFees.slidingRulesPlaceholder":
    "You ask, and I say yes if a place is free.",
  "skinBlock.therapist.therapyFees.firstContact": "First contact",
  "skinBlock.therapist.therapyFees.firstContactPlaceholder":
    "First 20-minute call is free",
  "skinBlock.therapist.therapyFees.frequency": "How often",
  "skinBlock.therapist.therapyFees.frequencyPlaceholder":
    "Weekly or fortnightly, your call",
  "skinBlock.therapist.therapyFees.receipts": "Receipts",
  "skinBlock.therapist.therapyFees.receiptsPlaceholder":
    "Receipts for ADSE, Médis and Multicare reimbursement",
  "skinBlock.therapist.therapyFees.receiptTime": "When receipts arrive",
  "skinBlock.therapist.therapyFees.receiptTimePlaceholder":
    "Receipt by email within 48 hours",
  "skinBlock.therapist.therapyFees.payment": "Payment",
  "skinBlock.therapist.therapyFees.paymentPlaceholder":
    "MB Way, transfer or card",
  "skinBlock.therapist.therapyFees.cancellation":
    "Anything else about cancelling",
  "skinBlock.therapist.therapyFees.cancellationPlaceholder":
    "Sessions missed through illness are never charged.",
  "skinBlock.therapist.therapyFees.legacyChoiceHelper":
    "The first option is your earlier answer, as you typed it. Pick another to replace it.",
  "skinBlock.therapist.therapyFees.legacyTextHelper":
    "Your earlier answer: “{text}”. Tick the methods you take to replace it.",
  "skinBlock.therapist.therapyFees.paymentMethods": "Payment methods",
  "skinBlock.therapist.therapyFees.paymentMethodsHelper":
    "Tick every method you take.",
  "skinBlock.therapist.therapyFees.cancellationNotice": "Cancellation notice",
  "skinBlock.therapist.therapyFees.frequency_weekly": "Weekly",
  "skinBlock.therapist.therapyFees.frequency_fortnightly": "Fortnightly",
  "skinBlock.therapist.therapyFees.frequency_weeklyOrFortnightly":
    "Weekly or fortnightly",
  "skinBlock.therapist.therapyFees.frequency_monthly": "Monthly",
  "skinBlock.therapist.therapyFees.frequency_flexible":
    "Flexible, we'll decide together",
  "skinBlock.therapist.therapyFees.paymentMethods_mbway": "MB WAY",
  "skinBlock.therapist.therapyFees.paymentMethods_transfer": "Bank transfer",
  "skinBlock.therapist.therapyFees.paymentMethods_multibanco":
    "Multibanco reference",
  "skinBlock.therapist.therapyFees.paymentMethods_card": "Card",
  "skinBlock.therapist.therapyFees.paymentMethods_cash": "Cash",
  "skinBlock.therapist.therapyFees.paymentMethods_paypal": "PayPal",
  "skinBlock.therapist.therapyFees.paymentMethods_wise": "Wise",
  "skinBlock.therapist.therapyFees.paymentMethods_revolut": "Revolut",
  "skinBlock.therapist.therapyFees.paymentMethodsInList_mbway": "MB WAY",
  "skinBlock.therapist.therapyFees.paymentMethodsInList_transfer":
    "bank transfer",
  "skinBlock.therapist.therapyFees.paymentMethodsInList_multibanco":
    "Multibanco reference",
  "skinBlock.therapist.therapyFees.paymentMethodsInList_card": "card",
  "skinBlock.therapist.therapyFees.paymentMethodsInList_cash": "cash",
  "skinBlock.therapist.therapyFees.paymentMethodsInList_paypal": "PayPal",
  "skinBlock.therapist.therapyFees.paymentMethodsInList_wise": "Wise",
  "skinBlock.therapist.therapyFees.paymentMethodsInList_revolut": "Revolut",
  "skinBlock.therapist.therapyFees.receiptTime_atSession": "At the session",
  "skinBlock.therapist.therapyFees.receiptTime_sameDay": "The same day",
  "skinBlock.therapist.therapyFees.receiptTime_within48h": "Within 48 hours",
  "skinBlock.therapist.therapyFees.receiptTime_endOfMonth":
    "At the end of the month",
  "skinBlock.therapist.therapyFees.receiptTime_onRequest": "On request",
  "skinBlock.therapist.therapyFees.cancellationNotice_24h": "24 hours' notice",
  "skinBlock.therapist.therapyFees.cancellationNotice_48h": "48 hours' notice",
  "skinBlock.therapist.therapyFees.cancellationNotice_72h": "72 hours' notice",
  "skinBlock.therapist.therapyFees.cancellationNotice_none":
    "Any time, free of charge",
  "skinBlock.choiceClearHint": "Choose the selected option again to clear it.",
  "skinBlock.therapist.feeSchedule.title": "Session lengths",
  "skinBlock.therapist.feeSchedule.labelPlaceholder": "50 min",
  "skinBlock.therapist.feeSchedule.valuePlaceholder": "65€",
  "skinBlock.therapist.reimbursement.title": "Reimbursement",
  "skinBlock.therapist.reimbursement.helper":
    "Pick your insurer from the list or type your own, and roughly how many euros come back per session.",
  "skinBlock.therapist.reimbursement.label": "Insurer",
  "skinBlock.therapist.reimbursement.labelPlaceholder": "ADSE",
  "skinBlock.therapist.reimbursement.value": "Euros back per session",
  "skinBlock.therapist.reimbursement.valuePlaceholder": "25",
  "skinBlock.therapist.availabilitySummary.title": "Availability summary",
  "skinBlock.therapist.availabilitySummary.headline": "Time to a first session",
  "skinBlock.therapist.availabilitySummary.headlinePlaceholder":
    "Within 2 weeks",
  "skinBlock.therapist.availabilitySummary.waiting":
    "People on your waitlist (leave empty with no waitlist)",
  "skinBlock.therapist.availabilitySummary.waitingPlaceholder": "11",
  "skinBlock.therapist.availabilitySummary.waitMoves":
    "How fast the waitlist moves",
  "skinBlock.therapist.availabilitySummary.waitMovesPlaceholder":
    "About 2 people a fortnight",
  "skinBlock.therapist.hours.title": "Hours",
  "skinBlock.therapist.hours.label": "Days",
  "skinBlock.therapist.hours.labelPlaceholder": "Weekdays",
  "skinBlock.therapist.hours.value": "Hours",
  "skinBlock.therapist.hours.valuePlaceholder": "17:00-21:00",
  "skinBlock.therapist.openSlots.title": "Open slots",
  "skinBlock.therapist.openSlots.helper":
    "One slot per line, written the way you want it shown, e.g. Tue 30 Sep, 18:00.",
  "skinBlock.therapist.travel.title": "Getting there",
  "skinBlock.therapist.travel.metro": "Metro",
  "skinBlock.therapist.travel.metroPlaceholder":
    "Anjos (green line), 4 min, step-free",
  "skinBlock.therapist.travel.bus": "Bus",
  "skinBlock.therapist.travel.busPlaceholder":
    "708, 730 and 735 stop at Largo do Intendente",
  "skinBlock.therapist.travel.bike": "Bike",
  "skinBlock.therapist.travel.bikePlaceholder":
    "Racks outside the pharmacy next door",
  "skinBlock.therapist.travel.entrance": "Finding the door",
  "skinBlock.therapist.travel.entrancePlaceholder":
    "Blue door on a quiet side street",
  "skinBlock.therapist.access.title": "Accessibility offered",
  "skinBlock.therapist.accessMissing.title": "Accessibility not offered",
  "skinBlock.therapist.faq.title": "Questions people ask",
  "skinBlock.therapist.faq.question": "Question",
  "skinBlock.therapist.faq.answer": "Answer",
  "skinBlock.therapist.worksAlongside.title": "Works alongside",
  "skinBlock.therapist.worksAlongside.kind": "Kind",
  "skinBlock.therapist.worksAlongside.kindPlaceholder": "Choose a kind",
  "skinBlock.therapist.worksAlongside.kind_psychiatrist": "Psychiatrist",
  "skinBlock.therapist.worksAlongside.kind_group": "Group",
  "skinBlock.therapist.worksAlongside.kind_community": "Community",
  "skinBlock.therapist.worksAlongside.kind_clinic": "Clinic",
  "skinBlock.therapist.worksAlongside.kind_therapist": "Therapist",
  "skinBlock.therapist.worksAlongside.name": "Name",
  "skinBlock.therapist.worksAlongside.note": "Note",

  // Therapist profile (t2)
  "therapist.body.skipToContact": "Skip to contact options",
  "therapist.body.back": "All therapists",
  "therapist.body.sideLabel": "Contact and more about {name}",
  "therapist.hero.status.open": "Accepting new clients",
  "therapist.hero.status.wait": "Waitlist · {note}",
  "therapist.hero.status.waitPlain": "Waitlist",
  "therapist.hero.status.closed": "Not taking new clients",
  "therapist.hero.lived": "Lived experience, in {name}'s words",
  "therapist.hero.facts.languages": "Languages",
  "therapist.hero.facts.where": "Where",
  "therapist.hero.facts.fees": "Fees",
  "therapist.hero.facts.insurance": "Insurance",
  "therapist.hero.facts.feesSliding": "{standard}€ · sliding {min}–{max}€",
  "therapist.hero.facts.feesStandard": "{standard}€",
  "therapist.hero.facts.notShared": "Not shared yet",
  "therapist.hero.facts.unknown": "Unknown",
  "therapist.hero.message": "Message {name}",
  "therapist.hero.bookCall": "Book the free call",
  "therapist.hero.email": "Email",
  "therapist.hero.hint":
    "Messages go through QueerPulse first. {name} only sees your profile name until you say more.",
  "therapist.owner.label": "Your page, {name}",
  "therapist.owner.heading":
    "This is what members see. *Only you* see this bar.",
  "therapist.owner.capacityLabel": "Taking new clients",
  "therapist.owner.capacitySaved.open":
    "Members now see: Accepting new clients",
  "therapist.owner.capacitySaved.wait": "Members now see: Waitlist",
  "therapist.owner.capacitySaved.closed":
    "Members now see: Not taking new clients",
  "therapist.owner.capacityError": "That didn't save. Try again in a moment.",
  "therapist.owner.completeness": "Profile completeness",
  "therapist.owner.percent": "{percent}%",
  "therapist.owner.complete": "Everything is filled in.",
  "therapist.owner.edit": "Edit your page",
  "therapist.owner.draftLabel": "Draft",
  "therapist.owner.draftBody": "Nobody else can open this address yet.",
  "therapist.owner.visitorLabel": "See it as a visitor",
  "therapist.owner.visitorBody":
    "Read your page the way a member finds it, with this bar out of the way.",

  // Therapist profile (f2a)
  "therapist.mobile.message": "Message",
  "therapist.mobile.label": "Contact {name}",
  // Therapist profile (f3)
  "therapist.vouches.breakdownOne": "{clause}.",
  // Therapist profile (f4)
  "therapist.practical.availability.closed": "Not taking new clients right now",
  // Therapist profile (f5)
  "therapist.side.contact.body.openNoCall":
    "Send {name} a message with a question, or to find a time for a first session.",
  "therapist.side.similar.wait": "Waitlist",
  "therapist.side.similar.updated": "Updated {when}",
  "therapist.side.similar.unconfirmed": "Not confirmed",

  // Therapist profile (g2b)
  "therapist.hero.facts.feesFrom": "from {amount}€",
  // Therapist profile (g4)
  "therapist.practical.fees.from": "from {amount}€",
  "therapist.practical.fees.scheduleHint":
    "Each session length has its own price, listed under Sessions.",
  "therapist.practical.availability.waitOnly": "On a waitlist right now",

  // Therapist profile (h1)
  "therapist.hero.facts.feesFromSliding":
    "from {lowest}€ · sliding {min}–{max}€",
  "therapist.hero.facts.feesSlidingOnly": "Sliding {min}–{max}€",
  "therapist.hero.registration": "{number} (self-declared)",
  "therapist.hero.registrationNote":
    "QueerPulse does not check registration numbers. You can confirm this one with the professional body that issued it.",
  // Therapist editor chapters (pass 1)
  "skinBlock.therapist.chapter.basics.title": "The basics",
  "skinBlock.therapist.chapter.basics.lede":
    "What people see first, at the top of your page.",
  "skinBlock.therapist.chapter.approach.title": "How you work",
  "skinBlock.therapist.chapter.approach.lede":
    "Helps people tell whether you are the right fit for them.",
  "skinBlock.therapist.chapter.fees.title": "Fees and insurance",
  "skinBlock.therapist.chapter.fees.lede":
    "What a session costs and what insurance gives back.",
  "skinBlock.therapist.chapter.availability.title": "Availability",
  "skinBlock.therapist.chapter.availability.lede":
    "How soon someone can start with you.",
  "skinBlock.therapist.chapter.where.title": "Where and access",
  "skinBlock.therapist.chapter.where.lede":
    "How people find you and what the space offers.",
  "skinBlock.therapist.chapter.contact.title": "Contact and referrals",
  "skinBlock.therapist.chapter.contact.lede":
    "How to reach you, and who to try when you are full.",
  "skinBlock.therapist.group.introduce": "How you introduce yourself",
  "skinBlock.therapist.group.approach": "Approach",
  "skinBlock.therapist.group.methods": "Methods and style",
  "skinBlock.therapist.group.helpsWith": "What you help with",
  "skinBlock.therapist.group.helpsWithHelper":
    "Each topic becomes a small heading on your page, with its lines listed underneath. Short lines read best.",
  "skinBlock.therapist.group.credentials": "Training and registration",
  "skinBlock.therapist.group.credentialsHelper":
    "Degrees, registrations and trainings. The page lists them in this order.",
  "skinBlock.therapist.group.gallery": "A look inside",
  "skinBlock.therapist.group.galleryHelper":
    "Up to six photos of your room and building.",
  "skinBlock.therapist.group.whoFor": "Who it's for",
  "skinBlock.therapist.group.expectations": "Setting expectations",
  "skinBlock.therapist.group.fee": "Your fee",
  "skinBlock.therapist.group.sliding": "Sliding scale",
  "skinBlock.therapist.group.insurance": "Insurance and receipts",
  "skinBlock.therapist.group.policies": "Payment and policies",
  "skinBlock.therapist.group.rightNow": "Right now",
  "skinBlock.therapist.group.firstSession": "Your first session",
  "skinBlock.therapist.group.whereYouWork": "Where you work",
  "skinBlock.therapist.group.room": "The room",
  "skinBlock.therapist.group.accessibility": "Accessibility",
  "skinBlock.therapist.group.contact": "Contact",
  "skinBlock.therapist.joiner.of": "of",
  "skinBlock.therapist.joiner.to": "to",
  "skinBlock.therapist.check.ascending": "The lowest fee is above the highest",
  "skinBlock.therapist.check.partOfWhole": "More places open than you offer",
  "skinBlock.therapist.approach.placeholder":
    "I work relationally and at your pace. Our first sessions are about what brings you in and what you hope will change.",
  "skinBlock.therapist.feeSchedule.add": "Add a session length",
  "skinBlock.therapist.firstSession.add": "Add a step",
  "skinBlock.therapist.faq.add": "Add a question",
  "skinBlock.therapist.lived.placeholder": "Choose from the list",
  "skinBlock.therapist.modalities.placeholder": "Choose your modalities",
  "skinBlock.therapist.workingStyle.placeholder": "Choose how you work",
  "skinBlock.therapist.whoFor.placeholder": "Choose who you work with",
  "skinBlock.therapist.contexts.placeholder": "Choose what you know well",
  "skinBlock.therapist.modalities.customPlaceholder": "Another modality",
  "skinBlock.therapist.workingStyle.customPlaceholder": "Another way you work",
  "skinBlock.therapist.whoFor.customPlaceholder": "Someone else you work with",
  "skinBlock.therapist.contexts.customPlaceholder": "Another context",
  "skinBlock.therapist.notFor.placeholder": "You want a quick fix",
  "skinBlock.therapist.boundaries.placeholder": "No under-18s",
  "skinBlock.therapist.openSlots.placeholder": "Tue 30 Sep, 18:00",
  "skinBlock.therapist.access.placeholder": "Step-free entrance",
  "skinBlock.therapist.accessMissing.placeholder": "Sign language (LGP)",
  // Therapist lived experience and languages multi-selects
  "skinBlock.therapist.lived.customPlaceholder": "Something not on the list",
  "skinBlock.therapist.therapist.languagesCustomPlaceholder":
    "Another language",
  "skinControl.multiSelect.addOwn": "Add your own",
  "skinControl.multiSelect.add": "Add",
  "skinControl.multiSelect.added": "Added {label}",
  "skinControl.multiSelect.removed": "Removed {label}",
  "skinControl.multiSelect.alreadyChosen": "{label} is already chosen",
  "skinControl.multiSelect.done": "Done",
  "therapist.livedOption.trans": "Trans",
  "therapist.livedOption.nonBinary": "Non-binary",
  "therapist.livedOption.lesbian": "Lesbian",
  "therapist.livedOption.gay": "Gay",
  "therapist.livedOption.bisexual": "Bisexual",
  "therapist.livedOption.queer": "Queer",
  "therapist.livedOption.aceAro": "Asexual or aromantic",
  "therapist.livedOption.intersex": "Intersex",
  "therapist.livedOption.migrant": "Migrant or refugee",
  "therapist.livedOption.racialised": "Racialised",
  "therapist.livedOption.neurodivergent": "Neurodivergent",
  "therapist.livedOption.disabled": "Disabled",
  "therapist.livedOption.chronicIllness": "Chronic illness",
  "therapist.livedOption.sexWork": "Sex work",
  "therapist.livedOption.nonMonogamy": "Polyamory or non-monogamy",
  "therapist.livedOption.recovery": "Recovery from addiction",
  "therapist.livedOption.comingOutLater": "Coming out later in life",
  "therapist.livedOption.parenting": "Parenting as an LGBTQIA+ person",
  "therapist.languageOption.pt": "Portuguese",
  "therapist.languageOption.en": "English",
  "therapist.languageOption.es": "Spanish",
  "therapist.languageOption.fr": "French",
  "therapist.languageOption.de": "German",
  "therapist.languageOption.it": "Italian",
  "therapist.languageOption.nl": "Dutch",
  "therapist.languageOption.ca": "Catalan",
  "therapist.languageOption.ro": "Romanian",
  "therapist.languageOption.pl": "Polish",
  "therapist.languageOption.uk": "Ukrainian",
  "therapist.languageOption.ru": "Russian",
  "therapist.languageOption.ar": "Arabic",
  "therapist.languageOption.fa": "Persian",
  "therapist.languageOption.tr": "Turkish",
  "therapist.languageOption.el": "Greek",
  "therapist.languageOption.hi": "Hindi",
  "therapist.languageOption.ne": "Nepali",
  "therapist.languageOption.bn": "Bengali",
  "therapist.languageOption.zh": "Mandarin Chinese",
  "therapist.languageOption.ja": "Japanese",
  "therapist.languageOption.ko": "Korean",
  "therapist.languageOption.kea": "Cape Verdean Creole",
  "therapist.languageOption.sv": "Swedish",
  "therapist.languageOption.lgp": "Portuguese Sign Language (LGP)",
  // Therapist modality, working style, who-for and context multi-selects
  "therapist.modalityOption.personCentred": "Person-centred",
  "therapist.modalityOption.cbt": "CBT",
  "therapist.modalityOption.act": "ACT",
  "therapist.modalityOption.dbt": "DBT",
  "therapist.modalityOption.emdr": "EMDR",
  "therapist.modalityOption.psychodynamic": "Psychodynamic",
  "therapist.modalityOption.psychoanalytic": "Psychoanalytic",
  "therapist.modalityOption.systemic": "Systemic and family therapy",
  "therapist.modalityOption.gestalt": "Gestalt",
  "therapist.modalityOption.existential": "Existential",
  "therapist.modalityOption.narrative": "Narrative",
  "therapist.modalityOption.compassionFocused": "Compassion-focused",
  "therapist.modalityOption.schema": "Schema therapy",
  "therapist.modalityOption.emotionallyFocused": "Emotionally focused (EFT)",
  "therapist.modalityOption.ifs": "Internal Family Systems (IFS)",
  "therapist.modalityOption.somatic": "Somatic",
  "therapist.modalityOption.mindfulness": "Mindfulness-based",
  "therapist.modalityOption.integrative": "Integrative",
  "therapist.modalityOption.artTherapy": "Art therapy",
  "therapist.modalityOption.sexTherapy": "Sex therapy",
  "therapist.modalityOption.affirmative": "Affirmative practice",
  "therapist.modalityOption.traumaInformed": "Trauma-informed",
  "therapist.workingStyleOption.structured": "Leans structured",
  "therapist.workingStyleOption.exploratory": "Leans exploratory",
  "therapist.workingStyleOption.talkBased": "Mostly talk-based",
  "therapist.workingStyleOption.bodyBased": "Includes body-based work",
  "therapist.workingStyleOption.creative": "Uses creative tools",
  "therapist.workingStyleOption.gentleDirect":
    "Gentle and direct in equal measure",
  "therapist.workingStyleOption.collaborative": "You set the pace together",
  "therapist.workingStyleOption.betweenSessions": "Exercises between sessions",
  "therapist.workingStyleOption.shortTerm": "Leans short-term",
  "therapist.workingStyleOption.longTerm": "Leans long-term",
  "therapist.whoForOption.adults": "Adults 18+",
  "therapist.whoForOption.youngAdults": "Young adults",
  "therapist.whoForOption.teens": "Teenagers",
  "therapist.whoForOption.olderAdults": "Older adults",
  "therapist.whoForOption.individuals": "Individuals",
  "therapist.whoForOption.couples": "Couples",
  "therapist.whoForOption.relationships": "Relationships of any shape",
  "therapist.whoForOption.families": "Families",
  "therapist.whoForOption.parents": "Parents and carers",
  "therapist.whoForOption.groups": "Groups",
  "therapist.contextOption.kink": "Kink and BDSM",
  "therapist.contextOption.sexWork": "Sex work",
  "therapist.contextOption.nonMonogamy": "Consensual non-monogamy",
  "therapist.contextOption.polyFamilies": "Poly families",
  "therapist.contextOption.chemsex": "Chemsex",
  "therapist.contextOption.hiv": "Living with HIV",
  "therapist.contextOption.transition": "Gender transition",
  "therapist.contextOption.comingOut": "Coming out",
  "therapist.contextOption.aceAro": "Asexuality and aromanticism",
  "therapist.contextOption.intersex": "Intersex experience",
  "therapist.contextOption.exReligious": "Leaving religion",
  "therapist.contextOption.migration": "Migration and asylum",
  "therapist.contextOption.neurodivergence": "Neurodivergence",
  "therapist.contextOption.disability": "Disability",
  "therapist.contextOption.chronicIllness": "Chronic illness",
  "therapist.contextOption.recovery": "Addiction and recovery",
  "therapist.contextOption.bodyImage": "Body image and eating",
  "therapist.contextOption.queerParenthood": "Queer parenthood and fertility",
  "skinControl.money.ariaLabel": "{label} (euros)",
  "skinControl.money.currency": "Amount in euros",
  // Therapist editor controls (pass 2)
  "skinList.reorderHint":
    "Drag to reorder, or click for move options. Alt or Option + arrow also moves it.",
  "skinList.paragraphsHint":
    "Leave a blank line to start a new paragraph. **Bold**, *italic*, lists and links all work.",
  "skinChips.addAnother": "Add another",
  "skinChips.addHint":
    "Enter to add. Drag or press Alt or Option + arrow to reorder.",
  "skinChips.chipHint":
    "Enter to edit. Delete to remove. Alt or Option + arrow to move.",
  "skinChips.editHint": "Enter to save. Escape to cancel.",
  "skinChips.editLabel": "Edit {text}",
  "skinChips.remove": "Remove {text}",
  "skinChips.added": "Added {text}",
  "skinChips.addedMany_one": "Added {count} item",
  "skinChips.addedMany_other": "Added {count} items",
  "skinChips.removed": "Removed {text}",
  "skinChips.moved": "{text} moved to position {position} of {total}",
  "skinChips.duplicate": "{text} is already on the list",
  "editorPane.skinBlocks.ledeTherapist":
    "Everything on your therapist page, in the order visitors read it. Work through it a chapter at a time.",
  "skinChapter.navLabel": "Chapters",
  "skinChapter.position": "Chapter {index} of {total}",
  "skinChapter.chipLabel": "{title}, {status}",
  "skinChapter.fillComplete": "all filled",
  "skinChapter.back": "Back",
  "skinChapter.next": "Next: {title}",
  // Therapist editor labels and checks (pass 3)
  "skinControl.validate.email":
    "This doesn't look like an email address. Your page leaves it out until it does.",
  "skinControl.validate.url":
    "This doesn't look like a web address. Your page leaves it out until it does.",
  "skinBlock.therapist.feeSchedule.label": "Length",
  "skinBlock.therapist.feeSchedule.value": "Price",
  "skinBlock.therapist.therapyFees.standardPerSession":
    "Standard fee per session",
  "skinBlock.therapist.therapyFees.standardHelper":
    "Your page needs this for the cost calculator and reimbursement.",
  "skinBlock.therapist.therapyFees.insuranceNote": "Insurance note",
  "skinBlock.therapist.therapyFees.insuranceNoteHelper":
    "Shown as Insurance at the top of your page.",
  "skinBlock.therapist.therapyFees.firstContactHelper":
    "Also the title of your contact card while you're taking new clients.",
  "skinBlock.therapist.boundaries.label": "What you don't do",
  "skinBlock.therapist.group.referrals": "If you're full, who you recommend",
  "skinBlock.therapist.travel.entranceLabel": "Entrance",
  "skinBlock.therapist.venue.name": "In person",
  "skinBlock.therapist.venue.namePlaceholder": "Clínica do Intendente",
  "skinBlock.therapist.venue.linesPlaceholder": "Rua de Angola 12, 2nd floor",
  "skinBlock.therapist.therapist.timezoneHelper":
    "Shown when you have no in-person place.",
  "skinBlock.therapist.faq.questionPlaceholder": "Do you work with couples?",
  "skinBlock.therapist.referrals.namePlaceholder": "Dr. Ana Sousa",

  // Therapist profile (m1)
  "therapist.edit.link": "Edit",
  "therapist.edit.portrait": "Edit portrait",
  "therapist.edit.whoFor": "Edit who you work with",
  "therapist.edit.bookButton": "Edit booking button",
  "therapist.edit.contactLinks": "Edit email and website",
  "therapist.edit.aria.portrait": "Edit portrait",
  "therapist.edit.aria.name": "Edit name and tagline",
  "therapist.edit.aria.bio": "Edit bio",
  "therapist.edit.aria.bookButton": "Edit booking button",
  "therapist.edit.aria.status": "Edit status",
  "therapist.edit.aria.role": "Edit title and registration",
  "therapist.edit.aria.quote": "Edit quote",
  "therapist.edit.aria.lived": "Edit lived experience",
  "therapist.edit.aria.languages": "Edit languages",
  "therapist.edit.aria.where": "Edit where you work",
  "therapist.edit.aria.contactLinks": "Edit email and website",
  "therapist.edit.aria.goodToKnow": "Edit good to know",
  "therapist.edit.aria.fees": "Edit fees",
  "therapist.edit.aria.receipts": "Edit receipts and insurance",
  "therapist.edit.aria.firstContact": "Edit first contact",
  "therapist.edit.aria.approach": "Edit how you work",
  "therapist.edit.aria.whoFor": "Edit who you work with",
  "therapist.edit.aria.firstSession": "Edit first session",
  "therapist.edit.aria.sessions": "Edit session lengths and prices",
  "therapist.edit.aria.calculator": "Edit reimbursement",
  "therapist.edit.aria.travel": "Edit getting there",
  "therapist.edit.aria.access": "Edit accessibility",
  "therapist.edit.aria.faq": "Edit questions people ask",
  "therapist.edit.aria.referrals": "Edit who you recommend",
  "therapist.edit.aria.worksAlongside": "Edit who you work alongside",
  "therapist.edit.aria.basics": "Edit the basics",
  "therapist.edit.aria.availability": "Edit availability",
  "therapist.edit.aria.whereChapter": "Edit where and access",
  "therapist.edit.aria.contact": "Edit contact and referrals",
  "therapist.edit.aria.identity": "Edit name, photo and bio",
  "therapist.edit.aria.presence": "Edit button, links and accent",
  "therapist.edit.aria.specialties": "Edit specialties",
  "therapist.edit.aria.publish": "Edit publishing",
  "therapist.edit.aria.page": "Edit your page",
  "therapist.owner.missingLead": "Missing:",
  "therapist.owner.missingItem": "Fill in: {item}",
  "therapist.owner.capacityShort.open": "Accepting",
  "therapist.owner.capacityShort.closed": "Not taking",
  "therapist.owner.capacityShort.wait": "Waitlist",
  "therapist.owner.statusUpdated": "Updated {when}",
  "therapist.owner.statusNotConfirmed": "Not confirmed yet",
  "therapist.owner.statusStaleHint":
    "Confirm it so members know it still holds.",
  "therapist.owner.confirmStatus": "Confirm status",
  // Therapist profile (m2)
  "therapist.side.edit.waitNote": "Edit waitlist note",
  "therapist.side.edit.email": "Edit email address",
  "therapist.side.edit.website": "Edit website",
  "therapist.side.edit.socialLinks": "Edit social links",
  "therapist.side.add.booking": "Add a booking link",
  "therapist.side.add.email": "Add an email address",
  "therapist.side.add.website": "Add a website",
  "therapist.side.social.label": "Find {name} elsewhere",
  "therapist.side.social.add": "Add your links",
  "therapist.side.add.goodToKnow": "Add a note people should know",

  // Therapist profile (m3)
  "editorTherapist.taglineHelper":
    "One line on who you work with and where. It sits beside your name at the top of your page.",
  "editorTherapist.taglinePlaceholder":
    "e.g. Queer-affirming therapy in Lisbon and online",
  "editorTherapist.bioHelper":
    "Your first paragraph shows as the quote at the top of your page until you add a quote in Page blocks. At least 80 characters to publish a standalone persona. Type @ to mention a member, c/ a community, e/ an event or t/ a forum thread, and it becomes a link.",
  "editorTherapist.coverHelper":
    "Shows as a thin band across the top of your page, above your profile. Keep what matters in the middle of the frame, since the band trims the top and bottom.",
  "editorTherapist.availabilityHelper":
    "Follows your status in Page blocks: change the status there and this updates when you save.",
  "editorTherapist.ctaHelper":
    "This is the booking button at the top of your page and in the contact card, for example “Book the free call”. Add both a label and the link where clients book.",
  "editorTherapist.ctaLabelPlaceholder": "Book the free call",
  // Therapist "What you help with" topic editor (Page blocks, How you work)
  "therapistTopics.topicLabel": "Topic {index}",
  "therapistTopics.topicPlaceholder":
    "Name a topic, e.g. Identity and coming out",
  "therapistTopics.lineLabel": "Line {index} of {topic}",
  "therapistTopics.linePlaceholder":
    "Something you help with, e.g. Coming out at any age",
  "therapistTopics.addLine": "Add a line",
  "therapistTopics.addTopic": "Add a topic",
  "therapistTopics.removeTopic": "Remove {name}",
  "therapistTopics.removeTopicFallback": "this topic",
  "therapistTopics.removeLine": "Remove line {index} of {topic}",
  "therapistTopics.emptyLead": "Name the first thing you help with.",
  "therapistTopics.enterHint":
    "Enter adds a line. Drag a handle or click it to move a line, or press Alt or Option + arrow.",
  "therapistTopics.enterHintTouch":
    "Drag a handle, or tap it, to move a line or topic.",
  "therapistTopics.gripTopicRow": "Topic",
  "therapistTopics.gripLineRow": "{topic}, line",
  "therapistTopics.suggestion.identity": "Identity and coming out",
  "therapistTopics.suggestion.gender": "Gender and transition",
  "therapistTopics.suggestion.relationships": "Relationships and intimacy",
  "therapistTopics.suggestion.anxiety": "Anxiety and low mood",
  "therapistTopics.suggestion.trauma": "Trauma and recovery",
  "therapistTopics.suggestion.grief": "Grief and loss",
  "therapistTopics.suggestion.family": "Family and chosen family",
  "therapistTopics.suggestion.work": "Work and burnout",
  "therapistTopics.capHint": "That's the most topics you can add.",
  "therapistTopics.suggestionsLead": "Or start from one of these",
  "therapistTopics.moreSuggestionsLead": "More ideas",
  "therapistTopics.suggestionExample.identity": "e.g. Coming out at any age",
  "therapistTopics.suggestionExample.gender":
    "e.g. Social or medical transition",
  "therapistTopics.suggestionExample.relationships":
    "e.g. Non-monogamy and open relationships",
  "therapistTopics.suggestionExample.anxiety": "e.g. Social anxiety",
  "therapistTopics.suggestionExample.trauma":
    "e.g. Recovering from bullying or abuse",
  "therapistTopics.suggestionExample.grief":
    "e.g. Losing a partner or a friend",
  "therapistTopics.suggestionExample.family":
    "e.g. Family who don't accept you",
  "therapistTopics.suggestionExample.work": "e.g. Being out at work",
  // Therapist editor review fixes (pass 4)
  "skinBlock.therapist.venue.addLine": "Add a line",
  "skinBlock.therapist.notFor.addLine": "Add a reason",
  "skinBlock.therapist.boundaries.addLine": "Add a boundary",
  "skinBlock.therapist.openSlots.addLine": "Add a slot",
  "skinBlock.therapist.access.addLine": "Add something you offer",
  "skinBlock.therapist.accessMissing.addLine": "Add something missing",
  "skinList.linesHint":
    "Enter adds a line. Drag a handle or click it to move a line, or press Alt or Option + arrow.",
  "skinList.gripLabel": "Move {label} {index}",
  "skinList.gripLabelNamed": "Move {label}",
  "skinList.moveMenu.up": "Move up",
  "skinList.moveMenu.down": "Move down",
  "skinList.moveMenu.top": "Move to top",
  "skinList.moveMenu.bottom": "Move to bottom",
  "skinList.linesHintTouch":
    "Return adds a line. Drag a handle, or tap it, to move a line.",
  // Page editor lists as reorderable rows
  "skinBlock.page.excerpt.linesPlaceholder":
    "a border folded into every vowel.",
  "skinBlock.table.menuMeta.practicalPlaceholder": "14 seats",
  "skinBlock.table.menuMeta.addPractical": "Add a note",
  "skinBlock.practice.firstSession.add": "Add a step",
  "skinBlock.practice.firstSession.stepTitlePlaceholder": "The first call",
  "skinBlock.practice.firstSession.bodyPlaceholder":
    "A free 20-minute call. You ask, I answer, nobody commits.",
  "skinBlock.practice.access.placeholder": "Step-free entrance and lift",
  "skinBlock.practice.access.add": "Add something you offer",
  "skinBlock.practice.referrals.add": "Add a referral",
  "skinBlock.practice.referrals.namePlaceholder": "Marta Reis",
  "skinBlock.practice.referrals.notePlaceholder":
    "Same approach, in Graça. She takes my overflow.",
  "skinBlock.practice.approach.placeholder":
    "Person-centred at the core. We set the pace together.",
  "skinBlock.practice.training.placeholder":
    "Two-year practitioner training, Lisbon",
  "skinBlock.practice.training.add": "Add a qualification",
  "skinBlock.practice.training.helper": "Most recent first.",
  "skinBlock.practice.feeSchedule.add": "Add a fee",
  "skinBlock.practice.feeSchedule.labelPlaceholder": "50 min",
  "skinBlock.practice.feeSchedule.valuePlaceholder": "60€",
  "skinBlock.practice.venue.linesPlaceholder": "Rua de Álvaro Coutinho",
  "skinBlock.chart.ethics.placeholder":
    "Read as a mirror for where you are now. I leave what happens next to you.",
  "skinBlock.chart.ethics.add": "Add a boundary",
  "skinBlock.chair.beforeYouSit.placeholder":
    "You can bring a friend, or your own clippers, or nothing at all.",
  "skinBlock.chair.beforeYouSit.add": "Add a note",
  "skinBlock.collective.principles.placeholder":
    "Nobody is handed to the police. Ever.",
  "skinBlock.collective.principles.add": "Add a principle",
  "skinBlock.classroom.promises.placeholder":
    "You are never made to read out loud before you want to.",
  "skinBlock.classroom.promises.add": "Add a promise",
  "skinBlock.quest.atTheTable.title": "At the table",
  "skinBlock.quest.atTheTable.helper":
    "How your table runs, so players can find it by format and vibe.",
  "skinBlock.quest.atTheTable.format": "Format",
  "skinBlock.quest.atTheTable.where": "Where you play",
  "skinBlock.quest.atTheTable.wherePlaceholder": "Lisbon, or Foundry + Discord",
  "skinBlock.quest.atTheTable.systems": "Systems you run",
  "skinBlock.quest.atTheTable.systemsPlaceholder": "D&D 5e",
  "skinBlock.quest.atTheTable.safetyTools": "Safety tools",
  "skinBlock.quest.atTheTable.vibe": "Table vibe",
  "skinBlock.quest.atTheTable.price": "Price",
  "skinBlock.quest.atTheTable.pricePlaceholder": "Free, or €15 per session",
  "skinBlock.quest.atTheTable.note": "Anything else players should know",
  "skinBlock.quest.atTheTable.howTitle": "How and where you play",
  "skinBlock.quest.atTheTable.howHelper":
    "Players filter the directory by format, so pick one even if the details are still settling.",
  "skinBlock.quest.atTheTable.systemsHelper":
    "The games you'd happily run next week. Tap one below or type your own and press Enter.",
  "skinBlock.quest.atTheTable.vibeHelper":
    "Who your table is for. Players filter on these too, so only pick what's true every session.",
  "skinBlock.quest.atTheTable.safetyHelper":
    "The tools you actually use. Someone deciding whether to sit down reads these first.",
  "skinBlock.quest.atTheTable.noteHelper":
    "One or two lines: house rules, pronouns, food, how to ask for a seat.",
  "skinBlock.quest.atTheTable.notePlaceholder":
    "Pronouns go on the character sheet. Snacks are shared.",
  "quest.formatDescription.online": "Video call and a virtual tabletop",
  "quest.formatDescription.in_person": "Dice on a real table, in one place",
  "quest.formatDescription.both": "Some sessions of each",
  "quest.safetyDescription.session_zero":
    "A first talk about tone, limits and expectations, before anyone plays.",
  "quest.safetyDescription.lines_and_veils":
    "Lines never happen in the story. Veils happen off-screen.",
  "quest.safetyDescription.x_card":
    "Anyone can tap it to skip something, no reason needed.",
  "quest.safetyDescription.open_door":
    "Anyone can step out or take a break, any time.",
  "quest.safetyDescription.check_ins":
    "You pause now and then to ask how everyone's doing.",
  "quest.safetyDescription.content_warnings":
    "Heavy themes are named before a session starts.",
  "skinChips.suggestionsLabel": "Popular",
  "skinChips.addSuggestion": "Add {text}",
  "skinChips.moreSuggestions_one": "{count} more",
  "skinChips.moreSuggestions_other": "{count} more",
  "skinBlock.therapist.openSlots.chipHelper":
    "Write each slot the way it should read on your page, like Tue 30 Sep · 18:00.",
  "skinBlock.therapist.hours.valueTimes": "Times",
  "skinBlock.therapist.reimbursement.valueBack": "Back per session",
  "skinBlock.therapist.therapist.whereArea": "Area",
  "skinBlock.therapist.therapist.whereAreaPlaceholder": "Arroios, Lisbon",
  "skinBlock.therapist.therapyFees.placesHelperBoth":
    "Fill in both to show sliding-scale places on your page.",
  "skinBlock.therapist.therapyFees.placesOpen": "Places open",
  "skinBlock.therapist.therapyFees.placesTotal": "Total",
  "skinBlock.therapist.therapyFees.slidingLowest": "Lowest",
  "skinBlock.therapist.therapyFees.slidingHighest": "Highest",
  "skinBlock.therapist.hours.add": "Add hours",
  "skinBlock.therapist.reimbursement.add": "Add an insurer",
  "skinBlock.therapist.referrals.add": "Add a referral",
  "skinBlock.therapist.worksAlongside.add": "Add a connection",
  "skinChapter.toFill_one": "{count} to fill",
  "skinChapter.toFill_other": "{count} to fill",
  "skinChapter.empty": "(empty)",
  "skinChapter.cardCount": "{filled} of {total}",
  "skinChapter.cardDone": "Done",
  "skinChapter.cardCountSpoken": "{filled} of {total} filled",
  "skinRetired.clear": "Clear",
  "skinRetired.clearLabel": "Clear {field}",
  "skinRetired.moveTo": "Move to {place}",
  "skinRetired.moved_one": "Moved {count} item to {place}.",
  "skinRetired.moved_other": "Moved {count} items to {place}.",
  "skinRetired.movedLeftOver_one": "{count} did not fit, so it stays here.",
  "skinRetired.movedLeftOver_other": "{count} did not fit, so they stay here.",
  "skinRetired.moveFull":
    "{place} already holds {max} items, so nothing moved.",
  "skinChapter.derived.fees.title": "Fees and times",
  "skinChapter.derived.fees.lede":
    "What a session costs, how sessions run and when someone can start.",
  "skinChapter.derived.place.title": "Where and access",
  "skinChapter.derived.place.lede":
    "Where you practise, what the room is like and who refers people to you.",
  "skinChapter.listEmpty": "Empty",
  "skinChapter.itemCount_one": "{count} item",
  "skinChapter.itemCount_other": "{count} items",
  "skinChapter.photoCount_one": "{count} photo",
  "skinChapter.photoCount_other": "{count} photos",
  "skinChapter.derived.section.lede":
    "These show on your page in this order. Star one to make it your spotlight.",
  "skinChapter.derived.gallery.lede":
    "Up to six photos, shown as a grid on your page.",
  "skinChapter.derived.top.title": "Top of your page",
  "skinChapter.derived.top.lede": "What visitors read first, above your work.",
  "skinChapter.derived.end.title": "End of your page",
  "skinChapter.derived.end.lede": "What closes your page, after your work.",
  "skinChapter.derived.howYouWork.title": "How you work",
  "skinChapter.derived.howYouWork.lede":
    "Your approach, your background and what a first session looks like.",
  "skinControl.refined.example": "e.g. {example}",
  "skinControl.suggest.show": "Show the list",
  "skinControl.refined.multiSelect.more": "More",
  "skinControl.refined.multiSelect.choose": "Choose",
  "skinControl.refined.close": "Close",
  "skinControl.quote.helper":
    "Select words, then press Emphasise (Cmd+I) to set them in coral italics.",
  "skinControl.quote.emphasise": "Emphasise",
  "skinControl.quote.removeEmphasis": "Remove emphasis",
  "skinControl.quote.lengthGuide": "Short quotes land best: one or two lines.",
  "skinControl.quote.lengthOver":
    "That's over {limit} characters. Short quotes land best: one or two lines.",
  "skinList.removeRow": "Remove {label} {index}",
  "skinList.removeRowNamed": "Remove {label}",
  "skinList.addLine": "Add a line",
  "editorPane.presence.ledeTherapist":
    "Cover image, accent colour, whether you're taking new clients, and the button people use to book with you.",
  // Therapist page credentials and gallery
  "therapist.credentials.label": "Training and registration",
  "therapist.credentials.heading": "Where {name} *trained*",
  "therapist.credentials.headingNameless": "Where the *training* comes from",
  "therapist.gallery.label": "The practice",
  "therapist.gallery.heading": "A look *inside*",
  "therapist.gallery.alt": "Photo {number} of {name}'s practice",
  "therapist.gallery.openAria": "{photo}. Open full-screen",
  "therapist.edit.aria.credentials": "Edit training and registration",
  "therapist.edit.aria.gallery": "Edit practice photos",

  // Podcast feed import (editor Import pane, dashboard nudge). One contiguous
  // block under `feedImport.`; the plain supporting copy lives here.
  "feedImport.rail": "Import",
  "feedImport.title": "Import",
  "feedImport.lede":
    "Connect your podcast feed. New episodes land here first, and nothing goes live until you say so.",
  "feedImport.loading": "Loading your feeds…",
  "feedImport.loadError": "We couldn't load your feeds.",
  "feedImport.connect.heading": "Bring your show in",
  "feedImport.connect.headingAnother": "Bring in another show",
  "feedImport.connect.intro":
    "Paste your podcast's RSS link and we'll fetch your episodes for you to review.",
  "feedImport.connect.urlLabel": "Podcast feed address",
  "feedImport.connect.urlHelper":
    "The RSS link from your podcast host. It often ends in /rss or /feed.xml.",
  "feedImport.connect.urlPlaceholder": "https://feeds.example.com/your-show",
  "feedImport.connect.urlInvalid":
    "That doesn't look like a web address. It should start with https://",
  "feedImport.connect.lookUp": "Look up my show",
  "feedImport.connect.lookingUp": "Looking…",
  "feedImport.connect.changeFeed": "Use a different feed",
  "feedImport.connect.submit": "Connect",
  "feedImport.connect.connecting": "Connecting…",
  "feedImport.connect.atLimit":
    "You've connected {max} feeds, the most one persona can hold. Disconnect one to bring in another.",
  "feedImport.preview.episodes_one": "{count} episode",
  "feedImport.preview.episodes_other": "{count} episodes",
  "feedImport.preview.author": "by {author}",
  "feedImport.preview.newest": "Newest episodes",
  "feedImport.preview.untitled": "Untitled show",
  "feedImport.preview.alreadyConnected":
    "This feed is already connected to this persona.",
  "feedImport.options.section": "Where should episodes go?",
  "feedImport.options.sectionOnly": "Episodes will be added to {section}.",
  "feedImport.options.backfill": "What should we bring in?",
  "feedImport.options.backfillAll_one": "Bring in the episode to review",
  "feedImport.options.backfillAll_other":
    "Bring in all {count} episodes to review",
  "feedImport.options.backfillAllBody":
    "They wait here, newest first. Publish the ones you want and dismiss the rest.",
  "feedImport.options.backfillNone": "Only new episodes from now on",
  "feedImport.options.backfillNoneBody":
    "Your current episodes are set aside. You can bring any of them back from Dismissed.",
  "feedImport.options.autoPublish": "Publish new episodes automatically",
  "feedImport.options.autoPublishOff":
    "Off: new episodes wait here for your review.",
  "feedImport.options.autoPublishOn":
    "On: episodes we find from now on go straight to your page. Episodes already in the feed still wait for your review.",
  "feedImport.success.title": "Your show is",
  "feedImport.success.em": "connected",
  "feedImport.success.bodyAll_one":
    "{count} episode is waiting for your review. Nothing goes live until you say so.",
  "feedImport.success.bodyAll_other":
    "{count} episodes are waiting for your review. Nothing goes live until you say so.",
  "feedImport.success.bodyAllAuto_one":
    "{count} episode is waiting for your review. Episodes we find from now on go straight to your page.",
  "feedImport.success.bodyAllAuto_other":
    "{count} episodes are waiting for your review. Episodes we find from now on go straight to your page.",
  "feedImport.success.bodyNone":
    "We'll check for new episodes from now on. They land here for your review, and nothing goes live until you say so.",
  "feedImport.success.bodyAutoPublish":
    "We'll check for new episodes from now on, and they go straight to your page.",
  "feedImport.success.done": "Review episodes",
  "feedImport.feed.untitled": "Your feed",
  "feedImport.feed.status.active": "Connected",
  "feedImport.feed.status.failing": "Can't reach your feed",
  "feedImport.feed.lastSynced": "Last checked {when}",
  "feedImport.feed.neverSynced": "Not checked yet",
  "feedImport.feed.published_one": "{count} episode on your page",
  "feedImport.feed.published_other": "{count} episodes on your page",
  "feedImport.feed.checkNow": "Check now",
  "feedImport.feed.checking": "Checking…",
  "feedImport.feed.checkedNothing": "Checked just now. Nothing new yet.",
  "feedImport.feed.checkedFound_one": "Found {count} new episode to review.",
  "feedImport.feed.checkedFound_other": "Found {count} new episodes to review.",
  "feedImport.feed.settings": "Settings",
  "feedImport.feed.disconnect": "Disconnect",
  "feedImport.feed.actionsLabel": "Actions for {feed}",
  "feedImport.lastError.unreachable":
    "We couldn't reach your feed. The address may have changed or your host may be down. We'll keep trying.",
  "feedImport.lastError.timeout":
    "Your feed took too long to answer. We'll keep trying.",
  "feedImport.lastError.http_error":
    "Your podcast host turned us away when we asked for your feed. We'll keep trying.",
  "feedImport.lastError.too_large": "Your feed is too big for us to read.",
  "feedImport.lastError.not_a_feed":
    "That address no longer looks like a podcast feed. Check the link in your host's settings.",
  "feedImport.lastError.unknown":
    "We couldn't read your feed the last few times. We'll keep trying.",
  "feedImport.settings.section": "Publish episodes to",
  "feedImport.settings.saved": "Settings saved.",
  "feedImport.disconnect.title": "Disconnect this feed?",
  "feedImport.disconnect.body":
    "Episodes you've already published stay on your page. Anything still waiting for review is cleared, and we stop checking this feed.",
  "feedImport.disconnect.confirm": "Disconnect",
  "feedImport.disconnect.done":
    "Feed disconnected. Your published episodes are still on your page.",
  "feedImport.review.heading": "Episodes",
  "feedImport.review.viewLabel": "Which episodes to show",
  "feedImport.review.viewNew": "New",
  "feedImport.review.viewDismissed": "Dismissed",
  "feedImport.review.selectAll": "Select all {count}",
  "feedImport.review.selected_one": "{count} selected",
  "feedImport.review.selected_other": "{count} selected",
  "feedImport.review.publishSelected": "Publish selected",
  "feedImport.review.publishAll": "Publish all",
  "feedImport.review.publishing": "Publishing…",
  "feedImport.review.dismiss": "Dismiss",
  "feedImport.review.restore": "Restore",
  "feedImport.review.restoreAria": "Restore {title}",
  "feedImport.review.showMore": "Show more",
  "feedImport.review.empty":
    "Nothing waiting for review. New episodes land here when we find them.",
  "feedImport.review.emptyDismissed": "Nothing set aside.",
  "feedImport.review.loadError": "We couldn't load these episodes.",
  "feedImport.review.room_one": "Room for 1 more item in {section}.",
  "feedImport.review.room_other": "Room for {count} more items in {section}.",
  "feedImport.review.roomNone":
    "{section} is full. A section holds up to {max} items.",
  "feedImport.review.overRoom":
    "Only the newest {room} will go live. The rest stay here until there's room.",
  "feedImport.review.lock.dirty": "Save or discard your edits first.",
  "feedImport.review.lock.conflict":
    "This persona changed elsewhere. Reload the latest version first.",
  "feedImport.review.lock.saving": "Wait for your save to finish.",
  "feedImport.review.result.published_one": "{count} episode is on your page.",
  "feedImport.review.result.published_other":
    "{count} episodes are on your page.",
  "feedImport.review.result.partial":
    "{published} on your page, {skipped} didn't make it. A section holds up to {max} items, and anything that didn't fit is still waiting here.",
  "feedImport.review.result.dismissed_one":
    "{count} episode set aside. Bring it back from Dismissed any time.",
  "feedImport.review.result.dismissed_other":
    "{count} episodes set aside. Bring any back from Dismissed.",
  "feedImport.review.result.restored_one":
    "{count} episode is back in your review list.",
  "feedImport.review.result.restored_other":
    "{count} episodes are back in your review list.",
  "feedImport.error.unreachable":
    "We couldn't reach that address. Check the link and try again.",
  "feedImport.error.timeout":
    "That feed took too long to answer. Try again in a moment.",
  "feedImport.error.http_error":
    "That address turned us away. Check the link, or ask your podcast host for the feed address.",
  "feedImport.error.too_large": "That feed is too big for us to read.",
  "feedImport.error.not_a_feed":
    "That address doesn't look like a podcast feed. Look for the RSS link in your podcast host's settings.",
  "feedImport.error.alreadyConnected":
    "This feed is already connected to this persona.",
  "feedImport.error.limit":
    "You've connected {maxFeeds} feeds, the most one persona can hold.",
  "feedImport.error.sectionFull":
    "That section already holds {maxItems} items. Remove a few, or choose another section in the feed's settings.",
  "feedImport.error.sectionNotAllowed":
    "That section can't take episodes. Pick another one.",
  "feedImport.error.invalidAddress":
    "That address isn't one we can read as a feed. Check the link and try again.",
  "feedImport.error.portNotAllowed":
    "That address uses a port we can't read feeds from. Use the feed's regular web address, without a port number.",
  "feedImport.error.connectRejected":
    "We couldn't connect that. Check the address and where the episodes go, then try again.",
  "feedImport.error.editConflict":
    "This persona changed while you were here. Reload the latest version, then publish again.",
  "feedImport.error.tooSoon":
    "You just checked. Give it a few minutes, then try again.",
  "feedImport.error.rateLimited":
    "You've looked things up a lot in the last minute. Wait a moment and try again.",
  "feedImport.error.generic":
    "Our servers refused that. Try again in a moment, and write to us if it keeps happening.",
  "feedImport.banner.region": "Episodes waiting for review",
  "feedImport.banner.message_one":
    "A new episode from <em>{show}</em> is ready to review",
  "feedImport.banner.message_other":
    "{count} new episodes from <em>{show}</em> are ready to review",
  "feedImport.banner.review": "Review episodes",
  "feedImport.listen": "Listen",
  "feedImport.listenAria": "Listen to {title}",
  "feedImport.watch": "Watch",
  "feedImport.watchAria": "Watch {title}",
  // ── Studio v1 (2026-10-08) ─────────────────────────────────────────────────
  "studioReleases.label": "Studio releases",
  "studioReleases.type.album": "Album",
  "studioReleases.type.ep": "EP",
  "studioReleases.type.single": "Single",
  "studioReleases.type.mix": "Mix",
  "studioPlaylists.heading": "Playlists",
  "studioPlaylists.label": "Studio playlists",
  "studioPlaylists.trackCount_one": "{count} track",
  "studioPlaylists.trackCount_other": "{count} tracks",
  // ── Studio v3 (2026-10-13): persona posts, the "Updates" block ───────────
  "updates.heading": "Updates",
  "updates.showMoreCta": "Show more updates",
  "updates.loadingMore": "Loading more updates",
  "updates.loadMoreError": "We couldn't load more updates",
  "updates.loadError": "We couldn't load your updates",
  "updates.retryCta": "Try again",
  "updates.composer.bodyLabel": "Your update",
  "updates.composer.bodyPlaceholder": "A new release, a gig, a thank you",
  "updates.composer.count": "{count} of {max}",
  "updates.composer.bodyRequired": "Write something first",
  "updates.composer.bodyTooLong": "Keep it to 500 characters",
  "updates.composer.linkLabel": "Link",
  "updates.composer.linkInvalid":
    "Use a full web address, starting with https://",
  "updates.composer.linkTooLong": "Keep the link to 1000 characters",
  "updates.composer.photoPlaceholder": "Add a photo",
  "updates.composer.addLinkCta": "Add link",
  "updates.composer.addPhotoCta": "Add photo",
  "updates.composer.removeLinkCta": "Remove link",
  "updates.composer.removePhotoCta": "Remove photo",
  "updates.post.reportSubject": "this update",
  "updates.composer.postCta": "Post update",
  "updates.composer.saveCta": "Save update",
  "updates.composer.cancelCta": "Cancel",
  "updates.composer.saving": "Saving",
  "updates.composer.postedStatus": "Update posted",
  "updates.composer.savedStatus": "Update saved",
  "updates.post.menuLabel": "Update actions",
  "updates.post.editCta": "Edit update",
  "updates.post.deleteCta": "Delete update",
  "updates.post.reportCta": "Report update",
  "updates.post.edited": "Edited",
  "updates.post.opensInNewTab": "(opens in a new tab)",
  "updates.post.deleteTitle": "Delete this update?",
  "updates.post.deleteBody": "It leaves {name}'s page and Studio for good",
  "updates.errors.dailyLimit":
    "That's 10 updates in a day for this persona. Post again tomorrow",
  "updates.errors.notAvailable": "Only musician and DJ personas post updates",
  "updates.errors.imageNotAllowed":
    "That photo can't be used here. Pick it again from this persona's uploads",
  "updates.errors.gone": "That update is gone. Reload the page",
  "updates.errors.generic":
    "Our servers refused that update. Try again in a moment, and write to us if it keeps happening",
  "updates.errors.deleteFailed": "We couldn't delete that update. Try again",

  // ── Works at (2026-10-19) ──
  "worksAt.heading": "Works at",
  "worksAtEditor.title": "Works at",
  "worksAtEditor.note":
    "Link the businesses you work at. Once both sides agree, you show on the business page and it shows on yours",
  "worksAtEditor.ineligibleNotice":
    "Publish this persona with a handle, visible to members or everyone, to join a team",
  "worksAtEditor.search.label": "Find a business by name",
  "worksAtEditor.search.placeholder": "Business name",
  "worksAtEditor.search.hint": "Type at least 2 characters",
  "worksAtEditor.search.empty": "No business in the directory matches that",
  "worksAtEditor.search.loadError": "We couldn't search right now. Try again",
  "worksAtEditor.search.resultCount_one": "{count} business found",
  "worksAtEditor.search.resultCount_other": "{count} businesses found",
  "worksAtEditor.candidate.pending": "Waiting for an answer",
  "worksAtEditor.candidate.accepted": "On the team",
  "worksAtEditor.candidate.invitedYou": "Invited you",
  "worksAtEditor.askCta": "Ask to join team",
  "worksAtEditor.askAria": "Ask to join team: {listing}",
  "worksAtEditor.invites.heading": "Invites",
  "worksAtEditor.roleLine": "As {role}",
  "worksAtEditor.acceptCta": "Accept",
  "worksAtEditor.acceptAria": "Accept the invite from {listing}",
  "worksAtEditor.declineCta": "Decline",
  "worksAtEditor.declineAria": "Decline the invite from {listing}",
  "worksAtEditor.requests.heading": "Requests sent",
  "worksAtEditor.cancelRequestCta": "Cancel request",
  "worksAtEditor.cancelRequestAria": "Cancel request: {listing}",
  "worksAtEditor.accepted.heading": "Where you work",
  "worksAtEditor.accepted.empty":
    "No business yet. Search for one above, or accept an invite",
  "worksAtEditor.listingHidden": "Hidden from the directory right now",
  "worksAtEditor.leaveCta": "Leave team",
  "worksAtEditor.leaveAria": "Leave team: {listing}",
  "worksAtEditor.leaveConfirm.title": "Leave the team at {listing}?",
  "worksAtEditor.leaveConfirm.body":
    "This persona stops showing on the business page straight away",
  "worksAtEditor.toast.requested": "Request sent",
  "worksAtEditor.toast.added": "Added to the team",
  "worksAtEditor.toast.accepted": "Invite accepted",
  "worksAtEditor.toast.declined": "Invite declined",
  "worksAtEditor.toast.cancelled": "Request cancelled",
  "worksAtEditor.toast.left": "You left the team",
  "editorRail.attentionCount_one": "{count} waiting for your answer",
  "editorRail.attentionCount_other": "{count} waiting for your answer",
  // Tattoo artist persona (2026-10-19)
  "section.wanna_dos": "Wanna-dos",
  "section.in_progress": "Projects in progress",
  "section.cover_ups": "Cover-ups & reworks",
  "section.scar_work": "Gender-affirming & scar work",
  "section.guest_spots": "Guest spots & conventions",
  "section.flash_days": "Flash days & fundraisers",
  "section.shop": "Shop",
  "itemDrawer.section.flash.add": "Add flash",
  "itemDrawer.section.flash.edit": "Edit flash",
  "itemDrawer.section.healed.add": "Add healed work",
  "itemDrawer.section.healed.edit": "Edit healed work",
  "itemDrawer.section.wanna_dos.add": "Add a wanna-do",
  "itemDrawer.section.wanna_dos.edit": "Edit wanna-do",
  "itemDrawer.section.in_progress.add": "Add a project",
  "itemDrawer.section.in_progress.edit": "Edit project",
  "itemDrawer.section.cover_ups.add": "Add a cover-up",
  "itemDrawer.section.cover_ups.edit": "Edit cover-up",
  "itemDrawer.section.scar_work.add": "Add scar work",
  "itemDrawer.section.scar_work.edit": "Edit scar work",
  "itemDrawer.section.guest_spots.add": "Add guest spot",
  "itemDrawer.section.guest_spots.edit": "Edit guest spot",
  "itemDrawer.section.flash_days.add": "Add flash day",
  "itemDrawer.section.flash_days.edit": "Edit flash day",
  "itemDrawer.section.shop.add": "Add shop item",
  "itemDrawer.section.shop.edit": "Edit shop item",
  "itemField.tattoo.guest_spots.title.label": "Studio or convention",
  "itemField.tattoo.guest_spots.title.placeholder": "Casa Tinta, Porto",
  "itemField.tattoo.guest_spots.subtitle.label": "City",
  "itemField.tattoo.guest_spots.subtitle.placeholder": "Porto",
  "itemField.tattoo.guest_spots.date.label": "First day",
  "itemField.tattoo.guest_spots.url.label": "Link",
  "itemField.tattoo.flash_days.subtitle.label": "Place",
  "itemField.tattoo.flash_days.subtitle.placeholder": "Casa Tinta",
  "itemField.tattoo.flash_days.url.label": "Link",
  "itemField.tattoo.shop.url.label": "Buy link",
  "itemField.tattoo.shop.url.placeholder": "https://yourshop.com/print",
  "itemField.tattoo.shop.url.helper": "Starts with https://",
  // Architect persona (2026-10-20)
  "itemField.architect.built_work.title.placeholder": "e.g. House in Graça",
  "itemField.architect.built_work.subtitle.label": "Place",
  "itemField.architect.built_work.subtitle.placeholder": "e.g. Graça, Lisbon",
  "itemField.architect.built_work.date.label": "Completed",
  "itemField.architect.built_work.meta.label": "Your role",
  "itemField.architect.built_work.meta.placeholder": "e.g. Project lead",
  "itemField.architect.competitions.title.placeholder":
    "e.g. Affordable housing in Marvila",
  "itemField.architect.competitions.subtitle.label": "Organiser or award",
  "itemField.architect.competitions.subtitle.placeholder":
    "e.g. Lisbon City Council",
  "itemField.architect.competitions.meta.label": "Result",
  "itemField.architect.competitions.meta.placeholder":
    "e.g. Honourable mention",
  "itemField.lineUp.label": "Line-up",
  "itemField.lineUp.placeholder": "w/ Odete, Nídia",
  "skinControl.listFull": "Up to {count}",
  "skinControl.validate.httpsUrl": "Use a link that starts with https://",
  "skinControl.validate.year": "Use a year from 1900 to this year",
  "duplicate.leftOutBodyPhotos_one":
    "{count} client photo without confirmed consent stays on this persona",
  "duplicate.leftOutBodyPhotos_other":
    "{count} client photos without confirmed consent stay on this persona",
  "tattoo.edit.link": "Edit",
  "tattoo.status.open": "Books open",
  "tattoo.status.waitlist": "Waitlist",
  "tattoo.status.closed": "Books closed",
  "tattoo.status.nextOpening": "Books open again {date}",
  "tattoo.owner.saved.open": "Visitors now see Books open",
  "tattoo.owner.saved.waitlist": "Visitors now see Waitlist",
  "tattoo.owner.saved.closed": "Visitors now see Books closed",
  "tattoo.owner.label": "Your books",
  "tattoo.owner.editPage": "Edit page",
  "tattoo.owner.viewAsVisitor": "View as visitor",
  "tattoo.owner.error": "Your books status did not save. Try again.",
  "tattoo.hero.howToBook": "How to book",
  "tattoo.hero.city": "Tattoos in {city}",
  "tattoo.side.label": "Booking with {name}",
  "tattoo.side.from": "From €{amount}",
  "tattoo.side.deposit": "Deposit €{amount}",
  "tattoo.side.depositRefundable": "Deposit €{amount}, refundable",
  "tattoo.side.nextSpot": "Next guest spot",
  "tattoo.side.nowSpot": "Guest spot now",
  "tattoo.side.studio": "Studio",
  "tattoo.side.privateStudio": "Private studio",
  "tattoo.side.byAppointment": "By appointment only",
  "tattoo.mobile.label": "Book {name}",
  "tattoo.body.spotlightLabel": "Starred piece",
  "tattoo.presence.setByStatus": "Set by your books status: {status}",
  "tattoo.presence.notSet": "Not set yet",
  "tattoo.presence.change": "Change books status",
  "tattoo.photo.show": "Show photo",
  "tattoo.photo.hide": "Hide photo",
  "tattoo.photo.blurredNote": "Blurred by the artist",
  "tattoo.photo.open": "Open {title}",
  "tattoo.refusal.consent":
    "{section}, item {number}: tick the consent box for this photo, then save again.",
  "tattoo.refusal.item":
    "{section}, item {number}: something in this item needs a fix. Open it to check, then save again.",
  "tattoo.refusal.eventUnlinked":
    "{section}, item {number}: link this persona to your profile before you link a flash day to an event.",
  "tattoo.refusal.eventNotEligible":
    "{section}, item {number}: pick a published public event that you or a co-owner host, co-host or play.",
  "tattoo.refusal.skin": "Check {field} in Page blocks, then save again.",
  "tattoo.refusal.skinUnknown":
    "One of your Page blocks holds a value we could not save. Check it, then save again.",
  "tattoo.flash.claimed": "Claimed",
  "tattoo.flash.price": "€{amount}",
  "tattoo.flash.size": "{size}",
  "tattoo.healed.healedFor": "Healed {time}",
  "tattoo.healed.skinTone.light": "Light skin",
  "tattoo.healed.skinTone.medium": "Medium skin",
  "tattoo.healed.skinTone.deep": "Deep skin",
  "tattoo.scar.freeConsult": "Free consultation",
  "tattoo.scar.reducedPrice": "Reduced price",
  "tattoo.coverUp.before": "Before",
  "tattoo.coverUp.after": "After",
  "tattoo.project.session": "Session {number}",
  "tattoo.style.fine_line": "Fine line",
  "tattoo.style.blackwork": "Blackwork",
  "tattoo.style.neo_traditional": "Neo-traditional",
  "tattoo.style.american_traditional": "American traditional",
  "tattoo.style.japanese": "Japanese",
  "tattoo.style.realism": "Realism",
  "tattoo.style.dotwork": "Dotwork",
  "tattoo.style.ornamental": "Ornamental",
  "tattoo.style.geometric": "Geometric",
  "tattoo.style.lettering": "Lettering",
  "tattoo.style.illustrative": "Illustrative",
  "tattoo.style.watercolour": "Watercolour",
  "tattoo.style.handpoke": "Handpoke",
  "tattoo.style.stick_and_poke": "Stick and poke",
  "tattoo.colour.colour": "Colour",
  "tattoo.colour.black_grey": "Black and grey",
  "tattoo.colour.both": "Colour, black and grey",
  "tattoo.styles.colourLabel": "Colour",
  "tattoo.styles.minSizeLabel": "Smallest size",
  "tattoo.styles.doesNotDo": "What I don't tattoo",
  "tattoo.route.message": "Message",
  "tattoo.route.email": "Email",
  "tattoo.route.form_link": "Booking form",
  "tattoo.route.instagram": "Instagram",
  "tattoo.booking.email": "Email to book",
  "tattoo.booking.form": "Open booking form",
  "tattoo.booking.instagram": "Message on Instagram",
  "tattoo.booking.whatToSend": "What to send",
  "tattoo.booking.replyTime": "I reply {time}",
  "tattoo.whatToSend.idea": "Your idea",
  "tattoo.whatToSend.placement": "Placement",
  "tattoo.whatToSend.size": "Size",
  "tattoo.whatToSend.references": "Reference images",
  "tattoo.whatToSend.budget": "Budget",
  "tattoo.whatToSend.dates": "Dates that work for you",
  "tattoo.consultation.in_person": "Consultations in person",
  "tattoo.consultation.video": "Consultations by video",
  "tattoo.consultation.both": "Consultations in person or by video",
  "tattoo.consultation.none": "No consultation needed",
  "tattoo.prices.minimum": "Minimum €{amount}",
  "tattoo.prices.hourly": "€{amount} an hour",
  "tattoo.prices.dayRate": "€{amount} a day",
  "tattoo.prices.deposit": "Deposit €{amount}",
  "tattoo.prices.refundable": "Refundable",
  "tattoo.prices.nonRefundable": "Not refundable",
  "tattoo.prices.cancellation": "Rescheduling and cancelling",
  "tattoo.prices.touchUps_one": "Free touch-ups within {count} month",
  "tattoo.prices.touchUps_other": "Free touch-ups within {count} months",
  "tattoo.comfort.chosen_name_pronouns": "Chosen name and pronouns on forms",
  "tattoo.comfort.private_room": "Private room",
  "tattoo.comfort.breaks_any_time": "Breaks whenever you need",
  "tattoo.comfort.numbing_cream_welcome": "Numbing cream welcome",
  "tattoo.comfort.bring_someone": "Bring someone with you",
  "tattoo.comfort.trauma_informed": "Trauma-informed",
  "tattoo.comfort.sensory_friendly": "Sensory-friendly sessions",
  "tattoo.comfort.body_neutral_size_inclusive":
    "Body-neutral and size-inclusive",
  "tattoo.comfort.step_free_access": "Step-free access",
  "tattoo.comfort.gender_neutral_toilet": "Gender-neutral toilet",
  "tattoo.hygiene.single_use_needles": "Single-use needles",
  "tattoo.hygiene.licensed_studio": "Licensed studio",
  "tattoo.hygiene.autoclave_sterilisation": "Autoclave sterilisation",
  "tattoo.hygiene.vegan_inks": "Vegan inks",
  "tattoo.hygiene.bloodborne_pathogens_training":
    "Bloodborne pathogens training",
  "tattoo.spots.showPast": "Show past",
  "tattoo.spots.hidePast": "Hide past",
  "tattoo.spots.range": "{start} to {end}",
  "tattoo.spots.type.guest_spot": "Guest spot",
  "tattoo.spots.type.convention": "Convention",
  "tattoo.flashDays.seeEvent": "See the event",
  "tattoo.flashDays.moreDetails": "More details",
  "tattoo.shop.buyOn": "Buy on {domain}",
  "tattoo.shop.type.print": "Print",
  "tattoo.shop.type.flash_sheet": "Flash sheet",
  "tattoo.shop.type.sticker": "Sticker",
  "tattoo.shop.type.merch": "Merch",
  "tattoo.shop.type.other": "Other",
  "tattoo.lineage.since": "Tattooing since {year}",
  "tattoo.lineage.apprentices": "Taking apprentices",
  "tattoo.lineage.teaches": "Teaching",
  "tattoo.gallery.photoFallback": "Studio photo",
  "tattoo.project.sessionsLabel": "{title} sessions",
  "tattoo.lineage.trainedWith": "Trained with",
  "tattoo.block.flash.heading": "Flash",
  "tattoo.block.flash.empty": "Add the designs people can book.",
  "tattoo.block.flash.action": "Add flash",
  "tattoo.block.healed.heading": "Healed work",
  "tattoo.block.healed.empty": "Show how your tattoos settle in.",
  "tattoo.block.healed.action": "Add healed work",
  "tattoo.block.scarWork.heading": "Gender-affirming and scar work",
  "tattoo.block.scarWork.empty":
    "Say what you offer for scars, with or without photos.",
  "tattoo.block.scarWork.action": "Describe your scar work",
  "tattoo.block.coverUps.heading": "Cover-ups and reworks",
  "tattoo.block.coverUps.empty": "Show a before and after.",
  "tattoo.block.coverUps.action": "Add a cover-up",
  "tattoo.block.projects.heading": "Projects in progress",
  "tattoo.block.projects.empty":
    "Follow a sleeve or back piece session by session.",
  "tattoo.block.projects.action": "Add a project",
  "tattoo.block.wannaDos.heading": "Wanna-dos",
  "tattoo.block.wannaDos.empty": "Designs you would love to tattoo.",
  "tattoo.block.wannaDos.action": "Add a wanna-do",
  "tattoo.block.styles.heading": "Styles",
  "tattoo.block.styles.empty": "Name your styles and what you don't tattoo.",
  "tattoo.block.styles.action": "Add your styles",
  "tattoo.block.booking.heading": "How to book",
  "tattoo.block.booking.empty":
    "Tell people how to reach you and what to send.",
  "tattoo.block.booking.action": "Set how to book",
  "tattoo.block.prices.heading": "Prices and policies",
  "tattoo.block.prices.empty": "Share your minimum, deposit and rules.",
  "tattoo.block.prices.action": "Add prices",
  "tattoo.block.comfort.heading": "Comfort and accessibility",
  "tattoo.block.comfort.empty": "Say what makes a session easier.",
  "tattoo.block.comfort.action": "Add comfort options",
  "tattoo.block.hygiene.heading": "Hygiene and credentials",
  "tattoo.block.hygiene.empty": "Show your practices and licences.",
  "tattoo.block.hygiene.action": "Add hygiene details",
  "tattoo.block.aftercare.heading": "Aftercare",
  "tattoo.block.aftercare.empty": "Walk people through healing, step by step.",
  "tattoo.block.aftercare.action": "Add an aftercare step",
  "tattoo.block.guestSpots.heading": "Guest spots and conventions",
  "tattoo.block.guestSpots.empty": "Say where you will be next.",
  "tattoo.block.guestSpots.action": "Add guest spot",
  "tattoo.block.flashDays.heading": "Flash days and fundraisers",
  "tattoo.block.flashDays.empty": "List flash days and causes you tattoo for.",
  "tattoo.block.flashDays.action": "Add flash day",
  "tattoo.block.shop.heading": "Shop",
  "tattoo.block.shop.empty":
    "Link prints and flash sheets from your own store.",
  "tattoo.block.shop.action": "Add shop item",
  "tattoo.block.gallery.heading": "Photo gallery",
  "tattoo.block.gallery.empty": "Show your studio and how you work.",
  "tattoo.block.gallery.action": "Add photos",
  "tattoo.block.lineage.heading": "Apprenticeship and teaching",
  "tattoo.block.lineage.empty": "Say who you learned from and what you teach.",
  "tattoo.block.lineage.action": "Add your story",
  "tattoo.block.faq.heading": "FAQ",
  "tattoo.block.faq.empty": "Answer what people always ask.",
  "tattoo.block.faq.action": "Add a question",
  "tattooItem.flashAvailability.label": "Availability",
  "tattooItem.flashAvailability.available": "Available",
  "tattooItem.flashAvailability.claimed": "Claimed",
  "tattooItem.flashAvailability.repeatable": "Repeatable",
  "tattooItem.size.label": "Size",
  "tattooItem.size.placeholder": "8 cm",
  "tattooItem.price.label": "Price",
  "tattooItem.price.placeholder": "120",
  "tattooItem.placements.label": "Placements",
  "tattooItem.placements.placeholder": "forearm, calf",
  "tattooItem.placements.helper": "Separate with commas",
  "tattooItem.healedFor.label": "Healed for",
  "tattooItem.healedFor.placeholder": "2 years",
  "tattooItem.placement.label": "Placement",
  "tattooItem.placement.placeholder": "Upper arm",
  "tattooItem.skinTone.label": "Skin tone",
  "tattooItem.skinTone.helper":
    "Shown as a small label so people see your range",
  "tattooItem.skinTone.notSaid": "Not said",
  "tattooItem.skinTone.light": "Light",
  "tattooItem.skinTone.medium": "Medium",
  "tattooItem.skinTone.deep": "Deep",
  "tattooItem.coverUpType.label": "Type",
  "tattooItem.coverUpType.cover_up": "Cover-up",
  "tattooItem.coverUpType.rework": "Rework",
  "tattooItem.beforePhoto.label": "Before photo",
  "tattooItem.afterPhoto.placeholder": "Add the after photo",
  "tattooItem.scarWorkType.label": "Type",
  "tattooItem.scarWorkType.top_surgery": "Top surgery scars",
  "tattooItem.scarWorkType.areola": "Areola",
  "tattooItem.scarWorkType.self_harm": "Self-harm scars",
  "tattooItem.scarWorkType.stretch_marks": "Stretch marks",
  "tattooItem.scarWorkType.other": "Other",
  "tattooItem.spotType.label": "Type",
  "tattooItem.spotType.guest_spot": "Guest spot",
  "tattooItem.spotType.convention": "Convention",
  "tattooItem.endDate.label": "Last day",
  "tattooItem.cause.label": "Cause",
  "tattooItem.cause.placeholder": "Proceeds to ILGA Portugal",
  "tattooItem.shopType.label": "Type",
  "tattooItem.shopType.print": "Print",
  "tattooItem.shopType.flash_sheet": "Flash sheet",
  "tattooItem.shopType.sticker": "Sticker",
  "tattooItem.shopType.merch": "Merch",
  "tattooItem.shopType.other": "Other",
  "tattooItem.consent.label":
    "My client agreed to this photo being shared on QueerPulse",
  "tattooItem.consent.helper":
    "Crop out faces and anything that could identify them.",
  "tattooItem.consent.legacy":
    "Saved before consent ticks existed. Tick to confirm.",
  "tattooItem.blur.label": "Blur until tapped",
  "tattooItem.blur.helper": "Visitors tap Show photo to see it.",
  "tattooItem.galleryHelper":
    "For tattoos on clients, use Healed work so you can confirm consent.",
  "tattooItem.nudge.beforePhotoMissing":
    "Add the before photo again so visitors see the change",
  "tattooItem.nudge.confirmConsent": "Confirm consent",
  "tattooItem.nudge.confirmConsentHint":
    "Open this photo to confirm your client agreed",
  "tattooItem.sessions.label": "Sessions",
  "tattooItem.sessions.add": "Add session",
  "tattooItem.sessions.remove": "Remove session",
  "tattooItem.sessions.full": "Up to 12 sessions",
  "tattooItem.sessions.number": "Session {number}",
  "tattooItem.sessions.date": "Day",
  "tattooItem.sessions.note": "Note",
  "tattooItem.sessions.notePlaceholder": "Linework done, shading next",
  "tattooItem.event.label": "Link to an event",
  "tattooItem.event.none": "No event",
  "tattooItem.event.option": "{title} · {date}",
  "tattooItem.event.linkedFallback": "Linked to an event",
  "tattooItem.event.remove": "Remove link",
  "tattooItem.event.loading": "Loading your events",
  "tattooItem.event.empty":
    "No events to link yet. Events you host, co-host or play on show here.",
  "tattooItem.event.error":
    "Your events did not load. You can still add the date and place yourself.",
  "tattooItem.event.helper": "Picking an event fills in its date and place.",
  "tattooItem.status.needsAfterPhoto": "Add the after photo to save",
  "tattooItem.status.needsBeforePhoto": "Add the before photo to save",
  "tattooItem.status.needsSession": "Add a session photo to save",
  "tattooItem.status.tooManySessions": "Keep it to 12 sessions to save",
  "tattooItem.status.needsDate": "Pick a date to save",
  "tattooItem.status.needsType": "Pick a type to save",
  "tattooItem.status.endBeforeStart": "End it on or after its first day",
  "tattooItem.status.needsBuyLink": "Add a buy link that starts with https://",
  "tattooItem.status.priceInvalid": "Use a price like 120 or 32,50",
  "tattooItem.status.needsConsent": "Tick the consent box to save",
  "skinBlock.tattoo.chapter.booking.title": "Booking",
  "skinBlock.tattoo.chapter.booking.lede":
    "Books status, how to book, your styles and where you tattoo.",
  "skinBlock.tattoo.chapter.flash.title": "Flash",
  "skinBlock.tattoo.chapter.flash.lede":
    "Designs you offer and the ones you would love to tattoo.",
  "skinBlock.tattoo.chapter.healed.title": "Healed work",
  "skinBlock.tattoo.chapter.healed.lede":
    "How your work heals, and pieces that take several sessions.",
  "skinBlock.tattoo.chapter.scarCoverUps.title": "Scar & cover-up work",
  "skinBlock.tattoo.chapter.scarCoverUps.lede":
    "The work queer clients look for and rarely find.",
  "skinBlock.tattoo.chapter.prices.title": "Prices & policies",
  "skinBlock.tattoo.chapter.prices.lede":
    "What it costs and the rules around it.",
  "skinBlock.tattoo.chapter.care.title": "Care",
  "skinBlock.tattoo.chapter.care.lede": "Comfort, hygiene and aftercare.",
  "skinBlock.tattoo.chapter.outAndAbout.title": "Out and about",
  "skinBlock.tattoo.chapter.outAndAbout.lede":
    "Guest spots, conventions, flash days and your shop.",
  "skinBlock.tattoo.chapter.about.title": "About",
  "skinBlock.tattoo.chapter.about.lede":
    "Who you learned from, questions people ask, and your space.",
  "skinBlock.tattoo.group.booksStatus": "Books status",
  "skinBlock.tattoo.group.howToBook": "How to book",
  "skinBlock.tattoo.group.styles": "Styles & specialisms",
  "skinBlock.tattoo.group.whereITattoo": "Where I tattoo",
  "skinBlock.tattoo.group.scarIntro": "What you offer for scars",
  "skinBlock.tattoo.group.rates": "Rates",
  "skinBlock.tattoo.group.deposit": "Deposit",
  "skinBlock.tattoo.group.cancellation": "Rescheduling and cancelling",
  "skinBlock.tattoo.group.touchUps": "Touch-ups",
  "skinBlock.tattoo.group.comfort": "Comfort & accessibility",
  "skinBlock.tattoo.group.hygiene": "Hygiene & credentials",
  "skinBlock.tattoo.group.lineage": "Apprenticeship & teaching",
  "skinBlock.tattoo.group.faq": "FAQ",
  "skinBlock.tattoo.group.gallery": "Photo gallery",
  "skinBlock.tattoo.group.galleryHelper":
    "Studio, process and space photos. For tattoos on clients, use Healed work so you can confirm consent.",
  "skinBlock.tattoo.tattoo.title": "Books status",
  "skinBlock.tattoo.tattooBooking.title": "How to book",
  "skinBlock.tattoo.tattooStyles.title": "Styles & specialisms",
  "skinBlock.tattoo.venue.title": "Where I tattoo",
  "skinBlock.tattoo.tattooStudio.title": "Studio details",
  "skinBlock.tattoo.tattooScarWork.title": "Scar work",
  "skinBlock.tattoo.tattooPrices.title": "Prices & policies",
  "skinBlock.tattoo.tattooComfort.title": "Comfort & accessibility",
  "skinBlock.tattoo.tattooHygiene.title": "Hygiene & credentials",
  "skinBlock.tattoo.tattooLineage.title": "Apprenticeship & teaching",
  "skinBlock.tattoo.faq.title": "FAQ",
  "skinBlock.tattoo.tattoo.status": "Status",
  "skinBlock.tattoo.tattoo.nextOpening": "Next opening",
  "skinBlock.tattoo.tattoo.waitNote":
    "What people see while you run a waitlist",
  "skinBlock.tattoo.tattoo.waitNotePlaceholder": "About six weeks right now",
  "skinBlock.tattoo.tattooBooking.route": "How people book",
  "skinBlock.tattoo.tattooBooking.email": "Email for bookings",
  "skinBlock.tattoo.tattooBooking.formUrl": "Booking form link",
  "skinBlock.tattoo.tattooBooking.whatToSend": "What to send",
  "skinBlock.tattoo.tattooBooking.consultation": "Consultation",
  "skinBlock.tattoo.tattooBooking.replyTime": "Reply time",
  "skinBlock.tattoo.tattooBooking.replyTimePlaceholder": "Within a week",
  "skinBlock.tattoo.tattooStyles.styles": "Styles",
  "skinBlock.tattoo.tattooStyles.customPlaceholder": "Add your own style",
  "skinBlock.tattoo.tattooStyles.colour": "Colour",
  "skinBlock.tattoo.tattooStyles.minSize": "Smallest size",
  "skinBlock.tattoo.tattooStyles.minSizePlaceholder": "5 cm",
  "skinBlock.tattoo.tattooStyles.doesNotDo": "What I don't tattoo",
  "skinBlock.tattoo.tattooStyles.doesNotDoPlaceholder": "No hands or necks",
  "skinBlock.tattoo.venue.name": "Studio name",
  "skinBlock.tattoo.venue.lines": "Address",
  "skinBlock.tattoo.tattooStudio.city": "City",
  "skinBlock.tattoo.tattooStudio.cityPlaceholder": "Lisbon",
  "skinBlock.tattoo.tattooStudio.isPrivateStudio": "Private studio",
  "skinBlock.tattoo.tattooStudio.isByAppointmentOnly": "By appointment only",
  "skinBlock.tattoo.tattooScarWork.intro":
    "What I offer and how I work with scars",
  "skinBlock.tattoo.tattooScarWork.hasFreeConsult": "Free consultation",
  "skinBlock.tattoo.tattooScarWork.hasReducedPrice":
    "Reduced price for scar cover-ups",
  "skinBlock.tattoo.tattooScarWork.reducedPriceNote": "About the reduced price",
  "skinBlock.tattoo.tattooPrices.minimum": "Minimum",
  "skinBlock.tattoo.tattooPrices.hourly": "Hourly",
  "skinBlock.tattoo.tattooPrices.dayRate": "Day rate",
  "skinBlock.tattoo.tattooPrices.deposit.amount": "Deposit",
  "skinBlock.tattoo.tattooPrices.deposit.isRefundable": "Refundable",
  "skinBlock.tattoo.tattooPrices.deposit.note": "About the deposit",
  "skinBlock.tattoo.tattooPrices.cancellation": "Rescheduling and cancelling",
  "skinBlock.tattoo.tattooPrices.touchUps.isFree": "Free touch-ups",
  "skinBlock.tattoo.tattooPrices.touchUps.months": "Within",
  "skinBlock.tattoo.tattooPrices.touchUpMonths_1": "Within 1 month",
  "skinBlock.tattoo.tattooPrices.touchUpMonths_2": "Within 2 months",
  "skinBlock.tattoo.tattooPrices.touchUpMonths_3": "Within 3 months",
  "skinBlock.tattoo.tattooPrices.touchUpMonths_6": "Within 6 months",
  "skinBlock.tattoo.tattooPrices.touchUpMonths_12": "Within 12 months",
  "skinBlock.tattoo.tattooComfort.options": "Comfort options",
  "skinBlock.tattoo.tattooComfort.note": "About comfort",
  "skinBlock.tattoo.tattooHygiene.practices": "Practices",
  "skinBlock.tattoo.tattooLineage.trainedWith": "Trained with",
  "skinBlock.tattoo.tattooLineage.trainedWithPlaceholder":
    "Apprenticed at Casa Tinta with Rui M.",
  "skinBlock.tattoo.tattooLineage.tattooingSince": "Tattooing since",
  "skinBlock.tattoo.tattooLineage.tattooingSincePlaceholder": "2016",
  "skinBlock.tattoo.tattooLineage.isTakingApprentices": "Taking apprentices",
  "skinBlock.tattoo.tattooLineage.apprenticeNote": "About apprenticeships",
  "skinBlock.tattoo.tattooLineage.teaches": "Teaching",
  "skinBlock.tattoo.tattooLineage.teachesPlaceholder":
    "Linework seminar at a guest studio",
  "skinBlock.tattoo.faq.add": "Add a question",
  "skinBlock.tattoo.faq.question": "Question",
  "skinBlock.tattoo.faq.questionPlaceholder": "Do you tattoo hands?",
  "skinBlock.tattoo.faq.answer": "Answer",
  "tattooItem.flashAvailability.notSet": "Not set",
  "tattooItem.sessions.removeNumbered": "Remove session {number}",
  "tattoo.project.previousSessions": "Previous sessions",
  "tattoo.project.nextSessions": "Next sessions",
  // Studio landing v2 (2026-10-28)
  "foundingArtist.badge": "Founding artist",
  // Gigs editor (GigRowGroup, GigRow, GigItemDrawer, GigLivePreview). The
  // status chip labels reuse `richField.gigState.option.*`.
  "gigEditor.group.upcoming": "Upcoming",
  "gigEditor.group.past": "Past",
  "gigEditor.upcoming.empty":
    "No upcoming gigs yet. Add your next one when it is booked.",
  "gigEditor.past.show_one": "Show {count} past gig",
  "gigEditor.past.show_other": "Show {count} past gigs",
  "gigEditor.past.hide": "Hide past gigs",
  "gigEditor.add": "Add gig",
  "gigEditor.save": "Save gig",
  "gigEditor.drawer.addTitle": "Add gig",
  "gigEditor.drawer.editTitle": "Edit gig",
  "gigEditor.row.doors": "Doors {time}",
  "gigEditor.row.tickets": "Tickets",
  "gigEditor.row.ticketInvalid": "Ticket link needs https://",
  "gigEditor.row.noDate": "No date",
  "gigEditor.row.spotlight": "Spotlight",
  "gigEditor.row.today": "Today",
  "gigEditor.field.name.label": "Gig name",
  "gigEditor.field.name.placeholder": "Late set at The Yard",
  "gigEditor.field.city.label": "City",
  "gigEditor.field.city.placeholder": "Lisbon",
  "gigEditor.field.date.label": "Date",
  "gigEditor.field.doors.label": "Doors open",
  "gigEditor.field.venue.label": "Venue",
  "gigEditor.field.venue.placeholder": "The Yard",
  "gigEditor.field.status.label": "Status",
  "gigEditor.field.ticket.label": "Ticket link",
  "gigEditor.field.ticket.helper":
    "Visitors tap the gig on your page to buy tickets here.",
  "gigEditor.field.ticket.error": "Ticket link needs to start with https://",
  "gigEditor.field.eventLink.label": "Event page link",
  "gigEditor.field.eventLink.helper":
    "Optional. Your Spotlight strip links to this page.",
  "gigEditor.field.poster.label": "Poster",
  "gigEditor.field.poster.add": "Add poster",
  "gigEditor.field.poster.change": "Change poster",
  "gigEditor.field.poster.helper":
    "Shows next to this gig in your editor. A portrait image works best.",
  "gigEditor.preview.title": "Live preview",
  "gigEditor.preview.editor": "In your editor",
  "gigEditor.preview.page": "On your page",
  "gigEditor.preview.venueNote":
    "The venue shows in the Next up bar on your page. The poster shows only in your editor row.",
  "gigEditor.preview.show": "Show preview",
  "gigEditor.preview.hide": "Hide preview",
  "gigEditor.preview.untitled": "Untitled gig",
  "gigEditor.preview.emptyHint": "Your gig appears here as you fill it in",
  "gigEditor.status.needsDate": "Pick the gig date to save",
  "gigEditor.status.badTicketLink": "Ticket link needs to start with https://",

  // Persona type change
  "kindChange.label": "Type",
  "kindChange.help":
    "Pick another type from the {family} group. Your handle, followers, credits and posts stay with this persona.",
  "kindChange.helpGeneric":
    "Pick the type that fits this persona. After that, you can change it to another type in the same group.",
  "kindChange.onlyType":
    "{kind} is the only type in the {family} group, so this persona keeps it.",
  "kindChange.open": "Change type",
  "kindChange.close": "Close type list",
  "kindChange.saveFirst":
    "Save or discard your changes first, then change the type.",
  "kindChange.confirm.title": "Change type to {kind}?",
  "kindChange.confirm.action": "Change type",
  "kindChange.confirm.hidden_one": "{sections} will be hidden.",
  "kindChange.confirm.hidden_other": "{sections} will be hidden.",
  "kindChange.confirm.appearing_one": "{sections} will appear.",
  "kindChange.confirm.appearing_other": "{sections} will appear.",
  "kindChange.confirm.staying_one": "{sections} stays.",
  "kindChange.confirm.staying_other": "{sections} stay.",
  "kindChange.confirm.noSectionChange": "Every section stays as it is.",
  "kindChange.confirm.keepsContent":
    "Nothing is deleted. Change back to {currentKind} and the hidden sections return as they were.",
  "kindChange.successToast": "Type changed to {kind}.",
  "kindChange.error.action": "Couldn't change the type",
  "kindChange.error.unchanged": "This persona's type is already {kind}.",
  "kindChange.error.otherFamily":
    "{kind} belongs to the {requestedFamily} group, and this persona is in the {currentFamily} group. Pick a type from {currentFamily}.",
  "kindChange.error.studioNoFormat_one":
    "This persona has 1 Studio release, and {kind} can't publish in Studio. Unschedule, unpublish or delete it first.",
  "kindChange.error.studioNoFormat_other":
    "This persona has {count} Studio releases, and {kind} can't publish in Studio. Unschedule, unpublish or delete them first.",
  "kindChange.error.studioOtherFormat_one":
    "This persona has 1 Studio release, and {kind} publishes a different format in Studio. Unschedule, unpublish or delete it first.",
  "kindChange.error.studioOtherFormat_other":
    "This persona has {count} Studio releases, and {kind} publishes a different format in Studio. Unschedule, unpublish or delete them first.",
  "kindChange.error.studioTakenDown_one":
    "Our team took down a Studio release on this persona. Ask our team before changing its type.",
  "kindChange.error.studioTakenDown_other":
    "Our team took down {count} Studio releases on this persona. Ask our team before changing its type.",
  "itemEditor.collaboratorsUnlinkedNote":
    "This persona is Unlinked, so the people you credit here stay off its public page. Credited personas still show.",
  "itemEditor.collaboratorsOwnerCreditRefused":
    "An Unlinked persona can't credit you or a co-owner by your member handle. Remove that credit and save again.",
  // Cinema follow-ups: films on persona pages
  "section.cinemaFilms": "Films",
  "hero.openCinemaPage": "Open filmmaker page on Cinema",
  "cinema.filmMeta": "{year} · {roles}",
  "cinema.filmsAria": "Films on Cinema",
  "cinema.panelTitle": "Your Cinema films appear here by themselves",
  "cinema.panelBody":
    "Films on Cinema that credit this persona show above the items you add here.",
  "cinema.panelCta": "Open my Cinema credits",
};
