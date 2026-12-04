import type { Catalog } from "../../types";

/**
 * Cinema — QueerPulse's community-owned queer film co-op (`/cinema/*`).
 *
 * Scope rule applied throughout: platform-authored chrome (nav, CTAs, section
 * titles, empty/error states, form labels, aria-labels, and the About/deed/
 * rights/governance prose that ships in the bundle) is translated. Film
 * titles, synopses, mock filmmaker/curator names, bios, and curator essays
 * are left in English — they're the fictional author's own words, and in live
 * mode they arrive over the wire unchanged (see docs/i18n/extraction-brief.md
 * §1). "Cinema" and "Studio" are brand/product nouns and are never
 * translated (see docs/i18n/glossary-pt.md).
 */
export const cinema: Catalog = {
  // ── Shell (CinemaShell.tsx) — floating dark nav + cinema footer ──────────
  "nav.thisWeek": "This week",
  "nav.browse": "Browse",
  "nav.collections": "Collections",
  "nav.madeHere": "Made here",
  "nav.openCalls": "Open calls",
  "nav.about": "About",
  "nav.membership": "Membership",
  "nav.submitCta": "Submit a film",
  "nav.sustainCta": "Sustain · {price}/mo",
  "brand.tag": "Cinema",
  "footer.tagline":
    "A queer professional network rooted in Lisbon. Cinema is one part of it.",
  "footer.cinema.heading": "Cinema",
  "footer.cinema.thisWeek": "This week",
  "footer.cinema.browseAll": "Browse all",
  "footer.cinema.collections": "Collections",
  "footer.cinema.membership": "Membership",
  "footer.filmmakers.heading": "Filmmakers",
  "footer.filmmakers.submit": "Submit",
  "footer.filmmakers.revenueSplit": "Revenue split",
  "footer.filmmakers.rights": "Rights",
  "footer.about.heading": "About",
  "footer.about.publicLedger": "Public ledger",
  "footer.about.queerpulse": "QueerPulse",
  "footer.copyright": "© {year} QueerPulse Cinema Co-op CRL, Lisbon",
  "footer.split": "80% of every rent goes to the filmmaker.",

  // ── Landing (CinemaPage.tsx) ───────────────────────────────────────────────
  "meta.title": "QueerPulse Cinema: a community-owned queer film co-op",
  "meta.description":
    "Stream queer cinema, discover curated collections, and back films made here. QueerPulse Cinema, a community-owned film co-op in Lisbon.",

  // CinemaHero.tsx — CinemaMast / AskStrip / CinemaCover
  "mast.issueLabel": "Programme: Week {week} · {year}",
  "mast.dateRange": "{start} to {end}",
  "mast.tagline":
    "A theatre, an archive, a co-op. Eighty percent of every rent goes to the filmmaker.",
  "mast.sectionNav.thisWeek": "This week",
  "mast.sectionNav.browseAll": "Browse all",
  "mast.sectionNav.collections": "Collections",
  "mast.sectionNav.documentaries": "Documentaries",
  "mast.sectionNav.features": "Features",
  "mast.sectionNav.shorts": "Shorts",
  "mast.sectionNav.series": "Series",
  "mast.sectionNav.openCalls": "Open calls",
  "ask.text":
    "Not sure what to watch? Tell us your mood and we'll pick one film, chosen by curators.",
  "ask.cta": "Ask the curators",
  "cover.nowShowing": "Now showing",
  "cover.freeForSustainers": "Free for sustainers",
  "cover.liveQna": "Live Q&A · Wed 21:00",
  "cover.watchNowCta": "Watch now",
  "cover.rentCta": "Rent · {price}",
  "cover.rsvpCta": "RSVP live Q&A",
  "cover.splitNote":
    "If you rent, <strong>{filmmakerShare} goes directly to Maria.</strong> {platformShare} covers payments & hosting.",

  // CinemaCatalog.tsx — ProgrammeSection / CollectionsSection / MadeHereSection
  "access.free": "Free",
  "access.sustainer": "Sustainer",
  "access.rent": "Rent · {price}",
  "format.feature": "Feature",
  "format.documentary": "Documentary",
  "format.short": "Short",
  "format.series": "Series",
  "format.experimental": "Experimental",
  "programme.title": "This week's <em>programme</em>",
  "programme.lead":
    "Six films, hand-picked. Available all week. Rotates Monday at noon Lisbon.",
  "programme.allCta": "All programmes",
  "programme.notebook.eyebrow": "Curator's notebook",
  "programme.notebook.week": "week {week}",
  "programme.notebook.readMoreCta": "Read the full note",
  "collectionsSection.title": "Wander a <em>collection</em>",
  "collectionsSection.lead":
    "Curators build these slowly, over months. Each one is an argument.",
  "collectionsSection.allCta": "All collections",
  "collectionsSection.totalSuffix": "total",
  "madeHere.title": "Made <em>here</em>",
  "madeHere.lead":
    "Shorts & mid-lengths from QueerPulse members. Free to watch, paid to make.",
  "madeHere.exploreCta": "Explore Made Here",

  // CinemaClosing.tsx — LiveSection / LedgerSection / OpenCallsStrip / AboutStrip / CinemaOutro
  "live.title": "Live <em>this week</em>",
  "live.lead":
    "Premieres, Q&As, watch parties. Hosted by members, open by default.",
  "live.fullCalendarCta": "Open full calendar",
  "live.badge.premiere": "Premiere",
  "live.badge.watchParty": "Watch party",
  "live.badge.inTheRoom": "In person",
  "live.rsvpCta": "Confirm attendance",
  "ledger.eyebrow": "How this works",
  "ledger.title": "The co-op <em>pays</em> the filmmaker.",
  "ledger.body":
    "QueerPulse Cinema runs as a co-op. 80% of every rent or buy goes to the filmmaker. 100% of every tip. The rest covers payments, hosting, and captioning. The ledger is public. The split is non-negotiable.",
  "ledger.submitCta": "Submit your film",
  "ledger.sustainCta": "Become a sustainer · {price}/mo",
  "ledger.readDeedCta": "Read the co-op deed",
  "ledger.rightsCta": "Filmmaker rights",
  "ledger.card.heading": "Public ledger · this month",
  "ledger.card.paidToFilmmakers": "Paid to filmmakers",
  "ledger.card.filmsStreamed": "Films streamed",
  "ledger.card.averageShare": "Average filmmaker share",
  "ledger.card.openCommissions": "Open commissions",
  "ledger.card.footnote":
    "Updated every Monday at noon Lisbon. Audited quarterly.",
  "openCallsStrip.eyebrow_one": "{count} call open now",
  "openCallsStrip.eyebrow_other": "{count} calls open now",
  "openCallsStrip.title": "Make the <em>next</em> one.",
  "openCallsStrip.body":
    "Commissions, residencies, and mentorships: funded by sustainers, paid by the co-op. {count} calls open · {amount} available this season.",
  "openCallsStrip.cta": "See all open calls",
  "aboutStrip.eyebrow": "The co-op",
  "aboutStrip.title": "A theatre, an archive, <em>a co-op</em>.",
  "aboutStrip.body":
    "Programmed by queer people, paid to queer people, governed by the filmmakers and sustainers who make it possible. Read what QueerPulse Cinema actually is: the deed, the split, the curators' council.",
  "aboutStrip.cta": "Read the co-op story",
  "outro.title": "Watch <em>together</em>.",
  "outro.sub":
    "Cinema is its members, watching together. There's a seat for you.",
  "outro.sustainCta": "Sustain the cinema",

  // ── Browse (CinemaBrowsePage.tsx, CinemaBrowseControls.tsx) ───────────────
  "browse.hero.eyebrow": "The full catalogue",
  "browse.hero.title": "Browse <em>everything</em>",
  "browse.hero.lead":
    "{count} films, programmed by queer people and paid to queer people. Filter by access, format, language, and mood, guided by curators.",
  "browse.filters.heading": "Filter & sort",
  "browse.filters.clearAll": "Clear all",
  "browse.filters.groupAccess": "Access",
  "browse.filters.groupFormat": "Format",
  "browse.filters.groupMadeBy": "Made by",
  "browse.filters.groupCountry": "Country of origin",
  "browse.filters.groupAccessibility": "Accessibility",
  "browse.filters.groupMood": "Mood",
  "browse.filters.accessRent": "Rent",
  "browse.madeBy.trans": "Trans filmmakers",
  "browse.madeBy.lesbian": "Lesbian filmmakers",
  "browse.madeBy.gay": "Gay filmmakers",
  "browse.madeBy.nonBinary": "Non-binary filmmakers",
  "browse.madeBy.qpMembers": "QP members",
  "browse.country.portugal": "Portugal",
  "browse.country.brazil": "Brazil",
  "browse.country.france": "France",
  "browse.country.japan": "Japan",
  "browse.country.uk": "UK",
  "browse.country.senegal": "Senegal",
  "browse.country.egypt": "Egypt",
  "browse.accessibility.ptSubtitles": "PT subtitles",
  "browse.accessibility.enSubtitles": "EN subtitles",
  "browse.accessibility.audioDescription": "Audio description",
  "browse.accessibility.signLanguage": "Sign language",
  "browse.mood.slow": "Slow",
  "browse.mood.tender": "Tender",
  "browse.mood.political": "Political",
  "browse.mood.funny": "Funny",
  "browse.mood.healing": "Healing",
  "browse.mood.joyful": "Joyful",
  "browse.sort.curated": "Curators' pick",
  "browse.sort.newest": "Newest first",
  "browse.sort.oldest": "Oldest first",
  "browse.sort.az": "Title A–Z",
  "browse.activeLabel": "Active:",
  "browse.removeChipAriaLabel": "Remove {chip}",
  "browse.results.showing_one": "Showing <strong>{count} film</strong>",
  "browse.results.showing_other": "Showing <strong>{count} films</strong>",
  "browse.results.matchingFilters": " matching your filters",
  "browse.results.inCatalogue": " in the catalogue",
  "browse.empty.title": "No films match these filters",
  "browse.empty.description":
    "Try loosening a filter or two. The catalogue is broad, but these picks are specific.",
  "browse.empty.clearCta": "Clear filters",

  // ── Shared film-relation chrome (data.ts filmRelationReason) ──────────────
  "film.relation.sameCountry": "Same country · {country}",
  "film.relation.sameForm": "Same form · {format}",
  "film.relation.curatorsPick": "Curator's pick",

  // ── Shared ImageSlot placeholder captions — platform-authored labels shown
  // in the empty/failed image frame (the slot's own src is a real cover in
  // both modes; this is the load-failure fallback caption). ─────────────────
  "slot.poster": "poster",
  "slot.coverFilm": "cover film · poster",
  "slot.programmeCover": "programme cover",
  "slot.spotlightPoster": "spotlight poster",
  "slot.curatorPortrait": "curator portrait · 3:4",
  "slot.filmPoster": "film poster · 3:4",
  "slot.filmmakerPortrait": "filmmaker portrait · 3:4",
  "slot.filmFrame": "film frame · cinematic still",

  // ── Film page (FilmPage.tsx, FilmHero*.tsx, FilmBody.tsx) — chrome only;
  // film title/synopsis/crew bios/curator quote/event date are this film's own
  // content and stay English ─────────────────────────────────────────────────
  "film.crumb.backCta": "Back to Cinema",
  "film.split.eyebrow": "The split",
  "film.split.title":
    "Eighty percent of every rent goes to <em>the filmmaker.</em>",
  "film.split.body":
    "No exceptions, no tiers, no negotiated rates. The same deal for the first-time maker as for the festival winner. The ledger is public; the deed is binding.",
  "film.split.breakdownHeading": "{price} rent · where it goes",
  "film.split.amountTo": "{amount} to {name}",
  "film.split.explainer":
    "When you rent at {rentPrice}, <strong>{filmmakerShare} goes to {name}.</strong> {paymentFee} covers payment processing. {hostingFee} covers hosting & captions. The split is the same for every filmmaker.",
  "film.split.readDeedCta": "Read the deed",
  "film.related.title": "More from the <em>programme</em>",
  "film.related.sub": "Films sharing a curator, a country, or a question.",

  "film.hero.coverWeek": "Cover film · week {week}",
  "film.hero.programmedBy": "Programmed by",
  "film.hero.rsvpCta": "RSVP",
  "film.facts.language": "Language",
  "film.facts.captions": "Captions",

  "film.poster.trailerCta": "Press play · trailer {duration}",
  "film.tipjar.heading": "tip the filmmaker",
  "film.tipjar.note": "100% goes to {name}. No fees skimmed.",
  "film.tipjar.footnote_one":
    "<strong>{count} member</strong> has tipped this week.",
  "film.tipjar.footnote_other":
    "<strong>{count} members</strong> have tipped this week.",
  "film.tipjar.tippedToast": "Tipped {amount} to {name}",

  "film.watchTabs.watch.label": "Watch",
  "film.watchTabs.watch.sub": "included · sustainer",
  "film.watchTabs.rent.sub": "{hours} hrs",
  "film.watchTabs.buy.label": "Buy · {price}",
  "film.watchTabs.buy.sub": "forever",
  "film.watch.mainCta": "Watch full film · {duration}",
  "film.watchlist.add": "Add to watchlist",
  "film.watchlist.remove": "Remove from watchlist",
  "film.watchlist.addedToast": "Added to your watchlist",
  "film.watchlist.removedToast": "Removed from your watchlist",
  "film.share.title": "Share",
  "film.share.ariaLabel": "Copy link to this film",
  "film.share.copiedToast": "Link copied",
  "film.share.copyErrorToast": "Could not copy link",

  "film.body.filmWords.title": "The film's own <em>words</em>",
  "film.body.cast.title": "Cast & <em>crew</em>",
  "film.body.tag.member": "QueerPulse member",
  "film.body.filmmaker.stat.films_one": "{count} film on the cinema",
  "film.body.filmmaker.stat.films_other": "{count} films on the cinema",
  "film.body.filmmaker.stat.earned": "earned here",
  "film.body.filmmaker.viewProfileCta": "View profile",
  "film.body.filmmaker.followCta": "Follow filmmaker",
  "film.body.filmmaker.followingCta": "Following",
  "film.body.filmmaker.followedToast": "Following {name}",
  "film.body.filmmaker.unfollowedToast": "Unfollowed {name}",

  // ── Collection detail (CinemaCollectionPage.tsx + Header/Essay/Films/Aside)
  // — chrome shell only; each collection's essay/stats/film list/prices are
  // that collection's own curated content and stay English (fetched in live
  // mode from GET /cinema/collections/:slug) ────────────────────────────────
  "collection.notFound.eyebrow": "Collection not found",
  "collection.notFound.title": "We couldn't find <em>that collection</em>",
  "collection.notFound.body":
    "It may have been renamed or retired. Browse the full catalogue to find where the films went.",
  "collection.notFound.browseCta": "Browse all films",
  "collection.outro.title": "A cinema that <em>argues</em>.",
  "collection.outro.sub":
    "Collections are curators' arguments. Sustainers fund the next ones.",
  "collection.backCta": "Back to Cinema",
  "collection.details.heading": "Collection details",
  "collection.details.startWatchingCta": "Start watching",
  "collection.details.saveCta": "+ Save collection",
  "collection.films.watchCta": "Watch",
  "collection.films.watchNowCta": "Watch now",
  "collection.films.seeAllFallback": "See all films",
  "collection.aside.progressHeading": "Your progress",
  "collection.aside.progressHint": "Sign in to track where you are",
  "collection.aside.signInCta": "Sign in to track progress",
  "collection.aside.relatedHeading": "Related collections",

  // ── Collections index (CinemaCollectionsPage.tsx, CinemaCollectionsSections.tsx)
  // — filter chips + page chrome; collectionsHeader quote, per-collection
  // desc/stats/curator, and the propose-a-collection body copy are this
  // page's own editorial content and stay English ────────────────────────────
  "collectionsIndex.filter.all": "All",
  "collectionsIndex.filter.new": "New",
  "collectionsIndex.filter.shortCollections": "Short collections",
  "collectionsIndex.filterLabel": "Filter:",
  "collectionsIndex.summary_one":
    "{count} collection · {filmTotal} films total",
  "collectionsIndex.summary_other":
    "{count} collections · {filmTotal} films total",
  "collectionsIndex.empty.title": "Still no collections in this filter.",
  "collectionsIndex.empty.body":
    "The council is always building. Try another lens.",
  "collectionsIndex.empty.resetCta": "Show all collections",
  "collectionsIndex.outro.title": "Start <em>wandering</em>.",
  "collectionsIndex.outro.sub":
    "Collections are how we argue about film. Pick one and begin.",
  "collectionsIndex.outro.cta": "Open a collection",
  "collectionsIndex.card.curatedBy": "Curated by",
  "collectionsIndex.propose.toast":
    "Send your 200-word thesis to hello@queerpulse.com. The council responds within 3 weeks.",
  "collectionsIndex.propose.cta": "Propose a collection",
  "collectionsIndex.propose.meetCouncilCta": "Meet the council",

  // ── Curator profile (CinemaCuratorPage.tsx, CuratorHero/Main/Aside.tsx) —
  // chrome shell only; each curator's bio, pull-quote, programme notes and
  // notebook entries are that person's own profile content and stay English
  // (fetched in live mode from GET /cinema/curators/:slug) ──────────────────
  "curator.notFound.title": "Curator not found",
  "curator.notFound.description":
    "This curator page doesn't exist or has moved. Meet the council on the cinema's About page.",
  "curator.notFound.backCta": "Back to the cinema",
  "curator.crumb.council": "Council",
  "curator.crumb.backCta": "Back to the council",
  "curator.outro.openCollectionCta": "Open the collection",
  "curator.main.coverFilmsTitle": "Recent <em>cover films</em>",
  "curator.main.programmesTotal_one": "{count} programme total",
  "curator.main.programmesTotal_other": "{count} programmes total",
  "curator.main.collectionsByTitle": "Collections <em>by {name}</em>",
  "curator.main.notebookTitle": "From the <em>notebook</em>",
  "curator.main.notebookEntries_one": "{count} entry",
  "curator.main.notebookEntries_other": "{count} entries",
  "curator.aside.otherCuratorsHeading": "Other curators",
  "curator.aside.contactHeading": "Contact",
  "curator.aside.contactBody":
    "For press enquiries, screening proposals, or collection suggestions, reach {name} through the co-op.",
  "curator.aside.contactCta": "Contact {name}",
  "curator.aside.proposeHeading": "Propose a collection",
  "curator.aside.proposeBody":
    "Have a thesis? A set of films that argue something together? Write to the council.",
  "curator.aside.proposeCta": "Propose",

  // ── Filmmaker profile (CinemaFilmmakerPage.tsx, FilmmakerHero/Main/Aside.tsx)
  // — chrome shell only; each filmmaker's bio, statement, filmography,
  // festivals and events are that person's own profile content and stay
  // English (fetched in live mode from GET /cinema/filmmakers/:slug) ────────
  "filmmaker.notFound.title": "Filmmaker not found",
  "filmmaker.notFound.description":
    "This filmmaker page doesn't exist or has moved. Browse the cinema to find work by queer filmmakers across the co-op.",
  "filmmaker.crumb.backCta": "Back to the cinema",
  "filmmaker.outro.title": "Make something. <em>Get paid.</em>",
  "filmmaker.outro.sub":
    "Submit your film to the cinema. The split is the same for everyone.",
  "filmmaker.hero.tipCta": "Tip {name} · 100% goes directly to them",
  "filmmaker.hero.requestScreeningCta": "Request a screening",
  "filmmaker.hero.connectCta": "Connect on QueerPulse",
  "filmmaker.main.filmographyTitle": "Filmography <em>on Cinema</em>",
  "filmmaker.main.filmsTotal_one": "{count} film total",
  "filmmaker.main.filmsTotal_other": "{count} films total",
  "filmmaker.main.festivalCircuitTitle": "Festival <em>circuit</em>",
  "filmmaker.main.upcomingEventsTitle": "{name}'s <em>upcoming</em> events",
  "filmmaker.aside.tipHeading": "Tip {name}",
  "filmmaker.aside.tipSub":
    "100% goes to {name}. The co-op takes nothing off a tip. Tipping keeps them making things.",
  "filmmaker.aside.sendCta": "Send {amount}",
  "filmmaker.aside.tippedToast": "{amount} on its way to {name}. Thank you",
  "filmmaker.aside.tippedNote_one":
    "<strong>{count} member</strong> has tipped {name} this month.",
  "filmmaker.aside.tippedNote_other":
    "<strong>{count} members</strong> have tipped {name} this month.",
  "filmmaker.aside.splitHeading": "The co-op split",
  "filmmaker.aside.splitBody":
    "When you rent any of {name}'s films, <strong>80%</strong> goes to them. When you buy, the same. Tips are 100%. The split is the same for every filmmaker on the cinema.",
  "filmmaker.aside.seeOpenCallsCta": "See open calls",

  // ── Made Here / Shorts (CinemaShortsPage.tsx + Header/Intro/Curated/
  // Shelves/Catalog/Parts/Community.tsx) — chrome shell + filter/sort/lang
  // vocabulary; the curator's weekly note, the spotlight film, watch-party
  // line-up, vote options and transparency figures are this page's own
  // editorial/community content and stay English ────────────────────────────
  "shorts.toast.savedToWatchlist": "Saved to your watchlist",
  "shorts.toast.linkCopiedShare": "Link copied. Share “{label}”",
  "shorts.outro.title": "Tip a <em>filmmaker</em>.",
  "shorts.outro.sub":
    "100% goes to them. No fees. No minimum. Watch first, then decide.",
  "shorts.outro.browseCta": "Browse all community films",
  "shorts.header.eyebrow": "Community films · all free to watch",
  "shorts.header.sub":
    "Shorts, mid-lengths, and documentary works made by QueerPulse members. Free to watch, paid to make. Tip the filmmaker. 100% goes to them.",
  "shorts.curatorNote.readPastNotesCta": "read past notes",
  "shorts.accessNote.body":
    "<strong>Every film is captioned.</strong> Content notes appear on each film, and audio-described works are marked AD. Filter by your access needs below.",
  "shorts.spotlight.mostWatchedBadge": "Most watched this week",
  "shorts.spotlight.communityPickKicker": "Community pick · week {week}",
  "shorts.spotlight.watchNowCta": "Watch now · free",
  "shorts.spotlight.tipCollectiveCta": "Tip the collective",
  "shorts.spotlight.becomeSustainerCta": "Become one",
  "shorts.shelf.newThisWeek.title": "New <em>this week</em>",
  "shorts.shelf.newThisWeek.sub":
    "Films submitted and approved in the last 7 days",
  "shorts.shelf.newThisWeek.cta": "All new",
  "shorts.shelf.becauseYouTipped.title":
    "Because you tipped <em>{filmTitle}</em>",
  "shorts.shelf.becauseYouTipped.sub":
    "More from {maker}, and films in the same key",
  "shorts.shelf.becauseYouTipped.cta": "{maker}'s page",
  "shorts.shelf.firstFilm.title": "Someone's <em>first film</em>",
  "shorts.shelf.firstFilm.sub": "Debuts deserve a first audience. Be theirs",
  "shorts.shelf.firstFilm.cta": "All debuts",
  "shorts.shelf.mostTipped.title": "Most <em>tipped</em>",
  "shorts.shelf.mostTipped.sub":
    "Films where members have been generous this month",
  "shorts.shelf.mostTipped.cta": "All films",
  "shorts.shelf.continueWatching.title": "Continue <em>watching</em>",
  "shorts.shelf.continueWatching.sub": "Pick up where you left off",
  "shorts.shelf.continueWatching.cta": "Your library",
  "shorts.shelf.continueWatching.minutesLeft": "{minutes} min left · {maker}",
  "shorts.shelf.programmes.title": "Watch by <em>programme</em>",
  "shorts.shelf.programmes.sub":
    "Short sets curated by members, a way in when you don't know where to start",
  "shorts.shelf.programmes.cta": "All programmes",
  "shorts.shelf.programmes.shareAriaLabel": "Share programme",
  "shorts.shelf.meetMakers.title": "Meet the <em>makers</em>",
  "shorts.shelf.meetMakers.sub":
    "Every film here has a person behind it. Say hello",
  "shorts.shelf.meetMakers.cta": "All filmmakers",
  "shorts.catalog.title": "Browse the <em>full catalogue</em>",
  "shorts.catalog.sub":
    "Every community film: filter, sort, and search your way in",
  "shorts.catalog.cta": "Open in Browse",
  "shorts.catalog.searchPlaceholder": "Search films, makers, or themes…",
  "shorts.catalog.searchAriaLabel": "Search films",
  "shorts.catalog.languageLabel": "Language",
  "shorts.catalog.sortLabel": "Sort",
  "shorts.catalog.surpriseCta": "Surprise me",
  "shorts.catalog.surpriseToast": "Try this one: {title}",
  "shorts.catalog.allFilmsChip": "All films",
  "shorts.catalog.empty.title": "Nothing matches, yet",
  "shorts.catalog.empty.body":
    "No films fit that combination. Loosen a filter, or tell us what you wish existed. We commission from member requests.",
  "shorts.catalog.empty.clearCta": "Clear filters",
  "shorts.catalog.empty.suggestCta": "Suggest a film",
  "shorts.catalog.count_one": "{count} film · all free to watch",
  "shorts.catalog.count_other": "{count} films · all free to watch",
  "shorts.card.runtime": "{minutes} min",
  "shorts.card.ccBadge": "CC",
  "shorts.card.adBadge": "AD",
  "shorts.card.saveAriaLabel": "Save to watchlist",
  "shorts.card.watches_one": "{count} watch",
  "shorts.card.watches_other": "{count} watches",
  "shorts.card.contentNoteLabel": "content note",
  "shorts.card.contentNoteHeading": "Content note",
  "shorts.card.noContentNotes": "no content notes",
  "shorts.watchParties.title": "Watch <em>together</em>",
  "shorts.watchParties.sub":
    "Live screenings where the whole set plays at once, makers in the chat",
  "shorts.watchParties.hostCta": "Host one",
  "shorts.watchParties.nextBadge": "Next up",
  "shorts.watchParties.goingCount_one": "{count} going",
  "shorts.watchParties.goingCount_other": "{count} going",
  "shorts.watchParties.goingCta": "Going",
  "shorts.watchParties.rsvpFreeCta": "RSVP · free",
  "shorts.watchParties.rsvpToast": "You're going · {title}",
  "shorts.vote.title": "Programme the <em>next set</em>",
  "shorts.vote.window": "Members choose August's theme · voting closes 20 Jul",
  "shorts.vote.yourPickLabel": "Your pick",
  "shorts.vote.voteCta": "Vote",
  "shorts.vote.countedToast": "Vote counted. Thank you",
  "shorts.transparency.heading": "Where the money went · June",
  "shorts.transparency.ledgerCta": "See the open ledger",
  "shorts.submitCta.eyebrow": "Your film could be here",
  "shorts.submitCta.title": "Made something? Submit it.",
  "shorts.submitCta.body":
    "Any QueerPulse member can submit to the Made Here track. Free to list, free to watch. You keep your rights. Tips go 100% to you. There's also a {amount} commission closing 21 June.",
  "shorts.submitCta.cta": "Submit your film",
  "shorts.submitCta.seeGrantsCta": "See open grants",
  "shorts.curatorNote.eyebrow": "From the programmer · week {week}",
  "shorts.filterCat.runtime": "Runtime",
  "shorts.filterCat.type": "Type",
  "shorts.filterCat.access": "Access",
  "shorts.filterCat.more": "More",
  "shorts.filter.rtU10": "Under 10 min",
  "shorts.filter.rt1030": "10–30 min",
  "shorts.filter.rt30": "30 min+",
  "shorts.filter.kDoc": "Documentary",
  "shorts.filter.kNar": "Narrative",
  "shorts.filter.kEss": "Essay / experimental",
  "shorts.filter.aAd": "Audio-described",
  "shorts.filter.aCnf": "No content notes",
  "shorts.filter.mGrant": "Grant-funded",
  "shorts.filter.mLisbon": "Lisbon",
  "shorts.filter.mSaved": "Saved",
  "shorts.lang.any": "Any language",
  "shorts.lang.pt": "Portuguese",
  "shorts.lang.es": "Spanish",
  "shorts.lang.ptbr": "Português-BR",
  "shorts.lang.en": "English subtitles",
  "shorts.sort.newest": "Newest first",
  "shorts.sort.mostWatched": "Most watched",
  "shorts.sort.mostTipped": "Most tipped",
  "shorts.sort.shortest": "Shortest first",
  "shorts.sort.staffPicks": "Staff picks",

  // ── About (CinemaAboutPage.tsx, CinemaAboutSections.tsx, cinemaAbout.data.tsx) ─
  "about.hero.eyebrow": "QueerPulse Cinema · the co-op",
  "about.hero.title": "A theatre, an archive, <em>a co-op</em>.",
  "about.hero.sub":
    "QueerPulse Cinema is programmed by queer people, paid to queer people, and governed by the filmmakers and sustainers who make it possible.",
  "about.deed.label": "The deed · in plain language",
  "about.deed.p1":
    "QueerPulse Cinema exists because streaming platforms were not built for us. They take 70%. They show our films between things we'd never choose. They bury our communities in single-identity tags and algorithmic traps.",
  "about.deed.p2":
    "So we built something different. <strong>80% of every rent or buy</strong> goes to the filmmaker, paid the following Monday. 100% of every tip goes to them directly. The split is the same for every filmmaker, with no exceptions, ever.",
  "about.deed.p3":
    "The contract is non-exclusive. You keep your film. You can show it anywhere else. We hold no lock-in, no territory exclusivity, no right of first refusal. We're only showing it.",
  "about.deed.p4":
    "The curators' council (six people, rotating yearly) programmes the catalogue. They're paid a stipend voted on by patron-level sustainers. The ledger is public. The commissioning fund is public. The split calculation is public.",
  "about.deed.p5": "That's the whole deal.",
  "about.principles.title": "Six <em>principles</em>",
  "about.principles.p1.title": "The filmmaker comes first",
  "about.principles.p1.body":
    "80% of every transaction, paid weekly. 100% of tips. The split is the same for everyone. No exceptions. No renegotiation. It's in the deed.",
  "about.principles.p2.title": "Programming is authorship",
  "about.principles.p2.body":
    "Curators are authors: they write introductions, build arguments, programme sequences. Their names are on everything they choose.",
  "about.principles.p3.title": "Access is first-class",
  "about.principles.p3.body":
    "Every film has captions. Audio description grows weekly. Content notes with timecodes on every title. Sign language tracks where we can. This is not a nice-to-have.",
  "about.principles.p4.title": "Non-exclusive, always",
  "about.principles.p4.body":
    "We never own the film. Filmmakers can show it anywhere, any time, in any format. No territory exclusivity. No lock-in. The contract terminates with 30 days' notice from either party.",
  "about.principles.p5.title": "The ledger is public",
  "about.principles.p5.body":
    "Every month we publish: total paid to filmmakers, total streams, average filmmaker share, commissioning pool balance. Audited quarterly. No asterisks.",
  "about.principles.p6.title": "The door stays open",
  "about.principles.p6.body":
    "Community films are always free. Open events are always free. A sustainer's fee is never a condition of watching something that was made here, for the community.",
  "about.split.title": "The split, <em>explained</em>",
  "about.split.body1":
    "When you rent a film for {rentPrice}, {filmmakerShare} goes to the filmmaker. That's 80%. The remaining 20% covers payment processing (Stripe/IBAN, roughly 12%) and video hosting and captioning costs (roughly 8%).",
  "about.split.body2":
    "For a direct buy at {buyPrice}, the same 80/20 applies: {buyFilmmakerShare} to the filmmaker. For tips, 100% goes to them. We don't take anything off a tip.",
  "about.split.body3":
    "The sustainer library pool is distributed monthly based on per-minute-watched, with 80% going to filmmakers from the subscriber revenue after platform costs.",
  "about.split.viewAccountsCta": "View the full public accounts",
  "about.split.exampleHeading": "Example: {price} rental",
  "about.split.divideLabel": "How {price} divides",
  "about.split.legend.filmmaker": "Filmmaker (80%)",
  "about.split.legend.paymentFees": "Payment fees (12%)",
  "about.split.legend.hosting": "Hosting (8%)",
  "about.split.tipsNote": "Tips are 100% to the filmmaker. No deduction.",
  "about.council.title": "The curators' <em>council</em>",
  "about.council.sub":
    "Six people who programme the cinema. They rotate every year, nominated by the community, confirmed by sustainers' vote. Each brings a different geography, focus, and way of looking.",
  "about.gov.ledgerTitle": "Public ledger · {month}",
  "about.gov.ledger.sustainers": "Sustainers",
  "about.gov.ledger.paidToFilmmakers": "Paid to filmmakers this month",
  "about.gov.ledger.filmsStreamed": "Films streamed this month",
  "about.gov.ledger.averageShare": "Average filmmaker share",
  "about.gov.ledger.commissioningPool": "Commissioning pool (season {season})",
  "about.gov.ledger.filmsInCatalogue": "Films in catalogue",
  "about.gov.fullAccountsCta": "Full accounts",
  "about.gov.decisionsTitle": "How decisions get made",
  "about.gov.decision.programme": "Programme decisions",
  "about.gov.decision.programmeValue": "Curators' council",
  "about.gov.decision.stipend": "Curator stipend",
  "about.gov.decision.stipendValue": "Patron vote",
  "about.gov.decision.revenueSplit": "Revenue split",
  "about.gov.decision.revenueSplitValue": "Non-negotiable",
  "about.gov.decision.openCallBriefs": "Open call briefs",
  "about.gov.decision.openCallBriefsValue": "Council + community",
  "about.gov.decision.annualAssembly": "Annual assembly",
  "about.gov.decision.annualAssemblyValue": "All patrons",
  "about.gov.decision.audit": "Audit",
  "about.gov.decision.auditValue": "Quarterly",
  "about.gov.rightsCta": "Filmmaker rights",
  "about.outro.title": "Sustain <em>the cinema</em>.",
  "about.outro.sub":
    "{price}/mo. Cancel any time. Every sustainer keeps the door open.",
  "about.outro.cta": "Become a sustainer",

  // ── Rights (CinemaRightsPage.tsx, RightsHero/SideNav/ContractCard.tsx) —
  // hero, short-version summary table, side-nav + section labels, and the
  // contract-card chrome are platform-authored and translated. The FAQ
  // question/answer pairs (RightsFaqParts.tsx) and the contact block's own
  // title/body quote precise contract clauses and are deliberately left
  // English — see the i18n sweep report for why (flagged, not translated). ─
  "rights.hero.eyebrow": "For filmmakers · your rights",
  "rights.hero.title": "Your film <em>stays yours</em>.",
  "rights.hero.sub":
    "Everything about how the co-op treats your work: the split, the contract, what we can and can't do, how you leave if you want to. Plain language, no asterisks.",
  "rights.hero.shortVersionHeading": "The short version",
  "rights.shortVersion.revenueSplit.label": "Revenue split",
  "rights.shortVersion.revenueSplit.value": "80% to you",
  "rights.shortVersion.tips.label": "Tips",
  "rights.shortVersion.tips.value": "100% to you",
  "rights.shortVersion.contractType.label": "Contract type",
  "rights.shortVersion.contractType.value": "Non-exclusive",
  "rights.shortVersion.territory.label": "Territory",
  "rights.shortVersion.territory.value": "You choose",
  "rights.shortVersion.exitNotice.label": "Exit notice",
  "rights.shortVersion.exitNotice.value": "30 days",
  "rights.shortVersion.rightsRetained.label": "Your rights retained",
  "rights.shortVersion.rightsRetained.value": "All",
  "rights.sideNav.ariaLabel": "On this page",
  "rights.section.contract.label": "The contract",
  "rights.section.contract.title": "The <em>contract</em>",
  "rights.section.revenue.label": "Revenue & payment",
  "rights.section.revenue.title": "Revenue <em>& payment</em>",
  "rights.section.territory.label": "Territory & exclusivity",
  "rights.section.territory.title": "Territory <em>& exclusivity</em>",
  "rights.section.content.label": "Your content",
  "rights.section.content.title": "Your <em>content</em>",
  "rights.section.exit.label": "Termination & exit",
  "rights.section.exit.title": "Termination <em>& exit</em>",
  "rights.section.access.label": "Accessibility",
  "rights.section.access.title": "<em>Accessibility</em>",
  "rights.contractCard.eyebrow": "The contract, in plain language",
  "rights.contractCard.title": "What you agree to, and what we agree to.",
  "rights.contractCard.point.pay": "We pay 80% of every transaction to you",
  "rights.contractCard.point.tips": "100% of tips goes to you, no fees skimmed",
  "rights.contractCard.point.nonExclusive":
    "Non-exclusive: show it anywhere else too",
  "rights.contractCard.point.territory":
    "You choose which territories we serve",
  "rights.contractCard.point.consent":
    "We never alter your film without written consent",
  "rights.contractCard.point.withdraw":
    "You can withdraw with 30 days' written notice",
  "rights.contractCard.downloadToast": "The full contract PDF is coming soon.",
  "rights.contractCard.downloadCta": "Download the full contract (PDF)",
  "rights.contact.contactTeamCta": "Contact the rights team",
  "rights.contact.submitCta": "Submit a film",

  // ── Open calls (CinemaOpenCallsPage.tsx + Hero/HowItWorks/Body.tsx) — page
  // chrome only. Each commission/residency's own body, details, amounts,
  // deadlines and applicant counts are that call's own instance content and
  // stay English, matching the mock-data precedent elsewhere in this file. ──
  "openCalls.hero.sub":
    "Commissions, residencies, and mentorships: funded by sustainers, paid by the co-op, distributed through the cinema. Queer filmmakers only. Anyone can apply.",
  "openCalls.hero.seasonLabel": "Season 3 · spring/summer 2026",
  "openCalls.hero.sidebarNote":
    "Funded by sustainers' subscriptions. Pool grows each month. Every new sustainer adds ~{amount} to the next season's fund.",
  "openCalls.hero.stat.totalAvailable": "Total available",
  "openCalls.hero.stat.activeCalls": "Active calls",
  "openCalls.hero.stat.applicationsSoFar": "Applications so far",
  "openCalls.hero.stat.filmsFunded": "Films funded to date",
  "openCalls.how.title": "How the <em>fund</em> works",
  "openCalls.how.step1.title": "Sustainers fund it",
  "openCalls.how.step1.body":
    "Every sustainer's {price}/mo contributes ~{poolShare} per month to the commissioning pool. The pool total is public.",
  "openCalls.how.step2.title": "Curators define calls",
  "openCalls.how.step2.body":
    "Each season, the curators' council writes the briefs: open, specific, grounded in the films they want to see exist.",
  "openCalls.how.step3.title": "Filmmakers apply",
  "openCalls.how.step3.body":
    "Applications reviewed by the curators' council. Decisions within 14 days. Written feedback whether you're accepted or not.",
  "openCalls.how.step4.title": "Films premiere here",
  "openCalls.how.step4.body":
    "Commissioned work premieres on QueerPulse Cinema first, then is distributed freely or with a revenue split the filmmaker chooses.",
  "openCalls.body.commissionsTitle": "Commissions <em>& grants</em>",
  "openCalls.body.openCount": "{count} open",
  "openCalls.body.residenciesTitle": "Residencies <em>& mentorships</em>",
  "openCalls.body.gotMadeTitle": "What <em>got made</em>",
  "openCalls.body.allFundedCta": "All funded films",
  "openCalls.card.deadlineLabel": "Deadline",
  "openCalls.card.applyNowCta": "Apply now",
  "openCalls.card.downloadBriefCta": "Download brief PDF",
  "openCalls.card.downloadToast": "Brief PDF is downloading. Check your files.",
  "openCalls.card.applyCta": "Apply",
  "openCalls.outro.title": "Fund the <em>next</em> call.",
  "openCalls.outro.sub":
    "Sustainers fund the commissions. Every new sustainer grows the next season's pool.",
  "openCalls.outro.cta": "Become a sustainer for {price}/mo",

  // ── Membership (CinemaMembershipPage.tsx + Pays.tsx) — pricing/plans page
  // chrome. Tier names/descriptions/feature bullets are platform-authored
  // marketing copy (never fetched), so unlike most of this file every string
  // here is translated, not left as content. ───────────────────────────────
  "membership.hero.eyebrow": "QueerPulse Cinema · sustainer membership",
  "membership.hero.title":
    "The cinema <em>stays open</em> because you're in it.",
  "membership.hero.sub":
    "Sustainers fund the films, the commissions, the captions, and the curators. In return: everything. No algorithm, no lock-in, no dark patterns. Cancel any time.",
  "membership.tier.free.tag": "Free · always",
  "membership.tier.free.name": "The door",
  "membership.tier.free.desc":
    "The door is open. Community films, made-here shorts, and selected free-tier films. No account needed. No time limit.",
  "membership.tier.free.feature1": "All free-tier films (40+ in catalogue)",
  "membership.tier.free.feature2": "All made-here community shorts",
  "membership.tier.free.feature3": "Free live events & Q&As",
  "membership.tier.free.feature4": "Captions & audio description",
  "membership.tier.free.feature5": "Sustainer library (100+ films)",
  "membership.tier.free.feature6": "Offline downloads",
  "membership.tier.free.feature7": "Votes on open calls",
  "membership.tier.free.cta": "Browse free films",
  "membership.tier.sustainer.tag": "Sustainer · monthly",
  "membership.tier.sustainer.name": "The seat",
  "membership.tier.sustainer.desc":
    "Everything in the cinema, plus your {price} directly funds the commissioning pool, the captioning fund, and the curators' stipend. The number is transparent.",
  "membership.tier.sustainer.feature1": "Everything in Free",
  "membership.tier.sustainer.feature2": "Full sustainer library, 142 films",
  "membership.tier.sustainer.feature3": "Offline downloads (sustainer titles)",
  "membership.tier.sustainer.feature4": "Watch parties with other sustainers",
  "membership.tier.sustainer.feature5": "Vote on open calls & commissions",
  "membership.tier.sustainer.feature6": "Curator's notebook, full essays",
  "membership.tier.sustainer.feature7": "Screener access (festival films)",
  "membership.tier.sustainer.cta": "Become a sustainer · {price}/mo",
  "membership.tier.sustainer.note":
    "Cancel any time. No lock-in. No dark patterns.",
  "membership.tier.sustainer.badge": "Most sustainers choose this",
  "membership.tier.patron.tag": "Patron · monthly",
  "membership.tier.patron.name": "The patron",
  "membership.tier.patron.desc":
    "Everything in Sustainer, plus your name on the public patron wall and a larger contribution to the commissioning pool (~{poolShare}/mo after costs).",
  "membership.tier.patron.feature1": "Everything in Sustainer",
  "membership.tier.patron.feature2": "Name on the patron wall (opt-in)",
  "membership.tier.patron.feature3": "Direct input on future open calls",
  "membership.tier.patron.feature4": "Invite to annual co-op assembly",
  "membership.tier.patron.feature5":
    "~{poolShare}/mo to the commissioning pool",
  "membership.tier.patron.feature6": "Advance screeners before public",
  "membership.tier.patron.feature7": "Two guest passes per year",
  "membership.tier.patron.cta": "Become a patron · {price}/mo",
  "membership.tier.patron.note": "Cancel any time.",
  "membership.pays.title": "Where the money <em>actually</em> goes",
  "membership.pays.sub":
    "We publish the full breakdown quarterly. Here's the headline version, honest numbers, updated monthly.",
  "membership.pays.filmmakers.title": "Paid to filmmakers",
  "membership.pays.filmmakers.body":
    "80% of every rent or buy goes directly to the filmmaker. Tips are 100% theirs. The sustainer pool is distributed monthly by per-minute-watched.",
  "membership.pays.filmmakers.numSub": "This month · to filmmakers",
  "membership.pays.commissioning.title": "Commissioning fund",
  "membership.pays.commissioning.body":
    "~20% of sustainer subscriptions goes into the commissioning pool: open calls, residencies, and captioning support for community filmmakers.",
  "membership.pays.commissioning.numSub": "Available this season",
  "membership.pays.curators.title": "Curators & captions",
  "membership.pays.curators.body":
    "The curators' council receives a quarterly stipend voted on by patrons. A separate captioning fund supports filmmakers who can't afford captioning.",
  "membership.pays.curators.numSub": "Curators on the council",
  "membership.ledger.label": "Public ledger · {month} · updated Monday",
  "membership.ledger.sustainers.label": "Sustainers",
  "membership.ledger.sustainers.note": "Up 38 this month",
  "membership.ledger.paidToFilmmakers.note": "This month, all transactions",
  "membership.ledger.filmsInCatalogue.note": "9 new this month",
  "membership.ledger.commissionPool.label": "Commission pool",
  "membership.ledger.commissionPool.note": "Season 3 · 4 calls open",
  "membership.ledger.fullAccountsCta": "Full public accounts",

  // ── Submit wizard shell (CinemaSubmitPage.tsx, CinemaSubmitStepper.tsx,
  // CinemaSubmitAside.tsx) — header, stepper, nav, validation, success panel
  // and reassurance sidebar — plus (below, "submit.form.*"/"submit.option.*"/
  // "submit.widgets.*"/"submit.review.*") the step-by-step form fields
  // (Step1/Steps234/Review — labels, placeholders, option lists), now swept.
  // The two legal-consent checkboxes ("I hold the rights…" in Step 3, "I
  // agree to the co-op distribution terms…" in Review) are deliberately left
  // hardcoded English, NOT routed through the catalog at all — a subtly-off
  // pt-PT rendering would change what a filmmaker is representing/agreeing
  // to; see the sweep report. The aside's live open-call block is that
  // call's own instance content and stays English. ─────────────────────────
  "submit.header.eyebrow": "For filmmakers · open submission",
  "submit.header.title": "Submit <em>your</em> film.",
  "submit.header.sub":
    "The cinema is open to any queer filmmaker, community member or not. Five steps, 20 minutes. You choose your revenue model. The split is the same for everyone: 80% of every rent or buy comes to you.",
  "submit.promise.heading": "The promise, in numbers",
  "submit.promise.note":
    "Non-exclusive means you can still show elsewhere: festivals, your own site, other platforms. We hold no lock-in.",
  "submit.promise.row.yourShareRent": "Your share of every rent",
  "submit.promise.row.yourShareBuy": "Your share of every buy",
  "submit.promise.row.yourShareTip": "Your share of every tip",
  "submit.promise.row.paidToYou": "Paid to you",
  "submit.promise.row.contractType": "Contract type",
  "submit.promise.value.weekly": "Weekly",
  "submit.promise.value.nonExclusive": "Non-exclusive",
  "submit.stepper.ariaLabel": "Submission steps",
  "submit.step.theFilm.label": "The film",
  "submit.step.theFilm.sub": "Basic info",
  "submit.step.accessibility.label": "Accessibility",
  "submit.step.accessibility.sub": "Captions & AD",
  "submit.step.rights.label": "Rights",
  "submit.step.rights.sub": "Territory & term",
  "submit.step.revenue.label": "Revenue",
  "submit.step.revenue.sub": "How you want to sell",
  "submit.step.review.label": "Review",
  "submit.step.review.sub": "& submit",
  "submit.nav.next.accessibility": "Next: Accessibility",
  "submit.nav.next.rights": "Next: Rights",
  "submit.nav.next.revenue": "Next: Revenue",
  "submit.nav.next.review": "Review your film",
  "submit.nav.next.submit": "Submit your film",
  "submit.nav.saveDraft": "Save draft",
  "submit.nav.back": "Back",
  "submit.nav.hint": "Step {step} of {total} · Progress saves automatically",
  "submit.blocker.title": "Add your film's title first.",
  "submit.blocker.synopsis": "A short synopsis, in your own words.",
  "submit.blocker.screener": "Paste a screener link so we can watch it.",
  "submit.blocker.rights": "Please confirm you hold the rights.",
  "submit.blocker.agree": "Agree to the co-op terms to submit.",
  "submit.toast.draftSaved": "Draft saved to this device",
  "submit.sending.text": "Sending your film to the programming team…",
  "submit.toast.submitted": "Your film is with the programming team",
  "submit.success.title": "Your film is",
  "submit.success.em": "in the queue.",
  "submit.success.closeLabel": "Back to the cinema",
  "submit.success.step1":
    "Our team watches it within 10–14 days, every submission, no exceptions.",
  "submit.success.step2":
    "We write back either way, with specific notes if it's a no.",
  "submit.success.step3":
    "If it's a yes, you're paid within 7 days of every rent, buy, and tip.",
  "submit.success.body":
    "Thank you for trusting us with it. Non-exclusive means nothing changes for you elsewhere. Keep showing it wherever you like while we take a look.",
  "submit.success.anotherCta": "Submit another film",
  "submit.comingSoon.title": "Submissions aren't",
  "submit.comingSoon.em": "open yet.",
  "submit.comingSoon.body":
    "Made Here isn't taking films over the wire yet, so nothing you enter here is sent or stored. We're building the submission pipeline now. Check back soon, and browse what the co-op is already screening in the meantime.",
  "submit.comingSoon.closeLabel": "Browse the cinema",
  "submit.aside.nextHeading": "What happens next",
  "submit.aside.openCallHeading": "Open call active",
  "submit.aside.applyCta": "Apply for the commission",
  "submit.aside.next.point1.strong": "We watch it.",
  "submit.aside.next.point1.rest":
    "Our team screens every submission within 10–14 days.",
  "submit.aside.next.point2.strong": "We write back either way.",
  "submit.aside.next.point2.rest":
    "If we don't accept it, we say why specifically, in our own words.",
  "submit.aside.next.point3.strong": "Non-exclusive contract.",
  "submit.aside.next.point3.rest":
    "You keep all your other rights. You can still show the film anywhere.",
  "submit.aside.next.point4.strong": "Paid within 7 days",
  "submit.aside.next.point4.rest":
    "of each transaction, to your IBAN or Stripe account.",

  // ── Submit wizard form (CinemaSubmitStep1.tsx, CinemaSubmitSteps234.tsx,
  // CinemaSubmitReview.tsx, CinemaSubmitParts.tsx, CinemaSubmitWidgets.tsx).
  // "submit.form.*" — per-step headings/labels/placeholders/help text.
  "submit.form.step1.heading": "Tell us about your film",
  "submit.form.step1.sub":
    "Basic information, visible on the film's public page",
  "submit.form.step1.title.label": "Film title",
  "submit.form.step1.title.placeholder": "e.g. The light between rooms",
  "submit.form.step1.originalTitle.label": "Original title",
  "submit.form.step1.originalTitle.opt": "(if different)",
  "submit.form.step1.originalTitle.placeholder": "Title in original language",
  "submit.form.step1.year.label": "Year of production",
  "submit.form.step1.runtime.label": "Runtime (minutes)",
  "submit.form.step1.country.label": "Country of origin",
  "submit.form.step1.language.label": "Original language",
  "submit.form.step1.format.label": "Format",
  "submit.form.step1.format.ariaLabel": "Format",
  "submit.form.step1.synopsis.label": "Synopsis",
  "submit.form.step1.synopsis.why":
    "Written by you, in your own voice. 80–200 words. Describe the film as if you're writing to a friend who hasn't seen it.",
  "submit.form.step1.synopsis.placeholder":
    "A patient, generous film about Lisbon's working-class queer elders, made over three years in the kitchens that raised them…",
  "submit.form.step1.statement.label": "Director's statement",
  "submit.form.step1.statement.opt": "(optional, but shown on the film page)",
  "submit.form.step1.statement.why":
    "Why you made it, and what you want people to bring to it. 60–120 words.",
  "submit.form.step1.statement.placeholder":
    "I make films about people who were never asked whether they wanted to be documented…",
  "submit.form.step1.identityTags.label":
    "Identity tags for yourself as filmmaker",
  "submit.form.step1.identityTags.why":
    "Self-disclosed only. These let viewers find more work by their communities. Never required. Tick what you want shown.",
  "submit.form.step1.contentNotes.label": "Content notes",
  "submit.form.step1.contentNotes.why":
    "We surface these prominently, with timecodes if you can provide them. Think of them as information: they help viewers decide whether tonight's the night for your film.",
  "submit.form.step1.poster.label": "Upload poster / key art",
  "submit.form.step1.poster.why":
    "3:4 ratio preferred. Min 1800px tall. Used on your film's page and in the catalogue grid.",
  "submit.form.step1.screener.label": "Screener link",
  "submit.form.step1.screener.why":
    "Password-protected Vimeo, Frame.io, or WeTransfer links work. We view every film before accepting it. Turnaround: 10–14 days.",
  "submit.form.step1.screener.placeholder":
    "https://vimeo.com/… or paste a WeTransfer link",

  "submit.form.step2.heading": "Accessibility assets",
  "submit.form.step2.sub":
    "Captions, audio description, sign-language tracks. We help if you're stuck. Nobody's turned away over cost.",
  "submit.form.step2.captions.label": "Do you have captions?",
  "submit.form.step2.captions.why":
    "We caption every film before it goes live. If you don't have captions, our access fund can make them for you.",
  "submit.form.step2.captions.ariaLabel": "Captions",
  "submit.form.step2.captionLangs.label": "Caption languages you can provide",
  "submit.form.step2.ad.label": "Audio description",
  "submit.form.step2.ad.why":
    "A described track or a script we can voice. Optional, but it opens your film to blind and low-vision viewers.",
  "submit.form.step2.ad.ariaLabel": "Audio description",
  "submit.form.step2.signTracks.label": "Sign-language tracks available",
  "submit.form.step2.notes.label": "Anything else we should know",
  "submit.form.step2.notes.opt": "(optional)",
  "submit.form.step2.notes.placeholder":
    "Flashing imagery timecodes, sensory notes, or access needs of your own we should plan around…",

  "submit.form.step3.heading": "Rights you're granting",
  "submit.form.step3.sub":
    "Non-exclusive, always. You keep every other right and can show the film anywhere else, anytime.",
  "submit.form.step3.territory.label": "Territory",
  "submit.form.step3.territory.why":
    "Where we can stream it. Worldwide reaches the most people, but a local-only première is completely fine.",
  "submit.form.step3.territory.ariaLabel": "Territory",
  "submit.form.step3.term.label": "Term",
  "submit.form.step3.term.why":
    "How long the film stays in the catalogue. You can pull it earlier at any time, no penalty.",
  "submit.form.step3.term.ariaLabel": "Term",

  "submit.form.step4.heading": "How you want to sell",
  "submit.form.step4.sub":
    "You choose. You can change this after submission, once per year.",
  "submit.form.step4.rentPrice.label": "Rental price (€2–8)",
  "submit.form.step4.buyPrice.label": "Buy price (min 2× rental)",

  "submit.form.review.heading": "Review & submit",
  "submit.form.review.sub":
    "One last look. You can edit any answer, or send it to the team now.",

  // "submit.option.*" — the option lists themselves (Pattern A: canonical
  // `value` in cinemaSubmit.data.ts, `labelKey`/`subKey` resolved here).
  "submit.option.format.documentary.label": "Documentary",
  "submit.option.format.documentary.sub": "Non-fiction",
  "submit.option.format.narrative.label": "Narrative feature",
  "submit.option.format.narrative.sub": "Fiction",
  "submit.option.format.short.label": "Short",
  "submit.option.format.short.sub": "Under 40 min",
  "submit.option.format.series.label": "Series",
  "submit.option.format.series.sub": "Episodic",
  "submit.option.format.experimental.label": "Experimental",
  "submit.option.format.experimental.sub": "Essay / hybrid",
  "submit.option.format.animation.label": "Animation",

  "submit.option.country.pt": "Portugal",
  "submit.option.country.br": "Brazil",
  "submit.option.country.fr": "France",
  "submit.option.country.es": "Spain",
  "submit.option.country.other": "Other",

  "submit.option.language.pt": "Portuguese",
  "submit.option.language.en": "English",
  "submit.option.language.fr": "French",
  "submit.option.language.es": "Spanish",
  "submit.option.language.other": "Other",

  // Self-identification terms (filmmaker's own tags) — see
  // docs/i18n/glossary-pt.md's queer-terminology table for the pt-PT side;
  // flagged for extra native-reviewer attention in the sweep report.
  "submit.option.identity.lesbian": "Lesbian",
  "submit.option.identity.gay": "Gay",
  "submit.option.identity.bi": "Bi",
  "submit.option.identity.transWoman": "Trans woman",
  "submit.option.identity.transMan": "Trans man",
  "submit.option.identity.nonBinary": "Non-binary",
  "submit.option.identity.queer": "Queer",
  "submit.option.identity.intersex": "Intersex",
  "submit.option.identity.asexual": "Asexual",

  "submit.option.captions.have.label": "I have them",
  "submit.option.captions.have.sub": "SRT / VTT ready",
  "submit.option.captions.help.label": "I need help",
  "submit.option.captions.help.sub": "Use the fund",
  "submit.option.captions.none.label": "None yet",
  "submit.option.captions.none.sub": "We'll talk",

  // Caption *track* languages the filmmaker can supply, incl. "Brazilian
  // PT" for an existing pt-BR caption file — distinct from the platform's
  // own pt-PT-only chrome; see cinemaSubmit.data.ts's CAPTION_LANGS comment.
  "submit.option.captionLang.pt": "Portuguese",
  "submit.option.captionLang.en": "English",
  "submit.option.captionLang.es": "Spanish",
  "submit.option.captionLang.fr": "French",
  "submit.option.captionLang.ptBr": "Brazilian PT",

  "submit.option.ad.have.label": "Audio description ready",
  "submit.option.ad.have.sub": "Track or script",
  "submit.option.ad.help.label": "I'd like help making one",
  "submit.option.ad.help.sub": "Access fund",
  "submit.option.ad.none.label": "Not this time",

  "submit.option.signTrack.lgp": "LGP",
  "submit.option.signTrack.asl": "ASL",
  "submit.option.signTrack.bsl": "BSL",
  "submit.option.signTrack.none": "None yet",

  "submit.option.territory.worldwide.label": "Worldwide",
  "submit.option.territory.worldwide.sub": "Reaches the most people",
  "submit.option.territory.europe.label": "Europe only",
  "submit.option.territory.europe.sub": "EU + UK",
  "submit.option.territory.portugal.label": "Portugal only",
  "submit.option.territory.portugal.sub": "Local première",

  "submit.option.term.oneYear.label": "One year",
  "submit.option.term.oneYear.sub": "Auto-renews, cancel anytime",
  "submit.option.term.twoYear.label": "Two years",
  "submit.option.term.twoYear.sub": "A little more stability",
  "submit.option.term.rolling.label": "Rolling",
  "submit.option.term.rolling.sub": "Until you pull it",

  "submit.option.revenue.free.label": "Free to watch",
  "submit.option.revenue.free.tag": "Free",
  "submit.option.revenue.free.desc":
    "Anyone can watch. You earn a per-watch share of the community pool, funded by sustainers. Good for shorts and activist work.",
  "submit.option.revenue.free.split": "~€0.03–0.12 per watch",
  "submit.option.revenue.sustainer.label": "Sustainer library",
  "submit.option.revenue.sustainer.tag": "Member",
  "submit.option.revenue.sustainer.desc":
    "Included in sustainer access. You earn a per-minute-watched share. Predictable, slower to grow.",
  "submit.option.revenue.sustainer.split": "~€0.008/min watched · 80% to you",
  "submit.option.revenue.rent.label": "Rent · you set the price",
  "submit.option.revenue.rent.tag": "€",
  "submit.option.revenue.rent.desc":
    "You set the rental price (min €2, max €8). 80% comes to you. 48-hour rental window.",
  "submit.option.revenue.rent.split": "80% to you · paid weekly",
  "submit.option.revenue.rentbuy.label": "Rent + Buy",
  "submit.option.revenue.rentbuy.tag": "€€",
  "submit.option.revenue.rentbuy.desc":
    "Set a rental price and a buy price (min 2× rental). 80% of both comes to you. Tips always 100%.",
  "submit.option.revenue.rentbuy.split": "80% rent + buy · 100% tip",

  // "submit.widgets.*" — ContentNotesBuilder + PosterUpload (CinemaSubmitWidgets.tsx).
  "submit.widgets.contentNotes.head": "Add one row per topic. Be specific",
  "submit.widgets.contentNotes.topicPlaceholder": "e.g. Grief",
  "submit.widgets.contentNotes.detailPlaceholder":
    "e.g. Discussion of bereavement and a partner's death",
  "submit.widgets.contentNotes.timecodePlaceholder": "Timecode (opt.)",
  "submit.widgets.contentNotes.topicAriaLabel": "Content note {index} topic",
  "submit.widgets.contentNotes.detailAriaLabel": "Content note {index} detail",
  "submit.widgets.contentNotes.timecodeAriaLabel":
    "Content note {index} timecode",
  "submit.widgets.contentNotes.removeAriaLabel": "Remove content note {index}",
  "submit.widgets.contentNotes.addCta": "Add another content note",
  "submit.widgets.poster.attached": "{filename} attached",
  "submit.widgets.poster.dropTitle": "Drop your poster here",
  "submit.widgets.poster.replaceHint": "Click to replace",
  "submit.widgets.poster.browseHint":
    "Or click to browse · JPG, PNG, TIFF · Max 50 MB",
  "submit.widgets.poster.note":
    "We will not crop or filter your poster without asking.",

  // "submit.review.*" — CinemaSubmitReview.tsx's read-back rows.
  "submit.review.editCta": "Edit",
  "submit.review.value.notAddedYet": "Not added yet",
  "submit.review.value.runtimeMinutes": "{minutes} min",
  "submit.review.value.notesAdded_one": "{count} added",
  "submit.review.value.notesAdded_other": "{count} added",
  "submit.review.value.yes": "Yes",
  "submit.review.field.title": "Title",
  "submit.review.field.yearRuntime": "Year · runtime",
  "submit.review.field.format": "Format",
  "submit.review.field.origin": "Origin",
  "submit.review.field.contentNotes": "Content notes",
  "submit.review.field.poster": "Poster",
  "submit.review.field.screener": "Screener",
  "submit.review.field.captions": "Captions",
  "submit.review.field.rightsConfirmed": "Rights confirmed",
  "submit.review.field.revenueModel": "Revenue model",

  // ── Watch player (WatchPage.tsx, WatchPageSections.tsx) — player chrome
  // only. The film's own title/meta/curator quote, its content notes, and
  // the Lobby/Live Q&A chat feed are that film's own instance content and
  // stay English. The `WatchTab` stored-value trap is now fixed — the tab
  // strip's state/comparison uses the canonical ids in watchPage.data.ts
  // (`"film-info" | "lobby" | "live-qna"`); "watch.tab.*" below are only the
  // display labels. ──────────────────────────────────────────────────────
  "watch.nav.backToFilm": "Film info",
  "watch.nav.cinemaHome": "Cinema home",
  "watch.nav.watchingAs": "Watching as <strong>{name}</strong>",
  "watch.nav.signInCta": "Sign in to save progress",
  "watch.overlay.ariaLabel": "Content notes before watching",
  "watch.overlay.heading": "Before you watch",
  "watch.overlay.sub_one":
    "This film has {count} content note. Take a moment, then decide when you're ready.",
  "watch.overlay.sub_other":
    "This film has {count} content notes. Take a moment, then decide when you're ready.",
  "watch.overlay.readyCta": "I'm ready · play the film",
  "watch.overlay.backCta": "Go back to film page",
  "watch.tab.filmInfo": "Film info",
  "watch.tab.lobby": "Lobby",
  "watch.tab.liveQna": "Live Q&A",
  "watch.facts.director": "Director",
  "watch.facts.runtime": "Runtime",
  "watch.facts.year": "Year",
  "watch.controls.subtitleLang.pt": "PT subs",
  "watch.controls.subtitleLang.en": "EN subs",
  "watch.controls.subtitleLang.es": "ES subs",
  "watch.controls.subtitleLang.none": "No subs",
  "watch.controls.ccAria": "English closed captions",
  "watch.controls.adAria": "Audio description",
  "watch.controls.ccToggleLabel": "CC EN",
  "watch.controls.adToggleLabel": "AD",
  "watch.controls.pausedStatus": "Paused at {time} · {remaining} min remaining",
  "watch.sidePanel.lobbyPlaceholder": "Say something to the lobby…",
  "watch.sidePanel.qnaPlaceholder": "Ask {name} a question…",
  "watch.sidePanel.sendCta": "Send",
  "watch.below.nextUpTitle": "Next <em>up</em>",
  "watch.below.splitHeading": "Your watch · where the money goes",
  "watch.below.splitLegend.filmmaker": "Filmmaker",
  "watch.below.splitLegend.payments": "Payments",
  "watch.below.splitLegend.hosting": "Hosting",

  // ── Live mode (real catalog + player) ──────────────────────────────────────
  "live.finished": "Watched",
  "live.resumeAt": "{percent}% watched",
  "live.error.retry": "Reload this page",
  "live.notFound.title": "This film isn't available",
  "live.notFound.description": "This film is not available to watch right now.",
  "live.notFound.cta": "Browse the programme",
  "live.playCta": "Play film",
  "live.resumeCta": "Resume film",
  "live.unsupported.title": "This browser can't play our films yet",
  "live.unsupported.description":
    "This browser cannot play the film stream. Update your browser to its latest version, or open this page in another up to date browser, and the film will play.",
  "live.unsupported.cta": "Browse the programme",

  // ── Live-mode not-launched page (CinemaComingSoon, CON-03) ────────────────
  // Shown for EVERY /cinema/* route when demo mode is off. Cinema ships with
  // `launchedFeatures.cinema.launched = false`, so nothing streams and no
  // membership can be bought. The teaser describes intent only: it must never
  // re-state the offer (no prices, no revenue split, no membership, no ledger)
  // and never cite a statistic we cannot source.
  "comingSoon.metaTitle": "QueerPulse Cinema: opening soon",
  "comingSoon.description":
    "Our cinema for queer film made close by is open to members our team invites in small groups. Ask for a place and we'll let you know in the app when it's yours.",
  "comingSoon.hero.eyebrow": "QueerPulse Cinema",
  "comingSoon.hero.title": "Our stories, <em>on the big screen</em>.",
  "comingSoon.hero.lede":
    "We're building a cinema for queer film made close by: shorts, documentaries and first features, chosen by people who love them and designed so the filmmaker comes first.",
  "comingSoon.hero.status":
    "Open to invited members. Request access and we'll let you know when your place is ready.",
  "comingSoon.preview.eyebrow": "A first look",
  "comingSoon.preview.title": "What it will <em>be like</em>",
  "comingSoon.preview.reelLabel": "Reel {number}",
  "comingSoon.preview.plate.seasons.kicker": "Season one",
  "comingSoon.preview.plate.seasons.title": "Curator's pick",
  "comingSoon.preview.plate.local.scene": "Scene",
  "comingSoon.preview.plate.local.take": "Take",
  "comingSoon.preview.plate.local.note": "Shot down the road",
  "comingSoon.preview.plate.open.captions": "CC",
  "comingSoon.preview.plate.open.subtitle":
    "[soft laughter from the next room]",
  "comingSoon.preview.seasons.title": "Seasons with a point of view",
  "comingSoon.preview.seasons.body":
    "Films arrive in curated seasons, each one picked and introduced by a queer curator who can tell you why it matters.",
  "comingSoon.preview.local.title": "Made close to home",
  "comingSoon.preview.local.body":
    "Shorts, documentaries, music films and first features from filmmakers in our own communities. The plan is for filmmakers to keep the rights to their films and show them anywhere else too.",
  "comingSoon.preview.open.title": "Open to everyone watching",
  "comingSoon.preview.open.body":
    "Captions are part of the plan from the start, so more of us can watch every film on the programme.",
  "comingSoon.why.eyebrow": "Why it matters",
  "comingSoon.why.quote": "Our stories land differently when we tell them.",
  "comingSoon.why.p1":
    "Queer films made by queer people catch what an outside camera misses: the inside jokes, the silences, the places we actually meet. They are how a lot of us first saw ourselves on a screen.",
  "comingSoon.why.p2":
    "Most small films get a festival screening or two and then disappear. They rarely find a home where they keep being seen, or where anything comes back to the people who made them.",
  "comingSoon.why.p3":
    "Watching local work, sharing it and talking about it is how a filmmaker gets to make the next one. That's what this cinema is for.",
  "comingSoon.closing.title": "Ask for <em>your place</em>.",
  "comingSoon.magazineCta": "Read the magazine",
  "comingSoon.backHome": "Back to home",
  // Cinema v1: access
  "access.teaser.body":
    "Cinema is opening to members our team invites in small groups. Ask for a place and we will let you know in the app when it is yours.",
  "access.teaser.checking": "Checking your place on the list",
  "access.teaser.memberNote":
    "Our team reads every request and opens Cinema to members in small groups.",
  "access.teaser.requestCta": "Request Cinema access",
  "access.teaser.requestFailed": "Your request did not reach our team",
  "access.teaser.onListTitle": "You are on the list for Cinema",
  "access.teaser.onListBody":
    "We will send you a notification the moment Cinema opens for you.",
  "access.teaser.cancelCta": "Cancel my request",
  "access.teaser.cancelFailed": "Your request is still on the list",
  "access.teaser.requestSent": "Request sent. You are on the list for Cinema.",
  "access.teaser.requestCancelled":
    "Request cancelled. You are off the list for Cinema.",
  "access.error.metaTitle": "Cinema access",
  "access.error.heading": "We could not check your <em>Cinema access</em>",
  "access.error.retryCta": "Check Cinema access again",
  "access.error.homeCta": "Back home",
  "access.gate.loadingLabel": "Checking your Cinema access",
  // Cinema v1: player
  "player.regionLabel": "{title}, film player",
  "player.gate.heading": "Before you press play",
  "player.gate.sub_one": "{count} content note for this film",
  "player.gate.sub_other": "{count} content notes for this film",
  "player.gate.photosensitivity":
    "This film has flashing lights or patterns that may affect people with photosensitive epilepsy.",
  "player.gate.range": "{start} to {end}",
  "player.gate.at": "from {start}",
  "player.gate.startCta": "Start the film",
  "player.gate.startPreviewCta": "Start the preview",
  "player.gate.leaveCta": "Back to the film page",
  "player.captions.button": "Captions",
  "player.captions.off": "Captions off",
  "player.captions.closedCaptions": "{label} (CC)",
  "player.resuming": "Picking the film back up",
  "player.failure.unsupported":
    "This browser cannot play Cinema films. Safari, or a recent Chrome, Edge or Firefox, plays them.",
  "player.failure.network":
    "The film stopped loading because the connection dropped.",
  "player.failure.media": "This browser could not decode the film's video.",
  "player.failure.expired":
    "The film's playback link ran out and a fresh one did not arrive.",
  "player.failure.retryCta": "Play the film again",
  // Cinema v1: errors
  "errors.accessRequired":
    "Cinema is open to members our team has invited. Ask for access on the Cinema page.",
  "errors.accessRequestExists": "You are already on the list for Cinema.",
  "errors.accessAlreadyGranted": "You already have Cinema access.",
  "errors.accessRequestNotFound":
    "This request is gone. Someone on our team already granted or dismissed it.",
  "errors.memberNotFound": "This member account no longer exists.",
  "errors.titleNotFound":
    "This film is gone, or members cannot see it right now.",
  "errors.titleNoPlayableAsset": "This film has no playable video yet.",
  "errors.progressBeyondDuration": "That position is past the end of the film.",
  "errors.muxUnavailable":
    "Mux, our video service, did not answer. Try again in a minute.",
  "errors.uploadAlreadyProcessing":
    "Mux is still processing the last video. Wait for it to finish first.",
  "errors.publishNotReady":
    "The video has to finish processing before the film can be published.",
  "errors.publishMissingFormat": "Choose a format before publishing the film.",
  "errors.titleRemoved":
    "This film is taken down. Restore it before publishing.",
  "errors.titleAlreadyRemoved": "This film is already taken down.",
  "errors.titleNotRemoved":
    "This film is live, so there is nothing to restore.",
  "errors.restoreFilmmakerWithdrawn":
    "The filmmaker withdrew permission for this film, so it stays down.",
  "errors.slugTaken":
    "Something else already uses this address. Choose a different one.",
  "errors.creditNotFound": "This credit is gone. Someone may have removed it.",
  "errors.notCreditOwner":
    "Only the owners of the credited persona can change this credit.",
  "errors.creditLimit": "A film holds 50 credits at most.",
  "errors.creditOrderMismatch":
    "The credits changed while you were reordering. Reload and try again.",
  "errors.personaNotLinkable":
    "This persona is private, unpublished or hidden, so it cannot be linked.",
  "errors.curatorPersonaKind": "Only curator personas can curate.",
  "errors.whyCuratorNotCurating":
    "The note has to come from one of this collection's curators.",
  "errors.contentNoteLimit": "A film holds 20 content notes at most.",
  "errors.captionTrackNotFound":
    "This caption track is gone. Someone may have removed it.",
  "errors.captionTrackExists":
    "This film already has a caption track for that language and caption type.",
  "errors.captionTrackLimit": "A film holds 20 caption tracks at most.",
  "errors.captionsNotWebvtt":
    "This file does not start with WEBVTT, so it is not a WebVTT caption file.",
  "errors.captionsUploadNotMaintainer":
    "Only Cinema staff can upload caption files.",
  "errors.uploadWrongKind":
    "This file was uploaded for something else. Upload it again here.",
  "errors.collectionNotFound": "This collection is gone or unpublished.",
  "errors.collectionPublishEmpty":
    "Add at least one published film before publishing the collection.",
  "errors.collectionNotDraft": "Unpublish the collection before deleting it.",
  "errors.collectionOrderMismatch":
    "The collections changed while you were reordering. Reload and try again.",
  "errors.programmeWeekNotFound": "This week has no picks to delete.",
  "errors.programmeWeekNotMonday": "A programme week starts on a Monday.",
  "errors.programmeTitleNotVisible":
    "Members cannot see this film yet, so it cannot be a pick. Publish it first.",
  "errors.filmmakerNotFound":
    "This filmmaker page is unavailable. The persona may be private or unpublished.",
  "errors.curatorNotFound":
    "This curator page is unavailable. The persona may be private or unpublished.",
  "errors.openCallNotFound": "This open call is gone or unpublished.",
  "errors.openCallClosed": "This open call closed before your film arrived.",
  "errors.openCallDeadlinePast":
    "Move the deadline into the future before publishing the open call.",
  "errors.openCallNotDraft": "Unpublish the open call before deleting it.",
  "errors.submissionNotFound": "This submission is gone.",
  "errors.submissionLimit":
    "You have 5 submissions waiting for our team. Send another once one is decided.",
  "errors.termsVersionOutdated":
    "The screening agreement changed. Read the new version and confirm again.",
  "errors.rightsNotConfirmed":
    "Confirm that you hold the rights before sending your film.",
  "errors.notPersonaOwner":
    "You can only submit as a persona you own or co-own.",
  "errors.submissionPersonaKind":
    "A film can credit a filmmaker, videomaker, video creator, short-form creator, screenwriter or animator persona.",
  "errors.submissionPersonaRequired":
    "Submitting a film needs one of your film or video personas. Create one, then send it again.",
  "errors.submissionNotOpen": "Our team already decided on this submission.",
  "errors.submissionNotWithdrawable":
    "This submission is already declined or withdrawn.",
  "errors.takedownReportMismatch":
    "This report is about something else, so it cannot take this film down.",
  "errors.takedownReportNotOpen":
    "Our team already handled this report, so it cannot take the film down.",
  "errors.captionsFileMissing":
    "The caption file has not finished uploading. Upload it again.",
  "errors.storageUnavailable":
    "Our file storage did not answer while checking the file. Try again in a few minutes.",
  // Cinema v1: member pages (PLAN 3)
  // shell
  "live.shell.nav.home": "Home",
  "live.shell.nav.access": "Access",
  "live.shell.nav.queerpulse": "QueerPulse",
  "live.shell.nav.backToQueerpulse": "Back to QueerPulse",
  "live.shell.footer.tagline":
    "Queer film made close to home, for invited members of QueerPulse.",
  "live.shell.footer.mySubmissions": "Your submissions",
  "live.shell.footer.myCredits": "Your credits",
  "live.shell.footer.aboutCinema": "About Cinema",
  "live.shell.footer.copyright": "© {year} QueerPulse",
  // vocabularies
  "live.format.narrative": "Narrative",
  "live.format.animation": "Animation",
  "live.format.essay": "Essay film",
  "live.format.hybrid": "Hybrid",
  "live.madeBy.bi": "Bi filmmakers",
  "live.madeBy.queer": "Queer filmmakers",
  "live.madeBy.intersex": "Intersex filmmakers",
  "live.madeBy.asexual": "Asexual filmmakers",
  "live.role.director": "Director",
  "live.role.coDirector": "Co-director",
  "live.role.writer": "Writer",
  "live.role.producer": "Producer",
  "live.role.cinematographer": "Cinematographer",
  "live.role.editor": "Editor",
  "live.role.composer": "Composer",
  "live.role.cast": "Cast",
  "live.role.other": "Crew",
  "live.openCalls.type.commission": "Commission",
  "live.openCalls.type.residency": "Residency",
  "live.openCalls.type.mentorship": "Mentorship",
  "live.openCalls.type.programme": "Programme",
  "live.submissions.status.received": "Received",
  "live.submissions.status.inReview": "Our team is watching it",
  "live.submissions.status.accepted": "Accepted",
  "live.submissions.status.declined": "Declined",
  "live.submissions.status.withdrawn": "Withdrawn",
  // common
  "live.common.durationHours": "{hours}h {minutes}m",
  "live.common.durationMinutes": "{minutes} min",
  "live.common.filmCount_one": "{count} film",
  "live.common.filmCount_other": "{count} films",
  "live.common.minutesLeft_one": "{count} min left",
  "live.common.minutesLeft_other": "{count} min left",
  "live.error.staleTitle": "We couldn't refresh this page",
  // hub
  "live.hub.metaTitle": "QueerPulse Cinema",
  "live.hub.metaDescription":
    "This week's programme, new films, collections and shorts made close to home.",
  "live.hub.mastTagline":
    "Queer films chosen with care, free to watch for invited members.",
  "live.hub.issueLabel": "This week in Cinema",
  "live.hub.weekOf": "Week of {date}",
  "live.hub.coverKicker": "Cover film this week",
  "live.hub.programmedBy": "Programmed by {name}",
  "live.hub.filmPageCta": "Open film page",
  "live.hub.noProgramme.title": "This week's programme is being put together",
  "live.hub.noProgramme.body":
    "Our team is choosing the films. Browse the whole catalogue in the meantime.",
  "live.hub.programme.title": "This week's <em>programme</em>",
  "live.hub.programme.lead":
    "Chosen by our team and curators, with a note on why each one is here.",
  "live.hub.programme.cta": "Browse all films",
  "live.hub.arrivals.title": "New <em>arrivals</em>",
  "live.hub.arrivals.lead": "The latest films to go up.",
  "live.hub.arrivals.cta": "Browse all films",
  "live.hub.collections.title": "Collections",
  "live.hub.collections.lead":
    "Films grouped by a curator, in the order they chose.",
  "live.hub.collections.cta": "All collections",
  "live.hub.madeHere.title": "Made <em>here</em>",
  "live.hub.madeHere.lead": "Short films by people in our communities.",
  "live.hub.madeHere.cta": "Explore made here",
  "live.hub.openCalls.body_one":
    "{count} call is open for submissions right now.",
  "live.hub.openCalls.body_other":
    "{count} calls are open for submissions right now.",
  "live.hub.outro.title": "Find your next <em>film</em>",
  "live.hub.outro.sub": "Every film here is free for invited members.",
  "live.hub.outro.cta": "Browse all films",
  "live.hub.empty.title": "No films are up yet",
  "live.hub.empty.body":
    "Our team is getting the first films ready. Check back soon.",
  "live.hub.errorTitle": "This week's programme didn't load",
  // browse
  "live.browse.metaTitle": "Browse films",
  "live.browse.metaDescription":
    "Every film in QueerPulse Cinema, with filters for format, who made it, country, captions and mood.",
  "live.browse.title": "Browse <em>every film</em>",
  "live.browse.lead":
    "Filter by format, who made it, country, captions and mood.",
  "live.browse.facetOption": "{label} · {count}",
  "live.browse.groupCaptions": "Captions",
  "live.browse.searchLabel": "Search films",
  "live.browse.searchPlaceholder": "Search by title or name",
  "live.browse.filtersButton": "Filters",
  "live.browse.filtersActiveAria_one": "{count} filter applied",
  "live.browse.filtersActiveAria_other": "{count} filters applied",
  "live.browse.filtersDone": "Done",
  "live.browse.kindChip.film": "Features only",
  "live.browse.kindChip.short": "Shorts only",
  "live.browse.loadMore": "Load more films",
  "live.browse.loadingMore": "Loading more films",
  "live.browse.emptyCatalogue.title": "No films are up yet",
  "live.browse.emptyCatalogue.body":
    "Our team is getting the first films ready.",
  "live.browse.errorTitle": "The films didn't load",
  // film
  "live.film.crumbBackToBrowse": "Back to browse",
  "live.film.metaDescription": "Watch {title} on QueerPulse Cinema.",
  "live.film.synopsisTitle": "The <em>film</em>",
  "live.film.watchCta": "Watch film · {duration}",
  "live.film.reportCta": "Report film",
  "live.film.photosensitivity":
    "This film has flashing lights or patterns that may affect people with photosensitive epilepsy.",
  "live.film.factNotListed": "Not listed",
  "live.film.factNoCaptions": "No captions yet",
  "live.film.factCountry": "Country",
  "live.film.noteRange": "{start} to {end}",
  "live.film.noteFrom": "From {start}",
  "live.film.notesTitle": "Content <em>notes</em>",
  "live.film.noNotes": "No content notes for this film.",
  "live.film.collectionsTitle": "In these collections",
  "live.film.filmmakerTitle": "Made by",
  "live.film.filmmakerCta": "View filmmaker page",
  "live.film.memberTag": "QueerPulse member",
  "live.film.relation.sharedMood": "Also {mood}",
  "live.film.errorTitle": "This film didn't load",
  // credit owner
  "live.credit.setTagsCta": "Set your identity tags",
  "live.credit.removeMyCreditCta": "Remove my credit",
  "live.credit.tagsTitle": "Your identity tags for {film}",
  "live.credit.tagsSub":
    "Optional, and only you can set them. They never appear next to your name. They count toward the Made by filter in Browse, so a member looking for films by trans filmmakers can find this one.",
  "live.credit.saveTagsCta": "Save identity tags",
  "live.credit.clearTagsCta": "Clear identity tags",
  "live.credit.tagsSavedToast": "Identity tags saved",
  "live.credit.removeTitle": "Remove your credit from {film}?",
  "live.credit.removeBody":
    "Your persona comes off this film's credits. The film stays up, and our team adds a name back only if you ask.",
  "live.credit.removeCta": "Remove my credit",
  "live.credit.removedToast": "Your credit is removed",
  // watch
  "live.watch.metaTitle": "Watching {title}",
  "live.watch.retryCta": "Start the film again",
  "live.watch.errorTitle": "The film couldn't start",
  "live.watch.backToBrowse": "Browse films",
  // people
  "live.people.kindFilmmaker": "Filmmaker",
  "live.people.kindCurator": "Curator",
  "live.people.personaPageCta": "Open persona page",
  "live.people.weekOf": "Week of {date}",
  "live.filmmaker.metaTitle": "{name} on QueerPulse Cinema",
  "live.filmmaker.notFound.description":
    "This filmmaker page isn't available. Browse Cinema to find films by queer filmmakers.",
  "live.filmmaker.aside.filmsTitle": "Films here",
  "live.filmmaker.aside.browseCta": "Browse all films",
  "live.filmmaker.aside.submitTitle": "Made a film?",
  "live.filmmaker.aside.submitBody": "Send it to our team for Cinema.",
  "live.filmmaker.aside.submitCta": "Submit a film",
  "live.filmmaker.outro.title": "Make the <em>next</em> one",
  "live.filmmaker.outro.sub": "Our team watches every film sent to Cinema.",
  "live.filmmaker.outro.cta": "Submit a film",
  "live.filmmaker.errorTitle": "This filmmaker page didn't load",
  "live.curator.metaTitle": "{name}, curator",
  "live.curator.notFound.description":
    "This curator page isn't available. Browse the collections to find their work.",
  "live.curator.outroSub":
    "Every collection is a curator's argument, in the order they chose.",
  "live.curator.aside.title": "More from this curator",
  "live.curator.aside.personaCta": "Open persona page",
  "live.curator.aside.collectionsCta": "All collections",
  "live.curator.errorTitle": "This curator page didn't load",
  // collections
  "live.collections.metaTitle": "Collections",
  "live.collections.metaDescription":
    "Films grouped by a curator, in the order they chose.",
  "live.collections.header.eyebrow": "Curated collections",
  "live.collections.header.titlePre": "Films that ",
  "live.collections.header.titleEm": "belong together",
  "live.collections.header.sub":
    "Each collection is put together by a curator, with a note on why every film is in it.",
  "live.collections.tag": "Collection",
  "live.collections.shelfTag": "Shorts shelf",
  "live.collections.summary_one": "{count} collection",
  "live.collections.summary_other": "{count} collections",
  "live.collections.empty.title": "No collections yet",
  "live.collections.empty.body": "Our team is putting the first ones together.",
  "live.collections.outro.title": "Or browse <em>everything</em>",
  "live.collections.outro.sub": "Every film, with filters.",
  "live.collections.outro.cta": "Browse all films",
  "live.collections.errorTitle": "The collections didn't load",
  "live.collection.filmPageCta": "Open film page",
  "live.collection.role.lead": "Lead curator",
  "live.collection.role.coCurator": "Co-curator",
  "live.collection.stat.films": "Films",
  "live.collection.stat.runtime": "Total runtime",
  "live.collection.details.curators": "Curated by",
  "live.collection.details.films": "Films",
  "live.collection.details.runtime": "Runtime",
  "live.collection.aside.curatorsTitle": "Curated by",
  "live.collection.aside.allCollectionsCta": "All collections",
  "live.collection.outro.title": "Keep <em>watching</em>",
  "live.collection.outro.sub": "Every film here is free for invited members.",
  "live.collection.outro.cta": "Browse all films",
  "live.collection.errorTitle": "This collection didn't load",
  // made here
  "live.madeHere.metaTitle": "Made here",
  "live.madeHere.metaDescription": "Short films by people in our communities.",
  "live.madeHere.headerSub": "Short films by people in our communities.",
  "live.madeHere.stat.shelves": "Shelves",
  "live.madeHere.stat.makers": "Makers",
  "live.madeHere.shelfCta": "Open the shelf",
  "live.madeHere.searchPlaceholder": "Search shorts by title or name",
  "live.madeHere.captionsAny": "Any caption language",
  "live.madeHere.catalogEmptyBody":
    "No shorts fit that combination. Loosen a filter, or send us your own film.",
  "live.madeHere.catalogErrorTitle": "The shorts didn't load",
  "live.madeHere.outro.title": "All the <em>shorts</em>",
  "live.madeHere.outro.sub": "Browse every short with filters.",
  "live.madeHere.outro.cta": "Browse shorts",
  "live.madeHere.errorTitle": "Made here didn't load",
  // open calls
  "live.openCalls.metaTitle": "Open calls",
  "live.openCalls.metaDescription":
    "Calls for films from our team, with briefs and deadlines.",
  "live.openCalls.heroSub":
    "Our team opens calls for films with a theme or a brief. Apply with a submission before the deadline.",
  "live.openCalls.openTitle": "Open <em>now</em>",
  "live.openCalls.closedTitle": "Closed calls",
  "live.openCalls.open": "Open",
  "live.openCalls.closingSoon": "Closing soon",
  "live.openCalls.closed": "Closed",
  "live.openCalls.daysLeft_one": "{count} day left",
  "live.openCalls.daysLeft_other": "{count} days left",
  "live.openCalls.closedOn": "Closed on {date}",
  "live.openCalls.empty.title": "No calls are open right now",
  "live.openCalls.empty.body":
    "You can still send our team a film at any time.",
  "live.openCalls.empty.cta": "Submit a film",
  "live.openCalls.how.title": "How a <em>call</em> works",
  "live.openCalls.how.step1.title": "Read the brief",
  "live.openCalls.how.step1.body":
    "Each call says what it is looking for and when it closes.",
  "live.openCalls.how.step2.title": "Send your film",
  "live.openCalls.how.step2.body":
    "Apply with a submission and a screener link.",
  "live.openCalls.how.step3.title": "Hear back in Cinema",
  "live.openCalls.how.step3.body":
    "Our team decides and you read the decision in your submissions.",
  "live.openCalls.outro.title": "Have a film <em>ready</em>?",
  "live.openCalls.outro.sub": "Send it to our team with or without a call.",
  "live.openCalls.outro.cta": "Submit a film",
  "live.openCalls.errorTitle": "The open calls didn't load",
  // submit
  "live.submit.metaTitle": "Submit a film",
  "live.submit.metaDescription":
    "Send a film to our team for QueerPulse Cinema.",
  "live.submit.headerSub":
    "Tell our team about your film. If we take it, it streams free to invited members until you withdraw it.",
  "live.submit.step.film.label": "The film",
  "live.submit.step.film.sub": "What it is",
  "live.submit.step.captions.label": "Captions",
  "live.submit.step.captions.sub": "Who can follow it",
  "live.submit.step.rights.label": "Rights",
  "live.submit.step.rights.sub": "What you allow",
  "live.submit.step.review.label": "Review",
  "live.submit.step.review.sub": "Check and send",
  "live.submit.nextCta.captions": "Continue to captions",
  "live.submit.format.narrative.sub": "A story told with actors",
  "live.submit.format.documentary.sub": "Real people and places",
  "live.submit.format.experimental.sub": "Form first",
  "live.submit.format.animation.sub": "Drawn, modelled or stop motion",
  "live.submit.format.essay.sub": "A film that thinks out loud",
  "live.submit.format.hybrid.sub": "More than one of these",
  "live.submit.country.other": "Somewhere else (tell us in the notes)",
  "live.submit.language.other": "Another language (tell us in the notes)",
  "live.submit.synopsisWhy": "Between 80 and 200 words",
  "live.submit.statementWhy": "Between 60 and 120 words",
  "live.submit.captions.have.label": "I have caption files",
  "live.submit.captions.have.sub": "Our team adds them when the film goes up",
  "live.submit.captions.help.label": "I'd like help with captions",
  "live.submit.captions.help.sub": "Our team will talk it through with you",
  "live.submit.captions.none.label": "No captions yet",
  "live.submit.captions.none.sub": "You can still submit",
  "live.submit.captions.languagesLabel": "Caption languages you have",
  "live.submit.field.directorName.label": "Director's name",
  "live.submit.field.directorName.placeholder":
    "As it should appear in the credits",
  "live.submit.field.persona.label": "Credit one of your personas",
  // In place of the form while the member owns no film or video persona.
  "live.submit.personaGate.heading": "Your film needs a film or video persona",
  "live.submit.personaGate.body":
    "A film is credited to one of your film or video personas: a filmmaker, videomaker, video creator, short-form creator, screenwriter or animator. Create one and the form opens with it credited",
  "live.submit.personaGate.atCapBody":
    "You have {max} personas, the most one account can hold, and none of them makes films or videos. Delete one you no longer use, then come back to create one here",
  "live.submit.personaGate.createCta": "Create a persona",
  "live.submit.personaGate.modalSub":
    "A film can credit one of these crafts. You stay on this page and the new persona is credited on your film",
  "live.submit.personaGate.dashboardCta": "Go to your personas",
  "live.submit.personaGate.backCta": "Back to Cinema",
  "live.submit.personaGate.loading": "Checking your personas",
  "live.submit.personaGate.errorTitle": "Your personas did not load",
  "live.submit.personaGate.errorBody":
    "We could not load your personas, so we cannot check for a film or video persona. Check your connection and try again.",
  "live.submit.field.notesForTeam.label": "Notes for our team",
  "live.submit.field.notesForTeam.placeholder":
    "Screener password, anything else we should know",
  "live.submit.rights.heading": "Your rights",
  "live.submit.rights.body":
    "You keep every right to your film. Cinema streams it free to invited QueerPulse members until you withdraw it, and you can withdraw it at any time from your submissions.",
  "live.submit.rights.confirm":
    "I hold the rights to this film, including its music, archive footage and everyone who appears in it, and I allow free streaming to invited QueerPulse members until I withdraw it.",
  "live.submit.review.heading": "Check and send",
  "live.submit.review.sub": "This is what our team will see.",
  "live.submit.review.termsTitle": "The screening agreement",
  "live.submit.review.termsVersion": "Version {version}, in effect from {date}",
  "live.terms.translationNote":
    "Translation for reference. The English text is the agreement.",
  "live.terms.cinemaScreening202611":
    "By submitting this film, you confirm that you hold the rights to share it, including its music, its footage and the consent of the people who appear in it.\n\nYou allow QueerPulse to stream the film for free to members invited to QueerPulse Cinema, from the day our team accepts it until you withdraw it.\n\nYou can withdraw it at any time from My submissions, and the film comes down at once.\n\nNo payment is made for the film, and members pay nothing to watch it.\n\nThis agreement covers streaming on QueerPulse Cinema only.",
  "live.submit.blocker.persona": "Choose the persona this film is credited to.",
  "live.submit.blocker.title": "Add the film's title.",
  "live.submit.blocker.directorName": "Add the director's name.",
  "live.submit.blocker.format": "Choose a format.",
  "live.submit.blocker.runtime": "Add the runtime in minutes, from 1 to 600.",
  "live.submit.blocker.year":
    "Use a year from 1888 to next year, or leave it empty.",
  "live.submit.blocker.synopsis": "Add a synopsis of up to 2000 characters.",
  "live.submit.blocker.screener":
    "Add a screener link that starts with https://.",
  "live.submit.blocker.noteTopic": "Give each content note a topic.",
  "live.submit.blocker.noteTimecode":
    "Write timecodes like 12:04 or 12:04-13:10.",
  "live.submit.blocker.captionLanguages": "Choose up to 10 caption languages.",
  "live.submit.blocker.rights": "Confirm the rights statement to continue.",
  "live.submit.call.applying": "You're applying to {title}",
  "live.submit.call.removeCta": "Remove this call",
  "live.submit.call.closed":
    "This call closed on {date}. Your film goes to our team as a general submission.",
  "live.submit.call.notFound":
    "We couldn't find that open call. Your film goes to our team as a general submission.",
  "live.submit.error.termsChanged":
    "The screening agreement changed while you were filling this in. Read the new version below, then send again.",
  "live.submit.cancelCta": "Cancel submission",
  "live.submit.submitCta": "Submit film",
  "live.submit.sendingLabel": "Sending your film",
  "live.submit.done.title": "Your film is ",
  "live.submit.done.em": "with our team",
  "live.submit.done.body":
    "We'll send you a notification when there's a decision.",
  "live.submit.done.step1": "Our team watches your film",
  "live.submit.done.step2": "You get a notification with the decision",
  "live.submit.done.step3":
    "You read any note from our team in your submissions",
  "live.submit.done.mySubmissionsCta": "See your submissions",
  "live.submit.done.anotherCta": "Submit another film",
  "live.submit.aside.title": "What happens next",
  "live.submit.aside.point1": "Our team watches every film sent in.",
  "live.submit.aside.point2":
    "Nothing goes up without your rights confirmation.",
  "live.submit.aside.point3": "You can withdraw your film at any time.",
  "live.submit.aside.openCallsCta": "See open calls",
  // my submissions
  "live.submissions.metaTitle": "Your submissions",
  "live.submissions.title": "Your <em>submissions</em>",
  "live.submissions.intro": "Films you sent to our team, newest first.",
  "live.submissions.sentOn": "Sent {date}",
  "live.submissions.decidedOn": "Decided {date}",
  "live.submissions.callLabel": "Open call",
  "live.submissions.personaLabel": "Credited to",
  "live.submissions.noteTitle": "A note from our team",
  "live.submissions.withdrawCta": "Withdraw submission",
  "live.submissions.withdrawTitle": "Withdraw {film}?",
  "live.submissions.withdrawBody":
    "Our team stops reviewing it. You can send it again later.",
  "live.submissions.withdrawAcceptedBody":
    "{film} comes down from Cinema at once and members can no longer watch it.",
  "live.submissions.withdrawConfirmCta": "Withdraw submission",
  "live.submissions.withdrawnToast": "Submission withdrawn",
  "live.submissions.empty.title": "You haven't sent a film yet",
  "live.submissions.empty.body": "When you submit one, you can follow it here.",
  "live.submissions.empty.cta": "Submit a film",
  "live.submissions.errorTitle": "Your submissions didn't load",
  // my credits
  "live.credits.metaTitle": "Your credits",
  "live.credits.title": "Your <em>credits</em>",
  "live.credits.intro":
    "Films that credit one of your personas. Identity tags are yours to set, change or clear, and you can remove a credit at any time.",
  "live.credits.noTags": "No identity tags set",
  "live.credits.filmHidden": "Not showing in Cinema right now",
  "live.credits.empty.title": "No credits yet",
  "live.credits.empty.body":
    "When a film credits one of your personas, it shows up here.",
  "live.credits.errorTitle": "Your credits didn't load",
  // about
  "live.about.metaTitle": "About Cinema",
  "live.about.hero.eyebrow": "About Cinema",
  "live.about.hero.title": "A screening space for <em>queer film</em>",
  "live.about.hero.sub":
    "QueerPulse Cinema streams queer films free to invited members. Our team and our curators choose what goes up.",
  "live.about.principles.title": "How it <em>works</em>",
  "live.about.principle1.title": "Free for invited members",
  "live.about.principle1.body":
    "Members with Cinema access watch every film at no cost.",
  "live.about.principle2.title": "Chosen with care",
  "live.about.principle2.body":
    "Our team and curators pick the films and say why each one is here.",
  "live.about.principle3.title": "Filmmakers keep their rights",
  "live.about.principle3.body":
    "A filmmaker can withdraw their film at any time and it comes down at once.",
  "live.about.principle4.title": "Captions where we have them",
  "live.about.principle4.body":
    "Every caption track a film has is in the player. The film page lists them.",
  "live.about.principle5.title": "Content notes first",
  "live.about.principle5.body":
    "Notes about what a film shows appear before you press play.",
  "live.about.how.title": "How films <em>arrive</em>",
  "live.about.how1.title": "A filmmaker submits",
  "live.about.how1.body":
    "They send details, a screener and their rights confirmation.",
  "live.about.how2.title": "Our team watches",
  "live.about.how2.body": "We decide and write back with a note.",
  "live.about.how3.title": "The film goes up",
  "live.about.how3.body": "With its credits, captions and content notes.",
  "live.about.outro.title": "Start <em>watching</em>",
  "live.about.outro.sub": "Or send us a film of your own.",
  "live.about.outro.browseCta": "Browse all films",
  "live.about.outro.submitCta": "Submit a film",
  // membership
  "live.membership.metaTitle": "Cinema access",
  "live.membership.hero.eyebrow": "Access",
  "live.membership.hero.title": "Free for <em>invited members</em>",
  "live.membership.hero.sub":
    "Cinema opens to members our team invites. Everything in it is free.",
  "live.membership.status.hasAccess": "You have Cinema access",
  "live.membership.status.hasAccessBody": "Every film is yours to watch.",
  "live.membership.status.browseCta": "Browse all films",
  "live.membership.stepsTitle": "How access <em>works</em>",
  "live.membership.step1": "A member asks for access from the Cinema page.",
  "live.membership.step2": "Our team looks at the request.",
  "live.membership.step3": "A notification arrives when access is granted.",
  "live.membership.step4": "Cinema opens, with every film in it.",
  // rights
  "live.rights.metaTitle": "Rights for filmmakers",
  "live.rights.hero.eyebrow": "For filmmakers",
  "live.rights.hero.title": "Your film, <em>your rights</em>",
  "live.rights.hero.sub":
    "When our team takes a film, you allow free streaming to invited QueerPulse members until you withdraw it. Nothing more.",
  "live.rights.shortHeading": "The short version",
  "live.rights.row.whoWatches.label": "Who watches",
  "live.rights.row.whoWatches.value": "Invited QueerPulse members",
  "live.rights.row.allow.label": "What you allow",
  "live.rights.row.allow.value": "Free streaming on Cinema",
  "live.rights.row.yourRights.label": "Your rights",
  "live.rights.row.yourRights.value": "Stay yours, show it anywhere else too",
  "live.rights.row.ending.label": "Ending it",
  "live.rights.row.ending.value": "Withdraw any time, it comes down at once",
  "live.rights.row.weKeep.label": "What we keep",
  "live.rights.row.weKeep.value": "Your confirmation and the agreement version",
  "live.rights.nav.terms": "The agreement",
  "live.rights.nav.faq": "Questions",
  "live.rights.nav.contact": "Contact",
  "live.rights.termsTitle": "The screening <em>agreement</em>",
  "live.rights.faqTitle": "Common <em>questions</em>",
  "live.rights.faq1.q": "Do I give up any rights?",
  "live.rights.faq1.a":
    "No. You allow free streaming to invited members, and you keep everything else.",
  "live.rights.faq2.q": "Can I show my film elsewhere?",
  "live.rights.faq2.a": "Yes, anywhere you like, at the same time.",
  "live.rights.faq3.q": "How do I take my film down?",
  "live.rights.faq3.a":
    "Withdraw it from your submissions. It comes down from Cinema at once.",
  "live.rights.faq4.q": "Who can see my film?",
  "live.rights.faq4.a":
    "Only QueerPulse members our team has given Cinema access.",
  "live.rights.faq5.q": "What do you keep on record?",
  "live.rights.faq5.a":
    "The date you confirmed the rights and the version of the agreement you saw.",
  "live.rights.contact.title": "Questions about your film?",
  "live.rights.contact.body": "Our team reads every message.",
  "live.rights.contact.contactCta": "Contact our team",
  "live.rights.contact.submitCta": "Submit a film",
  "live.rights.errorTitle": "The agreement didn't load",
  // Cinema follow-ups: film upload, share cards, submission film panel
  "errors.screenerUrlRequired":
    "Add a screener link to your film, or choose to upload the film file.",
  "errors.videoWrongType":
    "Only video files can be uploaded here. Choose the video file of your film.",
  "errors.videoTooLarge":
    "This film file is larger than 20 GB. Export a smaller file and upload it again.",
  "errors.videoNotAVideo":
    "This file is not a video we can read. Choose the film file itself, such as an MP4, MOV, MKV or WebM.",
  "errors.videoTooLong":
    "This film runs longer than 4 hours, so the file was removed. Upload a version of 4 hours or less.",
  "errors.videoNoPicture":
    "This file has sound but no picture. Upload the film file itself, with its video.",
  "errors.videoUploadExpired":
    "The upload did not finish within 24 hours. Upload the film file again.",
  "errors.videoUploadFailed":
    "The upload stopped before the whole file arrived. Upload the film file again.",
  "errors.videoUploadTimedOut":
    "No part of the file reached our video provider for a minute, so the upload stopped. Check your connection and upload the film file again.",
  "errors.videoProcessingFailed":
    "Our video provider could not read this file. Export it again as an MP4 file and upload it.",
  "errors.submissionVideoLocked":
    "This submission already has a decision or was withdrawn, so its film can no longer change.",
  "errors.submissionVideoProcessing":
    "The film file is still uploading or processing. Decide once it is ready.",
  "errors.submissionFileNeedsDraft":
    "This submission has an uploaded film file. Accept it with a draft film so the file moves to that film.",
  "errors.submissionNoFilm":
    "This submission has no film yet. It needs a ready film file or a screener link before it can be accepted.",
  "errors.submissionVideoNotReady":
    "This submission has no ready film file to watch.",
  "errors.submissionSelfReview":
    "You sent this film, so someone else on our team has to accept or decline it.",
  "share.label": "Film from Cinema",
  "share.teaserTitle": "A film on QueerPulse Cinema",
  "share.teaserBody": "Cinema is open to members our team has invited.",
  "share.requestAccessCta": "Request Cinema access",
  "share.watchCta": "Watch film",
  "share.directedBy": "Directed by {names}",
  "share.runtime": "{minutes} min",
  "share.loadFailed": "This film did not load",
  "share.retryCta": "Load the film again",
  "share.loading": "Loading the film",
  "live.submit.delivery.legend": "How do you want to send your film?",
  "live.submit.delivery.uploadOption": "Upload the film file",
  "live.submit.delivery.uploadHint":
    "Our team watches the file to decide. It stays private until our team accepts your film.",
  "live.submit.delivery.linkOption": "Share a screener link",
  "live.submit.delivery.linkHint":
    "A private link our team can watch, such as Vimeo or a cloud folder.",
  "live.submit.delivery.chooseFileCta": "Choose the film file",
  "live.submit.delivery.changeFileCta": "Choose a different file",
  "live.submit.delivery.fileChosen": "{name}, {size}",
  "live.submit.delivery.fileLimits":
    "A video file of up to 20 GB that runs 4 hours or less.",
  "live.submit.delivery.afterSendNote":
    "The file starts uploading as soon as you send your submission. Keep this tab open until it finishes.",
  "live.submit.blocker.filmFile": "Choose the video file of your film.",
  "live.submit.blocker.filmFileType":
    "Only video files can be uploaded here. Choose the video file of your film.",
  "live.submit.blocker.filmFileSize":
    "This film file is larger than 20 GB. Export a smaller file and upload it again.",
  "live.submit.blocker.filmFileNotVideo":
    "This file is not a video we can read. Choose the film file itself, such as an MP4, MOV, MKV or WebM.",
  "live.submit.blocker.filmFileChecking":
    "Still checking this file on your device. Try again in a moment.",
  "live.submit.review.filmFile": "Film file",
  "live.submit.done.uploadNote":
    "Your film file is uploading below. Keep this tab open until it reaches 100%.",
  "live.upload.preparing": "Getting the upload ready",
  "live.upload.uploading": "Uploading the film file",
  "live.upload.paused":
    "Paused while you are offline. The upload continues when your connection is back.",
  "live.upload.finished":
    "Upload finished. Our video provider is processing the file.",
  "live.upload.failed": "The upload stopped",
  "live.upload.cancelled":
    "Upload cancelled. Your submission waits for a film.",
  "live.upload.retryCta": "Retry the upload",
  "live.upload.cancelCta": "Cancel the upload",
  "live.upload.progressLabel": "Film file upload",
  "live.submissions.film.heading": "Film",
  "live.submissions.film.noFilm": "No film yet",
  "live.submissions.film.noFilmHint":
    "Upload the film file or add a screener link so our team can watch your film.",
  "live.submissions.film.awaiting": "Waiting for the film file",
  "live.submissions.film.processing":
    "Our video provider is processing the film file",
  "live.submissions.film.ready": "Film file ready, runs {duration}",
  "live.submissions.film.readyNoDuration": "Film file ready",
  "live.submissions.film.failed": "The film file can't be used",
  "live.submissions.film.moved":
    "The film file now belongs to your film on Cinema",
  "live.submissions.film.screenerAdded": "Screener link added",
  "live.submissions.film.privateNote":
    "Only our team can watch this file until we accept your film.",
  "live.submissions.film.uploadCta": "Upload the film file",
  "live.submissions.film.replaceCta": "Replace the film file",
  "live.submissions.film.addScreenerCta": "Add a screener link",
  "live.submissions.film.changeScreenerCta": "Change the screener link",
  "live.submissions.film.screenerDialogTitle": "Screener link for {film}",
  "live.submissions.film.screenerLabel": "Screener link",
  "live.submissions.film.screenerHint":
    "An https link our team can open, such as Vimeo or a cloud folder.",
  "live.submissions.film.screenerSaveCta": "Save screener link",
  "live.submissions.film.screenerSaved": "Screener link saved",
  "live.submissions.film.screenerSaveFailed": "The screener link was not saved",
};
