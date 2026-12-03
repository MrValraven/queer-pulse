import type { Catalog } from "../../types";

/**
 * Marketing — English source catalog. Covers the informational/legal/press
 * pages under `src/features/marketing/`: About, Accessibility, Activism,
 * Code of Conduct, Cookies, DSAR, Guidelines, Help, the shared LegalDoc
 * chrome, the List-Your-Business wizard pills, Manifesto, Partners, Press
 * Kit, Privacy, and Terms. `pt/marketing.ts` mirrors this key-for-key.
 *
 * The Changelog copy lives in `changelog.ts` (chrome, release headlines, tag
 * labels, entries from 1 Oct 2026) and `changelogArchive.ts` (older entries).
 */
export const marketing: Catalog = {
  // ── About ──────────────────────────────────────────────────────────────
  "about.meta.title": "About QueerPulse: a small, member-run network",
  "about.meta.description":
    "QueerPulse is a small, member-vouched queer community platform in Lisbon: no ads, no algorithm, no growth for its own sake. What we believe, and who runs it.",
  "about.hero.eyebrow": "About",
  "about.hero.title": "A platform built <em>on purpose.</em>",
  "about.hero.sub":
    "A calm space that respects your attention. A small, deliberate home built to hold this community and give back to it.",
  "about.why.eyebrow": "Why we exist",
  "about.why.title": "We built the thing <em>we needed.</em>",
  "about.why.p1":
    "QueerPulse started as a frustration we had to fix. Every platform we tried to build community on was designed to hold our attention and optimised for time-on-app, indifferent to whether we actually found each other.",
  "about.why.p2":
    "So a small group of us (professionals, organisers, artists) decided to build the alternative ourselves: a network sized for trust, where the point is connection.",
  "about.why.p3":
    "It's slower to grow this way. That's the design, exactly as intended.",
  "about.difference.eyebrow": "The difference",
  "about.difference.title": "What we're <em>not building.</em>",
  "about.contrast.them.label": "Everywhere else",
  "about.contrast.us.label": "QueerPulse",
  "about.contrast.them.attention": "Optimised to hold your attention",
  "about.contrast.them.algorithm": "An algorithm decides what you see",
  "about.contrast.them.signup": "Anyone can sign up with an email",
  "about.contrast.them.growth": "Growth at any cost",
  "about.contrast.them.value": "Your data is the product",
  "about.contrast.us.noTracking":
    "We don't track what you click or how long you stay",
  "about.contrast.us.feedIsYours":
    "Your feed is exactly the communities you joined",
  "about.contrast.us.vouched":
    "Every member is vouched in by someone already here",
  "about.contrast.us.growthPace":
    "Growth keeps pace with how fast people can vouch",
  "about.contrast.us.valueStays":
    "Membership has no fee, and we sell nothing about you",
  "about.beliefs.eyebrow": "What we believe",
  "about.beliefs.title": "The values behind <em>every decision.</em>",
  "about.values.smallByDesign.title": "Small by design",
  "about.values.smallByDesign.body":
    "We'd rather stay a community that works than become a platform that doesn't. Growth is never the goal on its own.",
  "about.values.infrastructure.title": "We build infrastructure",
  "about.values.infrastructure.body":
    "We're building the plumbing queer community needs: introductions, safe spaces, mutual aid.",
  "about.values.communityEconomy.title": "A community economy",
  "about.values.communityEconomy.body":
    "Money between members goes straight to the person it is meant for. Music bought on Studio is paid to the artist directly, and QueerPulse never holds the money.",
  "about.values.communityOwns.title": "The community owns its space",
  "about.values.communityOwns.body":
    "Decisions about this platform are made in the open, with the people who use it.",
  "about.values.noDataEconomy.title": "No data economy",
  "about.values.noDataEconomy.body":
    "We don't sell attention or personal data to advertisers. There's no third party we're building this for.",
  "about.values.accessNotEarned.title": "Access isn't earned by performing",
  "about.values.accessNotEarned.body":
    "You get in through trust: a vouch, or an invitation from someone already here.",
  "about.stand.eyebrow": "Where we stand",
  "about.stand.title": "Queer liberation is <em>indivisible.</em>",
  "about.stand.p1":
    "Intersectionality is the whole of queer politics. Race, class, disability, migration status, and gender all shape who gets safety and who gets asked to wait for it. A platform that serves only white, cis, able-bodied, documented, comfortable queer people has misunderstood the word community.",
  "about.stand.p2":
    "We act on it in who we invite, who moderates, whose complaints we take seriously, and which struggles we name out loud, even when that loses us money or members.",
  "about.stand.intersectionalityLink":
    "Read how members describe living at those intersections",
  "about.stand.trans.title": "On trans lives",
  "about.stand.trans.p1":
    "Trans women are women. Trans men are men. Nonbinary people are nonbinary, and intersex people exist. None of this is up for debate here.",
  "about.stand.trans.p2":
    "There is a project that claims to speak for LGB people while lobbying against the T. It usually presents itself as protecting women, children, or same-sex attraction, and it asks everyone else to treat trans people's place in this community as an open question. For us it is settled. A group working to split the T away from the rest of us is working against our members, and we will say so.",
  "about.stand.trans.p3":
    "It works like pinkwashing. Pinkwashing uses our rights to make a state look civilised, and this uses women's safety to make excluding trans people look like protection.",
  "about.stand.trans.commitment.notADebate.title":
    "Trans membership is not a debate topic.",
  "about.stand.trans.commitment.notADebate.body":
    "We host no \u201cboth sides\u201d discussion about whether members deserve rights, and we will not run one for the sake of balance.",
  "about.stand.trans.commitment.exclusion.title":
    "Trans-exclusionary advocacy is a Code of Conduct violation.",
  "about.stand.trans.commitment.exclusion.body":
    'Criticising a state is political speech. Campaigning to push trans members out breaks the Code of Conduct, whatever name it goes by, "gender-critical" included.',
  "about.stand.trans.commitment.exclusion.link": "Read the guidelines",
  "about.stand.trans.commitment.selfId.title":
    "Self-identification is the standard here.",
  "about.stand.trans.commitment.selfId.body":
    "Nobody here will ask you to prove your gender, moderators included.",
  "about.stand.trans.commitment.selfId.link": "Read the trans healthcare guide",
  "about.stand.position.sexWork.title": "Sex work is work.",
  "about.stand.position.sexWork.body":
    "Sex workers are members here on the same terms as everyone else. We back decriminalisation because it keeps sex workers alive. The people who want sex workers out of queer spaces usually want trans people out too, and they use the same arguments.",
  "about.stand.position.migration.title": "Migration is a queer issue.",
  "about.stand.position.migration.body":
    "Queer people move to survive. Portugal's asylum and residency system is slow in ways that ruin lives, and racism toward Brazilian, PALOP, and South Asian members shows up in queer spaces here as readily as anywhere else. The far right, which has grown fast in Portugal, wants to make all of this worse.",
  "about.stand.position.migration.link": "Read the intersectionality guide",
  "about.stand.position.hiv.title": "U = U, and serophobia is discrimination.",
  "about.stand.position.hiv.body":
    "Undetectable means untransmittable. A member's HIV status belongs to them, disclosure is never owed to anyone, and treating serostatus as grounds to exclude someone falls under the same hard line as any other discrimination.",
  "about.stand.position.hiv.link": "Sexual health resources",
  "about.stand.principle.title": "When we speak, and when we don't",
  "about.stand.principle.body":
    "We speak up when our community is directly affected, or when someone uses queer identity to cover for harm. That's why these positions are on this page and most of the news isn't. If you think we've gone quiet on something we shouldn't have, hold us to this test.",
  "about.stand.palestine.title": "On Palestine",
  "about.stand.palestine.p1":
    "Israel is committing a genocide against Palestinians in Gaza. We say it plainly because there is a lot of pressure to soften it. QueerPulse stands with Palestinians, and with everyone working toward an end to the occupation and the siege.",
  "about.stand.palestine.p2":
    "We also refuse to let our lives be used as cover for it. Pinkwashing points to LGBTQ+ rights as proof that a state is civilised while the same state bombs, starves, and displaces people. Queer safety is no excuse for destroying anyone else, and we won't let it be used as one.",
  "about.stand.commitment.speech.title": "Palestine advocacy is welcome here.",
  "about.stand.commitment.speech.body":
    "Criticising Israel, its government, its army or its ideology is political speech and stays up. We remove attacks on people: antisemitism, anti-Palestinian racism, and harassment over nationality, ethnicity or religion.",
  "about.stand.commitment.speech.link": "Read the guidelines",
  "about.stand.commitment.money.title": "We take no complicit money.",
  "about.stand.commitment.money.body":
    "No sponsorship, funding, or partnership from companies or institutions materially complicit in the occupation.",
  // ── About link dialogs ──────────────────────────────────────────────────
  // Each block is the digest shown when one of the page's reference links opens
  // <AboutLinkModal> instead of navigating. Written for the claim that raised
  // it, so the two guidelines entries differ even though both land on the same
  // clause. Registry: aboutLinks.data.ts.
  "about.linkModal.intersections.eyebrow": "Intersectionality",
  "about.linkModal.intersections.label": "Living at the intersections",
  "about.linkModal.intersections.title":
    "More than one thing <em>at once.</em>",
  "about.linkModal.intersections.lead":
    "The guide this position rests on: how race, faith, class and disability meet queerness in Lisbon, in members' own words.",
  "about.linkModal.intersections.p1":
    "Being queer and a person of colour, queer and religious, queer and working class, queer and disabled: these identities do not stack neatly. The guide exists for the members living that, and as a visible commitment that queerness covers many kinds of person.",
  "about.linkModal.intersections.p2":
    "It is built around member voices, with organisations and resources attached to each section, and it grows as members add to it.",
  "about.linkModal.intersections.point.race.title": "Race and ethnicity.",
  "about.linkModal.intersections.point.race.body":
    "Portugal's colonial history shapes this city in ways that are obvious if you are living them. The section covers navigating queer spaces as a person of colour, and the QTIPOC groups that exist here.",
  "about.linkModal.intersections.point.faith.title": "Faith and religion.",
  "about.linkModal.intersections.point.faith.body":
    "A changing Catholic context, other traditions, and the members who hold faith and queerness together. Being secular sits there too.",
  "about.linkModal.intersections.point.class.title": "Class and economics.",
  "about.linkModal.intersections.point.class.body":
    "Queer social life carries an unspoken class character. The section names Lisbon's cost shift and what we do about access: events that hosts can offer free or at pay what you can, a free forum, and a membership with no fee.",
  "about.linkModal.intersections.cta": "Read the full intersectionality guide",

  "about.linkModal.guidelinesExclusion.eyebrow": "Community guidelines",
  "about.linkModal.guidelinesExclusion.label": "Where political speech ends",
  "about.linkModal.guidelinesExclusion.title":
    "Political speech <em>stays political.</em>",
  "about.linkModal.guidelinesExclusion.lead":
    "The guidelines rule this commitment rests on, and the hard lines next to it.",
  "about.linkModal.guidelinesExclusion.p1":
    "Criticising Israel, its government, its army or its ideology is political speech and stays up. It becomes a Code of Conduct violation when it targets a person.",
  "about.linkModal.guidelinesExclusion.p2":
    "Campaigning to remove trans members from this community is a Code of Conduct breach, however it is worded.",
  "about.linkModal.guidelinesExclusion.point.hardLines.title":
    "Always a Code of Conduct violation.",
  "about.linkModal.guidelinesExclusion.point.hardLines.body":
    "Harassment, doxxing, outing someone without their consent, threats, sharing private conversations or photos, and discrimination on any protected basis.",
  "about.linkModal.guidelinesExclusion.point.bothDirections.title":
    "One test, applied by moderators.",
  "about.linkModal.guidelinesExclusion.point.bothDirections.body":
    "Does the post target a state and its conduct, or a person and who they are? That question decides every report of this kind.",
  "about.linkModal.guidelinesExclusion.point.reporting.title":
    "Reporting is supported.",
  "about.linkModal.guidelinesExclusion.point.reporting.body":
    "Moderators read every report. Confirmed breaches lead to a warning, suspension, or removal, and the person who filed is updated at each stage.",
  "about.linkModal.guidelinesExclusion.cta": "Read the full guidelines",

  "about.linkModal.transHealthcare.eyebrow": "Trans healthcare · Portugal",
  "about.linkModal.transHealthcare.label": "Trans healthcare in Portugal",
  "about.linkModal.transHealthcare.title":
    "Your journey, <em>step by step.</em>",
  "about.linkModal.transHealthcare.lead":
    "A practical guide to gender-affirming healthcare in Portugal, built from community knowledge and kept current by members.",
  "about.linkModal.transHealthcare.p1":
    "It walks the real pathways: HRT through the SNS, HRT privately, legal name change, gender marker, and surgery access. Each one breaks into the steps you actually take, with what to bring, who to call, and what to expect at every appointment.",
  "about.linkModal.transHealthcare.p2":
    "It reflects the system as of June 2026 and it is community knowledge, so verify current waiting times with ILGA Portugal or your GP. ILGA Portugal also offers free legal accompaniment through the SNS process, and the guide says so on every path.",
  "about.linkModal.transHealthcare.point.hrt.title":
    "HRT, through the SNS or privately.",
  "about.linkModal.transHealthcare.point.hrt.body":
    "Registering with a centro de saúde, the GP referral, the gender clinic assessment, the prescription, and the blood tests that follow.",
  "about.linkModal.transHealthcare.point.legal.title":
    "Legal name and gender marker.",
  "about.linkModal.transHealthcare.point.legal.body":
    "The Lei n.º 38/2018 process at the Conservatória do Registo Civil, the waiting period, and updating your documents afterwards.",
  "about.linkModal.transHealthcare.point.clinicians.title":
    "Affirming clinicians.",
  "about.linkModal.transHealthcare.point.clinicians.body":
    "Key contacts, plus the Solidarity Pricing Registry for trans-affirming GPs and psychiatrists.",
  "about.linkModal.transHealthcare.cta": "Read the full trans healthcare guide",

  "about.linkModal.guidelinesSpeech.eyebrow": "Community guidelines",
  "about.linkModal.guidelinesSpeech.label":
    "How Palestine advocacy is moderated",
  "about.linkModal.guidelinesSpeech.title":
    "What stays up, <em>and what comes down.</em>",
  "about.linkModal.guidelinesSpeech.lead":
    "The rule for political speech and the hard lines next to it.",
  "about.linkModal.guidelinesSpeech.p1":
    "QueerPulse stands with Palestinians. Support for Palestinian liberation is welcome here and we do not remove it for making people uncomfortable. Criticising Israel, its government, its army or its ideology is political speech and stays up.",
  "about.linkModal.guidelinesSpeech.p2":
    "What we remove is an attack on a person. Blaming someone for a state's actions because of their ethnicity, religion or nationality is discrimination.",
  "about.linkModal.guidelinesSpeech.point.antisemitism.title":
    "We remove antisemitism.",
  "about.linkModal.guidelinesSpeech.point.antisemitism.body":
    "That includes conspiracy theories about Jewish people and blaming Jewish members for what Israel does.",
  "about.linkModal.guidelinesSpeech.point.antiPalestinian.title":
    "We remove anti-Palestinian racism.",
  "about.linkModal.guidelinesSpeech.point.antiPalestinian.body":
    "That includes treating Palestinian or Arab members as suspects, and harassing anyone over their nationality, ethnicity or religion.",
  "about.linkModal.guidelinesSpeech.point.test.title":
    "One question decides it.",
  "about.linkModal.guidelinesSpeech.point.test.body":
    "Moderators ask who the post targets. A state, a government or an army can be criticised. A person cannot be attacked for who they are.",
  "about.linkModal.guidelinesSpeech.cta": "Read the full guidelines",

  "about.linkModal.migration.eyebrow": "Intersectionality",
  "about.linkModal.migration.label": "Race, migration and queer Lisbon",
  "about.linkModal.migration.title":
    "Race, migration, and <em>queer Lisbon.</em>",
  "about.linkModal.migration.lead":
    "The part of the intersectionality guide this position draws on.",
  "about.linkModal.migration.p1":
    "Being a queer person of colour in Lisbon means navigating two things at once that mainstream spaces rarely design for at the same time. Portugal's colonial history shapes this city in ways that are visible if you are living them and invisible if you are not.",
  "about.linkModal.migration.p2":
    "The guide covers what to know arriving here, what happens when queer spaces treat race as an afterthought, and the community groups that exist for QTIPOC members.",
  "about.linkModal.migration.point.queerSpaces.title":
    "When queer isn't enough.",
  "about.linkModal.migration.point.queerSpaces.body":
    "What members describe about racism inside queer spaces here, and the guidelines that make it reportable.",
  "about.linkModal.migration.point.arriving.title": "Arriving in Portugal.",
  "about.linkModal.migration.point.arriving.body":
    "Colonial history, how it lands on Brazilian, PALOP and South Asian members, and where to find people who have done this before you.",
  "about.linkModal.migration.point.cost.title": "Cost as a barrier.",
  "about.linkModal.migration.point.cost.body":
    "Lisbon's cost shift, the class character of queer social life, and the access measures we hold ourselves to.",
  "about.linkModal.migration.cta": "Read the full intersectionality guide",

  "about.linkModal.sexualHealth.eyebrow": "Sexual health",
  "about.linkModal.sexualHealth.label": "Sexual health resources",
  "about.linkModal.sexualHealth.title":
    "Undetectable = <em>Untransmittable.</em>",
  "about.linkModal.sexualHealth.lead":
    "Testing, PrEP and HIV resources in Lisbon, with a community-reviewed clinic directory.",
  "about.linkModal.sexualHealth.p1":
    "People living with HIV who are on effective treatment and have an undetectable viral load cannot sexually transmit HIV to their partners. It is scientifically established and endorsed by the CDC, the WHO, and more than 400 health organisations worldwide.",
  "about.linkModal.sexualHealth.p2":
    "HIV treatment is free for every resident through the SNS, and 97% of people on treatment in Portugal reach an undetectable viral load within six months.",
  "about.linkModal.sexualHealth.point.testing.title": "Where to get tested.",
  "about.linkModal.sexualHealth.point.testing.body":
    "Community-reviewed clinics across Lisbon, filterable by free/SNS, NGO, pharmacy and private, with what each one tests for and what to bring.",
  "about.linkModal.sexualHealth.point.prep.title": "PrEP through the SNS.",
  "about.linkModal.sexualHealth.point.prep.body":
    "Free for eligible people and over 99% effective when taken correctly. The guide walks the eligibility check, the blood tests, and the prescription.",
  "about.linkModal.sexualHealth.point.living.title": "Living with HIV.",
  "about.linkModal.sexualHealth.point.living.body":
    "Current information, support services, and answers to the questions people are most afraid to ask.",
  "about.linkModal.sexualHealth.cta": "Read the full sexual health guide",

  "about.linkModal.governanceOverview.eyebrow": "Governance & transparency",
  "about.linkModal.governanceOverview.label": "How QueerPulse is governed",
  "about.linkModal.governanceOverview.title":
    "How we run this, and who <em>decides.</em>",
  "about.linkModal.governanceOverview.lead":
    "How QueerPulse is run today: who moderates, how motions work, and what is still being drafted.",
  "about.linkModal.governanceOverview.p1":
    "Day-to-day running, moderation included, is done by the volunteer team. Any moderation decision can be appealed once, within 14 days, and a moderator who was not part of the original decision hears the appeal. We aim to decide each appeal within 7 days.",
  "about.linkModal.governanceOverview.p2":
    "We aim to respond to each report within a target set by how serious it is: 1 hour, 24 hours, 3 days or 7 days. The Transparency Report publishes moderation figures for each calendar quarter.",
  "about.linkModal.governanceOverview.point.council.title":
    "The advisory council.",
  "about.linkModal.governanceOverview.point.council.body":
    "An advisory council is being appointed. Its seats appear on the Governance page once they are filled.",
  "about.linkModal.governanceOverview.point.finances.title":
    "Finances in the open.",
  "about.linkModal.governanceOverview.point.finances.body":
    "Income and spending appear in the Finances section of the Governance page when the volunteer team enters them. Rules on how money is received and spent are being drafted.",
  "about.linkModal.governanceOverview.point.proposals.title":
    "Motions and votes.",
  "about.linkModal.governanceOverview.point.proposals.body":
    "Members can open a motion on the Governance page. It needs co-signatures from other members and a review by our team before it can reach a vote, and each motion shows its tally and outcome.",
  "about.linkModal.governanceOverview.cta": "See the full governance page",

  "about.who.eyebrow": "Who's behind this",
  "about.who.title": "Built by <em>community, for community.</em>",
  "about.who.p1":
    "QueerPulse is run by the people who use it, a small founding team, and a growing circle of members who help shape what comes next.",
  "about.who.p2":
    "We're not backed by venture capital chasing a return. QueerPulse is a volunteer collective, and membership has no fee.",
  "about.contactStrip.title": "Questions? <em>We're reachable.</em>",
  "about.contactStrip.body":
    "No support tickets vanishing into a queue. Our team reads what you send.",
  "about.contactStrip.contactCta": "Contact us",
  "about.contactStrip.governanceCta": "Read our governance",
  "about.outro.title": "Come see for <em>yourself.</em>",
  "about.outro.sub":
    "The best way to understand QueerPulse is to be part of it.",
  "about.outro.memberTitle": "Glad you're <em>here.</em>",
  "about.outro.memberSub":
    "See what members are sharing, planning and talking about right now.",
  "about.outro.memberCta": "Open your feed",

  // ── Activism ───────────────────────────────────────────────────────────
  "activism.backToVolunteer": "Back to Volunteering",
  "activism.meta.title":
    "Activism with QueerPulse: ways to get involved in Lisbon",
  "activism.meta.description":
    "A practical guide to queer activism in Lisbon: where to start, what a skill can do, how to mobilise, and the partner organisations already doing the work.",
  "activism.hero.eyebrow": "Activism",
  "activism.hero.title": "Community care is <em>political.</em>",
  "activism.hero.sub":
    "Ways to get involved, locally and further out: from a Tuesday afternoon to a standing commitment.",
  "activism.nav.onThisPage": "On this page",
  "activism.nav.start": "Where to start",
  "activism.nav.local": "Locally",
  "activism.nav.skills": "Bring a skill",
  "activism.nav.mobilise": "Mobilise",
  "activism.nav.feel": "How it feels",
  "activism.nav.orgs": "Partner orgs",
  "activism.nav.volunteer": "Volunteer",
  "activism.conviction.local.word": "Local.",
  "activism.conviction.local.rest":
    "Change starts in the community you're already in.",
  "activism.conviction.real.word": "Real.",
  "activism.conviction.real.rest": "Something that costs you something.",
  "activism.conviction.yours.word": "Yours.",
  "activism.conviction.yours.rest":
    "Pick the form that fits your life right now.",
  "activism.start.title": "Where to <em>start</em>",
  "activism.start.p1":
    "You don't need to quit your job or join a party. Activism scales down to an afternoon.",
  "activism.start.p2":
    "Here's a ladder. Pick the rung that matches what you have to give this month.",
  "activism.start.step1.title": "Show up once",
  "activism.start.step1.body":
    "Come to an event, a vigil, a community meeting. Presence is the first act.",
  "activism.start.step2.title": "Give a few hours",
  "activism.start.step2.body":
    "Pick one recurring slot, a helpline shift, an outreach afternoon, a stall at an event.",
  "activism.start.step3.title": "Bring a skill",
  "activism.start.step3.body":
    "Design, code, cooking, care work: orgs need all of it, every skill counts.",
  "activism.start.step4.title": "Commit",
  "activism.start.step4.body":
    "Join a board, run a campaign, mentor someone who wants to learn organising.",
  "activism.local.title": "Locally, <em>in Lisbon</em>",
  "activism.local.p1":
    "The fights closest to home rarely make headlines, housing, healthcare access, a venue under threat.",
  "activism.skills.title": "Bring a <em>skill</em>",
  "activism.skills.p1":
    "Every organisation below needs more than volunteers with picket signs. They need your actual craft.",
  "activism.skills.design.title": "Design",
  "activism.skills.design.body":
    "Campaign materials, zines, signage, visual work that makes an argument land.",
  "activism.skills.tech.title": "Tech",
  "activism.skills.tech.body":
    "Websites, databases, digital security for organisers who need to stay safe online.",
  "activism.skills.food.title": "Food",
  "activism.skills.food.body":
    "Cooking for events, fundraisers, and mutual-aid meal programs.",
  "activism.skills.care.title": "Care work",
  "activism.skills.care.body":
    "Peer support, childcare during meetings, checking in on people who are struggling.",
  "activism.mobilise.title": "How to <em>mobilise</em>",
  "activism.mobilise.p1":
    "<b>Turn out in numbers.</b> Bring someone with you. Numbers change what's politically possible.",
  "activism.mobilise.p2":
    "<b>Document what you see.</b> Photos and notes from an action matter later, for accountability and for history.",
  "activism.mobilise.p3":
    "<b>Keep going after the march.</b> The work that follows a demonstration is where most of the actual change happens.",
  "activism.feel.title": "How it <em>feels</em>",
  "activism.feel.p1":
    "Burnout is real. Activism that only takes and never restores isn't sustainable, for you or for the movement.",
  "activism.feel.p2":
    "It's fine to step back. It's fine to do less than you think you should. Rest is part of the work.",
  "activism.feel.banner.title": "If you're close to burnout",
  "activism.feel.banner.body":
    "Talk to peer support before you disappear entirely. Stepping back with a plan beats vanishing without one.",
  "activism.orgs.title": "Partner <em>organisations</em>",
  "activism.orgs.p1":
    "The partner organisations listed on QueerPulse, each with its own profile.",
  "activism.volunteer.title": "Open <em>roles</em>",
  "activism.volunteer.p1":
    "Current volunteer opportunities from our partner organisations, updated regularly.",
  "activism.volunteer.seeRoleCta": "See the role",
  "activism.volunteer.seeAllCta": "See all volunteer roles",
  "activism.outro.title": "Pick a rung. <em>Start today.</em>",
  "activism.outro.sub":
    "The Board is where every listed role lives, refreshed as organisations post new ones.",
  "activism.outro.seeBoardCta": "See the volunteer board",

  // ── Code of Conduct ────────────────────────────────────────────────────
  "coc.meta.title": "QueerPulse's Code of Conduct: what's enforceable",
  "coc.meta.description":
    "The binding Code of Conduct QueerPulse enforces: six commitments members make, what counts as harm, how reports are handled, and how to appeal a decision.",
  "coc.hero.backLabel": "Governance",
  "coc.hero.eyebrow": "Code of Conduct",
  "coc.hero.title": "How we treat <em>each other here.</em>",
  "coc.hero.dek":
    "This is the binding document, <b>enforceable</b> and held to. If a report is upheld, this is what we measure it against.",
  "coc.distinction.thisPage.title": "This page",
  "coc.distinction.thisPage.body":
    "The <b>Code of Conduct</b>, what's enforceable, what happens when it's broken, how to appeal.",
  "coc.distinction.sister.title": "Its sister document",
  "coc.distinction.sister.body":
    "The <b>Community Guidelines</b> describe the culture we're building. This page is what we act on.",
  "coc.toc.scope": "Scope",
  "coc.toc.pact": "The pact",
  "coc.toc.harm": "What we act on",
  "coc.toc.enforce": "Enforcement",
  "coc.toc.appeal": "Appeals",
  "coc.toc.offplatform": "Off-platform conduct",
  "coc.scope.title": "§01 <em>Scope</em>",
  "coc.scope.p1":
    "This Code applies everywhere on QueerPulse (<strong>posts, messages, events, comments, profiles</strong>) and to conduct off-platform when it directly affects another member's safety here.",
  "coc.scope.p2":
    "It applies to every member, <em>without exception</em>, founders, staff, moderators included.",
  "coc.scope.p3":
    "It does not apply to disagreement itself. Being wrong, or unpopular, is not a violation. <em>Causing harm is.</em>",
  "coc.pact.title": "§02 The <em>pact</em>",
  "coc.pact.lead": "Six commitments every member makes by joining.",
  "coc.pact.item01.title": "We show up as ourselves",
  "coc.pact.item01.body":
    "Bring your full identity. Nobody here is required to perform a more palatable version of themselves.",
  "coc.pact.item02.title": "We ask before we assume",
  "coc.pact.item02.body":
    "Pronouns, boundaries, comfort levels: check, don't guess.",
  "coc.pact.item03.title": "We keep this space private",
  "coc.pact.item03.body":
    "What happens here stays here, unless the person involved says otherwise.",
  "coc.pact.item04.title": "We take up appropriate space",
  "coc.pact.item04.body":
    "Notice when you're dominating a conversation. Make room for quieter voices.",
  "coc.pact.item05.title": "We repair the harm",
  "coc.pact.item05.body":
    "A real apology changes the behaviour. Words alone aren't enough.",
  "coc.pact.item06.title": "We report harm to someone who can act",
  "coc.pact.item06.body":
    "If something's wrong, tell someone who can act on it.",
  "coc.pact.closing":
    "None of us gets this perfectly right every time. The pact is the standard we hold each other to when we fall short.",
  "coc.harm.title": "§03 What we <em>act on</em>",
  "coc.harm.actOnHeading": "We act on",
  "coc.harm.actOn.personalAttacks.lead": "Personal attacks.",
  "coc.harm.actOn.personalAttacks.rest":
    "Insults, name-calling, or targeting someone rather than their argument.",
  "coc.harm.actOn.sustainedHarassment.lead": "Sustained harassment.",
  "coc.harm.actOn.sustainedHarassment.rest":
    "Repeated unwanted contact after being asked to stop.",
  "coc.harm.actOn.doxxing.lead": "Doxxing.",
  "coc.harm.actOn.doxxing.rest":
    "Sharing someone's real name, location, employer, or other identifying information without consent.",
  "coc.harm.actOn.intimidation.lead": "Intimidation.",
  "coc.harm.actOn.intimidation.rest":
    "Threats, implied or explicit, meant to silence or scare someone.",
  "coc.harm.actOn.badFaithFraming.lead": "Bad-faith framing.",
  "coc.harm.actOn.badFaithFraming.rest":
    "Deliberately misrepresenting what someone said to turn the community against them.",
  "coc.harm.frictionHeading": "We don't act on",
  "coc.harm.friction.disagreement.lead": "Disagreement.",
  "coc.harm.friction.disagreement.rest":
    "Including <em>strong</em> disagreement, expressed respectfully.",
  "coc.harm.friction.hurtFeelings.lead": "Hurt feelings alone.",
  "coc.harm.friction.hurtFeelings.rest":
    "Discomfort isn't the same as harm. We look at what was actually said or done.",
  "coc.harm.friction.criticism.lead": "Criticism of the platform.",
  "coc.harm.friction.criticism.rest":
    "Including criticism of us, the people who run it.",
  "coc.harm.friction.politicalViews.lead": "Political views you don't share.",
  "coc.harm.friction.politicalViews.rest":
    "As long as they don't target another member's identity or safety.",
  "coc.harm.closing":
    "What counts is <em>impact</em>. “I didn't mean it that way” doesn't undo harm that landed.",
  "coc.enforce.title": "§04 <em>Enforcement</em>",
  "coc.enforce.lead":
    "A graduated ladder: most reports resolve at the first or second step.",
  "coc.ladder.step1.title": "A private word",
  "coc.ladder.step1.body":
    "A moderator reaches out directly, informally, before anything is on the record.",
  "coc.ladder.step2.title": "A formal warning",
  "coc.ladder.step2.body":
    "Documented, attached to the account. <em>One warning stays private</em>. It's not broadcast.",
  "coc.ladder.step3.title": "Temporary suspension",
  "coc.ladder.step3.body":
    "A cooling-off period, from days to weeks, depending on severity.",
  "coc.ladder.step4.title": "Removal from a space",
  "coc.ladder.step4.body":
    "Loss of access to a specific event, community, or channel, while the rest of the platform stays open.",
  "coc.ladder.step5.title": "Removal from QueerPulse",
  "coc.ladder.step5.body":
    "Reserved for serious or repeated violations. <em>Always reviewable on appeal.</em>",
  "coc.report.title": "How to <em>report</em>",
  "coc.report.body":
    "Every report is read and actioned by a person. We aim to respond within a target set by how serious it is, from 1 hour for the most urgent reports to 7 days for the lowest.",
  "coc.report.fileCta": "File a report",
  "coc.appeal.title": "§05 <em>Appeals</em>",
  "coc.appeal.p1":
    "Every enforcement decision can be appealed once, within <strong>14 days</strong>, to a different moderator than the one who made the original call.",
  "coc.appeal.p2":
    "Appeals are decided within <strong>7 days</strong>. The outcome is final, but the reasoning is always shared with you.",
  "coc.offplatform.title": "§06 <em>Off-platform</em> conduct",
  "coc.offplatform.lead":
    "This Code can extend to behaviour outside QueerPulse in two situations.",
  "coc.offplatform.case1.lead": "Direct harm to a member.",
  "coc.offplatform.case1.rest":
    "Harassment that started here and continues on another platform, aimed at a QueerPulse member.",
  "coc.offplatform.case2.lead": "Public conduct that endangers members.",
  "coc.offplatform.case2.rest":
    "Public statements or actions that would make a reasonable person <em>unsafe attending an event with you</em>.",
  "coc.offplatform.closing":
    "This is used <em>rarely and carefully</em>. It is never a general license to police members' lives outside the platform.",
  "coc.version.downloadCta": "download as text",
  "coc.version.readManifesto": "read the Manifesto",
  "coc.download.headerTitle": "QueerPulse Code of Conduct",
  "coc.download.intro":
    "This is the plain-text version of the binding Code of Conduct. See the web page for the full formatted version.",
  "coc.download.section01": "Scope",
  "coc.download.section02": "The pact",
  "coc.download.section03": "What we act on",
  "coc.download.section04": "Enforcement",
  "coc.download.section05": "Appeals",
  "coc.download.section06": "Off-platform conduct",
  "coc.download.mockNote":
    "(This is a prototype download. The production file will match the web page exactly.)",

  // ── Cookies ────────────────────────────────────────────────────────────
  "cookies.meta.title": "QueerPulse Cookie Policy and preferences",
  "cookies.meta.description":
    "Every cookie QueerPulse sets and everything it keeps on your device, named in full, with what each one does and how long it lasts. No advertising or analytics cookies.",
  "cookies.eyebrow": "Cookies",
  "cookies.h1": "Everything we <em>store,</em> and why.",
  "cookies.sub":
    "The complete list, in plain language: every cookie we set and everything we keep on your device. Four cookies sign you in and keep the site safe. One thing is optional, and it's off until you say otherwise.",
  "cookies.essential.title": "Strictly necessary",
  "cookies.essential.body":
    "Needed to sign you in and keep your account secure. Without these the site can't tell your requests from anyone else's, so they can't be switched off.",
  "cookies.functional.title": "Your settings, on your device",
  "cookies.functional.body":
    "Not cookies: these stay in your browser and are never sent to us. They hold the choices you made and the work you haven't finished, so clearing them loses your settings and any unsent drafts.",
  "cookies.monitoring.title": "Error & crash reporting",
  "cookies.monitoring.body":
    "The one thing you can switch off, and it starts off. Nothing is loaded or stored until you turn it on in your privacy choices.",
  "cookies.alwaysOn": "Always on",
  "cookies.optIn": "Off unless you turn it on",
  "cookies.columns.name": "Name",
  "cookies.columns.storedWhere": "Stored where",
  "cookies.columns.expires": "Expires",
  "cookies.noAds.title": "We don't run ads",
  "cookies.noAds.body":
    "So there's no ad-tech category here, and no analytics one either. Nothing on this page profiles you or follows you to another site.",
  "cookies.summary.title": "Your <em>summary</em>",
  "cookies.summary.essential": "Cookies we set",
  "cookies.summary.functional": "Stored on your device",
  "cookies.summary.monitoring": "Error reporting",
  "cookies.summary.count_one": "{count} entry",
  "cookies.summary.count_other": "{count} entries",
  "cookies.actions.managePreferences": "Manage preferences",
  "cookies.info":
    "Manage your privacy choices any time in <settingsLink>Settings</settingsLink>. Full detail in the <privacyLink>Privacy Policy</privacyLink>.",
  "cookies.outro.title": "Questions about <em>your data?</em>",
  "cookies.outro.sub": "The Privacy Policy covers everything cookies don't.",
  "cookies.outro.cta": "Read the Privacy Policy",

  // ── Data Subject Access Requests (DSAR) ───────────────────────────────
  "dsar.backToPrivacyLabel": "Privacy Policy",
  "dsar.eyebrow": "Data rights",
  "dsar.h1": "Exercise your <em>data rights.</em>",
  "dsar.lead":
    "Under <b>GDPR</b>, you can ask for a copy of your data, a correction, or its deletion, <em>at no cost</em>.",
  "dsar.gdprStrip":
    "This request is handled under Articles 15–21 of the <b>GDPR</b>.",
  "dsar.rightLabel": "Which right do you want to exercise?",
  "dsar.rights.access.label": "Right of <em>access</em>",
  "dsar.rights.access.desc":
    "Get a copy of everything QueerPulse holds about you.",
  "dsar.rights.access.formTitle": "Request a copy of your data",
  "dsar.rights.access.formSub":
    "We'll compile everything tied to your account and make it available to download here.",
  "dsar.rights.rectification.label": "Right to rectification",
  "dsar.rights.rectification.desc":
    "Correct information about you that's inaccurate or incomplete.",
  "dsar.rights.rectification.formTitle": "Request a correction",
  "dsar.rights.rectification.formSub":
    "Tell us what's wrong and what it should say instead.",
  "dsar.rights.erasure.label": "Right to <em>erasure</em>",
  "dsar.rights.erasure.desc":
    "Ask us to delete your personal data, subject to legal retention limits.",
  "dsar.rights.erasure.formTitle": "Request deletion of your data",
  "dsar.rights.erasure.formSub":
    "This is separate from deleting your account. Tell us exactly what you want removed.",
  "dsar.rights.objection.label": "Right to <em>object</em>",
  "dsar.rights.objection.desc":
    "Object to a specific way we're using your data, such as error monitoring.",
  "dsar.rights.objection.formTitle": "Object to a use of your data",
  "dsar.rights.objection.formSub":
    "Tell us which processing you're objecting to.",
  "dsar.artPrefix": "Article {number}",
  "dsar.toast.showingForm": "Showing the form for Article {article}",
  "dsar.requestLabel": "Request:",
  "dsar.form.accountLabel": "Your account",
  "dsar.form.whatChanged.label": "What needs to change?",
  "dsar.form.whatChanged.helper":
    "Be as specific as you can. This speeds up the review.",
  "dsar.form.whatChanged.placeholder":
    "Describe what should be corrected, deleted, or objected to",
  "dsar.form.scopeLabel": "Which data does this cover?",
  "dsar.scopes.profile.b": "Profile",
  "dsar.scopes.profile.s": "Name, bio, photos, pronouns",
  "dsar.scopes.connections.b": "Connections",
  "dsar.scopes.connections.s": "Vouches, invites, your network",
  "dsar.scopes.activity.b": "Activity",
  "dsar.scopes.activity.s": "Posts, comments, RSVPs, messages",
  "dsar.scopes.membership.b": "Membership",
  "dsar.scopes.membership.s": "Your join date and who invited you",
  "dsar.scopes.moderation.b": "Moderation",
  "dsar.scopes.moderation.s": "Reports you filed or were named in",
  "dsar.form.contextLabel": "Anything else we should know?",
  "dsar.form.contextPlaceholder": "Extra context for our team",
  "dsar.legalStrip":
    "We'll respond within <b>30 days</b>, as required by law. See <link>data retention</link> for how long we keep things by default.",
  "dsar.actions.info":
    "Requests are reviewed by a person on our privacy team, <b>never fully automated</b>.",
  "dsar.actions.submit": "Submit request",
  "dsar.actions.submitting": "Sending…",
  "dsar.past.heading": "Your past requests",
  "dsar.past.submitted": "Submitted {date}",
  "dsar.past.responded": "Responded {date}",
  "dsar.past.resolved": "Resolved",
  "dsar.past.status.received": "Received",
  "dsar.past.status.inReview": "In review",
  "dsar.past.status.rejected": "Rejected",
  "dsar.past.loading": "Loading your past requests…",
  "dsar.past.error":
    "We couldn't load your past requests. Please try again shortly.",
  "dsar.past.empty": "You haven't filed any requests yet.",
  "dsar.toast.submitted": "Request submitted: reference {ref}",
  "dsar.toast.submitError":
    "We couldn't record that request. Nothing was sent. Mind trying again?",
  "dsar.toast.submitErrorTitle": "We couldn't record your request",
  "dsar.meta.title": "Request your data: QueerPulse data rights under GDPR",
  "dsar.meta.description":
    "Ask QueerPulse for a copy of your data, a correction, its deletion, or an objection to how it's used, under GDPR and at no cost.",
  "dsar.signedOut.title": "Sign in to <em>file a request.</em>",
  "dsar.signedOut.body":
    "A request is filed against the account you're signed in to, so we know whose data it covers. Sign in and you'll come straight back to this page.",
  "dsar.signedOut.signInCta": "Sign in",
  "dsar.signedOut.noAccount":
    "<b>No account with us?</b> If you asked for an invite, wrote to us, or used to be a member, send your request through the Contact form and tell us the email you used.",
  "dsar.signedOut.contactCta": "Write to us about your data",

  // ── Community Guidelines ──────────────────────────────────────────────
  "guidelines.meta.title": "QueerPulse Community Guidelines",
  "guidelines.meta.description":
    "The culture we're building together on QueerPulse, how to show up, disagree well, and keep the space safe, distinct from the enforceable Code of Conduct.",
  "guidelines.hero.eyebrow": "Community Guidelines",
  "guidelines.hero.title": "The culture we're <em>building together.</em>",
  "guidelines.hero.sub":
    "Not enforceable rules. That's the Code of Conduct. This is what good looks like here.",
  "guidelines.updatedMeta": "Last revised {date}",
  "guidelines.clause01.titlePre": "Show up as ",
  "guidelines.clause01.titleEm": "yourself",
  "guidelines.clause01.p1":
    "There's no dress code for identity here. However you show up today is enough.",
  "guidelines.clause01.p2":
    "That includes being unsure, questioning, or somewhere between labels. Nobody needs a finished answer to belong.",
  "guidelines.clause02.titlePre": "Assume ",
  "guidelines.clause02.titleEm": "good faith",
  "guidelines.clause02.p1":
    "Most friction here comes from misunderstanding. Ask before you assume the worst.",
  "guidelines.clause02.li1": "Read a message twice before reacting to it.",
  "guidelines.clause02.li2":
    "Ask a clarifying question instead of assuming intent.",
  "guidelines.clause02.li3": "Give people room to phrase something clumsily.",
  "guidelines.clause02.li4": "Assume you might be missing context.",
  "guidelines.clause02.li5":
    "Disagree with the point while respecting the person.",
  "guidelines.clause02.p2":
    "Good faith isn't infinite. Repeated bad behaviour stops getting the benefit of the doubt.",
  "guidelines.clause03.titlePre": "Take up ",
  "guidelines.clause03.titleEm": "appropriate space",
  "guidelines.clause03.p1":
    "Notice the size of the conversation you're in and the size of the space you're taking up in it.",
  "guidelines.clause03.p2":
    "Newer members especially: it's okay to lurk before you post. There's no quota to meet.",
  "guidelines.clause03.p3Lead": "The unwritten rule:",
  "guidelines.clause03.p3Rest":
    "if you've spoken five times before someone else has spoken once, make room.",
  "guidelines.clause04.titlePre": "Keep the space ",
  "guidelines.clause04.titleEm": "private",
  "guidelines.clause04.p1":
    "What's shared in an event, a support space, or a private community stays there unless the person says otherwise.",
  "guidelines.clause04.p2":
    "This includes screenshots. Ask before you share anything that came from inside QueerPulse.",
  "guidelines.clause05.titlePre": "Repair beyond the ",
  "guidelines.clause05.titleEm": "apology",
  "guidelines.clause05.p1":
    "A good apology names what happened, acknowledges the impact, and changes the behaviour going forward.",
  "guidelines.clause05.p2":
    "“Sorry you feel that way” deflects. A repair names what happened.",
  "guidelines.clause06.titlePre": "Rest is ",
  "guidelines.clause06.titleEm": "part of it",
  "guidelines.clause06.p1":
    "Nobody owes this community constant availability. Step back when you need to.",
  "guidelines.clause06.p2":
    "A healthy community has room for people to come and go without explanation.",
  "guidelines.clause07.titlePre": "Know the ",
  "guidelines.clause07.titleEm": "hard lines",
  "guidelines.clause07.p1":
    "Guidelines describe culture. Some things cross into the Code of Conduct, enforceable territory:",
  "guidelines.clause07.hardLinesHead": "Always a Code of Conduct violation",
  "guidelines.clause07.li1": "Harassment or targeted personal attacks",
  "guidelines.clause07.li2":
    "Doxxing or sharing someone's identifying information",
  "guidelines.clause07.li3": "Outing someone without their consent",
  "guidelines.clause07.li4": "Threats or intimidation",
  "guidelines.clause07.li5":
    "Sharing private conversations or photos without consent",
  "guidelines.clause07.li6": "Discrimination on any protected basis",
  "guidelines.clause07.reportLead": "Report it. You'll be supported.",
  "guidelines.clause07.reportBody":
    "If someone crosses one of these lines, report them or the post from its menu. Moderators read every report, and you're never left to handle it alone. Confirmed breaches lead to a warning, suspension, or removal, and we cooperate with the authorities where someone's safety is at risk. You are never overreacting by reporting.",
  "guidelines.clause08.titlePre": "Political speech ",
  "guidelines.clause08.titleEm": "stays political",
  "guidelines.clause08.p1":
    "QueerPulse stands with Palestinians, and support for Palestinian liberation is welcome here. We do not remove it for making people uncomfortable.",
  "guidelines.clause08.p2":
    "Criticising Israel, its government, its army or its ideology is political speech and stays up.",
  "guidelines.clause08.li4":
    "Campaigning to remove trans members from this community",
  "guidelines.clause08.hardLinesHead": "What we remove",
  "guidelines.clause08.li1":
    "Blaming Jewish people for what Israel does, or spreading conspiracy theories about Jewish people",
  "guidelines.clause08.li2": "Treating Palestinian or Arab members as suspects",
  "guidelines.clause08.li3":
    "Harassing anyone over their nationality, ethnicity or religion",
  "guidelines.clause08.p3Lead": "The test is who the post targets.",
  "guidelines.clause08.p3Rest":
    "Criticism of a state, a government or an army stays up. An attack on a person for who they are comes down.",
  "guidelines.final.p2": "Thanks for building this with us.",
  "guidelines.modalDone": "I've read it, done",
  "guidelines.modalScrollHint": "Scroll to the end to continue.",
  "guidelines.outro.title": "Now you know <em>the culture.</em>",
  "guidelines.outro.sub":
    "The Code of Conduct covers what happens if it's broken.",
  "guidelines.outro.backCta": "Back to home",

  // ── Help ───────────────────────────────────────────────────────────────
  "help.meta.title": "QueerPulse help centre: invites, safety, events",
  "help.meta.description":
    "Answers to common QueerPulse questions, how invites work, managing your account, RSVPs and hosting events, reporting and appeals, and what membership costs.",
  "help.hero.eyebrow": "Help",
  "help.hero.title": "Questions, <em>answered.</em>",
  "help.hero.sub": "Search below, or browse by topic.",
  // PRD-271: the hero has promised "Search below" since the copy was written,
  // on a page that had no input of any kind. These back the real search.
  // `_one`/`_other` are the resolver's CLDR plural suffixes; interpolation is
  // single-brace.
  "help.search.label": "Search the help centre",
  "help.search.placeholder": "Search every answer",
  "help.search.summary_one":
    "1 answer matches \u201c{query}\u201d, across every topic.",
  "help.search.summary_other":
    "{count} answers match \u201c{query}\u201d, across every topic.",
  "help.search.clear": "Clear search",
  "help.search.inCategory": "In category:",
  "help.search.resultsHead": "Matching <em>answers</em>",
  "help.search.emptyTitle": "Nothing here matches \u201c{query}\u201d",
  "help.search.emptyBody":
    "Try a shorter word or a different spelling. Or ask us directly: our team reads every message.",
  "help.category.gettingStarted.label": "Getting started",
  "help.category.gettingStarted.head": "Getting <em>started</em>",
  "help.category.account.label": "Account",
  "help.category.account.head": "Your <em>account</em>",
  "help.category.gatherings.label": "Events",
  "help.category.gatherings.head": "<em>Events</em>",
  "help.category.safety.label": "Safety",
  "help.category.safety.head": "<em>Safety</em>",
  "help.category.membership.label": "Membership",
  "help.category.membership.head": "<em>Membership</em>",
  "help.category.technical.label": "Technical",
  "help.category.technical.head": "<em>Technical</em>",
  "help.qa.invite.q": "How do I get invited?",
  "help.qa.invite.a":
    "Someone already on QueerPulse <strong>vouches</strong> for you and sends an invite, or you can <strong>join QueerPulse</strong> through our team and we'll match you with someone in the community.",
  "help.qa.afterAccept.q": "What happens after I accept an invite?",
  "help.qa.afterAccept.a":
    "You'll set up your profile, and your account is active immediately: no waiting period.",
  "help.qa.lisbonOnly.q": "Is QueerPulse only for people in Lisbon?",
  "help.qa.lisbonOnly.a":
    "Events are Lisbon-based, but membership itself isn't location-locked. Plenty of members join remotely for the network and the magazine.",
  "help.qa.free.q": "Is QueerPulse free?",
  "help.qa.free.a": "Yes, QueerPulse is free to join and use.",
  "help.qa.changeName.q": "How do I change my name or pronouns?",
  "help.qa.changeName.a":
    "Head to <settingsLink>Settings</settingsLink>, then Profile. Changes apply everywhere immediately.",
  "help.qa.privateProfile.q": "Can I make my profile private?",
  "help.qa.privateProfile.a":
    "Yes, in <settingsLink>Settings</settingsLink>, then Privacy. A private profile <strong>won't appear in search or the public directory</strong>, and everyone but you, your connections included, sees only a limited version of it.",
  "help.qa.unknownSession.q":
    "I don't recognise a device in my active sessions. What now?",
  "help.qa.unknownSession.a":
    "Sign that session out from <sessionsLink>your active sessions</sessionsLink>. You sign in with Google or with a code sent to your email, so review the security of that Google account and that inbox too, since anyone with access to either can get in here. Then <contactLink>tell us what happened</contactLink> and we'll help you lock things down.",
  "help.qa.deleteAccount.q": "How do I delete my account?",
  "help.qa.deleteAccount.a":
    "In <settingsLink>Settings</settingsLink>, then Account, at the bottom. This is permanent. See the Privacy Policy for what's retained and for how long.",
  "help.qa.levels.q": "What do the different member levels mean?",
  "help.qa.levels.a":
    "Levels reflect how long you've been vouched into the community and your activity. They are a trust signal, and everything stays free.",
  "help.qa.rsvp.q": "How do RSVPs work?",
  "help.qa.rsvp.a":
    "Confirm on the event page via the <calendarLink>calendar</calendarLink> or events board. <strong>Spots are limited</strong> at most events, so RSVP early.",
  "help.qa.hostGathering.q": "Can I host my own event?",
  "help.qa.hostGathering.a":
    "Yes, see the <hostLink>hosting guide</hostLink> for a step-by-step walkthrough.",
  "help.qa.cantMakeIt.q": "I RSVP'd but can't make it. What do I do?",
  "help.qa.cantMakeIt.a":
    "Cancel your RSVP from the event page as soon as you know, so someone on the waitlist can take your spot.",
  "help.qa.waitlist.q": "How does the waitlist work?",
  "help.qa.waitlist.a":
    "You're notified automatically the moment a spot opens, with a short window to claim it before it moves to the next person.",
  "help.qa.reportMember.q": "How do I report another member?",
  "help.qa.reportMember.a":
    "From their profile, a post, or a message, use the report option. Every report goes to a moderator on our team.",
  "help.qa.afterReport.q": "What happens after I file a report?",
  "help.qa.afterReport.a":
    "We aim to respond within a target set by how serious the report is: 1 hour, 24 hours, 3 days or 7 days. <strong>You'll hear back either way</strong>, even if we decide no action is needed.",
  "help.qa.appeal.q": "Can I appeal a moderation decision?",
  "help.qa.appeal.a":
    "Yes, every decision can be appealed once, reviewed by a different moderator. See <governanceLink>Governance</governanceLink> for the full process.",
  "help.qa.blockMute.q": "What's the difference between blocking and muting?",
  "help.qa.blockMute.a":
    "<strong>Blocking</strong> removes all contact both ways. <strong>Muting</strong> just hides someone from your feed. They can't tell either has happened.",
  "help.qa.invitesWork.q": "How many invites do I get?",
  "help.qa.invitesWork.a":
    "Every member starts with a small pool of invites that refills over time, based on how the community is growing.",
  "help.qa.vouching.q": "What does vouching actually mean?",
  "help.qa.vouching.a":
    "When you vouch for someone, you're telling the community you trust them to be here. It's a real signal that carries weight.",
  "help.qa.cost.q": "Does membership cost anything?",
  "help.qa.cost.a":
    "Membership has no fee and no tiers, so every member has the same standing. Music you buy from an artist on Studio is paid to that artist directly, and QueerPulse never holds the money.",
  "help.qa.emailNotifications.q": "How do I control notifications?",
  "help.qa.emailNotifications.a":
    "In <settingsLink>Settings</settingsLink>, then Notifications, toggle each category independently. QueerPulse notifies you in the app and, if you allow it, by push. Notifications never go by email.",
  "help.qa.browserSupport.q": "Which browsers does QueerPulse support?",
  "help.qa.browserSupport.a":
    "Current versions of Chrome, Firefox, Safari, and Edge. Older browsers may have display issues.",
  "help.qa.somethingBroken.q": "Something's broken. What do I do?",
  "help.qa.somethingBroken.a":
    "Try refreshing first. If it persists, <contactLink>let us know</contactLink> with as much detail as you can.",
  "help.stillStuck.title": "Still stuck?",
  "help.stillStuck.body":
    "Our team reads every message that comes through here.",
  "help.stillStuck.cta": "Contact us",

  // ── Shared legal-doc chrome (Terms / Privacy) ─────────────────────────
  "legal.eyebrow": "Legal",
  "legal.plainSummaryTitle": "In plain language",
  "legal.toc.title": "Contents",
  "legal.contact.emailCta": "Email us",
  "legal.viewFullPage": "View the full policy page",

  // ── List Your Business (wizard step pills) ────────────────────────────
  "listBusiness.wizard.pill.path": "Path",
  "listBusiness.wizard.pill.basics": "Basics",
  "listBusiness.wizard.pill.story": "Story",
  "listBusiness.wizard.pill.practical": "Practical",
  "listBusiness.wizard.pill.photos": "Photos",
  "listBusiness.wizard.pill.review": "Review",

  // ── Partners ───────────────────────────────────────────────────────────
  "partners.meta.title": "QueerPulse's partner organisations in Portugal",
  "partners.meta.description":
    "The organisations QueerPulse partners with in Portugal and beyond, each reviewed by our team before being listed.",
  "partners.hero.eyebrow": "Partners",
  "partners.hero.title": "Organisations we <em>stand with.</em>",
  "partners.hero.sub":
    "Partners across Portugal and beyond, working alongside QueerPulse on the ground.",
  "partners.section.title": "Our <em>partners</em>",
  "partners.section.sub": "Filter isn't available yet. Here's the full roster.",
  "partners.card.viewCta": "View profile",
  "partners.empty.title": "No partners listed yet",
  "partners.empty.body":
    "We're still building the roster. If your organisation works alongside us on the ground, apply and we'll vet it for alignment before listing it here.",
  "partners.loadingMore": "Loading more partners…",
  "partners.loadMoreCta": "Load more partners",
  "partners.why.title": "Why we <em>partner</em>",
  "partners.why.p1": "Some things are bigger than QueerPulse.",
  "partners.why.p2":
    "Legal support, healthcare, youth work, and other specialist services are best handled by organisations with the experience to do them properly. We'd rather connect you with people we know and trust than send you off to search for yourself.",
  "partners.why.p3":
    "When we partner with an organisation, we want the relationship to go both ways. Referrals, volunteers, shared resources, and sometimes funding can help turn a listing into something more useful.",
  "partners.become.title": "Want to <em>partner with us?</em>",
  "partners.become.body":
    "If your organisation does aligned work in or around Lisbon, we'd like to hear from you.",
  "partners.become.applyCta": "Apply to partner",
  "partners.become.contactCta": "Ask us first",
  "partners.outro.title": "Know an org that <em>should be here?</em>",
  "partners.outro.sub": "Tell us. We're always looking for aligned partners.",
  "partners.outro.memberSub":
    "Send us their name and what they do through the contact form.",
  "partners.outro.memberCta": "Suggest an org",

  // ── Press Kit ──────────────────────────────────────────────────────────
  "pressKit.meta.title": "QueerPulse press kit: logos, facts, boilerplate",
  "pressKit.meta.description":
    "Everything a journalist needs to write about QueerPulse, pre-cleared boilerplate, marks, key facts, and a direct press contact.",
  "pressKit.hero.eyebrow": "Press",
  "pressKit.hero.title": "Everything you need to <em>write about us.</em>",
  "pressKit.hero.dek":
    "Boilerplate, marks, colour, and facts, <b>pre-cleared</b> for direct use, no sign-off required.",
  "pressKit.hero.downloadKitCta": "Download the full kit",
  "pressKit.hero.askPersonCta": "Ask our team",
  "pressKit.contact.deskLabel": "<b>Press desk:</b>",
  "pressKit.contact.phoneLabel": "<b>By phone</b>, on request",
  "pressKit.contact.responseLabel": "Our team reads <b>every request</b>",
  "pressKit.contact.languagesLabel": "<b>EN / PT</b>",
  "pressKit.contact.email": "hello@queerpulse.com",
  "pressKit.footerNote.licence":
    "All assets here are released under a <a>CC BY 4.0</a> licence for editorial use.",
  "pressKit.footerNote.commercial":
    "For commercial use, <a>get in touch</a> first.",
  "pressKit.outro.title": "Still need <em>something specific?</em>",
  "pressKit.outro.sub":
    "Ask the press desk directly and our team will pick up your request.",
  "pressKit.outro.askCta": "Ask the press desk",
  "pressKit.downloadModal.eyebrow": "Full kit · ZIP",
  "pressKit.downloadModal.title": "Download the <em>complete kit.</em>",
  "pressKit.downloadModal.lead":
    "Every brand asset on this page in one archive, <b>with a README and the licence</b>, ready for your CMS.",
  "pressKit.downloadModal.buttonLabel": "Download · ZIP",
  "pressKit.subpageIndex.title": "Related",
  "pressKit.subpageIndex.archive.label": "Press archive",
  "pressKit.subpageIndex.archive.blurb":
    "Every past mention and feature, in one place.",
  "pressKit.modal.dialogAriaLabel": "Download asset",
  "pressKit.modal.closeAriaLabel": "Close",
  "pressKit.modal.success.title": "Downloaded. <em>You're set.</em>",
  "pressKit.modal.success.body":
    "<b>{filename}</b> should be in your downloads folder now.",
  "pressKit.modal.closeCta": "Close",
  "pressKit.modal.cancelCta": "Cancel",
  "pressKit.preview.readme.title": "README + licence",
  "pressKit.preview.readme.desc": "Usage terms and file index",
  "pressKit.preview.marks.title": "Mark · SVG",
  "pressKit.preview.marks.desc": "Full colour and monochrome, vector",
  "pressKit.preview.marksPng.title": "Wordmark · PNG",
  "pressKit.preview.marksPng.desc": "Three colourways, 2048 px wide",
  "pressKit.preview.appIcon.title": "App icon · PNG",
  "pressKit.preview.appIcon.desc": "512 px, as it ships on devices",
  "pressKit.preview.brandReference.title": "Colour and type reference",
  "pressKit.preview.brandReference.desc":
    "Printable PDF, straight from the design tokens",
  "pressKit.preview.colour.title": "Brand colours",
  "pressKit.preview.colour.desc": "Every hex and RGB value as plain text",
  "pressKit.boiler.short.wc": "25 words · 198 char",
  "pressKit.boiler.short.text":
    "QueerPulse is a small, member-vouched queer community platform rooted in Lisbon, connecting professionals, creatives, activists and community members for work, community, culture and mutual support.",
  "pressKit.boiler.med.wc": "60 words · 409 char",
  "pressKit.boiler.med.text":
    "QueerPulse is a small, member-vouched queer community platform rooted in Lisbon, founded in 2024 by professionals, organisers and artists building an alternative to attention-driven networks: no ads, no algorithm deciding what members see. Members are vouched in by someone already there. Not backed by venture capital, the platform charges no membership fee and publishes a member magazine for its community.",

  // ── Communities Explainer ──────────────────────────────────────────────
  "communitiesAbout.meta.title": "How communities work on QueerPulse",
  "communitiesAbout.hero.eyebrow": "Communities",
  "communitiesAbout.hero.title":
    "How communities work, and why they <em>matter</em>",
  "communitiesAbout.hero.sub":
    "Community is the backbone of queer life. We look after each other, and that only works when we show up together. Here's how to find yours, in three steps.",
  "communitiesAbout.how.find.title": "Find your people",
  "communitiesAbout.how.find.body":
    "Browse communities by interest, scene, or neighbourhood until one feels like yours.",
  "communitiesAbout.how.welcome.title": "Get a real welcome",
  "communitiesAbout.how.welcome.body":
    "The people who run it say hello and show you around, so you never start from nothing.",
  "communitiesAbout.how.belong.title": "Show up and belong",
  "communitiesAbout.how.belong.body":
    "Join the conversation, come to events, and become a face people are glad to see.",
  "communitiesAbout.outro.title": "Your people are already here.",
  "communitiesAbout.outro.sub":
    "Join QueerPulse and we'll point you to the communities that feel like home.",
  "communitiesAbout.outro.subSignedIn":
    "Browse them and join the ones that feel like home.",
  "communitiesAbout.outro.viewCommunitiesCta": "View communities",

  // ── Privacy Policy ─────────────────────────────────────────────────────
  "privacy.meta.title": "QueerPulse Privacy Policy: what we collect and why",
  "privacy.meta.description":
    "What data QueerPulse collects, how it's used, who can see it, how long it's kept, and how to exercise your data rights, including a plain-language summary.",
  "privacy.title": "Privacy <em>Policy</em>",
  "privacy.meta.effective": "Effective {date}",
  "privacy.meta.lastUpdated": "Last updated {date}",
  "privacy.meta.version": "Version {version}",
  "privacy.plain.text":
    "We collect what we need to run the platform, never sell your data, and give you real control over what's shared and with whom. The details are below.",
  "privacy.contactCta":
    "Questions about this policy? <strong>Reach out any time</strong>. We'll answer in plain language.",
  "privacy.related.title": "Related",
  "privacy.related.dataRequestLabel": "Request your data",
  "privacy.related.dataRequestBlurb":
    "Access, correct, or delete your personal data under GDPR.",
  "privacy.whoWeAre.title": "Who we are",
  "privacy.whoWeAre.p1":
    "QueerPulse is run by a group of volunteers who build and look after queerpulse.com. There's no company or registered organisation behind it yet. This policy explains how we handle your personal data across the platform.",
  "privacy.whoWeAre.p2":
    "If anything here is unclear, contact us directly. We'd rather explain it than have you guess.",
  "privacy.whatWeCollect.title": "What we collect",
  "privacy.whatWeCollect.accountHeading": "Account information",
  "privacy.whatWeCollect.account.item1":
    "<strong>Profile details</strong> you add: name, pronouns, tagline, bio, photos.",
  "privacy.whatWeCollect.account.item2":
    "<strong>Contact information</strong>: your email address, used to sign you in. It comes from your Google account if you use Google, or from you when you ask for a sign-in code. The only email QueerPulse sends is a sign-in code you ask for.",
  "privacy.whatWeCollect.account.item3":
    "<strong>Membership data</strong>: your join date, who invited you, and who vouched for you.",
  "privacy.whatWeCollect.signInHeading": "How you sign in",
  "privacy.whatWeCollect.signInBody":
    "You sign in with <strong>a code we email you</strong> or with <strong>Google</strong>. There's no QueerPulse password to manage. If you use Google, Google shares your name, email, and profile photo with us. We never see or store your Google password.",
  "privacy.whatWeCollect.deviceHeading": "Device & technical data",
  "privacy.whatWeCollect.device.item1":
    "<strong>The browser and device</strong> you sign in from, kept with your active sessions so you can see them and sign out remotely.",
  "privacy.whatWeCollect.device.item2":
    "<strong>Push notification details</strong>: if you turn notifications on, the address your browser gives us and its keys, so we can deliver them. Turn it off any time.",
  "privacy.whatWeCollect.device.item3":
    "<strong>Your IP address</strong>, used only in the moment to keep the platform secure and prevent abuse. It isn't stored against your account.",
  "privacy.whatWeCollect.activityHeading": "Activity data",
  "privacy.whatWeCollect.activity.item1":
    "<strong>Posts, comments, and messages</strong> you send on the platform.",
  "privacy.whatWeCollect.activity.item2":
    "<strong>What keeps chat working</strong>: who's in a conversation, delivery and read receipts, reactions, and anyone you've blocked. Typing and who's online aren't stored. They're live-only.",
  "privacy.whatWeCollect.activity.item3":
    "<strong>Event RSVPs and attendance</strong>, so events can plan around headcount.",
  "privacy.whatWeCollect.activity.item4":
    "<strong>A general location</strong> you choose to add, a city or area, and the map area you browse in the directory. We never read your device's precise location.",
  "privacy.whatWeCollect.activity.item5":
    "<strong>Daily totals of how often each part of the platform is used</strong>, so we know where to put our effort. These are counts with nobody's name attached, and nothing in them points back to you.",
  "privacy.whatWeCollect.activity.item6":
    "<strong>Music you buy or sell on Studio</strong>: each purchase's item, amount, reference code and status, the optional name on the payment and your supporter wall choice, and the payment links, MB WAY numbers or IBANs an artist lists to get paid. The money itself moves outside QueerPulse, so we hold no card or bank details of buyers.",
  "privacy.whatWeCollect.notCollectedHeading": "What we don't collect",
  "privacy.whatWeCollect.notCollectedBody":
    "We don't follow you across other websites, we don't sell data to advertisers, and we don't build an advertising profile of you. There's no ad network on this platform to feed.",
  "privacy.sensitive.title": "Your identity, on your terms",
  "privacy.sensitive.p1":
    "Some of what you share here is sensitive by nature. Your pronouns, gender identity, sexual orientation, whether you're out at work, the support you're looking for. We treat it with the care it deserves.",
  "privacy.sensitive.p2":
    "<strong>You decide what's visible.</strong> Most of this stays private to you by default. You choose what appears on your public profile and what stays for your eyes only. Where the law calls this special-category data, we hold it only because you chose to share it with your community.",
  "privacy.sensitive.p3":
    "Creative profiles can hold more: an astrologer's birth details, a peer-support or therapy listing's contact info. The same rule applies: it's there because you added it, visible exactly as you set it, and yours to change or remove any time.",
  "privacy.sensitive.p4":
    "<strong>Photos are cleaned before they're uploaded.</strong> Location and camera metadata are stripped from images on your device, so a picture can't quietly reveal where you were.",
  "privacy.howWeUse.title": "How we use it",
  "privacy.howWeUse.intro": "Your data is used only to:",
  "privacy.howWeUse.item1": "Run your account and keep you signed in securely",
  "privacy.howWeUse.item2":
    "Show you events, communities, and content relevant to you",
  "privacy.howWeUse.item3":
    "Deliver your messages, notifications, and the connections you make",
  "privacy.howWeUse.item4":
    "Keep the platform safe: investigating reports, enforcing the Code of Conduct",
  "privacy.howWeUse.item5":
    "Send you the in-app and push notifications you've turned on",
  "privacy.howWeUse.item6":
    "Fix problems and keep the platform reliable, with your consent, through privacy-respecting error monitoring",
  "privacy.howWeUse.p1":
    "We never sell your data, use it to train AI models, or feed it to advertisers.",
  "privacy.whoSees.title": "Who sees your data",
  "privacy.whoSees.p1":
    "<strong>Other members</strong> see what your privacy settings allow: your public profile, posts, and anything you choose to share.",
  "privacy.whoSees.p2":
    "<strong>Our small team</strong> can access account data to provide support, investigate reports, and keep the platform running.",
  "privacy.whoSees.p3":
    "<strong>Service providers</strong>, the companies that host the platform, store your uploads, place addresses on a map and (with your consent) monitor for errors, see only what's needed for their specific job.",
  "privacy.whoSees.p4":
    "<strong>Nobody else.</strong> We don't sell or rent your data to any third party, ever.",
  "privacy.retention.title": "How long we keep it",
  "privacy.retention.p1":
    "Your profile, your messages, your posts, your connections and your uploads are kept for as long as your account is open. Your RSVPs are kept too, so an event you went to stays in your own history and its host keeps their headcount. What clears on its own is the attendance detail listed below.",
  "privacy.retention.clearsHeading": "Things that clear on their own",
  "privacy.retention.p3":
    "These run on a schedule, whether or not you do anything:",
  "privacy.retention.clears.gathering":
    "<strong>What you told a host about access or dietary needs, and the record that you checked in</strong>: 30 days after the event. Your RSVP row itself stays, so past events keep their attendance count.",
  "privacy.retention.clears.notifications":
    "<strong>Read notifications</strong>: 90 days. Unread ones are kept until you have seen them.",
  "privacy.retention.clears.push":
    "<strong>Unused push-notification registrations</strong>: 90 days.",
  "privacy.retention.clears.cardVerification":
    "<strong>Card verification records</strong>: 90 days.",
  "privacy.retention.clears.export":
    "<strong>A data export you asked for</strong>: the download link works for 7 days, and the copy is deleted after 30.",
  "privacy.retention.clears.sessions":
    "<strong>Sessions</strong>: 30 days after you sign out or they expire.",
  "privacy.retention.clears.invites":
    "<strong>Invites you send</strong>: 7 days, then they expire.",
  "privacy.retention.clears.housing":
    "<strong>Housing listings</strong>: hidden from browsing after 60 days. They are never deleted, and you can extend or repost one.",
  "privacy.retention.deleteHeading": "If you delete your account",
  "privacy.retention.p2":
    "Deleting your account opens a 30-day grace period, and you can cancel any time inside it by signing back in. We warn you 3 days before the deadline. After that your account and the data attached to it are permanently erased, including the files you uploaded.",
  "privacy.retention.deleted.keptIntro": "Three things are deliberately kept:",
  "privacy.retention.deleted.keptModeration":
    "<strong>Moderation records</strong> stay, with your name removed from them, so that deleting an account cannot erase the record of reports you filed about other people.",
  "privacy.retention.deleted.keptContent":
    "<strong>Content other members depend on</strong> stays, such as an event you were hosting or a listing you posted, with your name removed from it.",
  "privacy.retention.beyondHeading": "What we keep beyond your account",
  "privacy.retention.beyond.body":
    "Moderation records, consent records and records of the data requests you made are kept as evidence, with your name removed from them where it can be.",
  "privacy.retention.p4":
    "When an account is deleted we keep a <strong>one-way fingerprint</strong> of the email that can never be turned back into the address itself, only to stop a removed account being quietly recreated.",
  "privacy.yourRights.title": "Your rights",
  "privacy.yourRights.intro": "Under GDPR, you have the right to:",
  "privacy.yourRights.item1":
    "<strong>Access</strong>: get a copy of everything we hold about you",
  "privacy.yourRights.item2":
    "<strong>Rectification</strong>: correct anything that's wrong",
  "privacy.yourRights.item3":
    "<strong>Erasure</strong>: ask us to delete your data",
  "privacy.yourRights.item4":
    "<strong>Objection</strong>: object to a specific use of your data",
  "privacy.yourRights.item5":
    "<strong>Portability</strong>: receive your data in a portable format",
  "privacy.yourRights.item6":
    "<strong>Restriction</strong>: limit how we process your data while a dispute is resolved",
  "privacy.yourRights.item7":
    "<strong>Withdraw consent</strong>: switch off anything you opted into",
  "privacy.yourRights.howHeading": "How to exercise each one",
  "privacy.yourRights.how.access":
    "<strong>Access</strong>: download your data from Settings, or file a request through the form.",
  "privacy.yourRights.how.rectification":
    "<strong>Rectification</strong>: edit your own profile, or file a request for anything you cannot edit yourself.",
  "privacy.yourRights.how.erasure":
    "<strong>Erasure</strong>: delete your account from Settings, or file a request to remove specific data.",
  "privacy.yourRights.how.objection":
    "<strong>Objection</strong>: file a request through the form. To object to error monitoring, switch it off in your privacy settings.",
  "privacy.yourRights.how.portability":
    "<strong>Portability</strong>: download your data from Settings. It comes as JSON, or as a zip of CSV files with your uploads.",
  "privacy.yourRights.how.restriction":
    "<strong>Restriction</strong>: file a request through the form and describe what you want restricted.",
  "privacy.yourRights.how.withdrawConsent":
    "<strong>Withdraw consent</strong>: switch it off wherever you switched it on. Your privacy settings for error monitoring, your flatmate profile for identity fields, your browser for push.",
  "privacy.yourRights.p1":
    "To exercise any of these, use our data request form. It's free and we respond within 30 days.",
  "privacy.yourRights.slaExtension":
    "If a request is unusually complex we may need longer, and we will tell you why inside the first month.",
  "privacy.yourRights.responseChannel":
    "A resolved request arrives as an in-app notification with a note on the outcome. Nothing is emailed.",
  "privacy.yourRights.p2":
    "You can also lodge a complaint with the Comissão Nacional de Proteção de Dados (CNPD), Portugal's data protection authority.",
  "privacy.cookiesSection.title": "Cookies",
  "privacy.cookiesSection.p1":
    "We use a small number of cookies to keep you signed in and remember your preferences: your theme, language, and notification choices.",
  "privacy.cookiesSection.p2":
    "We don't use advertising or cross-site tracking cookies. There's no ad network here to feed.",
  "privacy.cookiesSection.p3":
    "See the full <strong>Cookie Policy</strong> for the complete list, and <em>manage your preferences</em> any time.",
  "privacy.thirdParties.title": "Third parties",
  "privacy.thirdParties.intro":
    "We work with a small number of service providers. Each sees only what it needs for the job it does:",
  "privacy.thirdParties.google":
    "<strong>Google</strong>: powers Sign in with Google, one of the two ways in. Google confirms who you are and shares your name, email address and profile photo.",
  "privacy.thirdParties.resend":
    "<strong>Resend</strong> (United States): delivers the sign-in codes you ask for. It receives your email address and the code, and nothing else.",
  "privacy.thirdParties.railway":
    "<strong>Railway</strong>: hosts the platform and the database where everything you post is stored.",
  "privacy.thirdParties.tigris":
    "<strong>Tigris</strong>: stores the files you upload, in a private store, reached through Railway's bucket service.",
  "privacy.thirdParties.vercel":
    "<strong>Vercel</strong>: serves the QueerPulse website to your browser.",
  "privacy.thirdParties.openFreeMap":
    "<strong>OpenFreeMap</strong>: supplies the map tiles you see. Your browser fetches them, so OpenFreeMap sees the map area being viewed.",
  "privacy.thirdParties.openStreetMap":
    "<strong>OpenStreetMap</strong>: turns a typed address into a point on a map. We send the address from our own server, so OpenStreetMap never sees who asked.",
  "privacy.thirdParties.googleMaps":
    "<strong>Google Maps</strong>: when you paste a Google Maps link into a listing, we follow it from our server to read the location out of it.",
  "privacy.thirdParties.klipy":
    "<strong>Klipy</strong>: powers GIF search in messages. When you search for a GIF your search term reaches Klipy; your messages never do.",
  "privacy.thirdParties.pushService":
    "<strong>Your browser's push service</strong>: Google, Mozilla, Apple or Microsoft, depending on the browser. It delivers the push notifications you have turned on, and receives only the encrypted notification.",
  "privacy.thirdParties.embeds":
    "Some housing listings include a virtual tour hosted on YouTube or Matterport. Opening one loads it from that company's servers, which means they see your IP address. Nothing else about you is shared with them.",
  "privacy.thirdParties.optInIntro":
    "With your <strong>explicit opt-in</strong>, we also use:",
  "privacy.thirdParties.optItem1":
    "<strong>Sentry</strong>: error monitoring. Nothing is sent unless you turn it on. It receives no advertising data and builds no profile of you.",
  "privacy.thirdParties.transfersLabel": "To be confirmed",
  "privacy.thirdParties.transfers":
    "Where each of these providers processes data, and the safeguard that covers anything processed outside the European Economic Area, has to be filled in here by a person who has checked it with each provider. We would rather leave this open than publish a location we have not verified.",
  "privacy.thirdParties.outro":
    "We never share your data with data brokers or advertising networks.",
  "privacy.changes.title": "Changes to this policy",
  "privacy.changes.p1":
    "We'll post material changes as an in-app notice before they take effect.",
  "privacy.changes.p2":
    "Minor clarifications may be published without notice. The version number and date at the top of this page always reflect the current text.",
  "privacy.contactSection.title": "Contact",
  "privacy.contactSection.body":
    "Questions about this policy or your data? Email <a>hello@queerpulse.com</a> and someone from our team will respond.",

  // ── Terms of Service ───────────────────────────────────────────────────
  "terms.meta.title": "QueerPulse Terms of Service",
  "terms.meta.description":
    "The rules for using QueerPulse, eligibility, account conduct, content ownership, event participation, and what happens if the terms are broken.",
  "terms.title": "Terms of <em>Service</em>",
  "terms.meta.effective": "Effective {date}",
  "terms.meta.lastUpdated": "Last updated {date}",
  "terms.meta.version": "Version {version}",
  "terms.plain.text":
    "Be who you are, treat each other well, and don't use QueerPulse to harm anyone. The full terms are below.",
  "terms.contactCta":
    "Questions about these terms? <strong>Reach out any time.</strong>",
  "terms.eligibility.title": "Eligibility",
  "terms.eligibility.p1":
    "QueerPulse is open to anyone 18 or older who is invited or vouched into the community.",
  "terms.eligibility.why":
    "We keep it adults-only for a reason: so much of what happens here (frank talk about sex and sexual health, dating and nightlife, and the kind of unguarded conversation that only feels safe among adults) isn't a fit for minors, and mixing the two would put everyone's safety at risk. Under-18s deserve queer community too; this just isn't the space for it yet.",
  "terms.eligibility.p2":
    "By joining, you confirm that <strong>the information on your profile is accurate</strong> to the best of your knowledge.",
  "terms.eligibility.p3":
    "We reserve the right to decline or remove membership from anyone who doesn't meet these terms.",
  "terms.account.title": "Your account",
  "terms.account.p1":
    "You're responsible for keeping your login credentials secure and for all activity under your account.",
  "terms.account.p2":
    "Let us know immediately if you suspect unauthorised access to your account.",
  "terms.account.p3":
    "You may delete your account at any time from Settings; see our Privacy Policy for what's retained afterward.",
  "terms.conduct.title": "Conduct",
  "terms.conduct.intro": "By using QueerPulse, you agree not to:",
  "terms.conduct.item1": "Harass, threaten, or intimidate other members",
  "terms.conduct.item2":
    "Share someone's private information without their consent",
  "terms.conduct.item3": "Impersonate another person or organisation",
  "terms.conduct.item4":
    "Use the platform for unsolicited commercial promotion",
  "terms.conduct.item5":
    "Attempt to circumvent our security or access controls",
  "terms.conduct.item6": "Violate the Code of Conduct in any other way",
  "terms.conduct.highlight":
    "Violations may result in a warning, suspension, or removal, per the enforcement ladder in our Code of Conduct.",
  "terms.content.title": "Content",
  "terms.content.p1":
    "You retain ownership of everything you post. By posting, you grant QueerPulse a <strong>limited licence</strong> to display it on the platform.",
  "terms.content.p2":
    "You're responsible for the content you share and confirm you have the right to share it.",
  "terms.content.p3":
    "We may remove content that violates the Code of Conduct or these terms.",
  "terms.content.magazineHeading": "Magazine and creative submissions",
  "terms.content.magazineBody":
    "Additional terms apply to magazine pitches and creative submissions. See the submission guidelines when you pitch.",
  "terms.events.title": "Events",
  "terms.events.p1":
    "Events are organised by members and QueerPulse; each carries its own attendance and cancellation terms shown on the event page.",
  "terms.events.p2":
    "Hosts can state a price on their event page, as a fixed price, pay what you can or a sliding scale, in their own words. QueerPulse does not process payments and takes no percentage of what hosts charge.",
  "terms.events.p3":
    "You're expected to follow the Code of Conduct and any venue-specific rules at every event.",
  "terms.events.p4":
    "Hosts may remove attendees who violate the Code of Conduct at their event, at their discretion.",
  "terms.termination.title": "Termination",
  "terms.termination.intro": "We may suspend or terminate your account if you:",
  "terms.termination.item1": "Violate the Code of Conduct or these terms",
  "terms.termination.item2":
    "Provide false information during signup or verification",
  "terms.termination.item3": "Engage in behaviour that endangers other members",
  "terms.termination.p1":
    "Where possible, we'll notify you of the reason and give you a chance to appeal, per our Code of Conduct's appeals process.",
  "terms.termination.p2":
    "You may also close your account voluntarily at any time.",
  "terms.liability.title": "Liability",
  "terms.liability.p1":
    "QueerPulse is provided “as is”. We work hard to keep it running smoothly but can't guarantee it will always be available or error-free.",
  "terms.liability.p2":
    "We aren't responsible for the conduct of members at events, though we take reports seriously and act on them.",
  "terms.liability.p3":
    "To the extent permitted by law, our liability is limited to the amount you've paid us in the past 12 months, if any.",
  "terms.liability.highlight":
    "Nothing in these terms limits liability for anything that can't legally be limited, including gross negligence or wilful misconduct.",
  "terms.changesTerms.title": "Changes to these terms",
  "terms.changesTerms.p1":
    "We'll post material changes as an in-app notice before they take effect.",
  "terms.changesTerms.p2":
    "Continuing to use QueerPulse after changes take effect means you accept the updated terms.",
  "terms.law.title": "Governing law",
  "terms.law.p1": "These terms are governed by Portuguese law.",
  "terms.law.p2":
    "Any disputes will be resolved in the courts of Lisbon, Portugal, unless local consumer-protection law requires otherwise.",
  "terms.contactSection.title": "Contact",
  "terms.contactSection.body":
    "Questions about these terms? Email <a>hello@queerpulse.com</a> and someone from our team will respond.",

  // ── Imprint / Legal Notice ────────────────────────────────────────────
  // QueerPulse is run by volunteers with no registered legal entity yet.
  // If that changes, add the confirmed registration details here.
  "imprint.meta.title": "Legal notice · QueerPulse",
  "imprint.meta.description":
    "Who runs QueerPulse: the volunteers behind the platform, how to reach our team, and the law we answer to.",
  "imprint.meta.lastReviewed": "Last reviewed 1 June 2026",
  "imprint.title": "Legal <em>notice</em>",
  "imprint.plain.text":
    "The plain version: QueerPulse is built and run by a group of volunteers, acting in a personal capacity. This page tells you who's behind it, how to reach us, and the law we answer to.",
  "imprint.operator.title": "Who runs QueerPulse",
  "imprint.operator.p1":
    "QueerPulse is built and run by a group of volunteers. There's no company or registered organisation behind it yet. If that changes, we'll publish the registration details here.",
  "imprint.contact.title": "How to reach us",
  "imprint.contact.p1":
    "For anything on this page, or anything at all, email <a>{email}</a> and someone from our team will answer.",
  "imprint.contact.p2":
    "We reply in English or Portuguese, usually within two working days.",
  "imprint.representation.title": "Responsible for content",
  "imprint.representation.p1":
    "The volunteers who run QueerPulse are responsible for the pages QueerPulse publishes itself: this site's own writing, the magazine and the guides. Members are responsible for what they post. If something a member posted needs attention, report it in the app or email us, and someone from our team will look at it.",
  "imprint.hosting.title": "Hosting",
  "imprint.hosting.p1":
    "The platform runs on cloud hosting and storage. Your session and data are handled as described in our Privacy Policy.",
  "imprint.jurisdiction.title": "Governing law",
  "imprint.jurisdiction.p1":
    "QueerPulse operates under Portuguese and European Union law.",
  "imprint.jurisdiction.p2":
    "Any dispute we can't settle directly will be heard in the courts of Lisbon, Portugal, unless consumer-protection law gives you another right.",
  "imprint.disputes.title": "Online dispute resolution",
  "imprint.disputes.p1":
    "The European Commission runs an online dispute-resolution platform at ec.europa.eu/consumers/odr. We'd rather sort things out by email first. See “How to reach us” above.",
  "imprint.contactCta":
    "Something here out of date? <strong>Tell us and we'll fix it.</strong>",

  // ── Press Kit — page sections ─────────────────────────────────────────
  // Coverage headlines/sources are real press pieces (someone else's words)
  // and stay English; the surrounding section chrome is translated.
  "pressKit.boiler.section.title": "Boilerplate · <em>cleared for reuse</em>",
  "pressKit.boiler.section.lead":
    "Three lengths, all approved for direct quotation without further sign-off. Click <b>copy</b> to put a clean version on your clipboard.",
  "pressKit.boiler.copyCta": "Copy",
  "pressKit.boiler.copiedCta": "Copied",
  "pressKit.boiler.short.label": "25 words · for headers, intros",
  "pressKit.boiler.med.label": "60 words · for press releases, capsule bios",
  "pressKit.boiler.long.label":
    "130 words · for longer features, “about” sections",
  "pressKit.boiler.long.wc": "124 words",
  "pressKit.boiler.long.text":
    "QueerPulse is a small, member-vouched queer community platform rooted in Lisbon, founded in 2024 by a group of professionals, organisers and artists who wanted an alternative to attention-optimised networks: no ads, no algorithm, no growth for its own sake. It is run by the people who use it: a small founding team and a growing circle of members who help shape what comes next. Every member is vouched in by someone already there, and growth stays paced to how fast people can vouch. QueerPulse isn't backed by venture capital chasing a return, and membership has no fee. Music bought on Studio is paid to the artist directly, and the platform already publishes a member magazine, with more shared infrastructure planned as the community grows.",
  "pressKit.mark.section.title": "The <em>mark</em> and how to use it",
  "pressKit.mark.section.lead":
    "Three approved variations. The wordmark always carries the coral pulse dot, except in the inverse “coral” variant, where the dot becomes plum. Don't recolour the dot to anything else.",
  "pressKit.mark.logo.light.meta":
    "<b>Primary · light</b> · for cream/white backgrounds",
  "pressKit.mark.logo.plum.meta":
    "<b>Inverse · plum</b> · for dark backgrounds",
  "pressKit.mark.logo.coral.meta":
    "<b>Coral · solidarity</b> · use sparingly · pride contexts",
  "pressKit.mark.downloadLinkLabel": "PNG",
  "pressKit.mark.modal.eyebrow": "Wordmark · PNG",
  "pressKit.mark.modal.title": "The <em>mark</em>, ready to use.",
  "pressKit.mark.modal.lead":
    "What you see below is the file itself: <b>{filename}</b>, 2048 px wide with a transparent background, set in the wordmark's real typeface.",
  "pressKit.mark.modal.buttonLabel": "Download · PNG",
  "pressKit.mark.usageNote":
    "<b>Spacing:</b> always leave one full <em>P</em>-height of clear space around the mark. <b>Minimum size:</b> 88px wide on screen, 18 mm in print. <b>Don't:</b> stretch, recolour, set on busy photos, or pair with rainbow gradients we didn't make.",
  "pressKit.colour.section.title": "Colour, <em>full system</em>",
  "pressKit.colour.section.lead":
    "The whole brand runs on four hues. We do not introduce additional accent colours, including campaign-specific ones.",
  "pressKit.colour.plum.meta": "Brand anchor · headings, dark surfaces",
  "pressKit.colour.coral.meta": "Accent · CTAs, italic emphasis, the pulse dot",
  "pressKit.colour.cream.meta": "Page background · never pure white",
  "pressKit.colour.jade.meta": "Verified · live · success",
  "pressKit.team.section.title": "Named <em>spokespeople</em>",
  "pressKit.team.section.lead":
    "Three founding members are available for press comment. Quote them on their stated topics; don't paraphrase. <em>Other members are not available without explicit consent</em>. Please don't approach members directly through the platform.",
  "pressKit.facts.section.title": "Quick <em>facts</em> · as of {date}",
  "pressKit.facts.section.lead":
    "Counted live from the platform. <em>Please link to the transparency page when citing.</em>",
  "pressKit.facts.founded": "Founded · Lisbon",
  "pressKit.facts.activeMembers": "Active members today",
  "pressKit.facts.communities": "Communities on the platform",
  "pressKit.facts.gatherings": "Events held so far",
  "pressKit.facts.safeSpaces": "Verified safe spaces in Lisbon",
  "pressKit.facts.magazineIssues": "Magazine issues to date",
  "pressKit.coverage.section.title": "Recent <em>coverage</em>",
  "pressKit.coverage.section.lead":
    "Selected English- and Portuguese-language pieces from 2024–2026. <em>Hit-counts welcome but not necessary</em>. Link to Press instead.",
  "pressKit.downloads.section.title": "<em>Downloads</em>",
  "pressKit.downloads.section.lead":
    "Direct file links, served straight from the site. The complete kit bundles every file below with a README and the licence.",
  "pressKit.downloads.completeKit.title": "Complete press kit",
  "pressKit.downloads.completeKit.desc":
    "Mark, wordmark, app icon, colour and type reference, README",
  "pressKit.downloads.markSvg.title": "Mark · SVG",
  "pressKit.downloads.markSvg.desc": "Vector, full colour, recolour-safe",
  "pressKit.downloads.markMonochrome.title": "Monochrome mark · SVG",
  "pressKit.downloads.markMonochrome.desc":
    "Vector silhouette, for one-colour printing",
  "pressKit.downloads.wordmarkPng.title": "Wordmark · PNG",
  "pressKit.downloads.wordmarkPng.desc":
    "2048 px wide, transparent, for docs and slides",
  "pressKit.downloads.appIcon.title": "App icon · PNG",
  "pressKit.downloads.appIcon.desc": "512 px, as it ships on devices",
  "pressKit.downloads.brandReference.title": "Colour and type reference",
  "pressKit.downloads.brandReference.desc":
    "Printable PDF, every value read from the design tokens",
  "pressKit.downloads.modal.eyebrow": "Download · {format}",
  "pressKit.downloads.modal.lead":
    "{desc}. The download is the real <b>{filename}</b>, served straight from the site.",
  "pressKit.downloads.modal.buttonLabel": "Download · {format}",

  // ── List Your Business — wizard ───────────────────────────────────────
  // Option-list labels resolve through `t()` at render only; the stored
  // draft keeps its canonical English id, so switching language never
  // rewrites already-entered data.
  "listBusiness.hero.backCta": "Back to the directory",
  "listBusiness.hero.eyebrow": "The directory · add a listing",
  "listBusiness.hero.title":
    "Add a business to <em>the people's directory.</em>",
  "listBusiness.hero.lead":
    "Queer-owned or queer-friendly, big or tiny, with a door on the street or a shop online: if it's good to our people, it belongs here. Tell us about it and the community team will take it from there. <b>Our team reads every listing before it goes live.</b>",
  "listBusiness.wizard.stepAria": "Step {number}: {label}",
  "listBusiness.wizard.stepAriaDone": "Step {number}: {label} (done)",
  "listBusiness.wizard.stepAriaCurrent": "Step {number}: {label} (current)",
  "listBusiness.wizard.stepJumpAria": "Go back to step {number}: {label}",
  "listBusiness.wizard.stepGoToAria": "Go to step {number}: {label}",
  "listBusiness.wizard.stepOf": "Step {number} of {total}: {label}",
  "listBusiness.wizard.draftSaved": "Draft saved",
  "listBusiness.paneActions.back": "Back",
  "listBusiness.paneActions.cancel": "Cancel",
  "listBusiness.paneActions.neededLabel": "A few things left",
  "listBusiness.paneActions.jumpToAria": "Jump to {label}",
  "listBusiness.paneActions.blockedTitle":
    "Fill the required fields to continue",
  "listBusiness.next.basics": "Next: the basics",
  "listBusiness.next.story": "Next: the story",
  "listBusiness.next.practical": "Next: practical",
  "listBusiness.next.photos": "Next: photos & you",
  "listBusiness.next.review": "Review your listing",
  "listBusiness.next.send": "Send it to the team",
  "listBusiness.next.continue": "Continue",
  "listBusiness.sending": "Sending your listing to the team…",
  "listBusiness.toast.submitted": "Your listing is with the community team",
  "listBusiness.toast.submitError":
    "We couldn't send your listing just now. Your details are saved. Try again.",
  "listBusiness.toast.submitErrorTitle":
    "We couldn't send your listing, and your details are saved",
  "listBusiness.toast.withdrawn": "Listing withdrawn",
  // Server-side validation (item #4)
  "listBusiness.serverError.title": "The community team's system flagged this",
  "listBusiness.serverError.dismiss": "Dismiss this message",
  // Save & finish later + cross-device drafts (item #11)
  "listBusiness.saveLater.cta": "Save & finish later",
  "listBusiness.saveLater.saving": "Saving…",
  "listBusiness.saveLater.toast":
    "Saved. Pick this back up any time. It's waiting in your drafts.",
  "listBusiness.saveLater.error":
    "We couldn't save your draft just now. Check your connection and try again.",
  "listBusiness.saveLater.errorTitle": "We couldn't save your draft",
  "listBusiness.saveLater.cause.storage":
    "Your browser wouldn't let us keep the draft. Check that it allows this site to store data, then try again.",
  "listBusiness.saveLater.cause.superseded":
    "This draft was already sent or discarded while we were saving, so there was nothing left to keep.",
  "listBusiness.saveLater.cause.limitReached":
    "You have {maxDrafts} drafts saved. Delete one to start another.",
  "listBusiness.saveLater.cause.tooLarge":
    "This draft is too large to save. Shorten a long list and try again.",
  "listBusiness.drafts.title": "Pick up where you left off",
  "listBusiness.drafts.teamNote":
    "Our team can see your draft's business details and how far you've got. Your answers about yourself stay private. If you get stuck, we may offer a hand, or finish the listing for you to accept.",
  "listBusiness.drafts.untitled": "Untitled listing",
  "listBusiness.drafts.resuming": "Opening…",
  "listBusiness.drafts.delete": "Delete draft",
  "listBusiness.drafts.continue": "Continue",
  "listBusiness.drafts.saved": "Saved {when}",
  "listBusiness.drafts.savedJustNow": "just now",
  "listBusiness.drafts.savedUnknown": "a while ago",
  "listBusiness.drafts.startAnother": "List another business",
  "listBusiness.drafts.deleteAndStartOver": "Delete and start over",
  "listBusiness.drafts.deleted": "Draft deleted",
  "listBusiness.drafts.deleteConfirm.title": "Delete {name}?",
  "listBusiness.drafts.deleteConfirm.body":
    "The draft and everything you filled in will be gone. This can't be undone.",
  "listBusiness.drafts.deleteConfirm.cancel": "Keep it",
  "listBusiness.drafts.gone": "This draft was already sent or deleted.",
  "listBusiness.drafts.openError": "We couldn't open this draft.",
  "listBusiness.drafts.deleteError": "We couldn't delete this draft.",
  "listBusiness.drafts.startOverConfirm.title": "Delete {name} and start over?",
  "listBusiness.drafts.startOverConfirm.body":
    "The draft and everything you filled in will be gone, and a fresh listing opens. This can't be undone.",
  "listBusiness.drafts.loadError":
    "We couldn't load your saved drafts just now.",
  "listBusiness.resume.invalidTitle": "This draft link is no longer valid",
  "listBusiness.resume.invalidBody":
    "The link may have expired, or the draft was already submitted or deleted. You can still start a fresh listing.",
  "listBusiness.resume.startFresh": "Start a fresh listing",
  // Step 0 — path
  "listBusiness.step0.title": "How do you",
  "listBusiness.step0.em": "know it?",
  "listBusiness.step0.sub":
    "Both paths are welcome, and both go through the same community review. It just changes a couple of questions later.",
  "listBusiness.step0.pathAria": "Your relationship to this business",
  "listBusiness.step0.claim.title": "I run it",
  "listBusiness.step0.claim.desc":
    "You own it, lead it, or work here. We'll ask you to verify ownership so the directory stays trustworthy.",
  "listBusiness.step0.suggest.title": "I'm suggesting somewhere I love",
  "listBusiness.step0.suggest.desc":
    "Somewhere that's been good to you, in person or online. The team reviews it, and QueerPulse looks after the listing until the business claims it. You won't be shown on it.",
  "listBusiness.step0.signedInAs":
    "You're signed in as <b>{name}</b>. We'll attach this submission to your member profile so the team knows who to thank (and ask, if needed).",
  "listBusiness.step0.signedInAsSuggest":
    "You're signed in as <b>{name}</b>. If the team has a question about your suggestion, you'll get it as a notification.",
  "listBusiness.step0.whereFound.label": "Where do people find it?",
  "listBusiness.step0.whereFound.helper":
    "This decides the categories and the practical questions that come next.",
  "listBusiness.step0.whereFound.aria": "Where people find it",
  "listBusiness.step0.whereFound.place.title": "A place people visit",
  "listBusiness.step0.whereFound.place.desc":
    "It has premises to walk into: a shop, a studio, a bar, a clinic.",
  "listBusiness.step0.whereFound.online.title": "Online only",
  "listBusiness.step0.whereFound.online.desc":
    "People buy, book or follow it through a website, a shop page or socials.",
  "listBusiness.step0.whereFound.mobile.title": "Out and about",
  "listBusiness.step0.whereFound.mobile.desc":
    "Tours, mobile hairdressers, photographers, movers: you meet people somewhere or go to them.",
  // Step 1 — basics
  "listBusiness.step1.title": "Start with",
  "listBusiness.step1.em": "the basics.",
  "listBusiness.step1.sub":
    "Just enough to put your place on the map. You can make it sing in the next step.",
  "listBusiness.step1.subOnline":
    "Just enough for people to find you. You can make it sing in the next step.",
  "listBusiness.step1.nameLabel": "What's it called?",
  "listBusiness.step1.nameHelper": "The name as people would search for it.",
  "listBusiness.step1.namePlaceholder": "e.g. the name your regulars use",
  "listBusiness.step1.dupHead":
    "A business by this name may already be in the directory:",
  "listBusiness.step1.catsLabel": "What kind of place is it? Pick up to 2",
  "listBusiness.step1.catsAria": "Category",
  "listBusiness.step1.hoodLabel": "Which neighbourhood?",
  "listBusiness.step1.hoodPlaceholder": "Pick a Lisbon neighbourhood…",
  "listBusiness.step1.catsLabelOnline":
    "What do you sell or offer? Pick up to 2",
  "listBusiness.step1.catsLabelMobile": "What do you do? Pick up to 2",
  "listBusiness.step1.cityLabel": "Based in",
  "listBusiness.step1.cityHelper":
    "Optional. The city you work from. Your card shows it after Online.",
  "listBusiness.step1.cityPlaceholder": "e.g. Porto",
  "listBusiness.step1.onlineToggle.sub":
    "No street address or opening hours. People buy or book through your links.",
  "listBusiness.step1.kindChoice.helper":
    "Switching keeps what you typed for the other answers, so you can switch back.",
  "listBusiness.step1.whereYouWork.label": "Where you work",
  "listBusiness.step1.whereYouWork.helper":
    "All of Lisbon, or only the parishes you cover.",
  "listBusiness.step1.whereYouWork.aria": "How much of Lisbon you cover",
  "listBusiness.step1.whereYouWork.allOfCity": "All of Lisbon",
  "listBusiness.step1.whereYouWork.someParishes": "Some parishes",
  "listBusiness.step1.whereYouWork.parishesLabel": "Parishes you cover",
  "listBusiness.step1.whereYouWork.parishesPlaceholder": "Type a parish",
  "listBusiness.step1.whereYouWork.parishRemove": "Remove {tag}",
  "listBusiness.step1.whereYouWork.parishNoMatch": "No parish called {query}",
  "listBusiness.step1.alsoTravelsTo.label": "Also travels to",
  "listBusiness.step1.alsoTravelsTo.helper":
    "Optional. Nearby towns you go to as well.",
  "listBusiness.step1.alsoTravelsTo.aria": "Nearby towns you go to",
  "listBusiness.step1.adultTerms.title": "I accept the 18+ rules",
  "listBusiness.step1.adultTerms.sub":
    "QueerPulse lists products and content. Sexual services are not allowed, and photos on your page must be safe to view in public.",
  "listBusiness.step1.adultTerms.note":
    "Only signed-in members who turn on 18+ shops see this listing. Visitors who are signed out never do.",
  "listBusiness.step1.badgeLabel": "Who runs it?",
  "listBusiness.step1.badgeHelper":
    "Queer-owned, or a business that genuinely welcomes us? Both belong here. This is a welcome, open to everyone.",
  "listBusiness.step1.badgeAria": "Ownership",
  "listBusiness.step1.owned.tag": "Queer-owned",
  "listBusiness.step1.owned.title": "Owned or led by our community",
  "listBusiness.step1.owned.desc":
    "You, your co-owners, or leadership are LGBTQ+.",
  "listBusiness.step1.friendly.tag": "LGBTQ+ friendly",
  "listBusiness.step1.friendly.title": "Somewhere that welcomes us",
  "listBusiness.step1.friendly.desc":
    "Not queer-owned, but actively safe and affirming.",
  "listBusiness.step1.evidenceLabel": "A light touch: how is it queer-owned?",
  "listBusiness.step1.evidenceHelp":
    "No documents. Just a sentence the reviewer can sanity-check. This is what keeps the badge meaningful.",
  "listBusiness.step1.evidencePlaceholder":
    "e.g. Co-owned by me (Sandra, she/her) and Rui (he/him) since 2019",
  "listBusiness.step1.priceLabel": "Roughly the price?",
  "listBusiness.step1.priceAria": "Price band",
  "listBusiness.step1.blurbLabel": "Short description",
  "listBusiness.step1.blurbHelper":
    "This is the blurb on your directory card. One sentence, plain and warm.",
  "listBusiness.step1.blurbPlaceholder":
    "A queer-run pastelaria by day, community space by night.",
  "listBusiness.step1.blurbPlaceholderMobile":
    "Slow walking tours of queer Lisbon, in Portuguese and English.",
  // Categories
  // Price bands
  "listBusiness.price.free": "Free",
  "listBusiness.price.affordable": "Affordable",
  "listBusiness.price.midRange": "Mid-range",
  "listBusiness.price.higherEnd": "Higher-end",
  // Step 2 — story
  "listBusiness.step2.title": "Now,",
  "listBusiness.step2.em": "the story.",
  "listBusiness.step2.sub":
    "This is what fills out your detail page. Write like you'd describe it to a friend who's new in town.",
  "listBusiness.step2.taglineLabel": "Tagline",
  "listBusiness.step2.taglineHelper":
    "A single line shown big at the top of your page. <em>Make it the heart of what you do.</em>",
  "listBusiness.step2.taglinePlaceholder":
    "Nobody gets misgendered. The back room is always yours.",
  "listBusiness.step2.taglinePlaceholderMobile":
    "Nobody gets misgendered. Come as you are and walk at your pace.",
  "listBusiness.step2.descriptionLabel": "Description",
  "listBusiness.step2.descriptionHelper":
    "What a stranger should know before walking in or ordering. Use the toolbar for bold, lists and links.",
  "listBusiness.step2.descriptionHelperMobile":
    "What a stranger should know before booking or joining in. Use the toolbar for bold, lists and links.",
  "listBusiness.step2.descriptionPlaceholder":
    "e.g. A neighbourhood café with galão, pastéis and two daily specials.",
  "listBusiness.step2.descriptionPlaceholderMobile":
    "e.g. Two-hour walks through Mouraria and Alfama, with stories from the people who lived them.",
  "listBusiness.step2.descriptionHint":
    "Leave a blank line to start a new paragraph.",
  "listBusiness.step2.langsLabel": "Languages spoken (optional)",
  "listBusiness.step2.attributes.label": "What's true about this place",
  "listBusiness.step2.attributes.labelMobile": "What's true about what you do",
  "listBusiness.step2.attributes.labelOnline":
    "What's true about what you offer",
  "listBusiness.step2.attributes.helper":
    "Tick everything that's true. Most of these are directory filters, so each one helps the right people find you.",
  "listBusiness.step2.attributes.searchPlaceholder": "Search details",
  "listBusiness.step2.attributes.availableLabel":
    "Choose from what fits your categories",
  "listBusiness.step2.attributes.chosenCount_one": "{count} ticked",
  "listBusiness.step2.attributes.chosenCount_other": "{count} ticked",
  "listBusiness.step2.attributes.noMatch": "Nothing matches “{query}”",
  "listBusiness.step2.attributes.outsideOfferLabel":
    "No longer fits your categories",
  "listBusiness.step2.attributes.outsideOfferNote":
    "These stay on your listing until you remove them.",
  "listBusiness.step2.attributes.outsideOfferNoteNew":
    "These won't be saved. Remove them, or pick that category again on the Basics step.",
  "listBusiness.step2.attributes.removeAria": "Remove {attribute}",
  "listBusiness.step2.highlights.label": "Pick up to 3 for your card",
  "listBusiness.step2.highlights.helper":
    "These show on your directory card, after your price band.",
  "listBusiness.step2.highlights.counter": "{count} of 3",
  "listBusiness.step2.highlights.empty":
    "Tick a few details above, then pick your three here.",
  "listBusiness.step2.highlights.aria": "Highlights for your card",
  "listBusiness.step2.practices.label": "Inclusion practices (optional)",
  "listBusiness.step2.practices.helper":
    "Practices above our affirming baseline that someone can check for themselves when they visit.",
  "listBusiness.step2.practices.aria": "Inclusion practices",
  "listBusiness.step2.practices.policyUrlLabel":
    "Link to your safer-space policy",
  "listBusiness.step2.practices.policyUrlPlaceholder":
    "yoursite.pt/safer-space",
  "listBusiness.step2.practices.policyUrlError":
    "Check the link: it should look like yoursite.pt/policy.",
  "listBusiness.step2.langs.commonAria": "Common languages",
  "listBusiness.step2.langs.moreLabel": "More languages",
  "listBusiness.step2.langs.morePlaceholder": "Search languages",
  "listBusiness.step2.langs.moreNoMatch": "No language matches “{query}”",
  "listBusiness.step2.langs.otherLabel": "Anything else?",
  "listBusiness.step2.langs.otherHelper":
    "Another language or a dialect, as you'd write it.",
  "listBusiness.step2.langs.otherPlaceholder": "e.g. Galego",
  // ── Listing attributes (contract 2026-10-08): one label per slug, keyed by
  //    the slug in camelCase, then one heading per group.
  "listingAttribute.terrace": "Terrace or outdoor seating",
  "listingAttribute.wifi": "Wi-Fi",
  "listingAttribute.laptopFriendly": "Laptop-friendly",
  "listingAttribute.kidFriendly": "Kid-friendly",
  "listingAttribute.dogFriendly": "Dog-friendly",
  "listingAttribute.soloFriendly": "Solo-friendly",
  "listingAttribute.spaceForHire": "Space for hire",
  "listingAttribute.takeaway": "Takeaway",
  "listingAttribute.delivery": "Delivery",
  "listingAttribute.hostsEvents": "Hosts events",
  "listingAttribute.workshops": "Workshops",
  "listingAttribute.classes": "Classes",
  "listingAttribute.veganOptions": "Vegan options",
  "listingAttribute.vegetarianOptions": "Vegetarian options",
  "listingAttribute.glutenFreeOptions": "Gluten-free options",
  "listingAttribute.halal": "Halal",
  "listingAttribute.alcoholFreeDrinks": "Good alcohol-free drinks",
  "listingAttribute.brunch": "Brunch",
  "listingAttribute.kitchenOpenLate": "Kitchen open late",
  "listingAttribute.liveMusic": "Live music",
  "listingAttribute.djNights": "DJ nights",
  "listingAttribute.dragShows": "Drag shows",
  "listingAttribute.karaoke": "Karaoke",
  "listingAttribute.dancefloor": "Dancefloor",
  "listingAttribute.quietCorner": "Quiet corner to talk",
  "listingAttribute.smokingArea": "Smoking area",
  "listingAttribute.coatCheck": "Coat check",
  "listingAttribute.adultsOnly": "18+ only",
  "listingAttribute.exhibitions": "Exhibitions",
  "listingAttribute.readingsAndTalks": "Readings and talks",
  "listingAttribute.screenings": "Screenings",
  "listingAttribute.englishSubtitles": "Screenings with English subtitles",
  "listingAttribute.lgbtqSection": "LGBTQ+ section",
  "listingAttribute.bookClub": "Book club",
  "listingAttribute.secondHand": "Second-hand",
  "listingAttribute.supportGroups": "Support groups",
  "listingAttribute.kitchenAccess": "Kitchen access",
  "listingAttribute.projectorAndSound": "Projector and sound",
  "listingAttribute.quietRoom": "Quiet room",
  "listingAttribute.openToNonMembers": "Open to non-members",
  "listingAttribute.pricedByService": "Priced by service and hair length",
  "listingAttribute.curlyTexturedHair": "Curly and textured hair",
  "listingAttribute.colourSpecialist": "Colour specialist",
  "listingAttribute.shavesAndBeards": "Shaves and beard work",
  "listingAttribute.facialHairRemoval": "Facial hair removal",
  "listingAttribute.makeup": "Makeup",
  "listingAttribute.privateRoom": "Private room available",
  "listingAttribute.dropInClasses": "Drop-in classes",
  "listingAttribute.dayPasses": "Day passes",
  "listingAttribute.classPacks": "Class packs",
  "listingAttribute.memberships": "Memberships",
  "listingAttribute.beginnerSessions": "Learn-the-basics sessions",
  "listingAttribute.transNonbinarySessions": "Trans and non-binary sessions",
  "listingAttribute.privateChanging": "Private changing cubicles",
  "listingAttribute.personalTraining": "Personal training",
  "listingAttribute.takesInsurance": "Takes health insurance",
  "listingAttribute.onlineConsultations": "Online consultations too",
  "listingAttribute.homeVisits": "Home visits",
  "listingAttribute.sameWeekAppointments": "Same-week appointments",
  "listingAttribute.sexualHealthPrep": "Sexual health and PrEP",
  "listingAttribute.transCareExperience": "Experience with trans care",
  "listingAttribute.madeToOrder": "Made to order",
  "listingAttribute.customCommissions": "Custom commissions",
  "listingAttribute.localMakers": "Local makers",
  "listingAttribute.repairs": "Repairs",
  "listingAttribute.giftWrapping": "Gift wrapping",
  "listingAttribute.refurbished": "Refurbished devices",
  "listingAttribute.dataRecovery": "Data recovery",
  "listingAttribute.beginnerHelp": "Patient help while you learn",
  "listingAttribute.tradeIns": "Trade-ins",
  "listingAttribute.queerHistory": "Queer history",
  "listingAttribute.walkingTours": "Walking",
  "listingAttribute.privateTours": "Private tours",
  "listingAttribute.smallGroups": "Small groups",
  "listingAttribute.stepFreeRoute": "Step-free route",
  "listingAttribute.freeQuotes": "Free quotes",
  "listingAttribute.sameDay": "Same-day or emergency",
  "listingAttribute.weekendVisits": "Weekend visits",
  "listingAttribute.insured": "Insured",
  "listingAttribute.smallJobs": "Small jobs welcome",
  "listingAttribute.byAppointment": "By appointment",
  "listingAttribute.beginnerFriendly": "Open to learners",
  "listingAttribute.goodForGifts": "Good for gifts",
  "listingAttribute.giftCards": "Gift cards",
  "listingAttribute.freeFirstCall": "Free first call",
  "listingAttribute.slidingScale": "Sliding scale",
  "listingAttribute.payWhatYouCan": "Pay what you can",
  "listingAttribute.studentDiscount": "Student discount",
  "listingAttribute.group.around": "Around the place",
  "listingAttribute.group.food": "Food and drink",
  "listingAttribute.group.nightlife": "Nights out",
  "listingAttribute.group.culture": "Culture",
  "listingAttribute.group.space": "The space",
  "listingAttribute.group.grooming": "Hair and grooming",
  "listingAttribute.group.fitness": "Training",
  "listingAttribute.group.health": "Care",
  "listingAttribute.group.design": "Made here",
  "listingAttribute.group.tech": "Tech help",
  "listingAttribute.group.tours": "Tours",
  "listingAttribute.group.homeServices": "At your home",
  "listingAttribute.group.onlineOffering": "What we offer",
  "listingAttribute.group.onlineFood": "Food and drink",
  "listingAttribute.group.onlineOrdering": "Ordering",
  "listingAttribute.group.onlineSessions": "Sessions",
  "listingAttribute.group.pricing": "Pricing",
  "listingAttribute.group.other": "More details",
  // ── Getting in, paying, inclusion practices and languages.
  "listingFacts.entry.walkIn": "Walk in anytime",
  "listingFacts.entry.walkInMobile": "Just turn up",
  "listingFacts.entry.bookingRecommended": "Booking recommended",
  "listingFacts.entry.appointmentOnly": "By appointment only",
  "listingFacts.entry.membersOnly": "Members only",
  "listingFacts.cover.free": "Free entry",
  "listingFacts.cover.freeBefore": "Free before {time}",
  "listingFacts.cover.freeBeforeChoice": "Free before a set time",
  "listingFacts.cover.cover": "Cover charge",
  "listingFacts.cover.ticketed": "Ticketed",
  "listingFacts.payment.card": "Card",
  "listingFacts.payment.mbway": "MB WAY",
  "listingFacts.payment.multibanco": "Multibanco",
  "listingFacts.payment.cash": "Cash",
  "listingFacts.payment.cashOnly": "Cash only",
  "listingFacts.practice.chosenName": "Uses your chosen name",
  "listingFacts.practice.chosenNameHelp":
    "Your team asks for and uses the name people give, whatever their ID says.",
  "listingFacts.practice.saferSpacePolicy": "Published safer-space policy",
  "listingFacts.practice.saferSpacePolicyHelp":
    "A written policy anyone can read before they come. Add its link below.",
  "listingFacts.practice.namedContact": "Someone to talk to on site",
  "listingFacts.practice.namedContactHelp":
    "A named person on every shift who handles anything that goes wrong.",
  "listingFacts.practice.harmReduction": "Harm reduction available",
  "listingFacts.practice.harmReductionHelp":
    "Water, condoms, test strips or naloxone on hand, and a team that knows where they are.",
  "listingFacts.language.pt": "Português",
  "listingFacts.language.ptBR": "Português (Brasil)",
  "listingFacts.language.en": "English",
  "listingFacts.language.es": "Español",
  "listingFacts.language.fr": "Français",
  "listingFacts.language.it": "Italiano",
  "listingFacts.language.de": "Deutsch",
  "listingFacts.language.uk": "Українська",
  "listingFacts.language.ru": "Русский",
  "listingFacts.language.zh": "中文",
  "listingFacts.language.hi": "हिन्दी",
  "listingFacts.language.ne": "नेपाली",
  "listingFacts.language.bn": "বাংলা",
  "listingFacts.language.ar": "العربية",
  "listingFacts.language.kea": "Kriolu (Cabo Verde)",
  "listingFacts.language.lgp": "LGP (língua gestual)",
  "listingFacts.language.ils": "International Sign",
  "listingFacts.nif.yes": "Yes",
  "listingFacts.nif.no": "No",
  // Step 3 — practical
  "listBusiness.step3.title": "The",
  "listBusiness.step3.em": "practical",
  "listBusiness.step3.sub":
    "How people find you, when you're open, and where to reach you. Share only what you want public.",
  "listBusiness.step3.onlineOnly.title": "This business is online only",
  "listBusiness.step3.onlineOnly.note":
    "No street address needed. Add your website or socials below so people know how to reach you.",
  "listBusiness.step3.addressLabel": "Address",
  "listBusiness.step3.addressHelper":
    "Street and number is enough. We'll place the pin from there.",
  "listBusiness.step3.addressPlaceholder":
    "R. Antero de Quental 26, 1170-024 Lisboa",
  "listBusiness.step3.locateAddress": "Locate this address",
  "listBusiness.step3.locateError":
    "We couldn't find that address. Try adding the city or postcode, or drop a pin on your neighbourhood below.",
  "listBusiness.step3.locateDemoHint":
    "Demo mode can't look up an address online. We've dropped a pin near your neighbourhood. Drag it to the exact spot.",
  "listBusiness.step3.dropNeighbourhoodPin": "Drop a pin on {hood}",
  "listBusiness.step3.mapLinkLabel": "Google Maps link",
  "listBusiness.step3.mapLinkHelper":
    "Open your place in Google Maps, tap Share, and paste the link. We'll drop the pin for you.",
  "listBusiness.step3.mapLinkPlaceholder": "https://maps.app.goo.gl/…",
  "listBusiness.step3.findOnMap": "Find on map",
  "listBusiness.step3.resolving": "Finding…",
  "listBusiness.step3.resolveError":
    "We couldn't read that link. Paste a Google Maps place link and try again.",
  "listBusiness.step3.unsupportedLinkDemo":
    "In demo mode, paste the full google.com/maps/… link. Short links need the live site.",
  "listBusiness.step3.pinPlaced": "Pin placed near {place}",
  "listBusiness.step3.usePlaceName": "Use “{place}” as the address",
  "listBusiness.step3.mapAria": "Map: drag the pin to set the exact spot.",
  "listBusiness.step3.hoursHeading": "Opening hours *",
  "listBusiness.step3.hoursHint":
    "Turn a day on to set its hours. Add a second window for a lunch break.",
  "listBusiness.step3.copyMonday": "Copy Monday to all days",
  "listBusiness.step3.markAllClosed": "Mark all closed",
  "listBusiness.step3.open": "Open",
  "listBusiness.step3.closed": "Closed",
  "listBusiness.step3.opensAria": "{day} opens",
  "listBusiness.step3.closesAria": "{day} closes",
  "listBusiness.step3.dayOpenAria": "Open on {day}",
  "listBusiness.step3.addHoursAria": "Add a second window on {day}",
  "listBusiness.step3.addHoursTip": "Add a break",
  "listBusiness.step3.removeHoursAria": "Remove second window on {day}",
  "listBusiness.step3.removeFirstHoursAria": "Remove first window on {day}",
  "listBusiness.step3.removeSecondWindow": "Remove second window",
  "listBusiness.step3.nextDay": "next day",
  "listBusiness.step3.hoursWarning":
    "Check these times: a window is blank, zero-length, or overlaps.",
  "listBusiness.step3.hoursNoteLabel": "A short hours note (optional)",
  "listBusiness.step3.hoursNotePlaceholder":
    "Closed Mondays. The back room books separately.",
  "listBusiness.step3.hoursNotePlaceholderMobile":
    "Off on Mondays. Private groups book separately.",
  "listBusiness.step3.onlineHeading": "Find you online",
  "listBusiness.step3.onlineHeadingOnline": "Other ways to reach you",
  "listBusiness.step3.onlineHint":
    "You choose what's public. Leave anything blank you'd rather keep off the listing.",
  "listBusiness.step3.gettingInHeading": "Getting in and paying",
  "listBusiness.step3.notSaying": "Not saying",
  "listBusiness.step3.entry.label": "How do people get in?",
  "listBusiness.step3.entry.helper": "Pick the one that fits most days.",
  "listBusiness.step3.entry.appointmentLinked":
    "This also marks your opening hours as By appointment only.",
  "listBusiness.step3.cover.label": "Entry",
  "listBusiness.step3.cover.helper":
    "What it costs to come in on a usual night.",
  "listBusiness.step3.cover.timeLabel": "Free until",
  "listBusiness.step3.cover.timeError": "Add the time free entry ends.",
  "listBusiness.step3.pay.label": "Ways to pay in person",
  "listBusiness.step3.pay.helper": "Tick every way people can pay you.",
  "listBusiness.step3.nif.label": "Invoices with your NIF",
  "listBusiness.step3.nif.helper":
    "Can people get an invoice with their tax number on it?",
  "listBusiness.step3.titleOnline": "How people",
  "listBusiness.step3.emOnline": "buy from you",
  "listBusiness.step3.subBuy":
    "Where people buy or book, how it reaches them, and how to reach you. Share only what you want public.",
  "listBusiness.online.mainLink.label": "Main link",
  "listBusiness.online.mainLink.helper":
    "Where people buy, book or read your work. The Visit button on your card opens it.",
  "listBusiness.online.mainLink.helperPlace":
    "Where people buy or book online. Your page shows it under Ordering & delivery.",
  "listBusiness.online.mainLink.placeholder": "yourshop.pt",
  "listBusiness.online.mainLink.kindLabel": "What the link opens",
  "listBusiness.online.mainLink.kind.shop": "Shop",
  "listBusiness.online.mainLink.kind.booking": "Booking",
  "listBusiness.online.mainLink.kind.website": "Website",
  "listBusiness.online.mainLink.kind.newsletter": "Newsletter",
  "listBusiness.online.moreLinks.label": "More links",
  "listBusiness.online.moreLinks.helper":
    "Up to 4. Pick the platform, so your page shows its name.",
  "listBusiness.online.moreLinks.platformLabel": "Platform",
  "listBusiness.online.moreLinks.platformPlaceholder": "Pick a platform",
  "listBusiness.online.moreLinks.urlLabel": "Link",
  "listBusiness.online.moreLinks.urlLabelRow": "Link {position}",
  "listBusiness.online.moreLinks.platformLabelRow":
    "Platform for link {position}",
  "listBusiness.online.moreLinks.rowPlatformMissing":
    "Pick a platform for this link.",
  "listBusiness.online.moreLinks.rowUrlMissing":
    "Add the link's address, or remove this row.",
  "listBusiness.online.moreLinks.urlPlaceholder": "etsy.com/shop/yourname",
  "listBusiness.online.moreLinks.addCta": "Add a link",
  "listBusiness.online.moreLinks.remove": "Remove link {position}",
  "listBusiness.online.moreLinks.ceilingHint":
    "That is the limit of {count} links.",
  "listBusiness.online.platform.etsy": "Etsy",
  "listBusiness.online.platform.vinted": "Vinted",
  "listBusiness.online.platform.bandcamp": "Bandcamp",
  "listBusiness.online.platform.kofi": "Ko-fi",
  "listBusiness.online.platform.patreon": "Patreon",
  "listBusiness.online.platform.substack": "Substack",
  "listBusiness.online.platform.tiktok": "TikTok",
  "listBusiness.online.platform.linktree": "Linktree",
  "listBusiness.online.platform.other": "Other site",
  "listBusiness.online.fulfilment.label": "How people get it",
  "listBusiness.online.fulfilment.helperClaim":
    "Pick every way that applies. A session format below counts too.",
  "listBusiness.online.fulfilment.helperClaimNoSessions":
    "Pick every way that applies. At least one is needed.",
  "listBusiness.online.fulfilment.helperSuggest":
    "Optional. Pick what you know.",
  "listBusiness.online.fulfilment.helperPlace":
    "Pick every way people can order from you online.",
  "listBusiness.online.fulfilment.shipsPortugal": "Ships to Portugal",
  "listBusiness.online.fulfilment.shipsEu": "Ships across the EU",
  "listBusiness.online.fulfilment.shipsWorldwide": "Ships worldwide",
  "listBusiness.online.fulfilment.digital": "Digital download",
  "listBusiness.online.fulfilment.pickupLisbon": "Pick-up in Lisbon",
  "listBusiness.online.pickupNote.label": "Where and when to pick up",
  "listBusiness.online.pickupNote.placeholder":
    "At Livraria Rosa, Intendente, on Saturdays",
  "listBusiness.online.shipsFrom.label": "Ships from",
  "listBusiness.online.shipsFrom.portugal": "Portugal",
  "listBusiness.online.shipsFrom.eu": "Another EU country",
  "listBusiness.online.shipsFrom.outsideEu": "Outside the EU",
  "listBusiness.online.vat.title": "Prices include VAT and import fees (IOSS)",
  "listBusiness.online.vat.sub":
    "Leave this off when buyers in Portugal pay VAT and fees on delivery. Your page explains what that means for them.",
  "listBusiness.online.payments.label": "Ways to pay",
  "listBusiness.online.payment.mbway": "MB WAY",
  "listBusiness.online.payment.multibanco": "Multibanco",
  "listBusiness.online.payment.card": "Card",
  "listBusiness.online.payment.paypal": "PayPal",
  "listBusiness.online.payment.bankTransfer": "Bank transfer",
  "listBusiness.online.sessions.label": "Session formats",
  "listBusiness.online.sessions.helper": "How your sessions or classes run.",
  "listBusiness.online.session.video": "Video",
  "listBusiness.online.session.phone": "Phone",
  "listBusiness.online.session.chat": "Chat",
  "listBusiness.online.session.inPerson": "In person in Lisbon",
  "listBusiness.online.registration.label": "Professional registration",
  "listBusiness.online.registration.helper":
    "Optional. Your page shows it as you state it. QueerPulse doesn't check registrations.",
  "listBusiness.online.registration.bodyLabel": "Registered with",
  "listBusiness.online.registration.body.none": "No registration",
  "listBusiness.online.registration.body.opp": "OPP (Ordem dos Psicólogos)",
  "listBusiness.online.registration.body.ordemMedicos": "Ordem dos Médicos",
  "listBusiness.online.registration.body.other": "Another professional body",
  "listBusiness.online.registration.numberLabel": "Registration number",
  "listBusiness.online.replyNote.label": "When you reply and dispatch",
  "listBusiness.online.replyNote.placeholder":
    "Orders packed Tuesdays and Fridays. Messages answered within a day.",
  "listBusiness.online.alsoSells.title": "We also sell online",
  "listBusiness.online.alsoSells.sub":
    "Add your shop link and how people order. Your card gets an Also online pill.",
  "listBusiness.online.alsoSells.heading": "Selling online",
  "listBusiness.step3.meetingPoint.title": "People meet us at a set spot",
  "listBusiness.step3.meetingPoint.sub":
    "Leave this off if you go to people. Your page then shows no map and no address.",
  "listBusiness.step3.meetingPoint.note":
    "Shown to everyone. Pick a public spot, like a square or a café door.",
  "listBusiness.step3.byAppointment.title": "By appointment only",
  "listBusiness.step3.byAppointment.sub":
    "No fixed hours. People get in touch to book.",
  "listBusiness.step3.byAppointment.linked":
    "This also sets how people get in to By appointment only.",
  "listBusiness.social.instagram.placeholder": "Instagram · @handle",
  "listBusiness.social.website.placeholder": "Website · yourplace.pt",
  "listBusiness.social.website.err": "That doesn't look like a web address.",
  "listBusiness.social.email.placeholder": "Email · hello@yourplace.pt",
  "listBusiness.social.email.err": "That doesn't look like an email.",
  "listBusiness.social.phone.placeholder": "Phone · +351 …",
  "listBusiness.social.phone.err": "That doesn't look like a phone number.",
  // Days
  "listBusiness.day.mon": "Monday",
  "listBusiness.day.tue": "Tuesday",
  "listBusiness.day.wed": "Wednesday",
  "listBusiness.day.thu": "Thursday",
  "listBusiness.day.fri": "Friday",
  "listBusiness.day.sat": "Saturday",
  "listBusiness.day.sun": "Sunday",
  // Step 4 — photos & you
  "listBusiness.step4.title": "Photos, and",
  "listBusiness.step4.em": "a little about you.",
  "listBusiness.step4.sub":
    "Pictures help people feel the room before they arrive. And we like to know who's behind the door.",
  "listBusiness.step4.photosLabel": "A few photos (optional)",
  "listBusiness.step4.coverLabel": "Cover photo (optional)",
  "listBusiness.step4.coverHelper":
    "Shown on your card in the directory. Without one, your card uses your wide shot. Landscape · at least 400px wide.",
  "listBusiness.step4.coverHelperFirstPhoto":
    "Shown on your card in the directory. Without one, your card uses your first photo. Landscape · at least 400px wide.",
  "listBusiness.step4.cover.placeholder": "Shown on your directory card",
  "listBusiness.step4.alt.cover": "Cover · alt text",
  "listBusiness.step4.photosHelper":
    "Show the space, a few details and the people who make it. Landscape works best · aim for ≥1200px wide · no text-heavy graphics.",
  "listBusiness.step4.gallery.wide": "Wide shot of the space",
  "listBusiness.step4.gallery.detail": "A detail",
  "listBusiness.step4.gallery.vibe": "People / vibe",
  "listBusiness.step4.subOnline":
    "Photos help people see what you make before they buy. And we like to know who's behind it.",
  "listBusiness.step4.subMobile":
    "Photos help people picture what you do and who they'll meet. And we like to know who's behind it.",
  "listBusiness.step4.photosHelperOnline":
    "Your products, your workspace or your logo all work. Landscape works best.",
  "listBusiness.step4.photosHelperMobile":
    "You at work or the spot where you meet both work. Landscape works best.",
  "listBusiness.step4.photosRepositionNote":
    "Photos can look misaligned in this editor. Once your listing is live, use Reposition photos on the page to frame each one.",
  "listBusiness.step4.gallery.wideOnline":
    "Your products, your workspace or your logo",
  "listBusiness.step4.gallery.wideMobile": "You at work, or where you meet",
  "listBusiness.step4.gallery.detailOnline": "A product up close",
  "listBusiness.step4.gallery.detailMobile": "Your work up close",
  "listBusiness.step4.gallery.detail2Mobile": "Another moment from your work",
  "listBusiness.step4.gallery.vibeOnline": "You at work",
  "listBusiness.step4.gallery.vibeMobile": "People on the day",
  "listBusiness.step4.alt.wide": "Wide shot · alt text",
  "listBusiness.step4.alt.d1": "Detail 1 · alt text",
  "listBusiness.step4.alt.d2": "Detail 2 · alt text",
  "listBusiness.step4.alt.vibe": "Vibe · alt text",
  "listBusiness.step4.alt.forCaption": "{caption} · alt text",
  "listBusiness.step4.altPlaceholder":
    "Describe it for blind & low-vision members",
  "listBusiness.step4.altPlaceholderRequired":
    "Required: describe it for blind & low-vision members",
  "listBusiness.step4.photo.upload": "Upload",
  "listBusiness.step4.photo.change": "Change",
  "listBusiness.step4.photo.remove": "Remove photo",
  "listBusiness.step4.photo.serverRejected":
    "We couldn't save this photo. Upload it again or pick a different one.",
  "listBusiness.step4.aboutYouHeading": "A little about you",
  "listBusiness.step4.relLabel": "Your connection to the business",
  "listBusiness.step4.relAria": "Your connection",
  "listBusiness.step4.ownerNameLabel": "Your name",
  "listBusiness.step4.ownerNamePlaceholder": "e.g. Sandra Lopes",
  "listBusiness.step4.ownerNameFromAccount": "The name on your account.",
  "listBusiness.step4.ownerNameCustomHelper":
    "Shown on the listing instead of your account name.",
  "listBusiness.step4.ownerNameUseCustom": "Use a different name",
  "listBusiness.step4.ownerNameUseAccount": "Use my account name",
  "listBusiness.step4.ownerRoleLabel": "Your role",
  "listBusiness.step4.ownerRolePlaceholder": "Choose your role",
  "listBusiness.step4.ownerBioLabel": "A line or two about you (optional)",
  "listBusiness.step4.ownerBioPlaceholder":
    "We took over a 60-year-old pastelaria in 2019 and rebuilt it around one rule: everyone's welcome, exactly as they are.",
  "listBusiness.step4.visLabel": "Who can see your name?",
  "listBusiness.step4.visAria": "Name visibility",
  "listBusiness.step4.linkProfileLabel":
    "Link to your member profile? (optional)",
  "listBusiness.step4.linkProfileTitle": "Show I'm a QueerPulse member",
  "listBusiness.step4.linkProfileDesc":
    "Puts a familiar, verified face on the listing. You're signed in as {name}.",
  "listBusiness.step4.linkProfileToggleLabel": "Link to member profile",
  "listBusiness.step4.ownedByLabel": "Who owns and runs it? (optional)",
  "listBusiness.step4.ownedByHelper":
    "Tick any that fit, or none. Each shows as a tag on the listing, and people can filter the directory by it.",
  "listBusiness.step4.ownedByAria": "Who owns and runs it",
  "listBusiness.step4.ownedBy.women.title": "Women",
  "listBusiness.step4.ownedBy.women.sub": "Cis and trans women alike.",
  "listBusiness.step4.ownedBy.trans.title": "Trans people",
  "listBusiness.step4.ownedBy.trans.sub": "Trans people of any gender.",
  "listBusiness.step4.ownedBy.nonbinary.title": "Non-binary people",
  "listBusiness.step4.ownedBy.nonbinary.sub":
    "Including genderqueer, agender and genderfluid people.",
  "listBusiness.step4.ownedBy.bipoc.title": "BIPOC people",
  "listBusiness.step4.ownedBy.bipoc.sub":
    "Black, Indigenous and people of colour.",
  "listBusiness.step4.ownedBy.migrant.title": "Migrants",
  "listBusiness.step4.ownedBy.migrant.sub":
    "People who moved to Portugal from another country.",
  "listBusiness.step4.ownedByPublicNote":
    "These tags are public, even if you keep your name private. On a small business a tag can point straight to you, so only tick what you're happy for anyone to know. You can change it any time.",
  "listBusiness.step4.loopHeading": "Staying in the loop",
  "listBusiness.step4.notifyNote":
    "A QueerPulse notification tells you when your listing goes live, and the team's questions arrive as a QueerPulse message.",
  "listBusiness.step4.consent":
    "You're in control of what's public. <b>Contact details you leave blank stay off the listing.</b> Want your name kept private? Pick “role only” or “anonymous” above. That's completely fine.",
  "listBusiness.step4.suggest.title": "A few",
  "listBusiness.step4.suggest.em": "photos.",
  "listBusiness.step4.suggest.sub":
    "Photos help people picture the place before they go. Share any you have, and the business can add its own later.",
  "listBusiness.step4.suggest.subOnline":
    "Photos help people picture what they would get. Share any you have, and the business can add its own later.",
  "listBusiness.step4.suggest.subMobile":
    "Photos help people picture the work and the people they'll meet. Share any you have, and the business can add its own later.",
  // Relationship options
  "listBusiness.ownerRole.owner": "Owner",
  "listBusiness.ownerRole.coOwner": "Co-owner",
  "listBusiness.ownerRole.founder": "Founder",
  "listBusiness.ownerRole.coFounder": "Co-founder",
  "listBusiness.ownerRole.manager": "Manager",
  "listBusiness.ownerRole.headChef": "Head chef",
  "listBusiness.ownerRole.host": "Host",
  "listBusiness.ownerRole.teamMember": "Team member",
  "listBusiness.rel.own.label": "I own or co-own it",
  "listBusiness.rel.own.desc": "You're the proprietor.",
  "listBusiness.rel.run.label": "I manage or help run it",
  "listBusiness.rel.run.desc": "Day-to-day, it's partly yours.",
  "listBusiness.rel.work.label": "I work here",
  "listBusiness.rel.work.desc": "Staff, with the owner's blessing to list.",
  "listBusiness.rel.regular.label": "I'm a regular who loves it",
  "listBusiness.rel.regular.desc":
    "Suggesting a business that's been good to you.",
  // Visibility options
  "listBusiness.vis.public.label": "My name and role",
  "listBusiness.vis.public.desc": "Both shown on the listing.",
  "listBusiness.vis.role.label": "My role only",
  "listBusiness.vis.role.desc": "“Owner”, but no name.",
  "listBusiness.vis.anon.label": "Keep me anonymous",
  "listBusiness.vis.anon.desc": "Visible only to the community team.",
  // Step 5 — review
  "listBusiness.step5.title": "One last look",
  "listBusiness.step5.em": "before it goes to the team.",
  "listBusiness.step5.sub":
    "Here's everything you've told us. Edit any part by jumping back. Nothing's locked until you send.",
  "listBusiness.step5.edit.title": "One last look",
  "listBusiness.step5.edit.em": "at your changes.",
  "listBusiness.step5.edit.sub":
    "Here's the listing as it will read once you save. Jump back to change any part.",
  "listBusiness.step5.slugLabel": "Your listing will live at",
  "listBusiness.step5.slugDomain": "queerpulse.app/directory/",
  "listBusiness.step5.editCta": "Edit",
  "listBusiness.step5.notAdded": "Not added",
  "listBusiness.step5.group.pathPlace": "You & the business",
  "listBusiness.step5.group.basics": "Basics",
  "listBusiness.step5.group.story": "Story",
  "listBusiness.step5.group.practical": "Practical",
  "listBusiness.step5.group.photosYou": "Photos & you",
  "listBusiness.step5.row.listingAs": "Listing as",
  "listBusiness.step5.row.name": "Name",
  "listBusiness.step5.row.category": "Category",
  "listBusiness.step5.row.neighbourhood": "Neighbourhood",
  "listBusiness.step5.row.ownership": "Ownership",
  "listBusiness.step5.row.ownedBy": "Owned and run by",
  "listBusiness.step5.row.price": "Price",
  "listBusiness.step5.row.oneLiner": "Short description",
  "listBusiness.step5.row.tagline": "Tagline",
  "listBusiness.step5.row.whatItIs": "Description",
  "listBusiness.step5.row.languages": "Languages",
  "listBusiness.step5.row.attributes": "What's true",
  "listBusiness.step5.row.highlights": "Card highlights",
  "listBusiness.step5.row.practices": "Inclusion practices",
  "listBusiness.step5.row.entry": "Getting in",
  "listBusiness.step5.row.cover": "Entry",
  "listBusiness.step5.row.nif": "NIF invoices",
  "listBusiness.step5.row.address": "Address",
  "listBusiness.step5.row.hours": "Hours",
  "listBusiness.step5.row.online": "Online",
  "listBusiness.step5.row.whereFound": "Where people find it",
  "listBusiness.step5.row.basedIn": "Based in",
  "listBusiness.step5.row.adultTerms": "18+ rules",
  "listBusiness.step5.adultTermsAccepted": "Accepted",
  "listBusiness.step5.row.mainLink": "Main link",
  "listBusiness.step5.row.howGet": "How people get it",
  "listBusiness.step5.row.payments": "Ways to pay",
  "listBusiness.step5.row.paymentsInPerson": "Ways to pay in person",
  "listBusiness.step5.row.sessions": "Session formats",
  "listBusiness.step5.row.replyNote": "Replies and dispatch",
  "listBusiness.step5.row.alsoOnline": "Also sells online",
  "listBusiness.step5.row.whereYouWork": "Where you work",
  "listBusiness.step5.row.meetingPoint": "Meeting point",
  "listBusiness.step5.meetingPoint.none": "No set spot",
  "listBusiness.step5.row.you": "You",
  "listBusiness.step5.row.nameShown": "Name shown",
  "listBusiness.step5.listingAs.claim": "I run this business",
  "listBusiness.step5.listingAs.suggest": "Suggesting a business I love",
  "listBusiness.step5.nameShown.public": "My name and role",
  "listBusiness.step5.nameShown.role": "My role only",
  "listBusiness.step5.nameShown.anon": "Anonymous",
  "listBusiness.step5.online.instagram": "Instagram",
  "listBusiness.step5.online.website": "Website",
  "listBusiness.step5.online.email": "Email",
  "listBusiness.step5.online.phone": "Phone",
  "listBusiness.step5.vouchLine":
    "<b>Vouched by you, {name}.</b> Your name rides along so the team knows a trusted member stands behind this. Members can add their vouch once it's live.",
  "listBusiness.step5.beforeSendHeading": "Before you send",
  "listBusiness.step5.consentOuting.title":
    "I understand this listing will be public and searchable.",
  "listBusiness.step5.consentOuting.sub":
    "Listing a business as queer-owned, with a name attached, is a public disclosure. I've chosen what's visible above and I'm okay with it being out in the world.",
  "listBusiness.step5.consentGuide.title":
    "Everything here is accurate to the best of my knowledge.",
  "listBusiness.step5.consentGuide.sub":
    "I've read the community guidelines and how my data is used.",
  "listBusiness.step5.submitNote":
    "<b>Our team reviews every listing.</b> This keeps the directory community-verified. Nothing auto-publishes. We'll read it within a few days, and QueerPulse tells you when it's live (or the team messages you if we have a question). You can edit or withdraw it any time before then.",
  "listBusiness.step5.suggestNote":
    "<b>Our team reviews every listing.</b> QueerPulse holds this one until the business claims it, and your name stays off it. You'll get a notification when it's live.",
  // Success panel
  "listBusiness.success.stage.review": "In review",
  "listBusiness.success.stage.question": "Quick question",
  "listBusiness.success.stage.live": "Live in the directory",
  "listBusiness.success.title.review.text": "It's with",
  "listBusiness.success.title.review.em": "the community now.",
  "listBusiness.success.title.question.text": "Just",
  "listBusiness.success.title.question.em": "one quick thing.",
  "listBusiness.success.title.live.text": "You're",
  "listBusiness.success.title.live.em": "on the map.",
  "listBusiness.success.title.suggestLive.text": "It's",
  "listBusiness.success.title.suggestLive.em": "on the map.",
  "listBusiness.success.note.review":
    "Thank you for adding to the directory. <b>Our community team reads every listing</b> before it goes live. That's the promise behind our community-verified badge. We'll review within <b>a few days</b>, and a QueerPulse notification reaches you the moment it's live.",
  "listBusiness.success.note.question":
    "<b>The team has a small question</b> before it goes live. It's waiting in your QueerPulse messages. Nothing's wrong; a quick reply is all it takes and you're back on track.",
  "listBusiness.success.note.live":
    "<b>It's live in the directory.</b> Your listing can now be found by the community. Thank you for making the directory a little fuller.",
  "listBusiness.success.note.suggestReview":
    "Thank you for the suggestion. <b>Our community team reads every listing</b> before it goes live. QueerPulse looks after it until the business claims it, and your name stays off it. You'll get a notification the moment it's live.",
  "listBusiness.success.note.suggestLive":
    "<b>It's live in the directory.</b> Thank you for making the directory a little fuller. If you run this business after all, you can claim it from its page.",
  "listBusiness.success.fallbackName": "Your business",
  "listBusiness.success.withdrawConfirm":
    "Withdraw <b>{name}</b>? This takes it out of review. You can always list it again later.",
  "listBusiness.success.withdrawFallbackName": "this listing",
  "listBusiness.success.keepIt": "Keep it",
  "listBusiness.success.yesWithdraw": "Yes, withdraw",
  "listBusiness.success.backToDirectory": "Back to the directory",
  "listBusiness.success.viewOnProfile": "View on your profile",
  "listBusiness.success.editSubmission": "Edit submission",
  "listBusiness.success.listAnother": "List another business",
  "listBusiness.success.sendCorrection": "Send a correction",
  "listBusiness.success.withdraw": "Withdraw",
  "listBusiness.success.reference":
    "Reference · <b>{ref}</b>  ·  keep it somewhere",
  // "What's still needed" chip labels
  "listBusiness.missing.path": "how you know the business",
  "listBusiness.missing.name": "a name",
  "listBusiness.missing.cats": "a category",
  "listBusiness.missing.hood": "a neighbourhood",
  "listBusiness.missing.badge": "who runs it",
  "listBusiness.missing.price": "a price band",
  "listBusiness.missing.blurb": "the short description",
  "listBusiness.missing.tagline": "a tagline",
  "listBusiness.missing.whatItIs": "a description",
  "listBusiness.missing.address": "an address",
  "listBusiness.missing.pin": "a map pin",
  "listBusiness.missing.hours": "opening hours",
  "listBusiness.missing.hoursInvalid": "a fix to the opening hours",
  "listBusiness.missing.hoursExceptionsInvalid":
    "a fix to the dated exceptions",
  "listBusiness.missing.socialFormat": "the contact-link format fixed",
  "listBusiness.missing.rel": "your connection",
  "listBusiness.missing.ownerName": "your name",
  "listBusiness.missing.ownerRole": "your role",
  "listBusiness.missing.alt": "alt text for your photos",
  "listBusiness.missing.consent": "both confirmations",
  "listBusiness.missing.services": "a name and a price on every service",
  "listBusiness.missing.menu":
    "a name on every menu item, a price (a number) on every item outside a sub-section, and a name on every section and sub-section",
  "listBusiness.missing.menuLink":
    "a web address for your menu link that works",
  "listBusiness.missing.affirmingBaseline": "the affirming baseline",
  "listBusiness.missing.saferSpacePolicyUrl":
    "a link to your safer-space policy",
  "listBusiness.missing.saferSpacePolicyUrlFormat":
    "the policy link format fixed",
  "listBusiness.missing.coverFreeBefore": "the time entry stops being free",
  "listBusiness.missing.whereFound": "where people find it",
  "listBusiness.missing.parishes": "the parishes you work in",
  "listBusiness.missing.hoursOrAppointment":
    'opening hours or "by appointment only"',
  "listBusiness.missing.catsOffered": "a category from this list",
  "listBusiness.missing.adultTerms": "the 18+ rules accepted",
  "listBusiness.missing.mainLink": "a main link",
  "listBusiness.missing.onlineLinkFormat": "the link format fixed",
  "listBusiness.missing.moreLinks": "a platform and a link on every extra link",
  "listBusiness.missing.fulfilment": "how people get it",
  "listBusiness.missing.registrationNumber": "the registration number",
  "listBusiness.missing.shopItems":
    "a name on every shop item, and links that work",
  "listBusiness.server.adultTermsRequired":
    "Accept the 18+ rules in Basics, then save again.",
  // Live preview column
  "listBusiness.preview.head": "Live preview · updates as you type",
  "listBusiness.preview.addPhoto": "Add cover photo",
  "listBusiness.preview.placeholderName": "Your business",
  "listBusiness.preview.placeholderMeta": "Category · neighbourhood",
  "listBusiness.preview.placeholderBlurb":
    "Your listing will appear here as you fill in the form, exactly as it'll look in the directory grid.",
  "listBusiness.preview.placeholderTagline":
    "Your tagline becomes the pull-quote at the top of your page.",
  "listBusiness.preview.whatItIs": "Description",
  "listBusiness.preview.languages": "Languages",
  "listBusiness.preview.whatsHere": "What's here",
  "listBusiness.preview.gettingIn": "Before you go",
  "listBusiness.preview.practices": "Inclusion practices",
  "listBusiness.preview.hours": "Hours",
  "listBusiness.preview.ordering": "Ordering & delivery",
  "listBusiness.preview.roleShown": "Role shown · name private",
  "listBusiness.preview.yourRole": "Your role",
  "listBusiness.preview.fullCta": "Preview the full page",
  "listBusiness.preview.fullDisabledTitle":
    "Add a name first to preview the full page",
  "listBusiness.preview.foot":
    "This is a preview. Your listing goes live only after the community team reviews it.",
  // Live preview field captions (editor + wizard)
  "listBusiness.livePreview.caption.idle":
    "Tap or click any field to see where it shows.",
  "listBusiness.livePreview.caption.path":
    "This tells the review team how you know the business. It stays off your listing.",
  "listBusiness.livePreview.caption.name":
    "Your business's name shows here, under the photo on your card.",
  "listBusiness.livePreview.caption.cats":
    "Your first category shows here, on your card.",
  "listBusiness.livePreview.caption.hood":
    "Your neighbourhood shows here, beside your category.",
  "listBusiness.livePreview.caption.badge":
    "Your badge shows here, on your card's photo.",
  "listBusiness.livePreview.caption.evidence":
    "Only this listing's managers and the review team see this. It backs up the badge.",
  "listBusiness.livePreview.caption.price":
    "Your price band shows here, as the first pill on your card.",
  "listBusiness.livePreview.caption.blurb":
    "Your short description shows here, on your directory card.",
  "listBusiness.livePreview.caption.tagline":
    "Your tagline shows here, as the pull-quote at the top of your page.",
  "listBusiness.livePreview.caption.whatItIs":
    "Your description shows here, on your page.",
  "listBusiness.livePreview.caption.langs":
    "The languages you speak show here, on your page.",
  "listBusiness.livePreview.caption.attributes":
    "Everything you tick shows here, on your page, under its heading.",
  "listBusiness.livePreview.caption.highlights":
    "Your three show here, on your card, after your price band.",
  "listBusiness.livePreview.caption.inclusionPractices":
    "Your practices show on your page, under “What's here”.",
  "listBusiness.livePreview.caption.saferSpacePolicyUrl":
    "Your page links your policy here, beside the practice.",
  "listBusiness.livePreview.caption.langsOther":
    "What you write shows here, after the languages you pick.",
  "listBusiness.livePreview.caption.entryMode":
    "How people get in shows here, on your page.",
  "listBusiness.livePreview.caption.coverPolicy":
    "What entry costs shows here, on your page.",
  "listBusiness.livePreview.caption.coverPolicyOff":
    "We only ask about entry for nights out and culture, so your page leaves it out.",
  "listBusiness.livePreview.caption.waysToPay":
    "Your ways to pay show here, on your page.",
  "listBusiness.livePreview.caption.nifInvoices":
    "Your answer shows here, on your page.",
  "listBusiness.livePreview.caption.gettingInOnline":
    "An online listing has no door, so your page leaves this out.",
  "listBusiness.livePreview.caption.address":
    "Your address shows on your full page, with a map. Open it to see where.",
  "listBusiness.livePreview.caption.hours":
    "Your hours: the open or closed line on your card, and the week on your page.",
  "listBusiness.livePreview.caption.hoursExceptions":
    "Special dates show on your full page, and your card follows them on the day.",
  "listBusiness.livePreview.caption.social":
    "Your links show on your full page. Open it to see where.",
  "listBusiness.livePreview.caption.cover":
    "Your cover shows here, on your card in the directory. Anyone browsing the directory sees it.",
  "listBusiness.livePreview.caption.photos":
    "Your first photo shows here until you add a cover. The others fill the gallery on your full page.",
  "listBusiness.livePreview.caption.photosGallery":
    "These fill the gallery on your full page. Your card shows your cover photo.",
  "listBusiness.livePreview.caption.rel":
    "Only you and the review team see this. It helps them read your listing.",
  "listBusiness.livePreview.caption.ownerName":
    "Your name shows here. With your profile linked, your card shows your first name.",
  "listBusiness.livePreview.caption.ownerRole":
    "Your role shows here, beside your name.",
  "listBusiness.livePreview.caption.consent":
    "These stay between you and the review team. They keep the listing honest.",
  "listBusiness.livePreview.caption.services":
    "What you offer and what it costs show on your full page.",
  "listBusiness.livePreview.caption.accessibility":
    "All answers show on your full page. Yes answers also show on your card.",
  "listBusiness.livePreview.caption.affirmingBaseline":
    "Every listing makes this promise, and your full page says so.",
  "listBusiness.livePreview.placeholder.whatItIs":
    "Your description will show here.",
  "listBusiness.livePreview.placeholder.languages":
    "The languages you pick will show here.",
  "listBusiness.livePreview.placeholder.whatsHere":
    "The details you tick will show here.",
  "listBusiness.livePreview.placeholder.gettingIn":
    "How people get in and pay will show here.",
  "listBusiness.livePreview.placeholder.practices":
    "The practices you tick will show here.",
  "listBusiness.livePreview.placeholder.hours":
    "Your open days and hours will show here.",
  "listBusiness.livePreview.placeholder.owner":
    "Your name and role will show here.",
  "listBusiness.livePreview.caption.willShow":
    "This shows on your card once your listing has a name.",
  "listBusiness.livePreview.caption.online":
    "When on, your card says Online here. Your page leaves out the map and the hours.",
  "listBusiness.livePreview.caption.hoursNote":
    "Your note shows on your full page, with your opening hours.",
  "listBusiness.livePreview.caption.ownerNameRoleMode":
    "In this mode only you and the review team see your name. Visitors see your role.",
  "listBusiness.livePreview.caption.ownerNameAnon":
    "Only you and the review team see your name. Your listing names no one.",
  "listBusiness.livePreview.caption.ownerRoleInPlace":
    "Your role shows here, in place of your name.",
  "listBusiness.livePreview.caption.ownerRoleAnon":
    "Anonymous mode hides your role. Managers and the review team still see it.",
  "listBusiness.livePreview.caption.ownerRoleCoManager":
    "This role shows here, unless the owner chose to stay anonymous.",
  "listBusiness.livePreview.caption.ownerBio":
    "Your page doesn't show this at the moment. It stays saved with the listing.",
  "listBusiness.livePreview.caption.ownerVisibility":
    "This sets what shows here: your name and role, your role alone, or no one.",
  "listBusiness.livePreview.caption.ownerVisibilityAnon":
    "Anonymous keeps you off your listing. The review team still sees your name.",
  "listBusiness.livePreview.caption.linkProfile":
    "Your card gets your first name, a Member-run pill and your photo, if you show it.",
  "listBusiness.livePreview.caption.ownedBy":
    "Your tags show here and on your listing's page, whatever you chose for your name.",
  "listBusiness.livePreview.caption.linkProfileUnused":
    "This only counts when you show your name. For now nothing links to your profile.",
  "listBusiness.livePreview.caption.pricingMode":
    "Your full page shows the list you pick here. The other one stays saved.",
  "listBusiness.livePreview.caption.operatingState":
    "Any change shows here and on your page. Closed for good leaves the directory lists.",
  "listBusiness.livePreview.caption.directoryVisibility":
    "Pausing takes your card and your page out of the directory until you show it again.",
  "listBusiness.livePreview.caption.accessibilityCard":
    "Up to three of your yes answers show here. All answers show on your full page.",
  "listBusiness.livePreview.caption.coManagers":
    "Only this listing's managers and the review team see who can edit it.",
  "listBusiness.livePreview.caption.whereFound":
    "Online only puts Online on your card where a neighbourhood would go.",
  "listBusiness.livePreview.caption.city":
    "Your card reads Online · and the city you name here.",
  "listBusiness.livePreview.caption.adultTerms":
    "Only you and the review team see this. It keeps the 18+ category within the rules.",
  "listBusiness.livePreview.caption.hasOnlineShop":
    "Your card gets an Also online pill, and your page an Ordering & delivery block.",
  "listBusiness.livePreview.caption.mainLink":
    "The Visit button on your card opens this link. Your page shows it as a button too.",
  "listBusiness.livePreview.caption.fulfilment":
    "Your card names how people get it, and your page lists every option.",
  "listBusiness.livePreview.caption.sessionFormats":
    "With no delivery option picked, your card names the first format.",
  "listBusiness.livePreview.caption.ordering":
    "This shows on your page under Ordering & delivery.",
  "listBusiness.livePreview.caption.sellingOff":
    "Turn on We also sell online to show this on your page.",
  "listBusiness.livePreview.caption.operatingStateOnline":
    "Any change shows on your card and your page.",
  "listBusiness.livePreview.placeholder.ordering":
    "How people buy from you will show here.",
  "listBusiness.livePreview.placeholder.ownerCoManaged":
    "On the real page, the owner's name or role shows here, as they chose to share it.",
  "listBusiness.livePreview.hours.dayRange": "{from} to {to}",
  "listBusiness.livePreview.hours.pair": "{first} and {second}",
  "listBusiness.livePreview.hours.group": "{days}: {hours}",
  "listBusiness.livePreview.caption.hoursOnline":
    "Online listings show no opening hours. Your card names how people get what you sell.",
  "listBusiness.livePreview.caption.hoursNoteOnline":
    "Online, your page leaves the hours out, so this note doesn't show right now.",
  "listBusiness.livePreview.caption.hoursExceptionsOnline":
    "Online listings show no special dates.",
  "listBusiness.livePreview.caption.whereYouWork":
    "Your card says where you work. Your page lists it under Where it works.",
  "listBusiness.livePreview.caption.whereYouWorkPage":
    "Your page lists where you work under Where it works. Your card names your meeting point.",
  "listBusiness.livePreview.caption.meetingPoint":
    "Your card says where people meet you, and your page shows the spot on a map.",
  "listBusiness.livePreview.caption.meetingPointOff":
    "No meeting point, so your page shows no map and no address.",
  "listBusiness.livePreview.caption.byAppointment":
    "Your card says By appointment, and your page shows it where opening hours would go.",
  "listBusiness.livePreview.caption.hoursByAppointment":
    "By appointment only is on, so your page shows no opening hours.",
  "listBusiness.livePreview.placeholder.ownerRoleMode":
    "Your role will show here.",
  // Full-page preview modal
  "listBusiness.fullPreview.eyebrow": "Full-page preview",
  "listBusiness.fullPreview.sub":
    "This is how your listing will look in the directory once the team approves it.",
  "listBusiness.fullPreview.whatItIs": "Description",
  "listBusiness.fullPreview.whatsHere": "What's here",
  "listBusiness.fullPreview.gettingIn": "Before you go",
  "listBusiness.fullPreview.practices": "Inclusion practices",
  "listBusiness.fullPreview.hours": "Opening hours",
  "listBusiness.fullPreview.ordering": "Ordering & delivery",
  "listBusiness.fullPreview.shop": "In the shop",
  "listBusiness.fullPreview.findIt": "Find it",
  "listBusiness.fullPreview.whoRunsIt": "Who runs it",
  "listBusiness.fullPreview.instagramPrefix": "Instagram · {handle}",

  "listBusiness.edit.title": "Edit your listing",
  "listBusiness.edit.saveCta": "Save changes",
  "listBusiness.edit.saving": "Saving your changes…",
  "listBusiness.edit.saved": "Your listing is updated.",
  "listBusiness.edit.savedInReview":
    "Your changes are saved. Your listing is still in review.",
  "listBusiness.edit.status.liveBody":
    "This listing is live. Saving your changes updates the public page right away.",
  "listBusiness.edit.status.reviewBody":
    "This listing is not public yet. A moderator is reading it, and saving updates what they see.",
  "listBusiness.edit.status.questionBody":
    "A moderator has a question about this listing before it can go live. Saving updates what they see.",
  "listBusiness.edit.verifiedBadge.title": "Verified queer-owned badge",
  "listBusiness.edit.verifiedBadge.body":
    "A moderator confirmed this badge for the business as it stands today. Changing the business name, the Queer-owned or LGBTQ+ friendly badge, or whether this listing links to your profile clears it until a moderator confirms the business again. Everything else you edit here leaves it alone.",
  "listBusiness.edit.saveError": "We couldn't save your changes. Try again.",
  "listBusiness.edit.saveErrorTitle": "We couldn't save your listing",
  "listBusiness.edit.cause.ownerOnly":
    "Only the owner can change the owner's own details, such as their name, bio and consents. Put those fields back as they were and save again.",
  "listBusiness.edit.cause.gone":
    "This listing is no longer yours to edit, or it has been removed. Refresh the page to see where it stands.",
  "listBusiness.edit.cause.tooLarge":
    "This listing is too large to send in one go. Remove a few photos or shorten long descriptions, then try again.",
  "listBusiness.edit.discardConfirm":
    "Discard your unsaved changes to this listing?",
  "listBusiness.edit.notAllowed": "You can only edit a listing you submitted.",

  // ── Single-screen owner editor (edit mode). The create flow stays a guided
  //    wizard; editing puts every field on one page with a jump nav.
  "listBusiness.editor.section.aboutYou": "About you",
  "listBusiness.editor.section.permissions": "Permissions",
  "listBusiness.editor.nav.label": "Jump to",
  "listBusiness.editor.nav.aria": "Jump to a section of your listing",
  "listBusiness.editor.nav.missingCount": "{count} still needed",
  "listBusiness.editor.unsavedChanges": "You have unsaved changes.",
  "listBusiness.editor.noChanges": "Everything here is saved.",
  "listBusiness.editor.previewCta": "Preview page",
  "listBusiness.editor.preview.eyebrow":
    "Preview, including your unsaved edits",
  "listBusiness.editor.preview.keepEditing": "Keep editing",
  "listBusiness.editor.preview.sub":
    "Your listing page as visitors will see it. Nothing here is saved until you press save.",
  "listBusiness.editor.preview.subCoManager":
    "The listing page as visitors will see it. Nothing here is saved until you press save. The block about the person behind the business is blank in this preview and filled in on the real page.",

  "listBusiness.editor.section.services": "What it costs",
  "listBusiness.editor.section.menu": "Menu",
  "listBusiness.editor.section.shop": "In the shop",
  "listBusiness.editor.section.practicalOnline": "How people buy from you",
  "listBusiness.editor.section.accessibilityOnline": "Online access",
  "listBusiness.editor.section.accessibility": "Getting in",
  "listBusiness.editor.section.accessibilityMobile": "Joining in",
  "listBusiness.editor.section.tradingAndVisibility": "Trading and visibility",
  "listBusiness.editor.section.whoCanEdit": "Who can edit",
  "listBusiness.editor.section.roleOnListing": "Role shown on the listing",
  "listBusiness.editor.section.dangerZone": "Danger zone",
  "listBusiness.editor.section.history": "History",
  "listBusiness.editor.history.intro":
    "Changes to this listing, newest first: what you and your team edited, and what QueerPulse moderation did.",
  "listBusiness.editor.history.empty.title": "Nothing recorded yet",
  "listBusiness.editor.history.empty.description":
    "Changes to this listing will show up here. Edits you and your team make are recorded once the listing is live.",
  "listBusiness.editor.history.showOlder": "Show older",
  "listBusiness.editor.history.loadingOlder": "Loading…",
  "listBusiness.editor.history.olderError": "We couldn't load older changes.",
  "listBusiness.editor.history.moderatorNote":
    "A moderator added a note about this. It went to the listing's owner at the time, in Messages.",
  "listBusiness.editor.history.actor.unknownTeamMember": "A team member",
  "listBusiness.editor.history.actor.previousTeam": "A previous team member",
  "listBusiness.editor.history.actor.moderation": "QueerPulse moderation",
  "listBusiness.editor.history.event.ownerEdited":
    "<strong>{actor}</strong> changed {fields}",
  "listBusiness.editor.history.event.staffEdited":
    "<strong>{actor}</strong> edited {fields}",
  "listBusiness.editor.history.event.suggestionApplied":
    "<strong>{actor}</strong> applied a suggested correction to {fields}",
  "listBusiness.editor.history.event.directoryPaused":
    "<strong>{actor}</strong> paused the listing in the directory",
  "listBusiness.editor.history.event.directoryResumed":
    "<strong>{actor}</strong> showed the listing in the directory again",
  "listBusiness.editor.history.event.teamChanged":
    "<strong>{actor}</strong> changed who can edit this listing",
  "listBusiness.editor.history.event.statusUpdated":
    "<strong>{actor}</strong> updated the listing's review status",
  "listBusiness.editor.history.event.removed":
    "<strong>{actor}</strong> removed the listing",
  "listBusiness.editor.history.event.questionAsked":
    "<strong>{actor}</strong> asked a question",
  "listBusiness.editor.history.event.answered": "The question was answered",
  "listBusiness.editor.history.event.ownershipTransferred":
    "<strong>{actor}</strong> transferred ownership of this listing",
  "listBusiness.editor.history.event.staffCreated":
    "<strong>{actor}</strong> created this listing",
  "listBusiness.editor.history.field.listingDetails": "the listing details",
  "listBusiness.editor.history.field.path":
    "whether the listing is claimed or suggested",
  "listBusiness.editor.history.field.name": "the business name",
  "listBusiness.editor.history.field.cats": "the categories",
  "listBusiness.editor.history.field.hood": "the neighbourhood",
  "listBusiness.editor.history.field.city": "the city",
  "listBusiness.editor.history.field.timezone": "the timezone",
  "listBusiness.editor.history.field.badge": "the ownership badge",
  "listBusiness.editor.history.field.evidence": "the evidence behind the badge",
  "listBusiness.editor.history.field.price": "the price band",
  "listBusiness.editor.history.field.blurb": "the short description",
  "listBusiness.editor.history.field.tagline": "the tagline",
  "listBusiness.editor.history.field.whatItIs": "the description",
  "listBusiness.editor.history.field.tags": "the tags",
  "listBusiness.editor.history.field.goodFor": "the “good for” tags",
  "listBusiness.editor.history.field.accessibilityAnswers":
    "the accessibility answers",
  "listBusiness.editor.history.field.accessibilityNote":
    "the accessibility note",
  "listBusiness.editor.history.field.services": "the services and prices",
  "listBusiness.editor.history.field.menu": "the menu",
  "listBusiness.editor.history.field.pricingMode":
    "whether the listing shows services or a menu",
  "listBusiness.editor.history.field.langs": "the languages spoken",
  "listBusiness.editor.history.field.attributes": "the details and amenities",
  "listBusiness.editor.history.field.highlights": "the card highlights",
  "listBusiness.editor.history.field.entryMode": "how people get in",
  "listBusiness.editor.history.field.coverPolicy": "the entry price",
  "listBusiness.editor.history.field.coverFreeBefore": "the free entry time",
  "listBusiness.editor.history.field.payments": "the ways to pay",
  "listBusiness.editor.history.field.issuesNifInvoices":
    "the NIF invoices answer",
  "listBusiness.editor.history.field.inclusionPractices":
    "the inclusion practices",
  "listBusiness.editor.history.field.saferSpacePolicyUrl":
    "the safer-space policy link",
  "listBusiness.editor.history.field.langsOther": "the other languages spoken",
  "listBusiness.editor.history.field.online": "the online-only setting",
  "listBusiness.editor.history.field.address": "the address",
  "listBusiness.editor.history.field.mapPin": "the map pin",
  "listBusiness.editor.history.field.hours": "the opening hours",
  "listBusiness.editor.history.field.hoursNote": "the opening-hours note",
  "listBusiness.editor.history.field.hoursExceptions":
    "the holiday and special-date hours",
  "listBusiness.editor.history.field.social": "the contact and social links",
  "listBusiness.editor.history.field.photoGallery": "the photos",
  "listBusiness.editor.history.field.photoFraming": "the photo positions",
  "listBusiness.editor.history.field.coverPhoto": "the cover photo",
  "listBusiness.editor.history.field.rel": "the connection to the business",
  "listBusiness.editor.history.field.ownerName": "the owner's name",
  "listBusiness.editor.history.field.ownerRole":
    "the role shown on the listing",
  "listBusiness.editor.history.field.ownerBio": "the owner's bio",
  "listBusiness.editor.history.field.visibility":
    "what the listing shows about the owner",
  "listBusiness.editor.history.field.linkToProfile":
    "the link to the owner's profile",
  "listBusiness.editor.history.field.ownedBy": "who owns and runs it",
  "listBusiness.editor.history.field.hasOnlineShop":
    "the also-sells-online setting",
  "listBusiness.editor.history.field.onlineDetails": "how people buy from you",
  "listBusiness.editor.history.field.shopItems": "the shop items",
  "listBusiness.editor.history.field.mobile": "out and about",
  "listBusiness.editor.history.field.mobileDetails": "where you work",
  "listBusiness.editor.history.field.contactEmail": "the contact email",
  "listBusiness.editor.history.field.consentOuting":
    "the public-listing confirmation",
  "listBusiness.editor.history.field.consentGuide": "the accuracy confirmation",
  "listBusiness.editor.history.event.coManagerAdded":
    "<strong>{actor}</strong> joined the team as a co-manager",
  "listBusiness.editor.history.loadingHistory": "Loading history…",
  "listBusiness.editor.history.olderLoaded": "Older changes loaded",
  "listBusiness.editor.history.loadError.title":
    "We couldn't load the <em>history</em>",
  "listBusiness.editor.history.event.statusLive":
    "<strong>{actor}</strong> published the listing",
  "listBusiness.editor.history.event.statusReview":
    "<strong>{actor}</strong> sent the listing back for review",
  "listBusiness.editor.history.event.statusQuestion":
    "<strong>{actor}</strong> paused the review to ask a question",
  "listBusiness.editor.dangerZone.body":
    "Deleting this listing is permanent. If you'd rather step back, you can hide it or mark it closed instead, both under Trading and visibility above.",
  "listBusiness.editor.dangerZone.deleteCta": "Delete this listing",
  "listBusiness.editor.dangerZone.deletedToast": "{name} was deleted.",
  "listBusiness.deleteFlow.title": "Delete {name}?",
  "listBusiness.deleteFlow.stepOf": "Step {step} of {total}",
  "listBusiness.deleteFlow.losses.heading": "What goes",
  "listBusiness.deleteFlow.losses.intro.owner":
    "Deleting your listing removes it for good, along with everything attached to it.",
  "listBusiness.deleteFlow.losses.intro.moderator":
    "Deleting the owner's listing removes it for good, along with everything attached to it:",
  "listBusiness.deleteFlow.losses.reviews":
    "Its reviews and the replies to them",
  "listBusiness.deleteFlow.losses.enquiries":
    "The business inbox: enquiries and every conversation in it",
  "listBusiness.deleteFlow.losses.coManagers": "Co-managers' access",
  "listBusiness.deleteFlow.losses.offers":
    "Pending ownership offers and edit suggestions",
  "listBusiness.deleteFlow.losses.photos": "Its photos",
  "listBusiness.deleteFlow.losses.publicPage": "The public page and its link",
  "listBusiness.deleteFlow.losses.gatheringsStay":
    "Linked events stay, without the place attached.",
  "listBusiness.deleteFlow.losses.noUndo.owner":
    "There is no undo, and no copy is kept.",
  "listBusiness.deleteFlow.losses.noUndo.moderator": "There is no undo.",
  "listBusiness.deleteFlow.gentler.heading":
    "Something gentler might fit better",
  "listBusiness.deleteFlow.gentler.hide.button":
    "Hide it in Trading and visibility",
  "listBusiness.deleteFlow.gentler.hide.detail":
    "Takes it off the directory. Everything is kept, and you can bring it back any time.",
  "listBusiness.deleteFlow.gentler.closed.button":
    "Mark it closed in Trading and visibility",
  "listBusiness.deleteFlow.gentler.closed.detail":
    "It stays visible, marked as permanently closed, so people stop turning up.",
  "listBusiness.deleteFlow.acknowledge.heading": "Confirm you understand",
  "listBusiness.deleteFlow.acknowledge.intro":
    "Each of these happens the moment you delete.",
  "listBusiness.deleteFlow.acknowledge.permanent":
    "This is permanent and cannot be undone.",
  "listBusiness.deleteFlow.acknowledge.reviewsAndEnquiries":
    "Its reviews and enquiries are deleted with it.",
  "listBusiness.deleteFlow.acknowledge.coManagers":
    "Co-managers lose their access.",
  "listBusiness.deleteFlow.acknowledge.ownerMessage":
    "The owner gets a message with my reason.",
  "listBusiness.deleteFlow.reason.heading": "Tell the owner why",
  "listBusiness.deleteFlow.reason.intro":
    "The owner receives this as a direct message. Keep it clear and specific so they know what happened.",
  "listBusiness.deleteFlow.reason.label": "Reason for removal",
  "listBusiness.deleteFlow.reason.placeholder":
    "What was wrong with this listing?",
  "listBusiness.deleteFlow.confirmName.heading": "Type the name to confirm",
  "listBusiness.deleteFlow.confirmName.intro":
    "To delete it, type the listing's name exactly as shown:",
  "listBusiness.deleteFlow.confirmName.label": "Listing name",
  "listBusiness.deleteFlow.confirmName.helper": "Capital letters count.",
  "listBusiness.deleteFlow.error":
    "The listing couldn't be deleted. Try again in a moment.",
  "listBusiness.deleteFlow.cause.gone":
    "This listing is already gone, so there is nothing left to delete. Refresh the page to see where it stands.",
  "listBusiness.deleteFlow.hint.acknowledge": "Tick all three to continue.",
  "listBusiness.deleteFlow.hint.reason": "Write a reason to continue.",
  "listBusiness.deleteFlow.hint.confirmName":
    "Delete permanently unlocks once the name matches.",
  "listBusiness.deleteFlow.actions.cancel": "Cancel",
  "listBusiness.deleteFlow.actions.back": "Back",
  "listBusiness.deleteFlow.actions.continue": "Continue",
  "listBusiness.deleteFlow.actions.delete": "Delete permanently",
  "listBusiness.deleteFlow.actions.deleting": "Deleting…",

  // ── Co-managers. Who else can edit a listing, and the invitation that puts
  //    them there. Member-facing only: none of this reaches the public page.
  "listBusiness.coManagers.introOwner":
    "Running a place is rarely a job for one person. Invite someone you trust to help keep this listing up to date. They can change everything about the business. Your own details, and who can edit, stay with you.",
  "listBusiness.coManagers.introCoManager":
    "Everyone looking after this listing. Only its owner can invite people or take a place back.",
  "listBusiness.coManagers.status.active": "Can edit",
  "listBusiness.coManagers.status.invited": "Waiting for a reply",
  "listBusiness.coManagers.formerMember": "A member who has since left",
  "listBusiness.coManagers.invitedOn": "Invitation sent {date}",
  "listBusiness.coManagers.editingSince": "Helping out since {date}",
  "listBusiness.coManagers.removeCta": "Remove",
  "listBusiness.coManagers.cancelInviteCta": "Cancel invitation",
  "listBusiness.coManagers.removeConfirm":
    "Take <b>{name}</b> off this listing? Everything they added stays, and you can ask them again whenever you like.",
  "listBusiness.coManagers.cancelInviteConfirm":
    "Cancel the invitation to <b>{name}</b>? You can send it again whenever you like.",
  "listBusiness.coManagers.keepCta": "Go back",
  "listBusiness.coManagers.removeYes": "Remove",
  "listBusiness.coManagers.cancelInviteYes": "Cancel invitation",
  "listBusiness.coManagers.empty.title": "Just you for now",
  "listBusiness.coManagers.empty.descriptionOwner":
    "Nobody else can edit this listing yet. Invite someone below when you would like a hand.",
  "listBusiness.coManagers.empty.descriptionCoManager":
    "Nobody else is looking after this listing right now.",
  "listBusiness.coManagers.removedToast": "They no longer edit this listing.",
  "listBusiness.coManagers.removeError":
    "We couldn't make that change just now. Try again.",
  "listBusiness.coManagers.removeErrorTitle": "We couldn't remove that person",
  "listBusiness.coManagers.cause.gone":
    "That seat no longer exists. Refresh to see who helps run this listing now.",
  "listBusiness.coManagers.inviteHeading": "Invite someone to help",
  "listBusiness.coManagers.inviteIntro":
    "Pick someone you are connected to and send the invitation. Nothing changes for them until they accept.",
  "listBusiness.coManagers.seats":
    "{used} of {cap} places taken. An invitation holds a place while it waits for an answer.",
  "listBusiness.coManagers.seatsFullNotice":
    "All the places are taken. Remove someone, or cancel an invitation, to free one up.",
  "listBusiness.coManagers.searchPlaceholder":
    "Search your connections by name",
  "listBusiness.coManagers.loadingConnections":
    "Finding the people you are connected to.",
  "listBusiness.coManagers.noConnections":
    "You can invite anyone you are connected to. Once you have connections, they show up here.",
  "listBusiness.coManagers.allListedHelping":
    "Everyone who matches already helps run this listing or has an invitation waiting.",
  "listBusiness.coManagers.connectionsLoadError":
    "Your connections didn't load.",
  "listBusiness.coManagers.sendCta": "Send invitation",
  "listBusiness.coManagers.sendingCta": "Sending...",
  "listBusiness.coManagers.invitedToast": "Invitation sent.",
  "listBusiness.coManagers.error.self":
    "This listing is already yours to edit.",
  "listBusiness.coManagers.error.seatsFull":
    "All the places are taken. Remove someone, or cancel an invitation, to free one up.",
  "listBusiness.coManagers.error.alreadyThere":
    "That member already has a place here, or an invitation waiting.",
  "listBusiness.coManagers.error.generic":
    "We couldn't send that invitation. Try again.",
  "listBusiness.coManagers.stepDownHeading": "Step down from this listing",
  "listBusiness.coManagers.stepDownIntro":
    "You can hand this back whenever you like. Everything you added stays with the listing.",
  "listBusiness.coManagers.stepDownCta": "Step down",
  "listBusiness.coManagers.stepDownConfirm":
    "Stop helping with {name}? Your access ends straight away, and only the owner can bring you back.",
  "listBusiness.coManagers.stepDownCancel": "Go back",
  "listBusiness.coManagers.stepDownYes": "Yes, step down",
  "listBusiness.coManagers.leftToast": "You no longer help with {name}.",
  "listBusiness.coManagers.leaveError":
    "We couldn't do that just now. Try again.",
  "listBusiness.coManagers.leaveErrorTitle": "We couldn't step you down",
  "listBusiness.coManagerInvites.errorTitle": "We couldn't send your answer",
  "listBusiness.coManagerInvites.cause.gone":
    "This invitation or the listing is no longer there. Refresh the page to see what is waiting for you.",
  "listBusiness.coManagerInvites.cause.alreadyAnswered":
    "This invitation has already been answered. Refresh the page to see where it stands.",
  "listBusiness.ownerOffers.errorTitle": "We couldn't send your answer",
  "listBusiness.ownerOffers.cause.gone":
    "This offer or the listing is no longer there. Refresh the page to see what is waiting for you.",
  "listBusiness.ownerOffers.cause.alreadyAnswered":
    "This offer has already been answered. Refresh the page to see where it stands.",
  "listBusiness.ownerOffers.cause.claimedSince":
    "Somebody else claimed this listing after the offer was made, so it can no longer be accepted. Decline it to clear it from your list.",
  "listBusiness.coManagers.banner.title": "You help run this listing",
  "listBusiness.coManagers.banner.titleNamed": "You help {name} run {listing}",
  "listBusiness.coManagers.banner.body":
    "You can change everything about the business: what it says, its hours, photos, services, access answers, and the replies to reviews. The owner's own contact details and profile choices stay private to them, and deleting the listing or changing who can edit it stays with them too.",
  "listBusiness.coManagers.roleFieldLabel": "Role shown on the listing",
  "listBusiness.coManagers.roleFieldHelper":
    "The job title printed beside the business on its public page.",
  "listBusiness.coManagers.ownerPrivateNotice":
    "The owner's name, short bio, contact email and profile choices are private to them. They are not shown here, and nothing you save changes them.",

  // ── Accessibility vocabulary. The six questions are fixed and shared with
  //    the API, which stores their slugs verbatim.
  "listBusiness.accessibility.question.stepFree.label": "Step-free entrance",
  "listBusiness.accessibility.question.stepFree.help":
    "Someone can get from the street to the door without steps.",
  "listBusiness.accessibility.question.stepFree.labelMobile":
    "Step-free throughout",
  "listBusiness.accessibility.question.stepFree.helpMobile":
    "No steps at the meeting spot, the place of work, or anywhere along the route.",
  "listBusiness.accessibility.question.interior.label":
    "Wheelchair-accessible inside",
  "listBusiness.accessibility.question.interior.help":
    "There is room to move around and reach the main area in a wheelchair.",
  "listBusiness.accessibility.question.interior.labelMobile":
    "Wheelchair users can take part throughout",
  "listBusiness.accessibility.question.interior.helpMobile":
    "Someone in a wheelchair can join in from start to finish.",
  "listBusiness.accessibility.question.accessibleToilet.label":
    "Accessible toilet",
  "listBusiness.accessibility.question.accessibleToilet.help":
    "A toilet with the space and the fittings a wheelchair user needs.",
  "listBusiness.accessibility.question.genderNeutralToilet.label":
    "Gender-neutral toilet",
  "listBusiness.accessibility.question.genderNeutralToilet.help":
    "At least one toilet nobody has to pick a gendered door for.",
  "listBusiness.accessibility.question.quietHours.label":
    "Quiet, low-sensory hours",
  "listBusiness.accessibility.question.quietHours.help":
    "Regular times with the music down and the lights low.",
  "listBusiness.accessibility.question.quietHours.labelMobile":
    "Quiet, low-sensory option",
  "listBusiness.accessibility.question.quietHours.helpMobile":
    "A calmer time or a quieter version people can ask for.",
  "listBusiness.accessibility.question.assistanceAnimals.label":
    "Assistance animals welcome",
  "listBusiness.accessibility.question.assistanceAnimals.help":
    "Guide dogs and other assistance animals can come in. A pets policy is a separate question.",
  "listBusiness.accessibility.question.assistanceAnimals.helpMobile":
    "Guide dogs and other assistance animals can come along.",
  "listBusiness.accessibility.introOnline":
    "Four questions about how easy it is to buy from you or join in. Answer what you know.",
  "listBusiness.accessibility.introMobile":
    "Four questions someone might need answered before they decide whether they can join in. Answer what you know.",
  "listBusiness.accessibility.question.imageDescriptions.label":
    "Image descriptions on products",
  "listBusiness.accessibility.question.imageDescriptions.help":
    "Product photos come with written descriptions a screen reader can read out.",
  "listBusiness.accessibility.question.videoCaptions.label":
    "Captions on videos and classes",
  "listBusiness.accessibility.question.videoCaptions.help":
    "Videos and live classes have captions.",
  "listBusiness.accessibility.question.sizeInclusive.label":
    "Size-inclusive range",
  "listBusiness.accessibility.question.sizeInclusive.help":
    "Clothing and gear come in a wide range of sizes.",
  "listBusiness.accessibility.question.plainLanguage.label":
    "Plain-language booking and checkout",
  "listBusiness.accessibility.question.plainLanguage.help":
    "Booking and paying take short, clearly worded steps.",

  // Reader wording on the public page; owner wording in the editor.
  "listBusiness.accessibility.answer.yes.reader": "Yes",
  "listBusiness.accessibility.answer.yes.owner": "Yes",
  "listBusiness.accessibility.answer.no.reader": "No",
  "listBusiness.accessibility.answer.no.owner": "No",
  "listBusiness.accessibility.answer.unknown.reader": "Nobody has told us",
  "listBusiness.accessibility.answer.unknown.owner": "Not sure yet",

  "listBusiness.accessibility.intro":
    "Six questions someone might need answered before they decide whether they can come. Answer what you know.",
  "listBusiness.accessibility.reassurance":
    "An honest no is useful. Someone who uses a wheelchair would far rather read that there are two steps at your door than turn up and find out. Nothing here counts against your listing.",
  "listBusiness.accessibility.reassuranceOnline":
    "An honest no is useful. Someone who relies on captions would far rather read that a class has none than sign up and find out. Nothing here counts against your listing.",
  "listBusiness.accessibility.reassuranceMobile":
    "An honest no is useful. Someone who uses a wheelchair would far rather read that the route has steps than turn up and find out. Nothing here counts against your listing.",
  "listBusiness.accessibility.noteLabel": "Anything else worth knowing",
  "listBusiness.accessibility.noteHint":
    "The details a checklist cannot hold. Say what someone would actually meet at the door.",
  "listBusiness.accessibility.noteHintOnline":
    "The details a checklist cannot hold. Say what someone would actually meet when they buy from you or join in.",
  "listBusiness.accessibility.noteHintMobile":
    "The details a checklist cannot hold. Say what someone would actually meet on the day.",
  "listBusiness.accessibility.notePlaceholder":
    "Two steps at the front door and staff will help with the ramp. Ring the bell on the left.",
  "listBusiness.accessibility.notePlaceholderOnline":
    "Every product photo has a description, and the live classes have captions. Sizes run from XS to 4XL.",
  "listBusiness.accessibility.notePlaceholderMobile":
    "The walk climbs two steep hills, and we stop for a sit-down halfway. The meeting spot is step-free.",

  // ── Priced services, owner side.
  "listBusiness.services.intro":
    "What you sell and what it costs. Your price band stays the quick signal; this is where you say what it buys. Leave it empty if prices do not work that way for you.",
  "listBusiness.services.empty":
    "Nothing listed yet. Add a row for each thing you want people to see a price for.",
  "listBusiness.services.addCta": "Add a service",
  "listBusiness.services.addHint":
    "Optional. Most listings do well with a handful.",
  "listBusiness.services.ceilingHint":
    "That is the limit of {count}. A longer price list belongs on your own site.",
  "listBusiness.services.nameLabel": "What it is",
  "listBusiness.services.namePlaceholder": "Consultation, first session",
  "listBusiness.services.nameError":
    "Give this row a name, or clear the price to remove it.",
  "listBusiness.services.priceLabel": "What it costs",
  "listBusiness.services.pricePlaceholder": "From 25 EUR, sliding scale",
  "listBusiness.services.priceError":
    "Say what it costs. Anything true works: a number, a range, or a sliding scale.",
  "listBusiness.services.noteLabel": "One line of detail",
  "listBusiness.services.noteHint": "Optional.",
  "listBusiness.services.notePlaceholder":
    "45 minutes, includes a follow-up message",
  "listBusiness.services.unnamedRow": "row {position}",
  "listBusiness.services.moveUp": "Move {name} up",
  "listBusiness.services.moveDown": "Move {name} down",
  "listBusiness.services.remove": "Remove {name}",

  // ── Services or a menu, owner side.
  "listBusiness.pricing.modeLabel": "What your page shows",
  "listBusiness.pricing.mode.services": "Services",
  "listBusiness.pricing.mode.menu": "Menu",
  "listBusiness.pricing.mode.shop": "In the shop",
  "listBusiness.shop.intro":
    "Up to six things you sell, each with a price in your own words. A photo and a link are optional.",
  "listBusiness.shop.empty":
    "No items yet. Add the things people come to your shop for.",
  "listBusiness.shop.addCta": "Add an item",
  "listBusiness.shop.addHint":
    "Optional. A photo helps an item stand out on your page.",
  "listBusiness.shop.ceilingHint": "That is the limit of {count} items.",
  "listBusiness.shop.nameLabel": "Item",
  "listBusiness.shop.namePlaceholder": "Risograph zine, issue 4",
  "listBusiness.shop.nameError": "Give this item a name.",
  "listBusiness.shop.priceLabel": "Price",
  "listBusiness.shop.pricePlaceholder": "12 EUR",
  "listBusiness.shop.linkLabel": "Link",
  "listBusiness.shop.linkHint": "Optional. Where to buy this one.",
  "listBusiness.shop.linkPlaceholder": "yourshop.pt/zine-4",
  "listBusiness.shop.photoLabel": "Photo",
  "listBusiness.shop.photoLabelNamed": "Photo for {name}",
  "listBusiness.shop.photoPlaceholder": "Add a photo of this item",
  "listBusiness.shop.altLabel": "Describe the photo",
  "listBusiness.shop.unnamedRow": "item {position}",
  "listBusiness.pricing.keptHint":
    "Whatever you typed in the others stays saved. Only one shows on your page at a time.",

  // ── The menu, owner side.
  "listBusiness.menu.intro":
    "What you serve and what it costs. Group it the way your menu reads: drinks, small plates, brunch. Pick one currency for the whole menu, then type each price as a number.",
  "listBusiness.menu.currencyLabel": "Currency for the whole menu",
  "listBusiness.menu.currencyHint": "Every price below uses this currency.",
  "listBusiness.menu.empty":
    "No sections yet. Add one for each part of your menu, like drinks or brunch.",
  "listBusiness.menu.addSectionCta": "Add a section",
  "listBusiness.menu.addSectionHint":
    "Optional. You can also skip the typing and add your menu as a file or a link below.",
  "listBusiness.menu.sectionCeilingHint":
    "That is the limit of {count} sections.",
  "listBusiness.menu.itemCeilingHint":
    "That is the limit of {count} items across the whole menu. The rest can go in your menu file.",
  "listBusiness.menu.sectionTitleLabel": "Section name",
  "listBusiness.menu.sectionTitlePlaceholder": "Drinks",
  "listBusiness.menu.sectionTitleError": "Give this section a name.",
  "listBusiness.menu.unnamedSection": "section {position}",
  "listBusiness.menu.moveSectionUp": "Move {name} up",
  "listBusiness.menu.moveSectionDown": "Move {name} down",
  "listBusiness.menu.removeSection": "Remove {name}",
  "listBusiness.menu.removeSectionConfirmTitle": "Remove {name}?",
  "listBusiness.menu.removeSectionConfirmBody":
    "This removes the section and everything listed in it.",
  "listBusiness.menu.removeSectionConfirmCta": "Remove section",
  "listBusiness.menu.addSubsectionCta": "Add a sub-section",
  "listBusiness.menu.subsectionsHint":
    "Optional. Split a section further, like Red, White and Rosé under Wines.",
  "listBusiness.menu.subsectionCeilingHint":
    "That is the limit of {count} sub-sections in this section.",
  "listBusiness.menu.subsectionTitleLabel": "Sub-section name",
  "listBusiness.menu.subsectionTitlePlaceholder": "Red",
  "listBusiness.menu.subsectionTitleError": "Give this sub-section a name.",
  "listBusiness.menu.unnamedSubsection": "sub-section {position}",
  "listBusiness.menu.moveSubsectionUp": "Move {name} up",
  "listBusiness.menu.moveSubsectionDown": "Move {name} down",
  "listBusiness.menu.removeSubsection": "Remove {name}",
  "listBusiness.menu.removeSubsectionConfirmTitle": "Remove {name}?",
  "listBusiness.menu.removeSubsectionConfirmBody":
    "This removes the sub-section and everything listed in it.",
  "listBusiness.menu.removeSubsectionConfirmCta": "Remove sub-section",
  "listBusiness.menu.itemPriceGlassLabel": "Per glass",
  "listBusiness.menu.itemPriceBottleLabel": "Per bottle",
  "listBusiness.menu.itemPriceGlassPlaceholder": "4.50",
  "listBusiness.menu.itemPriceBottlePlaceholder": "22.00",
  "listBusiness.menu.priceGlassBottleGroup":
    "Price per glass and per bottle, both optional",
  "listBusiness.menu.itemPriceGlassFormatError":
    "Add digits to the per glass price, like 4.50.",
  "listBusiness.menu.itemPriceBottleFormatError":
    "Add digits to the per bottle price, like 22.00.",
  "listBusiness.menu.addItemCta": "Add an item",
  "listBusiness.menu.itemNameLabel": "What it is",
  "listBusiness.menu.itemNamePlaceholder": "Flat white",
  "listBusiness.menu.subsectionItemNamePlaceholder": "Douro Reserva",
  "listBusiness.menu.subsectionItemDetailPlaceholder":
    "Dark fruit, long finish",
  "listBusiness.menu.itemNameError":
    "Give this item a name, or clear the price to remove it.",
  "listBusiness.menu.itemPriceLabel": "What it costs",
  "listBusiness.menu.itemPricePlaceholder": "2.50",
  "listBusiness.menu.itemPriceError":
    "Type what it costs as a number, like 2.50.",
  "listBusiness.menu.itemPriceFormatError":
    "A price needs at least one digit, like 2.50.",
  "listBusiness.menu.itemPriceLegacyHint":
    "Saved as text: '{price}'. It shows on your page as written until you type a number here.",
  "listBusiness.menu.itemDescriptionLabel": "One line of detail",
  "listBusiness.menu.itemDescriptionHint": "Optional.",
  "listBusiness.menu.itemDescriptionPlaceholder":
    "Double shot, whole or oat milk",
  "listBusiness.menu.unnamedItem": "item {position}",
  "listBusiness.menu.moveItemUp": "Move {name} up",
  "listBusiness.menu.moveItemDown": "Move {name} down",
  "listBusiness.menu.removeItem": "Remove {name}",
  "listBusiness.menu.dietaryLabel": "Always true of this item",
  "listBusiness.menu.dietaryHint":
    "Only tick what is always true. 'Gluten-free on request' belongs in the line of detail.",
  "listBusiness.menu.dietary.vegan": "Vegan",
  "listBusiness.menu.dietary.vegetarian": "Vegetarian",
  "listBusiness.menu.dietary.glutenFree": "Gluten-free",
  "listBusiness.menu.dietary.alcoholFree": "Alcohol-free",
  "listBusiness.menu.fileHeading": "Your full menu",
  "listBusiness.menu.fileHint":
    "Got a menu PDF or a photo of the board? Add it here, and people can open the full thing.",
  "listBusiness.menu.fileAddCta": "Add a PDF or photo",
  "listBusiness.menu.fileReplaceCta": "Replace",
  "listBusiness.menu.fileRemoveCta": "Remove",
  "listBusiness.menu.fileUploading": "Uploading",
  "listBusiness.menu.fileError.type":
    "That file type will not work. Use a PDF, JPG, PNG or WebP.",
  "listBusiness.menu.fileError.size":
    "That file is over {max}. Try a smaller PDF or a photo.",
  "listBusiness.menu.fileError.upload":
    "The upload did not go through. Try again.",
  "listBusiness.menu.fileError.rejected":
    "Our storage didn't accept this file. Use a PDF, JPG, PNG or WebP and try again.",
  "listBusiness.menu.fileError.tooManyUploads":
    "You've uploaded a lot of files in a short time. Wait a minute, then try again.",
  "listBusiness.menu.linkLabel": "Menu on your own site",
  "listBusiness.menu.linkHint":
    "Optional. A link to the menu you already keep up to date.",
  "listBusiness.menu.linkPlaceholder": "https://yoursite.pt/menu",
  "listBusiness.menu.linkError":
    "That does not look like a web address. Try something like yoursite.pt/menu.",

  // ── The owner's pause. A different question from the trading state above
  //    it: this is about whether the LISTING is shown, and it says nothing
  //    about whether the business is open.
  "listBusiness.visibility.heading": "Showing in the directory",
  "listBusiness.visibility.intro":
    "Take your listing out of the directory for a while and put it back whenever you want. Everything stays where it is while it is away.",
  "listBusiness.visibility.distinction":
    "This is a different thing from the trading status above. Temporarily closed keeps you in the directory and tells people you are shut for now. Pausing takes the listing out of browse, search and the map, and says nothing about whether you are open.",
  "listBusiness.visibility.state.showing.title": "Your listing is showing",
  "listBusiness.visibility.state.showing.sub":
    "People can find it in browse, search and the map.",
  "listBusiness.visibility.state.hidden.title": "Your listing is paused",
  "listBusiness.visibility.state.hidden.sub":
    "It is out of browse, search and the map right now. Nobody can find it in the directory until you put it back.",
  "listBusiness.visibility.hiddenSince": "Paused {when}",
  "listBusiness.visibility.kept.reviews":
    "Your reviews, ratings and replies stay exactly as they are.",
  "listBusiness.visibility.kept.content":
    "Photos, hours, contacts and any badges you have are all kept.",
  "listBusiness.visibility.kept.reversible":
    "You can put it back at any time, and it returns whole.",
  "listBusiness.visibility.hideCta": "Pause this listing",
  "listBusiness.visibility.showCta": "Show it again",
  "listBusiness.visibility.applying": "Updating…",
  "listBusiness.visibility.saved.hidden":
    "Your listing is paused. It is out of the directory until you put it back.",
  "listBusiness.visibility.saved.shown":
    "Your listing is back in the directory.",
  "listBusiness.visibility.saveError":
    "Couldn't update this. Please try again.",
  "listBusiness.visibility.banner.title": "This listing is paused",
  "listBusiness.visibility.banner.body":
    "It is out of browse, search and the map right now. Your edits will save as normal, and nobody will see them until you show the listing again.",

  // ── The affirming baseline, agreed to once at submission. Absent from the
  //    update payload on purpose: there is no edit that un-agrees to it.
  "listBusiness.baseline.title":
    "The one thing <em>every listing agrees to.</em>",
  "listBusiness.baseline.body":
    "Businesses in this directory commit to welcoming and serving LGBTQ+ people, and to dealing with it when someone in their space falls short. That commitment is what makes this list worth reading.",
  "listBusiness.baseline.scope":
    "It is about how you treat the people you serve. It gives nobody permission to turn a person away over who they are.",
  "listBusiness.baseline.agreeTitle": "We agree to this",
  "listBusiness.baseline.agreeSub":
    "Required. Every listing in the directory has agreed to the same thing.",
  "listBusiness.baseline.noticeTitle":
    "You agreed to the affirming baseline when this listing was created.",
  "listBusiness.baseline.noticeBody":
    "It stands for as long as the listing does, so there is nothing to change here. Every business in the directory has agreed to the same thing.",

  // ── Server draft for the owner editor. It OFFERS the listing_edit creator
  //    draft; the form stays exactly what the live listing holds until the
  //    owner presses restore, so nothing published is ever quietly replaced.
  "listBusiness.editor.restore.title": "You have unsaved changes from {when}",
  "listBusiness.editor.restore.sub":
    "We kept them as a draft. Your live listing has not changed.",
  "listBusiness.editor.restore.serverChanged":
    "Careful: this listing has been updated since those changes were saved, so bringing them back would replace the newer wording.",
  "listBusiness.editor.restore.restoreCta": "Bring them back",
  "listBusiness.editor.restore.discardCta": "Discard them",
  "listBusiness.editor.restore.justNow": "a moment ago",
  "listBusiness.editor.restore.unknownWhen": "an earlier session",
  "listBusiness.editor.restore.discardError":
    "We couldn't discard the saved edits. Try again",
  "listBusiness.editor.draftClearError":
    "Your edits are saved. We couldn't delete their draft copy, and it goes by itself within 90 days",
  // CreatorDraftNotice beside the listing editor's save state
  "creatorDraftNote.body":
    "Our team can see your edits before you save them, so we can help if you get stuck",
  // Restore review: the diff a saved draft would bring back, per area.
  "listBusiness.editor.restore.review.title":
    "Bring back your unsaved changes?",
  "listBusiness.editor.restore.review.sub":
    "Saved {when}. Tick the areas you want back.",
  "listBusiness.editor.restore.review.selectAll": "Select all",
  "listBusiness.editor.restore.review.clearAll": "Clear all",
  "listBusiness.editor.restore.review.changeCount_one": "{count} change",
  "listBusiness.editor.restore.review.changeCount_other": "{count} changes",
  "listBusiness.editor.restore.review.areaKept":
    "Left out: this area stays as it is now, and its saved changes are dropped from the draft.",
  "listBusiness.editor.restore.review.legend.now": "On screen now",
  "listBusiness.editor.restore.review.legend.back": "Comes back",
  "listBusiness.editor.restore.review.legend.spoken":
    "Removed means on screen now; added means it comes back.",
  "listBusiness.editor.restore.review.removedPrefix": "removed:",
  "listBusiness.editor.restore.review.addedPrefix": "added:",
  "listBusiness.editor.restore.review.empty": "empty",
  "listBusiness.editor.restore.review.choiceChange":
    "{before} changes to {after}",
  "listBusiness.editor.restore.review.status.added": "Added",
  "listBusiness.editor.restore.review.status.removed": "Removed",
  "listBusiness.editor.restore.review.status.changed": "Changed",
  "listBusiness.editor.restore.review.paragraph": "Paragraph {position}",
  "listBusiness.editor.restore.review.keepCta": "Keep what's here",
  "listBusiness.editor.restore.review.confirmAll": "Bring them all back",
  "listBusiness.editor.restore.review.confirmNone":
    "Tick an area to bring it back",
  "listBusiness.editor.restore.review.confirmSome_one":
    "Bring back {count} area",
  "listBusiness.editor.restore.review.confirmSome_other":
    "Bring back {count} areas",
  "listBusiness.editor.restore.review.emptyState":
    "Nothing here differs from what's on screen now.",
  "listBusiness.editor.restore.review.discardCta": "Discard the saved copy",
  "listBusiness.editor.restore.review.closeCta": "Close",
  "listBusiness.editor.restore.diff.field.name": "Business name",
  "listBusiness.editor.restore.diff.field.cats": "Categories",
  "listBusiness.editor.restore.diff.field.catsOrder":
    "Category order (the first is the main one)",
  "listBusiness.editor.restore.diff.field.hood": "Neighbourhood",
  "listBusiness.editor.restore.diff.field.badge": "Who runs it",
  "listBusiness.editor.restore.diff.field.evidence": "How it is queer-owned",
  "listBusiness.editor.restore.diff.field.price": "Price band",
  "listBusiness.editor.restore.diff.field.blurb": "Short description",
  "listBusiness.editor.restore.diff.field.tagline": "Tagline",
  "listBusiness.editor.restore.diff.field.whatItIs": "Description",
  "listBusiness.editor.restore.diff.field.langs": "Languages spoken",
  "listBusiness.editor.restore.diff.field.attributes": "Details and amenities",
  "listBusiness.editor.restore.diff.field.highlights": "Card highlights",
  "listBusiness.editor.restore.diff.field.entryMode": "How people get in",
  "listBusiness.editor.restore.diff.field.coverPolicy": "Entry",
  "listBusiness.editor.restore.diff.field.coverFreeBefore": "Free entry until",
  "listBusiness.editor.restore.diff.field.issuesNifInvoices":
    "Invoices with your NIF",
  "listBusiness.editor.restore.diff.field.inclusionPractices":
    "Inclusion practices",
  "listBusiness.editor.restore.diff.field.saferSpacePolicyUrl":
    "Safer-space policy link",
  "listBusiness.editor.restore.diff.field.langsOther": "Other languages",
  "listBusiness.editor.restore.diff.field.services": "Services and prices",
  "listBusiness.editor.restore.diff.field.pricingMode": "What your page shows",
  "listBusiness.editor.restore.diff.field.menu": "Menu",
  "listBusiness.editor.restore.diff.field.online": "Online only",
  "listBusiness.editor.restore.diff.field.address": "Address",
  "listBusiness.editor.restore.diff.field.mapPin": "Map pin",
  "listBusiness.editor.restore.diff.field.hours": "Opening hours",
  "listBusiness.editor.restore.diff.field.hoursNote": "Hours note",
  "listBusiness.editor.restore.diff.field.hoursExceptions":
    "Holiday and special-date hours",
  "listBusiness.editor.restore.diff.field.social": "Contact links",
  "listBusiness.editor.restore.diff.field.instagram": "Instagram",
  "listBusiness.editor.restore.diff.field.website": "Website",
  "listBusiness.editor.restore.diff.field.email": "Email",
  "listBusiness.editor.restore.diff.field.phone": "Phone",
  "listBusiness.editor.restore.diff.field.accessibility":
    "Accessibility answers",
  "listBusiness.editor.restore.diff.field.photos": "Photos",
  "listBusiness.editor.restore.diff.field.coverPhoto": "Cover photo",
  "listBusiness.editor.restore.diff.field.rel":
    "Your connection to the business",
  "listBusiness.editor.restore.diff.field.ownerName": "Your name",
  "listBusiness.editor.restore.diff.field.ownerRole":
    "Role shown on the listing",
  "listBusiness.editor.restore.diff.field.ownerBio": "About you",
  "listBusiness.editor.restore.diff.field.visibility": "Who can see your name",
  "listBusiness.editor.restore.diff.field.linkToProfile":
    "Link to your member profile",
  "listBusiness.editor.restore.diff.field.ownedBy": "Who owns and runs it",
  "listBusiness.editor.restore.diff.field.city": "Based in",
  "listBusiness.editor.restore.diff.field.hasOnlineShop": "Also sells online",
  "listBusiness.editor.restore.diff.field.onlineDetails":
    "How people buy from you",
  "listBusiness.editor.restore.diff.field.adultTermsAccepted": "18+ rules",
  "listBusiness.editor.restore.diff.field.mainLink": "Main link",
  "listBusiness.editor.restore.diff.field.moreLinks": "More links",
  "listBusiness.editor.restore.diff.field.fulfilment": "How people get it",
  "listBusiness.editor.restore.diff.field.pickupNote": "Pick-up note",
  "listBusiness.editor.restore.diff.field.shipsFrom": "Ships from",
  "listBusiness.editor.restore.diff.field.isVatIncluded":
    "Prices include VAT and import fees",
  "listBusiness.editor.restore.diff.field.payments": "Ways to pay",
  "listBusiness.editor.restore.diff.field.paymentsInPerson":
    "Ways to pay in person",
  "listBusiness.editor.restore.diff.field.sessionFormats": "Session formats",
  "listBusiness.editor.restore.diff.field.registration":
    "Professional registration",
  "listBusiness.editor.restore.diff.field.replyNote": "Replies and dispatch",
  "listBusiness.editor.restore.diff.field.shopItems": "Shop items",
  "listBusiness.editor.restore.diff.field.mobile": "Out and about",
  "listBusiness.editor.restore.diff.field.hasMeetingPoint": "Meeting point",
  "listBusiness.editor.restore.diff.field.whereYouWork": "Where you work",
  "listBusiness.editor.restore.diff.field.alsoTravelsTo": "Also travels to",
  "listBusiness.editor.restore.diff.field.byAppointment": "By appointment only",
  "listBusiness.editor.restore.diff.field.consentOuting":
    "Public listing confirmation",
  "listBusiness.editor.restore.diff.field.consentGuide":
    "Accuracy confirmation",
  "listBusiness.editor.restore.diff.value.yes": "Yes",
  "listBusiness.editor.restore.diff.value.no": "No",
  "listBusiness.editor.restore.diff.value.onScreen": "As it is on screen now",
  "listBusiness.editor.restore.diff.value.savedCopy": "As in your saved copy",
  "listBusiness.editor.restore.diff.pin.none": "Not on the map",
  "listBusiness.editor.restore.diff.pin.exact": "Pinned at the address",
  "listBusiness.editor.restore.diff.pin.approximate":
    "Pinned near the neighbourhood",
  "listBusiness.editor.restore.diff.pin.moved": "Pinned in a different spot",
  "listBusiness.editor.restore.diff.hours.interval": "{from} to {to}",
  "listBusiness.editor.restore.diff.hours.openNoTimes":
    "Open, times not set yet",
  "listBusiness.editor.restore.diff.hours.timeNotSet": "(time not set)",
  "listBusiness.editor.restore.diff.field.mainCategory": "Main category",
  "listBusiness.editor.restore.diff.row.untitled": "Untitled",
  "listBusiness.editor.restore.diff.row.exceptionWithNote": "{date} · {note}",
  "listBusiness.editor.restore.diff.row.menuItem": "{section}: {item}",
  "listBusiness.editor.restore.diff.row.menuSubsection":
    "{section} / {subsection}",
  "listBusiness.editor.restore.diff.row.menuSubsectionItem":
    "{section} / {subsection}: {item}",
  "listBusiness.editor.restore.diff.row.otherChange": "Some details differ",
  "listBusiness.editor.restore.diff.photo.wide": "Wide shot",
  "listBusiness.editor.restore.diff.photo.cover": "Cover photo",
  "listBusiness.editor.restore.diff.photo.d1": "Detail 1",
  "listBusiness.editor.restore.diff.photo.d2": "Detail 2",
  "listBusiness.editor.restore.diff.photo.vibe": "People and vibe",

  // ── Operating state: the business's own report about itself. Setting it
  //    never moves the moderation status and never triggers a re-review.
  "listBusiness.trading.groupAria": "Is this business still trading?",
  "listBusiness.trading.currently": "Right now",
  "listBusiness.trading.since": "set {when}",
  "listBusiness.trading.justNow": "a moment ago",
  "listBusiness.trading.unknownWhen": "some time ago",
  "listBusiness.trading.state.open.label": "Open as usual",
  "listBusiness.trading.state.open.desc":
    "Trading normally. Nothing extra appears on your page.",
  "listBusiness.trading.state.temporarilyClosed.label": "Temporarily closed",
  "listBusiness.trading.state.temporarilyClosed.desc":
    "Still listed everywhere, with a closed notice on your page.",
  "listBusiness.trading.state.moved.label": "Moved",
  "listBusiness.trading.state.moved.desc":
    "Still listed everywhere, with your new address on your page.",
  "listBusiness.trading.state.permanentlyClosed.label": "Closed for good",
  "listBusiness.trading.state.permanentlyClosed.desc":
    "Taken out of browse, search and the map.",
  "listBusiness.trading.noteLabel": "What should people know?",
  "listBusiness.trading.noteHint":
    "Shown on your listing, so keep it short and plain.",
  "listBusiness.trading.notePlaceholder":
    "Closed for refurbishment, back in September.",
  "listBusiness.trading.movedToLabel": "Where can people find you now?",
  "listBusiness.trading.movedToHint":
    "A move with no destination tells a reader nothing they had not already worked out at the door.",
  "listBusiness.trading.movedToPlaceholder": "Rua da Prata 42, Baixa",
  "listBusiness.trading.applyCta": "Update trading status",
  "listBusiness.trading.applying": "Updating…",
  "listBusiness.trading.applyHint":
    "This applies on its own, separately from the save button below.",
  "listBusiness.trading.saveError":
    "Couldn't update your trading status. Please try again.",
  "listBusiness.trading.saved.open": "Your listing is open as usual again.",
  "listBusiness.trading.saved.temporarily_closed":
    "Your listing now shows as temporarily closed.",
  "listBusiness.trading.saved.permanently_closed":
    "Your listing is marked closed for good.",
  "listBusiness.trading.saved.moved":
    "Your listing now shows your new address.",
  "listBusiness.trading.closeConfirm.title": "Mark {name} closed for good?",
  "listBusiness.trading.closeConfirm.lead":
    "This is the one status that takes your business out of the directory's results. Here is exactly what happens.",
  "listBusiness.trading.closeConfirm.removed":
    "It stops appearing in browse, search, the map and safe-space results.",
  "listBusiness.trading.closeConfirm.kept":
    "Your page stays reachable, so saved links, reviews and your closing notice all survive.",
  "listBusiness.trading.closeConfirm.reversible":
    "You can set it back to open whenever you like. Nothing is deleted.",
  "listBusiness.trading.closeConfirm.cancel": "Keep it listed",
  "listBusiness.trading.closeConfirm.confirm": "Yes, close it for good",
  "listBusiness.trading.cause.movedToListingNotYours":
    "You can only point to another listing you run.",
  "listBusiness.trading.cause.movedToListingNotLive":
    "That listing isn't live in the directory yet.",
  "listBusiness.trading.movedToListing.label":
    "Is your new place listed here too?",
  "listBusiness.trading.movedToListing.hint":
    "Pick its listing and your old page links straight to it.",
  "listBusiness.trading.movedToListing.none": "No listing on QueerPulse",
  "listBusiness.trading.movedToListing.empty":
    "You have no other live listing to link to yet. Once your new place is live here, you can link it from this page.",
  "listBusiness.trading.movedToListing.loadFailed":
    "Your other listings didn't load, so you can't link one right now. {cause}",

  // ── "Still accurate?": one cheap press that stamps the listing as vouched
  //    for by the person who runs it. Asked louder as the stamp ages.
  "listBusiness.confirmDetails.title.fresh": "These details are confirmed",
  "listBusiness.confirmDetails.title.ageing": "Are these details still right?",
  "listBusiness.confirmDetails.title.stale":
    "Nobody has checked these details in a while",
  "listBusiness.confirmDetails.lastConfirmed": "Last confirmed {when}.",
  "listBusiness.confirmDetails.never":
    "You have never confirmed them, so visitors only have the day you wrote them.",
  "listBusiness.confirmDetails.scope":
    "That covers your hours, address, contacts, amenities and how people get in.",
  "listBusiness.confirmDetails.justNow": "a moment ago",
  "listBusiness.confirmDetails.unknownWhen": "some time ago",
  "listBusiness.confirmDetails.cta": "Still accurate",
  "listBusiness.confirmDetails.saving": "Saving…",
  "listBusiness.confirmDetails.toast":
    "Thanks. Your listing is stamped as checked today.",
  "listBusiness.confirmDetails.error":
    "Couldn't record that just now. Please try again.",
  "listBusiness.confirmDetails.errorTitle": "We couldn't confirm your details",

  // ── Dated overrides of the weekly hours grid (owner editor only).
  "listBusiness.hoursExceptions.heading": "Dates that are different",
  "listBusiness.hoursExceptions.hint":
    "Holidays, a summer break, one late night. Each date here overrides your weekly grid on that day.",
  "listBusiness.hoursExceptions.empty":
    "No dated exceptions yet, so your weekly hours apply every week.",
  "listBusiness.hoursExceptions.addCta": "Add a date",
  "listBusiness.hoursExceptions.clearPastCta_one": "Remove 1 past date",
  "listBusiness.hoursExceptions.clearPastCta_other":
    "Remove {count} past dates",
  "listBusiness.hoursExceptions.count": "{used} of {max} dates",
  "listBusiness.hoursExceptions.capReached":
    "That is the limit of {max} dates. Remove one to add another.",
  "listBusiness.hoursExceptions.dateLabel": "Date",
  "listBusiness.hoursExceptions.untitledDate": "this date",
  "listBusiness.hoursExceptions.pastTag": "Past",
  "listBusiness.hoursExceptions.removeAria": "Remove the exception for {date}",
  "listBusiness.hoursExceptions.noteAria": "Label for {date}",
  "listBusiness.hoursExceptions.notePlaceholder":
    "Christmas Eve, closing early",
  "listBusiness.hoursExceptions.problem.date":
    "Give a real calendar date, like 2026-12-24.",
  "listBusiness.hoursExceptions.problem.duplicate":
    "There is already an entry for this date. Edit that one instead.",
  "listBusiness.hoursExceptions.problem.intervals":
    "An open date needs at least one window, and its times cannot match or overlap.",

  // ── Shared hub back-link label (Governance section) ────────────────────
  "hub.governanceLabel": "Governance",

  // ── Roadmap — page chrome. Shipped/building/planned items, top ideas and
  //    vote counts are the live backlog — left English; see the sweep
  //    report.
  "roadmap.meta.title": "The QueerPulse roadmap: shipped, building, planned",
  "roadmap.meta.description":
    "See what QueerPulse has shipped, what a small Lisbon team is building right now, and what's planned next, plus how to submit and vote on ideas.",
  "roadmap.hero.eyebrow": "What we're building",
  "roadmap.hero.title": "The <em>roadmap</em>",
  "roadmap.hero.sub":
    "QueerPulse is built by a small team in Lisbon. Here's what we're working on, what's shipped, and what you can vote on next.",
  "roadmap.hero.stat.shipped_one": "shipped this year",
  "roadmap.hero.stat.shipped_other": "shipped this year",
  "roadmap.hero.stat.building_one": "in progress",
  "roadmap.hero.stat.building_other": "in progress",
  "roadmap.hero.stat.planned_one": "planned",
  "roadmap.hero.stat.planned_other": "planned",
  "roadmap.col.done": "Done",
  "roadmap.col.buildingNow": "Building now",
  "roadmap.col.planned": "Planned",
  "roadmap.card.memberRequested": "Member requested",
  "roadmap.card.progressAria": "{name} progress",
  "roadmap.card.mostWanted": "Most wanted",
  "roadmap.card.votesSuffix": "votes",
  "roadmap.card.committed": "Committed",
  "roadmap.card.slipNote": "Moved from {from} to {to}: {reason}",
  "roadmap.card.plannedFeatures": "Planned features",
  "roadmap.shape.title": "Have an <em>idea?</em>",
  "roadmap.shape.sub":
    "We read every suggestion. The most-voted ideas move up the roadmap.",
  "roadmap.submitIdea.title": "Submit an idea",
  "roadmap.submitIdea.ariaLabel": "Your idea",
  "roadmap.submitIdea.placeholder":
    "What would make QueerPulse better for you?",
  "roadmap.submitIdea.cta": "Submit idea",
  "roadmap.submitIdea.toast.empty": "Write a few words first",
  "roadmap.submitIdea.toast.submitted": "Thanks, sent to the team for review",
  "roadmap.submitIdea.toast.error": "Couldn't submit your idea. Try again",
  "roadmap.submitIdea.toast.errorTitle": "We couldn't send your idea",
  "roadmap.submitIdea.cause.rateLimited":
    "You've sent a few ideas in the last minute. Wait a minute, then send the next one.",
  "roadmap.topIdeas.title": "Most requested ideas",
  "roadmap.topIdeas.voted": "Voted",
  "roadmap.topIdeas.vote": "Vote",
  "roadmap.topIdeas.toast.voted": "Vote recorded",
  "roadmap.topIdeas.toast.unvoted": "Vote removed",
  "roadmap.howWeDecide.title": "How we <em>decide</em>",
  "roadmap.howWeDecide.memberVotes.title": "Member votes",
  "roadmap.howWeDecide.memberVotes.desc":
    "The features you vote for rise to the top. We look at this weekly.",
  "roadmap.howWeDecide.safetyFirst.title": "Safety first",
  "roadmap.howWeDecide.safetyFirst.desc":
    "Every feature is reviewed for how it could be misused in a community like this.",
  "roadmap.howWeDecide.smallTeam.title": "Small team, careful pace",
  "roadmap.howWeDecide.smallTeam.desc":
    "We're two engineers and a designer. We'd rather build slowly and get it right.",
  "roadmap.someday.title": "Someday, <em>honestly</em>",
  "roadmap.someday.sub":
    "No date here, because a date would be a promise we can't keep yet. Still on our radar, vote to help one rise.",
  "roadmap.notBuilding.title": "Not building this, and <em>why</em>",
  "roadmap.notBuilding.sub":
    "The list most platforms hide. If we say no, you get a reason.",
  "roadmap.notBuilding.votesAsked_one": "{count} member had asked",
  "roadmap.notBuilding.votesAsked_other": "{count} members had asked",
  "roadmap.notBuilding.reason.scope.label": "Outside what we're building",
  "roadmap.notBuilding.reason.unsafe.label": "We can't build it safely",
  "roadmap.notBuilding.reason.capacity.label": "No capacity, honestly",
  "roadmap.notBuilding.reason.exists.label": "Already exists elsewhere",
  "roadmap.notBuilding.reason.harm.label": "The risk outweighs the value",
  "roadmap.subpageIndex.title": "Already shipped",
  "roadmap.subpageIndex.changelog.label": "Changelog",
  "roadmap.subpageIndex.changelog.blurb":
    "Every release, dated, what we've shipped so far.",

  // ── Press Archive — page chrome. Coverage headlines/sources/authors are
  //    real third-party press pieces (someone else's words) and stay
  //    English, same precedent as the Press Kit coverage section.
  "pressArchive.hero.backLabel": "Press Kit",
  "pressArchive.meta.title":
    "QueerPulse press archive: everything written about us",
  "pressArchive.meta.description":
    "Coverage of QueerPulse in third-party publications, indexed by year, including the critiques we disagreed with.",
  "pressArchive.hero.eyebrow": "Coverage archive · since 2024",
  "pressArchive.hero.title": "Everything written <em>about us.</em>",
  "pressArchive.hero.sub":
    "Pieces about QueerPulse in third-party publications, indexed by year. <em>Includes critiques we disagreed with.</em>",
  "pressArchive.stats.allTime": "Pieces all-time",
  "pressArchive.stats.languages": "Languages",
  "pressArchive.stats.thisYear": "This year",
  "pressArchive.search.placeholder": "Search title, source, author",
  "pressArchive.chip.all": "All · {count}",
  "pressArchive.chip.features": "Features · {count}",
  "pressArchive.chip.interviews": "Interviews · {count}",
  "pressArchive.chip.news": "News · {count}",
  "pressArchive.chip.critiques": "Critiques · {count}",
  "pressArchive.pinBadge": "Featured",
  "pressArchive.toast.opening": "Opening on {source}…",
  "pressArchive.loadingMore": "Loading older pieces…",
  "pressArchive.loadMoreCta": "Load older coverage",
  "pressArchive.endOfArchive": "That's the whole archive, 2022 to today.",
  "pressArchive.noResults": "No coverage matches those filters yet.",
  "pressArchive.live.title": "The press archive is being assembled",
  "pressArchive.live.body":
    "We're gathering the coverage properly before we publish it here. Working on a story? Reach the team through the press kit.",

  // ── Volunteering — page chrome. Org names/roles/descriptions/skills come
  //    from the live opportunities API (or its demo mock) — left English;
  //    the adapter composes a few chrome fragments (commitment label,
  //    stat/spot-row labels, confirmation sentence) which are also keyed
  //    here so live mode translates identically to demo.
  "volunteer.meta.title": "Volunteer with QueerPulse: pick a cause, pick hours",
  "volunteer.meta.description":
    "Browse QueerPulse volunteer opportunities by cause (rights, health, youth, housing, arts) and by time commitment, or post one for your own organisation.",
  "volunteer.filter.all": "All opportunities",
  "volunteer.filter.low": "Low commitment",
  "volunteer.filter.medium": "Medium commitment",
  "volunteer.filter.commitmentGroup": "Filter by commitment",
  "volunteer.filter.causeGroup": "Filter by cause",
  "volunteer.filter.commitmentTitle": "Time commitment",
  "volunteer.filter.causeTitle": "Cause",
  "volunteer.filter.anyCommitment": "Any commitment",
  "volunteer.filter.anyCause": "Any cause",
  "volunteer.filter.withCount_one": "{label}, {count} opportunity",
  "volunteer.filter.withCount_other": "{label}, {count} opportunities",
  "volunteer.resultCount_one": "{count} opportunity",
  "volunteer.resultCount_other": "{count} opportunities",
  "volunteer.filtersSheetLabel": "Filter opportunities",
  "volunteer.showResultsCta_one": "Show {count} opportunity",
  "volunteer.showResultsCta_other": "Show {count} opportunities",
  "volunteer.loadMoreError": "We couldn't load more opportunities.",
  // The volunteering cause taxonomy, one key set shared by the board's filter
  // chips, the post/edit form's picker and the label on a card. It replaced two
  // parallel sets ("volunteer.filter.*" and "postOpportunity.cause.*") that held
  // the same five strings twice. Order and tints live in `causes.data.ts`.
  "cause.rights": "LGBTQ+ Rights",
  "cause.health": "Health & Wellbeing",
  "cause.youth": "Youth",
  "cause.housing": "Housing",
  "cause.arts": "Arts & Culture",
  "cause.transCare": "Trans & gender care",
  "cause.elders": "Elders",
  "cause.mentalHealth": "Mental health & peer support",
  "cause.migration": "Migration & asylum",
  "cause.education": "Education & training",
  "cause.sport": "Sport & movement",
  "cause.communityEvents": "Community events",
  "cause.fundraising": "Fundraising & admin",
  "volunteer.hero.eyebrow": "Volunteer",
  "volunteer.hero.title":
    "Give your time to the <em>community</em> around you.",
  "volunteer.hero.sub":
    "You don't need to be an activist. You need two free hours and a willingness to show up. Below are organisations in Lisbon genuinely looking for people like you.",
  "volunteer.hero.note":
    "Opportunities are posted by the people running them. If one looks wrong, report it",
  "volunteer.hero.postCta": "Post an opportunity",
  "volunteer.guide.eyebrow": "New to organising?",
  "volunteer.guide.title": "Want to do <em>more</em> than a shift?",
  "volunteer.guide.body":
    "Our guide to organising better walks you from showing up once to bringing a skill, no experience needed.",
  "volunteer.guide.cta": "Read the activism guide",
  "volunteer.empty.noneTitle": "No opportunities posted yet",
  "volunteer.empty.noneDescription":
    "No organisations have posted roles here yet. If yours is looking for hands, be the first to put out the call.",
  "volunteer.empty.noneCta": "Post an opportunity",
  "volunteer.empty.filteredTitle": "No opportunities match those filters yet",
  "volunteer.empty.filteredDescription":
    "Try widening your search. There are plenty of ways to give your time, and new roles are added often.",
  "volunteer.empty.clearCta": "Clear filters",
  "volunteer.card.commitLow": "Low commitment",
  "volunteer.card.commitMedium": "Medium commitment",
  "volunteer.card.seeRole": "See the role",
  "volunteer.loadingMore": "Loading more opportunities…",
  "volunteer.loadMoreCta": "Load more opportunities",
  "volunteer.outro.title": "Want to connect <em>more deeply?</em>",
  "volunteer.outro.sub":
    "Find the change makers already working on the causes you care about.",
  "volunteer.outro.cta": "Meet the change makers",
  "volunteer.signups.title": "Who's signed up",
  "volunteer.signups.loading": "Loading signups…",
  "volunteer.signups.empty":
    "No-one's signed up yet. The first person will show up here.",
  "volunteer.signups.signedUp": "Signed up {when}",
  "volunteer.signups.closedTag": "This opportunity is closed",
  "volunteer.signups.closing": "Closing…",
  "volunteer.signups.closeCta": "Close opportunity",
  "volunteer.signups.reviewCta": "{count} to review",
  "volunteer.signups.memberFallback": "A member",

  // ── The volunteer's own confirmed contribution (SUS-05). Sessions and hours
  // a poster confirmed, never self-declared.
  "volunteer.contribution.title": "What you've contributed",
  "volunteer.contribution.loading": "Loading your volunteering…",
  "volunteer.contribution.sessions": "confirmed sessions",
  "volunteer.contribution.hours": "hours contributed",
  "volunteer.contribution.lastOne": "Most recent confirmed session: {when}",
  "volunteer.contribution.awaiting_one":
    "1 accepted signup is waiting for the poster to confirm the session.",
  "volunteer.contribution.awaiting_other":
    "{count} accepted signups are waiting for the poster to confirm the session.",
  "volunteer.contribution.empty":
    "Nothing confirmed yet. Once a poster records a session you turned up for, the hours land here.",
  "volunteer.contribution.note":
    "Hours are confirmed by whoever posted the opportunity, so this is a record someone else stands behind.",
  "volunteer.hero.manageCta": "Manage applicants",
  "volunteerManage.title": "Manage applicants",
  "volunteerManage.sub":
    "Review and decide on people who signed up for opportunities you posted, or that a community you organise posted.",
  "volunteerManage.loading": "Loading your opportunities…",
  "volunteerManage.empty":
    "You haven't posted any volunteer opportunities yet, and neither have the communities you organise.",
  "volunteerManage.loadingApplicants": "Loading applicants…",
  "volunteerManage.noApplicants": "No one has applied yet.",
  "volunteerManage.pendingCount": "{count} pending",
  "volunteerManage.status.pending": "Pending",
  "volunteerManage.status.accepted": "Accepted",
  "volunteerManage.status.declined": "Declined",
  "volunteerManage.accept": "Accept",
  "volunteerManage.decline": "Decline",

  // ── Volunteer session completion (SUS-05). The poster records what actually
  // happened, so hours are attested by someone other than the volunteer. No
  // copy here promises the volunteer a message: nothing sends one.
  "volunteerManage.completion.title": "Record the session",
  "volunteerManage.completion.attendedLabel": "Did they turn up?",
  "volunteerManage.completion.attendedYes": "They turned up",
  "volunteerManage.completion.attendedNo": "They did not turn up",
  "volunteerManage.completion.hoursLabel": "Hours contributed",
  "volunteerManage.completion.hoursHelper":
    "Up to 24 for one session. Quarter hours are fine.",
  "volunteerManage.completion.confirm": "Confirm session",
  "volunteerManage.completion.confirming": "Confirming…",
  "volunteerManage.completion.why":
    "Confirmed hours count towards the volunteer hours QueerPulse can report, and towards this member's recognition.",
  "volunteerManage.completion.error":
    "That didn't save. Check your connection and try again.",
  "volunteerManage.completion.cause.hours":
    "Those hours weren't accepted. Enter a number between 0 and 24 and try again.",
  "volunteerManage.completion.cause.ownSession":
    "Someone else has to confirm your own volunteer session. Ask another organiser to confirm it.",
  "volunteerManage.completion.alreadyDone":
    "This session was already confirmed.",
  "volunteerManage.completion.confirmedHours": "Confirmed: {hours} h on {when}",
  "volunteerManage.completion.confirmedNoShow":
    "Recorded as a no-show on {when}",
  "volunteerManage.decide.full":
    "Every spot is already filled, so this applicant can't be accepted.",
  "volunteerManage.decide.alreadyDecided":
    "This application was already decided.",

  // ── Post a Volunteer Opportunity — form chrome (all platform UI).
  "postOpportunity.hero.eyebrow": "Volunteer · Post a role",
  "postOpportunity.hero.title": "Post an <em>opportunity.</em>",
  "postOpportunity.hero.sub":
    "Looking for people to give their time? Describe the role honestly (the hours, the commitment, who it's good for) and it goes live on the volunteer board straight away.",
  "postOpportunity.toast.error":
    "Couldn't post your opportunity. Please try again.",
  "postOpportunity.toast.errorTitle": "We couldn't post your opportunity",
  "postOpportunity.cause.invalid":
    "Some details weren't accepted. An opportunity can link to one partner or one community. Check that link and the other fields, then try again.",
  "postOpportunity.success.title": "Your opportunity is",
  "postOpportunity.success.em": "posted.",
  "postOpportunity.success.closeLabel": "View the volunteer board",
  "postOpportunity.success.step1": "It's live on the volunteer board now",
  "postOpportunity.success.step2": "Members can sign up from the listing",
  "postOpportunity.success.step3":
    "You'll see everyone who signs up on the role's page",
  "postOpportunity.success.body":
    "Thank you for making room for someone to help. Interested volunteers can now find your role and express interest.",
  "postOpportunity.actions.posting": "Posting…",
  "postOpportunity.actions.submit": "Post opportunity",
  "postOpportunity.actions.cancel": "Cancel",
  "postOpportunity.tip1.title": "Be honest about the ask",
  "postOpportunity.tip1.body":
    "Volunteers stay when the commitment matches what you promised. Spell out the hours, the term, and any training up front.",
  "postOpportunity.tip2.title": "Say who it's good for",
  "postOpportunity.tip2.body":
    "The best roles name the person they need: their temperament as much as their CV. It helps the right people self-select in.",
  "postOpportunity.tip3.title": "What happens after you post",
  "postOpportunity.tip3.body":
    "Your role appears on the volunteer board immediately. Interested members sign up from the detail page, and you'll see the roster there.",
  "postOpportunity.commit.low.label": "Low commitment",
  "postOpportunity.commit.low.hint":
    "A couple of flexible hours a week, no fixed term.",
  "postOpportunity.commit.medium.label": "Medium commitment",
  "postOpportunity.commit.medium.hint":
    "A regular shift and a minimum term, consistency matters.",
  "postOpportunity.core.basicsHeading": "The basics",
  "postOpportunity.core.orgLabel": "Organisation",
  "postOpportunity.core.orgPlaceholder": "e.g. your organisation",
  "postOpportunity.core.orgModeLabel": "How to name the organisation",
  "postOpportunity.core.orgModeText": "Type a name",
  "postOpportunity.core.orgModeLink": "Link one I run",
  "postOpportunity.core.orgLinkHelper":
    "Partner organisations you maintain and communities you own or moderate. The one you pick is named on the post.",
  "postOpportunity.core.orgLinkGroupPartner": "My partner organisations",
  "postOpportunity.core.orgLinkGroupCommunity": "My communities",
  "postOpportunity.core.orgLinkGroupCurrent": "Linked to this post now",
  "postOpportunity.core.orgRequiredNote": "Required",
  "postOpportunity.core.roleLabel": "Role title",
  "postOpportunity.core.rolePlaceholder": "e.g. Community Outreach Volunteer",
  "postOpportunity.core.causeLabel": "Cause",
  "postOpportunity.core.causeHelper":
    "Pick up to {max}. The first one you pick is the one your card leads with.",
  "postOpportunity.core.causeHelperLead":
    "Pick up to {max}. Your card leads with {cause}.",
  "postOpportunity.core.commitLabel": "Commitment level",
  "postOpportunity.core.timePlaceHeading": "Time & place",
  "postOpportunity.core.timeLabel": "Time commitment",
  "postOpportunity.core.timePlaceholder": "e.g. 2–4 hrs/week",
  "postOpportunity.core.locationLabel": "Location",
  "postOpportunity.core.locationPlaceholder": "e.g. In-person · Lisbon",
  "postOpportunity.core.spotsLabel": "Spots available",
  "postOpportunity.core.spotsHelper":
    "How many volunteers can you take on for this role?",
  "postOpportunity.core.spotsPlaceholder": "e.g. 24",
  "postOpportunity.core.pitchHeading": "The pitch",
  "postOpportunity.core.descLabel": "Short description",
  "postOpportunity.core.descHelper":
    "One or two sentences shown on the listing card.",
  "postOpportunity.core.descPlaceholder":
    "What the volunteer will help with, in plain language.",
  "postOpportunity.core.skillsLabel": "Skills",
  "postOpportunity.core.skillsHelper":
    "Comma-separated, shown as hashtags on the card. Up to {maxCount}, {maxLength} characters each.",
  "postOpportunity.core.skillsPlaceholder":
    "Communication, Languages, Event support",
  "postOpportunity.edit.eyebrow": "Volunteer · Edit",
  "postOpportunity.edit.title": "Edit this <em>opportunity.</em>",
  "postOpportunity.edit.sub":
    "Update the details volunteers see on the listing.",
  "postOpportunity.edit.saveCta": "Save changes",
  "postOpportunity.missing.taskTitle": "Task {index} title",
  "postOpportunity.missing.commitmentLabel": "Commitment {index} label",
  "postOpportunity.missing.heading_one":
    "{count} field still to fill in before you can continue:",
  "postOpportunity.missing.heading_other":
    "{count} fields still to fill in before you can continue:",
  "postOpportunity.edit.saving": "Saving…",
  "postOpportunity.edit.saveAndCloseCta": "Save & close",
  "postOpportunity.edit.noChanges": "No changes to save yet.",
  "postOpportunity.edit.successToast": "Your changes are saved.",
  "postOpportunity.edit.errorToast":
    "Couldn't save your changes. Please try again.",
  "postOpportunity.edit.errorTitle": "We couldn't save your changes",
  "postOpportunity.cause.notPoster":
    "Only the person who posted this opportunity can change it.",
  "postOpportunity.cause.gone":
    "This opportunity is no longer there. It may have been removed. Go back to the list to see what's open.",
  "postOpportunity.edit.notAllowed":
    "You can only edit an opportunity you posted.",
  "postOpportunity.rich.summary": "Add more detail (optional)",
  "postOpportunity.rich.whyHeading": "Why it matters",
  "postOpportunity.rich.whyLabel": "Why this role matters",
  "postOpportunity.rich.whyHelper":
    "One paragraph per line. Up to {maxCount} paragraphs, {maxLength} characters each.",
  "postOpportunity.rich.whyPlaceholder":
    "What changes because someone shows up for this.",
  "postOpportunity.rich.goodForLabel": "Who's good for this",
  "postOpportunity.rich.goodForHelper":
    "One paragraph per line. Up to {maxCount} paragraphs, {maxLength} characters each.",
  "postOpportunity.rich.goodForPlaceholder":
    "The temperament and skills that fit, as much as the CV.",
  "postOpportunity.rich.tasksHeading": "What they'll actually do",
  "postOpportunity.rich.taskTitleAria": "Task {index} title",
  "postOpportunity.rich.taskTitlePlaceholder": "Task title",
  "postOpportunity.rich.taskDetailAria": "Task {index} detail",
  "postOpportunity.rich.taskDetailPlaceholder": "One line on what it involves",
  "postOpportunity.rich.taskRemoveAria": "Remove task {index}",
  "postOpportunity.rich.addTask": "Add a task",
  "postOpportunity.rich.commitmentsHeading": "The commitment, honestly",
  "postOpportunity.rich.commitLabelAria": "Commitment {index} label",
  "postOpportunity.rich.commitLabelPlaceholder": "e.g. 6-hour training",
  "postOpportunity.rich.commitDetailAria": "Commitment {index} detail",
  "postOpportunity.rich.commitDetailPlaceholder":
    "e.g. Two evenings before you start · required",
  "postOpportunity.rich.commitRemoveAria": "Remove commitment {index}",
  "postOpportunity.rich.addCommitment": "Add a commitment",
  "postOpportunity.rich.teamHeading": "Team & contact",
  "postOpportunity.rich.teamIntroLabel": "Intro to the team",
  "postOpportunity.rich.teamIntroPlaceholder":
    "e.g. 18 outreach volunteers active this quarter.",
  "postOpportunity.rich.teamLabel": "Team members",
  "postOpportunity.rich.teamHelper":
    "Pick from your connections. Each person gets an invite and appears on the team once they accept.",
  "postOpportunity.rich.teamPlaceholder": "Select connections or communities",
  "postOpportunity.rich.teamGroupConnections": "Connections",
  "postOpportunity.rich.teamGroupCommunities": "Communities",
  "postOpportunity.rich.teamEmpty":
    "Connect with people or join a community to add them here.",
  "postOpportunity.rich.applyRoleLabel": "Apply-as role label",
  "postOpportunity.rich.applyRoleHelper": "Defaults to “Role · Organisation”.",
  "postOpportunity.rich.applyRolePlaceholder":
    "Community Outreach · a local LGBTQ+ association",
  "postOpportunity.rich.handleLabel": "Contact handle",
  "postOpportunity.rich.handleHelper":
    "Where interested volunteers can reach you.",
  "postOpportunity.rich.handlePlaceholder": "@yourhandle or an email",

  // ── Volunteer Opportunity detail — page chrome. `opp.eyebrow` / `.urgent` /
  //    `.titleLead` / `.titleEm` / `.sub` / `.stats[].label` /
  //    `.spots[].label` / `.applyConfirm` / `.partner.text` / `.applyRole`
  //    come from the shared view-model the live adapter and the demo mock
  //    data both populate (`volunteering.adapters.tsx`,
  //    `volunteerOpportunities.dataA/B.tsx`) — NOT swept in this pass; fixing
  //    them means changing that shared type across the adapter + both demo
  //    data files, flagged in the sweep report as future work. Everything
  //    else on this page (headings, buttons, static labels) is chrome and is
  //    translated below.
  "volunteerDetail.backCta": "All volunteer opportunities",
  "volunteerDetail.backToCommunity": "Back to {community}",
  "volunteerDetail.meta.title":
    "{role} with {org}: volunteer through QueerPulse",
  "volunteerDetail.meta.loadingTitle": "Loading a volunteer role · QueerPulse",
  "volunteerDetail.error.alreadySignedUp":
    "You've already signed up for this role.",
  "volunteerDetail.error.full":
    "This opportunity just filled up, every spot is taken.",
  "volunteerDetail.error.closed":
    "This opportunity has closed, so it is no longer taking sign-ups.",
  "volunteerDetail.error.alreadyOrFull":
    "You've already signed up, or this opportunity is now full.",
  "volunteerDetail.error.generic":
    "Something went wrong sending your interest. Please try again.",
  "volunteerDetail.main.whyTitle": "Why this role <em>matters</em>",
  "volunteerDetail.main.tasksTitle": "What you'll <em>actually do</em>",
  "volunteerDetail.main.commitmentTitle": "The <em>commitment</em>, honestly",
  "volunteerDetail.main.goodForTitle": "Who's <em>good for this</em>",
  "volunteerDetail.main.teamTitle": "Who's <em>already in</em>",
  "volunteerDetail.main.teamSignedOutCta": "See who's on the team",
  "volunteerDetail.sidebar.appliedTitle": "You're <em>on the list.</em>",
  // PRD-262: shown when the reader is not yet connected to the poster, so the
  // button does not promise a message it will answer with a connection
  // request. PRD-260: the signed-out apply prompt on the now-public page.
  "volunteerDetail.sidebar.connectToMessage": "Connect with the team",
  "volunteerDetail.sidebar.signInToApply": "Sign in to apply",
  "volunteerDetail.sidebar.messageTeam": "Message the team",
  "volunteerDetail.sidebar.withdrawing": "Withdrawing…",
  "volunteerDetail.sidebar.withdraw": "Withdraw my interest",
  "volunteerDetail.sidebar.applyHeading": "Apply",
  "volunteerDetail.sidebar.spotsFilled": "Spots filled",
  "volunteerDetail.sidebar.roleFull": "This role is full",
  "volunteerDetail.sidebar.sending": "Sending your application…",
  "volunteerDetail.sidebar.applyCta": "Apply",
  "volunteerDetail.sidebar.askTeam": "Ask the team",
  "volunteerDetail.sidebar.footNote":
    "Returning volunteers: <a>use last year's profile</a> · skips the screen.",
  "volunteerDetail.sidebar.partnershipLabel": "In partnership with",
  "volunteerDetail.sidebar.partnershipLink": "About the partnership",
  "volunteerDetail.sidebar.communityLabel": "Organised with",
  "volunteerDetail.sidebar.communityLink": "About this community",
  "volunteerDetail.sidebar.editCta": "Edit this opportunity",
  "volunteerDetail.sidebar.notRightFit": "Not the right fit?",
  "volunteerDetail.sidebar.otherWays": "Other ways to help right now:",
  "volunteerDetail.signupModal.ariaLabel": "Apply to volunteer for {role}",
  "volunteerDetail.signupModal.eyebrow": "Your application",
  "volunteerDetail.signupModal.title": "Tell us why you'd be a good fit",
  "volunteerDetail.signupModal.sub":
    "A few sentences is plenty. The team reads every application.",
  "volunteerDetail.signupModal.noteLabel":
    "Why do you want to volunteer for this role?",
  "volunteerDetail.signupModal.notePlaceholder":
    "Share what draws you to this, or any relevant experience…",
  "volunteerDetail.signupModal.cancel": "Cancel",
  "volunteerDetail.signupModal.submit": "Send application",
  "volunteerDetail.signupModal.sending": "Sending…",
  "volunteerDetail.report.cta": "Report this opportunity",
  "volunteerDetail.report.ariaLabel": "Report the opportunity {role} at {org}",
  "volunteerDetail.chrome.eyebrow": "Volunteer · {org}",
  "volunteerDetail.chrome.recruiting": "Recruiting now",
  "volunteerDetail.chrome.closed": "Closed · not recruiting",
  "volunteerDetail.chrome.perWeek": "Per week",
  "volunteerDetail.chrome.commitment": "Commitment",
  "volunteerDetail.chrome.spotsOpen": "Spots still open",
  "volunteerDetail.chrome.role": "Role",
  "volunteerDetail.chrome.location": "Location",
  "volunteerDetail.chrome.partnerText": "In partnership with {name}.",
  "volunteerDetail.chrome.applyConfirm":
    "Application sent for <strong>{role}</strong>. You'll get a notification here once the team decides.",

  // ── VolunteerExplainerModal (PRD-454: signed-out volunteer CTAs) ──
  "volunteerExplainer.eyebrow": "Members-only",
  "volunteerExplainer.title": "Organising happens <em>among members</em>",
  "volunteerExplainer.titlePlain": "Organising happens among members",
  "volunteerExplainer.lede":
    "Anyone can browse the roles here. Posting one and meeting the change makers both happen once you're a member. Here's what that side offers, and how to join.",
  "volunteerExplainer.pillars.post.title": "Post a role, review who applies",
  "volunteerExplainer.pillars.post.body":
    "Put out a call for your organisation or community, read each applicant's note, and accept or decline from one dashboard.",
  "volunteerExplainer.pillars.record.title": "A record of what you gave",
  "volunteerExplainer.pillars.record.body":
    "Each session a poster confirms adds to your own tally of sessions and hours, kept with your account.",
  "volunteerExplainer.pillars.changemakers.title":
    "Profiles of the people doing the work",
  "volunteerExplainer.pillars.changemakers.body":
    "Read how change makers in Lisbon got started, and nominate someone whose work belongs there.",
  "volunteerExplainer.signInCta": "I'm already a member",

  // ── Partner Detail — page chrome. About/joint-work/timeline/how-we-work
  //    copy, stats, and contact details are each partner org's own content
  //    (partnerDetails.dataA/B.tsx) — left English, same precedent as the
  //    Partners listing page.
  "partnerDetail.loadError":
    "We couldn't load this partner just now. Please try again.",
  "partnerDetail.backCta": "All partners",
  "partnerDetail.meta.title": "{name}: a QueerPulse partner organisation",
  "partnerDetail.meta.loadingTitle": "Loading a partner · QueerPulse",
  "partnerDetail.meta.errorTitle": "Partner unavailable · QueerPulse",
  "partnerDetail.tab.about": "About",
  "partnerDetail.tab.work": "Joint work",
  "partnerDetail.tab.timeline": "Timeline",
  "partnerDetail.tab.how": "How we work together",
  "partnerDetail.sidebar.atGlance": "At a glance",
  "partnerDetail.sidebar.contactDirectly": "Contact {name} directly",
  "partnerDetail.sidebar.becomeTitle": "Become a partner",
  "partnerDetail.sidebar.becomeBody":
    "Are you an org that ought to be operationally connected to QueerPulse? We're small and slow about this, write to us.",
  "partnerDetail.sidebar.becomeCta": "Get in touch",

  // ── Contact — page chrome. All platform-authored form/routing copy.
  "contact.meta.title": "Contact QueerPulse: general, safety, press, partners",
  "contact.meta.description":
    "Get in touch with QueerPulse, a small team that reads and answers every message itself. Routes for general questions, safety concerns, press, and partnerships.",
  "contact.eyebrow": "We read everything",
  "contact.hero.title": "Get in <em>touch.</em>",
  "contact.hero.body":
    "We're a small team and we respond to messages ourselves, person to person. Pick the route that makes the most sense for what you need to say.",
  "contact.routes.cta": "Write to us",
  "contact.routes.general.title": "General hello",
  "contact.routes.general.desc":
    "Anything that doesn't fit elsewhere, questions, feedback, introductions, ideas you think we should hear about.",
  "contact.routes.safety.title": "Safety concern",
  "contact.routes.safety.desc":
    "If something in the network has made you feel unsafe or uncomfortable. Handled with full discretion. Safety messages go to the team's priority queue and are read first.",
  "contact.routes.press.title": "Press & media",
  "contact.routes.press.desc":
    "Journalists, researchers, documentary makers. We're happy to talk about what we're building and why. We ask that you share your draft before publication.",
  "contact.routes.partnerships.title": "Partnerships",
  "contact.routes.partnerships.desc":
    "Organisations, spaces, and communities who want to work with QueerPulse. We're selective but we're genuinely interested in the right collaborations.",
  "contact.sent.body": "We'll read it and write back.",
  "contact.sent.safetyBody":
    "It's in the team's priority queue, where safety messages are read first. We'll write back with full discretion.",
  "contact.sent.heading": "Message",
  "contact.sent.headingEm": "received.",
  "contact.sent.writeAnotherCta": "Write another message",
  "contact.sent.urgentHelp":
    "If you're in danger right now, call <b>112</b>. You can also reach <link>free, confidential crisis lines</link>.",
  "contact.form.title": "Write to <em>us.</em>",
  "contact.form.sub":
    "If you prefer a form to an email, use this. We read it the same way.",
  "contact.form.nameLabel": "Your name",
  "contact.form.namePlaceholder": "How you'd like to be addressed",
  "contact.form.emailLabel": "Email",
  "contact.form.emailPlaceholder": "So we can write back",
  "contact.form.topicLabel": "What's this about?",
  "contact.form.topicPick": "Pick a topic",
  "contact.form.topic.general": "General question or feedback",
  "contact.form.topic.account": "Account access or security",
  "contact.form.topic.safety": "Safety concern",
  "contact.form.topic.accessibility": "Accessibility barrier",
  "contact.form.topic.press": "Press or research inquiry",
  "contact.form.topic.partnership": "Partnership proposal",
  "contact.form.topic.other": "Something else",
  "contact.form.topic.listing_correction": "Correction to a directory listing",
  "contact.form.topic.privacy": "Privacy or data request",
  "contact.form.correctionNote": "About listing {ref}",
  "contact.form.messageLabel": "Your message",
  "contact.form.messagePlaceholder":
    "Write naturally. There's no template and no word count.",
  "contact.form.sendCta": "Send",
  "contact.form.sendingCta": "Sending…",
  "contact.form.error":
    "Something went wrong sending that. Please try again, or email us directly.",
  "contact.form.errorTitle": "We couldn't send your message",
  "contact.cause.rateLimited":
    "You've sent several messages in the last minute. Wait a minute, then send again.",
  "contact.outro.title": "Built in Lisbon, <em>with care.</em>",
  "contact.outro.sub":
    "QueerPulse is a small, member-supported network. Your feedback helps keep it good.",
  "contact.outro.backCta": "Back to home",

  // ── For Organisations — partnerships landing page chrome. The four
  //    PARTNERS records (name/tenure/description) and the Filipa Mendes
  //    testimonial are each org's own content — left English, same
  //    precedent as the Partners listing page.
  "forOrgs.meta.title": "Partner with QueerPulse: operational partnerships",
  "forOrgs.meta.description":
    "How organisations can partner with QueerPulse through operational collaborations built on shared work, and how the process starts.",
  "forOrgs.hero.eyebrow": "For organisations · partnerships",
  "forOrgs.hero.title": "Work <em>with us,</em> not <em>at us.</em>",
  "forOrgs.hero.dek":
    "QueerPulse partnerships are <b>operational and hands-on</b>. We don't sell access, run sponsored content, or do co-branding for its own sake. <em>We build seams between organisations that already do the work.</em> Below: what those seams look like, who we already work with, and how to start a conversation.",
  "forOrgs.hero.notDoTitle": "What we don't do",
  "forOrgs.notDo.prideCampaigns":
    "<b>Pride-month campaigns.</b> We never run them, in June or any month. Members would (rightly) leave.",
  "forOrgs.notDo.sellList":
    "<b>Sell our member list.</b> No targeting, no segmentation, no warm intros for a fee.",
  "forOrgs.notDo.sponsoredPosts":
    '<b>"Sponsored posts" or branded content</b> in the magazine, feed, or podcast.',
  "forOrgs.notDo.rainbowLogos":
    "<b>Rainbow logos.</b> We don't add yours and we don't loan ours.",
  "forOrgs.notDo.recruit":
    "<b>Recruit on your behalf.</b> Companies post jobs through Jobs like everyone else.",
  "forOrgs.process.title": "How partnerships <em>actually start</em>",
  "forOrgs.process.sub":
    "Slow. Conversational. Often via a phone call before a written proposal. The whole process usually takes 6–10 weeks.",
  "forOrgs.process.step1.title": "Email or a call",
  "forOrgs.process.step1.body":
    "Tell us what you do, what you'd like, what's not negotiable on your side. <em>30 min, no commitment.</em>",
  "forOrgs.process.step2.title": "An in-person meeting",
  "forOrgs.process.step2.body":
    "Coffee in Lisbon if you're here, or video. We talk through how the seam would work in practice.",
  "forOrgs.process.step3.title": "Two-page proposal",
  "forOrgs.process.step3.body":
    "One of us drafts it; both sides edit. Includes <b>exit conditions</b>, public-disagreement clauses, and money flow.",
  "forOrgs.process.step4.title": "Team sign-off",
  "forOrgs.process.step4.body":
    "Our team reviews every partnership before it is listed. <em>Either side can still disagree publicly afterwards.</em>",
  "forOrgs.proof.title": "Already working <em>with us</em>",
  "forOrgs.proof.sub":
    "Four representative partners, each at a different tier. Full list lives on Partners.",
  "forOrgs.proof.viewCta": "View partner",
  "forOrgs.tiers.title": "What we <em>do offer</em>",
  "forOrgs.tiers.sub":
    "Each tier is a different kind of relationship. Every application is reviewed by our team before anything is listed.",
  "forOrgs.tiers.featuredBadge": "Most chosen",
  // PRD-266: the For Organisations partner ask now hands over to the real
  // /about/partners/apply flow instead of writing a parallel inquiry row.
  "forOrgs.apply.lead":
    "Tell us who you are and we will take you to the partner application. It is one form, it goes to the partnerships queue, and you can see where it stands from your account at any time.",
  "forOrgs.apply.note":
    "We read every application, however rough. The answer arrives in the app, on your submissions page and in your notifications. Decisions never go by email.",
  "forOrgs.cta.title": "Start a <em>conversation.</em>",
  "forOrgs.cta.list1": "For partnerships, we usually call before we write",
  "forOrgs.cta.list2": "Grant applications: include a one-pager",
  "forOrgs.cta.pressInquiry": "Press inquiries: <a>Press Kit</a>",
  "forOrgs.cta.partnerQuestion":
    "Already a partner with a question? <a>Contact us</a>",
  "forOrgs.form.orgLabel": "Organisation",
  "forOrgs.form.orgPlaceholder": "Your organisation",

  // ── Directory — business directory + detail page chrome. Place records
  //    (`directoryPlaces.ts`: names, taglines, reviews, owner bios) are each
  //    business's own content — left English, same precedent as mock member
  //    bios/reviews elsewhere.
  "directory.meta.title": "Local Business directory | QueerPulse",
  "directory.meta.description":
    "Queer-owned businesses and queer-friendly professionals in Lisbon, reviewed by our team before they are listed.",
  "directory.hero.eyebrow": "Queer business directory",
  "directory.hero.title": "Find your <em>people's places.</em>",
  "directory.hero.sub":
    "Queer-owned businesses and queer-friendly professionals in Lisbon. Reviewed by our team before they are listed. Whether you just arrived or you've been here for years.",
  // "updated monthly" was a cadence nothing scheduled, measured or could have
  // shown: `DirectoryCardDTO` carries no update date, so the page had no way
  // to stand behind it. Replaced with who maintains the directory, which the
  // claim, confirm and dispute flows do back.
  "directory.hero.note":
    "Community-verified · kept up by members and the businesses themselves",
  "directory.hero.cta": "List your business",
  "directory.hero.continueNamed": "Continue {name}",
  "directory.hero.continueListing": "Continue your listing",
  "directory.search.placeholder": "Search by name, neighbourhood, or type…",
  "directory.cat.all": "All",
  "directory.cat.food": "Food & drink",
  "directory.cat.design": "Design & craft",
  "directory.cat.health": "Health & care",
  "directory.cat.space": "Spaces",
  "directory.cat.culture": "Culture",
  "directory.cat.tech": "Tech",
  "directory.cat.grooming": "Barbershop & Salon",
  "directory.cat.fitness": "Gym & Fitness",
  "directory.cat.apparel": "Clothing & accessories",
  "directory.cat.handmade": "Art & handmade",
  "directory.cat.booksMusic": "Books, zines & music",
  "directory.cat.bodyCare": "Beauty & body care",
  "directory.cat.therapy": "Health & therapy",
  "directory.cat.classes": "Classes & courses",
  "directory.cat.services": "Creative services",
  "directory.cat.tours": "Tours & experiences",
  "directory.cat.homeServices": "Home & moving",
  "directory.cat.digital": "Tech & digital",
  "directory.cat.intimacy": "Sex & intimacy (18+)",
  "directory.loading": "Loading places…",
  "directory.loadingMore": "Loading more places…",
  // Pluralised on `count`, which the call site sets to the size of the pool
  // being counted against. The flat key is kept as the fallback `resolveEntry`
  // lands on when no count is supplied.
  "directory.count": "Showing <b>{shown}</b> of {total} places",
  "directory.count_one": "Showing <b>{shown}</b> of {total} place",
  "directory.count_other": "Showing <b>{shown}</b> of {total} places",
  // PRD-246. The count used to quote the SERVER total against a CLIENT-filtered
  // shown count, so filtering to "Open now" on page one of a 120-place registry
  // read "Showing 3 of 120 places", a sentence whose two numbers describe
  // different populations. Category, open-now, sort and distance all filter
  // client-side over the pages loaded so far, and that is deliberate: the grid
  // is CDN-cached and a server-baked open state would go stale in the dangerous
  // direction, saying open when shut.
  //
  // So when a client-only filter is narrowing an incompletely loaded set, the
  // count says what it is really counting and the registry total moves into a
  // note beside it. `directory.count` above is untouched and still serves the
  // common case, which is most of the time.
  //
  // Flat rather than CLDR-pluralised, matching `directory.count`: the plural
  // noun attaches to `{loaded}` and `{total}`, never to `{shown}`, and this
  // branch is only reachable when a further server page exists, so both are at
  // least a full page.
  "directory.countLoaded":
    "Showing <b>{shown}</b> of the {loaded} places loaded so far",
  "directory.countLoaded_one":
    "Showing <b>{shown}</b> of the {loaded} place loaded so far",
  "directory.countLoaded_other":
    "Showing <b>{shown}</b> of the {loaded} places loaded so far",
  "directory.countLoadedTotal": "{total} in the whole directory",
  // The Online tab counts every business that sells online, and pulls every page
  // while it is open, so it never needs the loaded-so-far variant above.
  "directory.countOnline":
    "Showing <b>{shown}</b> of {total} online businesses",
  "directory.countOnline_one":
    "Showing <b>{shown}</b> of {total} online business",
  "directory.countOnline_other":
    "Showing <b>{shown}</b> of {total} online businesses",
  // The Online tab's constellation panel and its cards.
  "directory.online.eyebrow": "Sold online",
  "directory.online.title": "Businesses that come to <em>you</em>.",
  "directory.online.body":
    "Queer-owned and queer-friendly shops, studios and practices that live online, reviewed by our team like the places on the map.",
  "directory.online.stat.businesses": "online businesses",
  "directory.online.stat.businesses_one": "online business",
  "directory.online.stat.businesses_other": "online businesses",
  "directory.online.stat.verified": "verified queer-owned",
  "directory.online.stat.kinds": "kinds of work",
  "directory.online.stat.kinds_one": "kind of work",
  "directory.online.stat.kinds_other": "kinds of work",
  "directory.online.constellationLabel":
    "Businesses selling online around the QueerPulse community",
  "directory.online.nodeLabel": "{name}, {category}",
  "directory.online.more": "+{count} more below",
  "directory.online.reach": "Find them on",
  "directory.online.adultError": "We couldn't load the 18+ shops just now.",
  "directory.online.adultRetry": "Load the 18+ shops again",
  "directory.online.empty.title": "No online businesses yet",
  "directory.online.empty.body":
    "Run a queer-owned shop, studio or practice that lives online? List it, and it shows up here for the whole community.",
  "directory.online.emptyFiltered.title": "No online businesses match",
  "directory.online.emptyFiltered.body":
    "Try another category or a different search, or clear the filters to see every online business.",
  "directory.partners.title": "Businesses we partner with",
  "directory.partners.sub": "Queer businesses we work with and love",
  "directory.partners.badge": "Partner",
  "directory.partners.cta": "View place",
  "directory.empty.title": "No places match those filters",
  "directory.empty.body":
    "Try a broader category, fewer filters, or a different search, or clear the filters to see everything.",
  // PRD-246. The same empty state, for the case where more pages are still
  // coming. `directory.empty.*` above reads as a definitive "nothing in the
  // whole registry matches", which is a claim the page cannot make while pages
  // 2..N are unfetched. This one says what it actually knows.
  "directory.emptyPartial.title": "Nothing matches yet",
  "directory.emptyPartial.body":
    "None of the {loaded} places loaded so far match those filters, and there are more still loading. Give it a moment, or clear the filters to see everything.",
  "directory.noListings.title": "No places listed yet",
  "directory.noListings.body":
    "This directory grows from the community. If you run or know a queer-owned or queer-friendly place in Lisbon, be the first to add it.",
  // Shown when the directory read itself failed. Kept firmly separate from
  // `noListings` above: an outage rendered as an empty state would tell a
  // member Lisbon has no queer-owned places (DES-25).
  "directory.loadError.title": "We couldn't load the <em>directory</em>",
  "directory.loadError.body":
    "The places didn't come back this time. Your filters are still set, so try again in a moment.",
  "directory.clearFilters": "Clear filters",
  "directory.clearAll": "Clear all",
  "directory.activeFilters": "Filtered by",
  "directory.removeFilter": "Remove filter",
  "directory.onMap": "{count} on map",
  "directory.sort.label": "Sort",
  "directory.sort.default": "Featured",
  // The same option, renamed while "use my location" is on: with a position
  // known the curated order IS the distance order, so the control says so.
  "directory.sort.nearest": "Nearest first",
  "directory.sort.name": "A–Z",
  "directory.sort.hood": "By neighbourhood",
  "directory.badge.queerOwnedVerified": "Verified queer-owned",
  "directory.badge.queerOwned": "Queer-owned",
  "directory.badge.friendly": "LGBTQ+ friendly",
  "directory.card.memberRun": "Member-run",
  "directory.ownedBy.women": "Women-owned",
  "directory.ownedBy.trans": "Trans-owned",
  "directory.ownedBy.nonbinary": "Non-binary-owned",
  "directory.ownedBy.bipoc": "BIPOC-owned",
  "directory.ownedBy.migrant": "Migrant-owned",
  "directory.card.badge.openLate": "Open late",
  "directory.card.badge.openSundays": "Open Sundays",
  "directory.card.badge.hostsGatherings": "Hosts events",
  "directory.card.online": "Online",
  "directory.card.visit": "Visit",
  "directory.card.onlineIn": "Online · {city}",
  "directory.card.alsoOnline": "Also online",
  "directory.card.meetsIn": "Meets in {hood}",
  "directory.card.worksAcrossLisbon": "Works across Lisbon",
  "directory.card.worksInOne": "Works in {first}",
  "directory.card.worksInTwo": "Works in {first}, {second}",
  "directory.card.worksInMore": "Works in {first}, {second} +{count}",
  "directory.card.byAppointment": "By appointment",
  "directory.card.visitLinkAria": "Visit {name}, opens in a new tab",
  "directory.card.status.session.video": "Video sessions",
  "directory.card.status.session.phone": "Phone sessions",
  "directory.card.status.session.chat": "Chat sessions",
  "directory.card.status.session.inPerson": "Sessions in person in Lisbon",
  "directory.card.verifiedBadge": "Verified safe space",
  // The safe-space mark on a card, in the two states that are not a plain
  // "verified". Both are statements about the BADGE. A card in a public grid
  // is the last place to imply something about a real business on a real
  // street that nobody has concluded yet.
  "directory.card.safeSpaceDueBadge":
    "Verified safe space, due for its yearly check",
  "directory.card.safeSpacePausedBadge":
    "Safe-space badge paused while we take another look",
  "directory.card.photoComing": "Photo coming",
  "directory.card.openTill": "Open till {time}",
  "directory.card.closedNow": "Closed",
  "directory.card.openNow": "Open now",
  "directory.card.closingSoon": "Closes at {time}",
  "directory.card.state.temporarily_closed": "Temporarily closed",
  "directory.card.state.permanently_closed": "Permanently closed",
  "directory.card.state.moved": "Moved",
  // The city name on listing pages, for a stored "Lisbon" or no city.
  "directory.city.lisbon": "Lisbon",
  "directory.card.saveAriaLabel": "Save {name}",
  "directory.card.unsaveAriaLabel": "Remove {name} from saved",
  // The needs a listing has answered YES to, shown on its grid card. Never a
  // complete account: a "no" and a "nobody has told us" are different answers
  // that both need the room the listing page gives them.
  "directory.card.access": "Accessibility this place has confirmed",
  "directory.card.accessMobile":
    "What this business has confirmed about joining in",
  "directory.card.moreCount": "+{count}",
  "directory.card.savedToast": "Saved {name}",
  "directory.card.unsavedToast": "Removed {name} from saved",
  "directory.submitStrip.title": "Know a place worth <em>adding?</em>",
  "directory.submitStrip.body":
    "If you run or know a queer-owned or queer-friendly business in Lisbon that belongs in this directory, tell us. We review every suggestion before it goes live.",
  "directory.submitStrip.cta": "List your business",
  "directory.verify.eyebrow": "Community verified",
  "directory.verify.title": "How verification <em>works.</em>",
  "directory.verify.lead":
    "The verified badge is earned in review. A member puts a space forward, others visit and review it against a fixed set of criteria, and every badge comes back for review a year after it is granted, so a space can lose it, too.",
  "directory.verify.pillar.nominate.title": "Member-nominated",
  "directory.verify.pillar.nominate.body":
    "Any member can put a space forward for review.",
  "directory.verify.pillar.review.title": "Independently reviewed",
  "directory.verify.pillar.review.body":
    "Verified members visit and assess it against the same criteria, bathrooms, staff, accessibility, and real reviews.",
  "directory.verify.pillar.recheck.title": "Re-checked every year",
  "directory.verify.pillar.recheck.body":
    "No badge is permanent. Any member can flag a space, and it can be pulled.",
  "directory.detail.breadcrumbAria": "Breadcrumb",
  "directory.detail.breadcrumbHome": "Directory",
  "directory.detail.relatedTitleOnline": "More {category} to discover",
  "directory.detail.relatedTitle": "More {category} nearby",
  "directory.detail.badge.verifiedOwned": "Verified queer-owned",
  "directory.detail.badge.owned": "Queer-owned",
  "directory.detail.badge.friendly": "LGBTQ+ friendly",
  "directory.detail.reviewsCount": "· {count} reviews",
  "directory.detail.newBadge": "New",
  "directory.detail.onlineBusiness": "Online only",
  "directory.detail.onlineBusinessIn": "Online only · based in {city}",
  "directory.detail.goodForSub": "In {name}'s words.",
  "directory.detail.goodForSubBusiness": "As the business describes it.",
  "directory.detail.whatsHere.title": "What's <em>here</em>",
  "directory.detail.whatsHere.titleElsewhere": "What to <em>expect</em>",
  "directory.detail.whatsHere.practicesTitle": "Inclusion practices",
  "directory.detail.whatsHere.policyLink": "Read the safer-space policy",
  "directory.detail.gettingIn.title": "Before you <em>go</em>",
  "directory.detail.gettingIn.titleOnline": "Good to <em>know</em>",
  "directory.detail.gettingIn.entry": "How to get in",
  "directory.detail.gettingIn.cover": "Entry",
  "directory.detail.gettingIn.payments": "Ways to pay in person",
  "directory.detail.gettingIn.nif": "Invoices with your NIF",
  "directory.detail.gettingIn.languages": "Languages",
  "directory.detail.hoursTitle": "Hours",
  "directory.detail.today": "Today",
  "directory.detail.hoursClosed": "Closed",
  "directory.detail.openNow": "Open now",
  "directory.detail.closedNow": "Closed",
  "directory.detail.closingSoon": "Closing at {time}",
  "directory.detail.formerAddress": "Former address",
  "directory.detail.takeMeThere": "Take me there",
  "directory.detail.copyAddress": "Copy address",
  "directory.detail.addressCopied": "Address copied",
  "directory.detail.operating.temporarily_closed.title": "Temporarily closed",
  "directory.detail.operating.temporarily_closed.lead":
    "This place is not open at the moment. The hours below are its usual ones, for when it comes back.",
  "directory.detail.operating.temporarily_closed.since": "Closed since {date}",
  "directory.detail.operating.temporarily_closed.chip": "Temporarily closed",
  "directory.detail.operating.temporarily_closed.hoursNote":
    "These are the usual hours. They are on hold while the place is closed.",
  "directory.detail.operating.permanently_closed.title": "Permanently closed",
  "directory.detail.operating.permanently_closed.lead":
    "This business has closed for good. Its page stays here so the reviews, photos and history members built around it are kept.",
  "directory.detail.operating.permanently_closed.since": "Closed on {date}",
  "directory.detail.operating.moved.title": "This business has moved",
  "directory.detail.operating.moved.lead":
    "It no longer trades at the address on this page.",
  "directory.detail.operating.moved.since": "Moved on {date}",
  "directory.detail.operating.moved.newAddress": "New address: {address}",
  "directory.detail.operating.moved.seeSuccessor": "See the listing for {name}",
  "directory.detail.exceptions.title": "Upcoming changes",
  "directory.detail.freshness.confirmedBy":
    "Details confirmed by {name} on {date}",
  "directory.detail.freshness.confirmed": "Details confirmed on {date}",
  "directory.detail.freshness.staleBy":
    "{name} last confirmed these details on {date}. They may have changed since.",
  "directory.detail.freshness.stale":
    "These details were last confirmed on {date}. They may have changed since.",
  "directory.detail.freshness.unconfirmedOnline":
    "Nobody has confirmed these details yet. Worth a quick check before you order or book.",
  "directory.detail.freshness.unconfirmed":
    "Nobody has confirmed these details yet. Worth a quick check before you travel.",
  "directory.detail.reviewsTitle": "Member reviews · <em>{count}</em>",
  "directory.detail.reviews.emptySub":
    "No reviews yet. Be the first to leave one.",
  "directory.detail.ratingBreakdown": "Rating breakdown",
  "directory.detail.starsCount": "{stars} stars, {count} reviews",
  "directory.detail.review.formTitle": "Been here? Leave a review",
  "directory.detail.review.starsAria": "Your rating",
  "directory.detail.review.starAria": "{count} out of 5 stars",
  "directory.detail.review.placeholder":
    "Share what your visit was like, what worked, and who it's for.",
  "directory.detail.review.starsRequiredHint":
    "Pick a star rating to unlock the button.",
  "directory.detail.review.submit": "Post review",
  "directory.detail.review.submitting": "Posting…",
  "directory.detail.review.successToast": "Thanks. Your review is up.",
  "directory.detail.review.errorToast":
    "Couldn't post your review. Please try again.",
  "directory.detail.review.errorTitle": "We couldn't post your review",
  "directory.detail.review.cause.ownListing":
    "You can't review a place you run yourself.",
  "directory.detail.review.cause.incomplete":
    "Your review needs a rating and a few words. Check both and try again.",
  "directory.detail.review.cause.alreadyReviewed":
    "You've already reviewed this place. Edit your existing review to change what you wrote.",
  "directory.detail.review.cause.notYours":
    "You can only edit a review you wrote yourself.",
  "directory.detail.review.signInPrompt":
    "Sign in to leave a review of this space.",
  "directory.detail.review.signInCta": "Sign in",
  "directory.detail.review.cancel": "Cancel",
  "directory.detail.review.leaveCta": "Leave a review",
  "directory.detail.review.editCta": "Edit",
  "directory.detail.review.editTitle": "Edit your review",
  "directory.detail.review.saveEdit": "Save changes",
  "directory.detail.review.savingEdit": "Saving…",
  "directory.detail.review.editSuccessToast": "Your review is updated.",
  "directory.detail.review.editErrorToast":
    "Couldn't save your changes. Please try again.",
  "directory.detail.review.editErrorTitle": "We couldn't save your changes",
  "directory.detail.review.photo.add": "Add a photo",
  "directory.detail.review.photo.change": "Change photo",
  "directory.detail.review.photo.remove": "Remove",
  "directory.detail.review.photo.previewAlt":
    "The photo you are attaching to this review",
  "directory.detail.reply.ownerResponseTitle": "Response from the owner",
  "directory.detail.reply.replyCta": "Reply",
  "directory.detail.reply.editReplyCta": "Edit reply",
  "directory.detail.reply.editedAfterReply":
    "This review was edited after this reply was posted.",
  "directory.detail.reply.placeholder": "Write a public reply to this review…",
  "directory.detail.reply.save": "Save reply",
  "directory.detail.reply.cancel": "Cancel",
  "directory.detail.reply.savingLabel": "Saving…",
  "directory.detail.reply.successToast": "Your reply is up.",
  "directory.detail.reply.errorToast":
    "Couldn't post your reply. Please try again.",
  "directory.detail.reply.errorTitle": "We couldn't post your reply",
  "directory.detail.reply.cause.empty":
    "Your reply is empty. Write a few words and try again.",
  "directory.detail.reviews.sortLabel": "Sort",
  "directory.detail.reviews.sortNewest": "Newest first",
  "directory.detail.reviews.sortHighest": "Highest rated",
  "directory.detail.reviews.sortLowest": "Lowest rated",
  "directory.detail.reviews.sortedByNewest": "Newest first.",
  "directory.detail.reviews.sortedByHighest": "Sorted by highest rated.",
  "directory.detail.reviews.sortedByLowest": "Sorted by lowest rated.",
  "directory.detail.reviews.filterAria": "Filter reviews by star rating",
  "directory.detail.reviews.filterAll": "All ratings",
  "directory.detail.reviews.filterStars_one": "{count} star",
  "directory.detail.reviews.filterStars_other": "{count} stars",
  "directory.detail.reviews.edited": "edited",
  "directory.detail.reviews.helpfulCta": "Helpful",
  "directory.detail.reviews.helpfulAria_one":
    "Helpful. {count} member has marked this review helpful.",
  "directory.detail.reviews.helpfulAria_other":
    "Helpful. {count} members have marked this review helpful.",
  "directory.detail.reviews.helpfulSignIn":
    "Sign in to mark this review helpful",
  "directory.detail.reviews.helpfulError":
    "Couldn't record that. Please try again.",
  "directory.detail.reviews.helpfulErrorTitle": "We couldn't record your vote",
  "directory.detail.reviews.cause.ownReview":
    "You can't mark your own review as helpful.",
  "directory.detail.reviews.photoAlt": "Photo from {name}'s review",
  "directory.detail.reviews.photoOpen": "Open the photo from {name}'s review",
  "directory.detail.reviews.sortHelpful": "Most helpful",
  "directory.detail.reviews.sortedByHelpful": "Sorted by most helpful.",
  "directory.detail.reviews.sortOldest": "Oldest first",
  "directory.detail.reviews.sortedByOldest": "Oldest first.",
  "directory.detail.reviews.filterContentAria":
    "Filter reviews by what they include",
  "directory.detail.reviews.filterPhotos": "With photos",
  "directory.detail.reviews.filterReply": "Owner replied",
  "directory.detail.reviews.noMatchingReviews":
    "No reviews match these filters yet.",
  "directory.detail.reviews.clearFilters": "Clear filters",
  "directory.detail.reviews.noStarReviews": "No {count}-star reviews yet.",
  "directory.detail.reviews.ratingAria": "Rated {count} out of 5 stars",
  "directory.detail.reviews.readMore": "Read more",
  "directory.detail.reviews.showLess": "Show less",
  "directory.detail.visitTitle": "Where it is",
  "directory.detail.visitTitleOnline": "Where to find it online",
  "directory.detail.visitTitleMobile": "Where it works",
  "directory.detail.mobile.allOfLisbon": "All of Lisbon",
  "directory.detail.mobile.parishesAria": "Parishes it works in",
  "directory.detail.mobile.alsoTravelsTo": "Also travels to {places}",
  "directory.detail.mobile.meetingPoint": "Meeting point",
  "directory.detail.byAppointmentOnly": "By appointment only",
  "directory.detail.accessTitle": "Getting in, and being understood",
  "directory.detail.accessTitleMobile": "Joining in, and being understood",
  "directory.detail.accessTitleOnline": "Online access and languages",
  "directory.detail.accessSub":
    "As {name} declared it. Ask if you need to be sure.",

  // ── Structured accessibility answers. The yeses lead; a "no" and an
  //    unanswered question each get one quiet line, and neither is dropped.
  "directory.detail.accessibility.noteLabel": "In the owner's words",
  "directory.detail.accessibility.noteLabelNamed": "In {name}'s words",
  "directory.detail.accessibility.notAvailableLabel": "Not available",
  "directory.detail.accessibility.notMentionedLabel": "Not mentioned yet",
  "directory.detail.accessibility.notMentionedHint":
    "Worth asking if it matters to you.",

  // ── Priced services. The header's price band stays the at-a-glance signal;
  //    this says what that band buys.
  "directory.detail.services.title": "What it <em>costs.</em>",
  "directory.detail.services.sub":
    "Prices as the business wrote them. Ask if you need a quote for something specific.",
  "directory.detail.services.subNamed":
    "Prices as {name} wrote them. Ask if you need a quote for something specific.",
  "directory.detail.ordering.title": "Ordering & <em>delivery</em>",
  "directory.detail.ordering.titleMobile": "How to <em>book</em>",
  "directory.detail.ordering.sub":
    "How to buy from {name}, and how it reaches you.",
  "directory.detail.ordering.titleSessions": "Booking & <em>sessions</em>",
  "directory.detail.ordering.subSessions": "How to book with {name}.",
  "directory.detail.ordering.action.shop": "Open the shop",
  "directory.detail.ordering.action.booking": "Book a session",
  "directory.detail.ordering.action.website": "Visit the website",
  "directory.detail.ordering.action.newsletter": "Read the newsletter",
  "directory.detail.ordering.newTab": "Opens in a new tab",
  "directory.detail.ordering.alsoOn": "Also on",
  "directory.detail.ordering.howGet": "How you get it",
  "directory.detail.ordering.shipping": "Shipping",
  "directory.detail.ordering.shipsFrom.portugal": "Ships from Portugal",
  "directory.detail.ordering.shipsFrom.eu": "Ships from another EU country",
  "directory.detail.ordering.shipsFrom.outsideEu": "Ships from outside the EU",
  "directory.detail.ordering.vatIncluded":
    "Prices include VAT and import fees.",
  "directory.detail.ordering.vatExtra":
    "Prices leave out VAT and import fees. A buyer in Portugal pays 23% VAT on delivery, a carrier fee, and a 3 euro customs fee per item (since 1 July 2026).",
  "directory.detail.ordering.pickup": "Pick-up in Lisbon",
  "directory.detail.ordering.payments": "Ways to pay",
  "directory.detail.ordering.sessions": "Sessions",
  "directory.detail.ordering.replyNote": "Replies and dispatch",
  "directory.detail.ordering.replyNoteSessions": "Replies",
  "directory.detail.ordering.registrationLabel": "Registration",
  "directory.detail.ordering.registration.opp":
    "Registered with the OPP, no. {number}",
  "directory.detail.ordering.registration.ordemMedicos":
    "Registered with the Ordem dos Médicos, no. {number}",
  "directory.detail.ordering.registration.other":
    "Registered with a professional body, no. {number}",
  "directory.detail.ordering.registrationNote": "As stated by the business.",
  "directory.detail.shop.title": "In the <em>shop</em>",
  "directory.detail.shop.sub":
    "A few things {name} sells, with prices as the business wrote them.",
  "directory.detail.shop.view": "View {item}",

  // ── The menu, public side.
  "directory.detail.menu.title": "The <em>menu.</em>",
  "directory.detail.menu.subNamed": "What {name} serves and what it costs.",
  "directory.detail.menu.dietarySummary": "Labels on this menu: {labels}",
  "directory.detail.menu.jumpLabel": "Jump to a section",
  "directory.detail.menu.open": "Open the menu",
  "directory.detail.menu.close": "Close the menu",
  "directory.detail.menu.fileCta.pdf": "See the full menu (PDF)",
  "directory.detail.menu.fileCta.image": "See the full menu (photo)",
  "directory.detail.menu.linkCta": "Menu on their site",
  "directory.detail.menu.priceGlassOnly": "{price} per glass",
  "directory.detail.menu.priceBottleOnly": "{price} per bottle",
  "directory.detail.menu.priceGlassAndBottleAria":
    "{glass} per glass, {bottle} per bottle",
  "directory.detail.menu.glassBottleLegend": "Glass / bottle",

  // ── Evidence behind the verified queer-owned badge, phrased as the sibling
  //    of the safe-space block's own verifier + re-checked date line.
  "directory.detail.queerOwned.byOnDate":
    "Queer-owned, confirmed by <strong>{verifier}</strong> on <strong>{date}</strong>.",
  "directory.detail.queerOwned.by":
    "Queer-owned, confirmed by <strong>{verifier}</strong>.",
  "directory.detail.queerOwned.onDate":
    "Queer-owned, last confirmed on <strong>{date}</strong>.",
  "directory.detail.queerOwned.nextCheck": "Due for another check by {date}.",

  // ── The affirming baseline, STATED. Every listing here agreed to it, so
  //    this is a fact about the directory. Never a per-listing badge and never
  //    a browse filter: either would make a baseline look like an option.
  "directory.detail.baseline.lead":
    "Every business here has agreed to welcome and <em>serve LGBTQ+ people.</em>",
  "directory.detail.baseline.condition":
    "Agreeing to it is the condition of being listed here at all. Every business in the directory has made the same commitment, so you will not find it flagged on some pages and missing from others.",
  "directory.detail.baseline.scope":
    "The commitment is about how a business treats the people it serves, and about stepping in when someone in the space falls short. It gives nobody permission to turn a person away over who they are.",
  "directory.detail.nearby.title": "Within a short walk",
  "directory.detail.nearby.sub":
    "Other places you could add to the same evening, measured from {name}.",
  "directory.detail.nearby.metres": "{distance} m",
  "directory.detail.nearby.kilometres": "{distance} km",
  "directory.detail.visitWebsite": "Visit website",
  "directory.detail.getInTouch": "Get in touch",
  "directory.detail.claimsFiledLink": "See the claims you've filed",
  "directory.detail.loadingLabel": "Loading listing",
  "directory.detail.notFound.title": "We couldn't find this place",
  "directory.detail.notFound.body":
    "This listing may have been taken down, or the link might be out of date. Everywhere else that's open to us is still in the directory.",
  "directory.detail.notFound.cta": "Browse the directory",
  "directory.detail.reportCta": "Report this listing",
  "directory.detail.reportAriaLabel": "Report {name}",
  "directory.detail.reportReview.cta": "Report",
  "directory.detail.reportReview.title": "Report this review",
  "directory.detail.reportReview.sub":
    "Tell us what's wrong with {name}'s review. A moderator reviews every report, and they won't be told who filed it.",
  "directory.detail.reportReview.reasonGroupAria": "Reason for reporting",
  "directory.detail.reportReview.cancel": "Cancel",
  "directory.detail.reportReview.sendCta": "Send report",
  "directory.detail.reportReview.sending": "Sending…",
  "directory.detail.reportReview.confirmTitle": "Thanks. We're <em>on it.</em>",
  "directory.detail.reportReview.confirmBody":
    "A moderator will look into this review.",
  "directory.detail.reportReview.done": "Done",
  "directory.detail.reportReview.errorTitle": "Couldn't send that report",
  "directory.detail.reportReview.errorBody":
    "Something went wrong on our end. Please try again.",
  "directory.detail.reportReview.retryCta": "Try again",
  "directory.detail.suggestEdit.title": "Suggest an edit",
  "directory.detail.suggestEdit.sub":
    "Spot something off? Tell us what to fix. Only our team and the owner, if the listing has one, see it.",
  "directory.detail.suggestEdit.fieldLabel": "What needs a second look?",
  "directory.detail.suggestEdit.field.hours": "Hours",
  "directory.detail.suggestEdit.field.address": "Address",
  "directory.detail.suggestEdit.field.phone": "Phone number",
  "directory.detail.suggestEdit.field.website": "Website",
  "directory.detail.suggestEdit.field.description": "Description",
  "directory.detail.suggestEdit.field.attributes": "Details and amenities",
  "directory.detail.suggestEdit.field.other": "Something else",
  "directory.detail.suggestEdit.messageLabel": "What should change?",
  "directory.detail.suggestEdit.messagePlaceholder":
    "Tell them what's outdated or wrong, and what it should say instead.",
  "directory.detail.suggestEdit.submit": "Send suggestion",
  "directory.detail.suggestEdit.submitting": "Sending…",
  "directory.detail.suggestEdit.cancel": "Cancel",
  "directory.detail.suggestEdit.successToast":
    "Thanks. We'll pass it along to the owner.",
  "directory.detail.suggestEdit.errorToast":
    "Couldn't send your suggestion. Please try again.",
  // The optional typed replacement value. `other` maps to no listing column,
  // so it takes prose only and the input is never offered for it.
  "directory.detail.suggestEdit.value.optional": "(optional)",
  "directory.detail.suggestEdit.value.hint":
    "Leave it blank if you only know something is off. The note on its own is still useful.",
  "directory.detail.suggestEdit.value.rejected":
    "That value wasn't accepted: {reason}",
  "directory.detail.suggestEdit.value.proseOnly":
    "For anything else, describe the correction in the note above. This one takes no replacement value.",
  "directory.detail.suggestEdit.value.attributesHelper":
    "Say which detail is wrong and what it should be, in the note above.",
  "directory.detail.suggestEdit.value.hours.label":
    "What should the hours say instead?",
  "directory.detail.suggestEdit.value.hours.placeholder":
    "Tue to Sun, 12:00 to 23:00. Closed Mondays.",
  "directory.detail.suggestEdit.value.address.label":
    "What is the right address?",
  "directory.detail.suggestEdit.value.address.placeholder":
    "Rua da Prata 42, 1100-052 Lisboa",
  "directory.detail.suggestEdit.value.phone.label":
    "What is the right phone number?",
  "directory.detail.suggestEdit.value.phone.placeholder": "+351 21 000 0000",
  "directory.detail.suggestEdit.value.website.label":
    "What is the right website?",
  "directory.detail.suggestEdit.value.website.placeholder":
    "https://example.pt",
  "directory.detail.suggestEdit.value.description.label":
    "What should the description say instead?",
  "directory.detail.suggestEdit.value.description.placeholder":
    "One line on what the place is.",
  "directory.detail.contest.cta": "Suggest an edit or claim this listing",
  "directory.detail.contest.ariaLabel": "Suggest an edit or claim {name}",
  "directory.detail.contest.title": "Suggest an edit or claim this listing",
  "directory.detail.contest.sub":
    "How would you like to help keep {name}'s entry accurate?",
  "directory.detail.contest.suggest.title": "Suggest an edit",
  "directory.detail.contest.suggest.desc":
    "Something's outdated or wrong, send a correction to the owner.",
  "directory.detail.contest.dispute.title": "Dispute this listing",
  "directory.detail.contest.dispute.desc":
    "This place was listed without its say-so, or shouldn't be here at all.",
  "directory.detail.contest.claim.title": "Claim this listing",
  "directory.detail.contest.claim.desc":
    "You run this place and want to manage its entry.",
  "directory.detail.dispute.ariaLabel": "Report or dispute {name}",
  "directory.detail.dispute.eyebrow": "Report / dispute",
  "directory.detail.dispute.title": "Contest <em>{name}</em>",
  "directory.detail.dispute.sub":
    "A place can be tagged as ours without its knowledge. Tell us what's wrong. A moderator reviews every dispute, and nothing you write is shared publicly.",
  "directory.detail.dispute.reasonLabel": "What's the problem?",
  "directory.detail.dispute.reasonPlaceholder":
    "e.g. We run this venue and were never asked to be listed, or this information is wrong.",
  "directory.detail.dispute.emailLabel": "Contact email",
  "directory.detail.dispute.emailHelper":
    "Optional. Add one if a moderator should reach you outside QueerPulse.",
  "directory.detail.dispute.emailPlaceholder": "you@example.com",
  "directory.detail.dispute.emailError": "Enter a valid email address.",
  "directory.detail.dispute.note":
    "Filing a dispute doesn't remove the listing on its own. A moderator looks into it first.",
  "directory.detail.dispute.cancel": "Cancel",
  "directory.detail.dispute.submit": "Send to moderators",
  "directory.detail.dispute.submitting": "Sending…",
  "directory.detail.dispute.errorToast":
    "Couldn't file your dispute. Please try again.",
  "directory.detail.dispute.errorTitle": "We couldn't file your dispute",
  "directory.detail.dispute.successAriaLabel": "Dispute received",
  "directory.detail.dispute.successTitle": "Thanks. We're",
  "directory.detail.dispute.successEm": "on it.",
  "directory.detail.dispute.successBody":
    "A moderator will review your report about {name}. If you left an email, we'll use it only if we need to follow up.",
  "directory.detail.dispute.doneCta": "Done",
  "directory.detail.claim.ariaLabel": "Claim {name}",
  "directory.detail.claim.eyebrow": "Claim this listing",
  "directory.detail.claim.title": "You run <em>{name}</em>?",
  "directory.detail.claim.sub":
    "Tell us a bit about yourself and a moderator will review your request. If it checks out, you'll take over the listing: its reviews, its details, everything.",
  "directory.detail.claim.noteLabel": "Anything that helps us verify you",
  "directory.detail.claim.notePlaceholder":
    "e.g. I'm the owner, here's how you can reach me to confirm.",
  "directory.detail.claim.note":
    "Claiming doesn't hand over the listing on its own. A moderator reviews every request first.",
  // The affirming-baseline pledge (ClaimAffirmingBaselinePledge), collected
  // on every claim because claiming a listing means becoming its owner.
  "directory.detail.claim.pledgeLead":
    "Claiming <b>{name}</b> means becoming the person who runs it, with one promise attached. Every listing in the directory has made the same one.",
  "directory.detail.claim.pledgeAgreeTitle":
    "I agree to this, for this listing",
  "directory.detail.claim.pledgeAgreeSub":
    "Your agreement is recorded with your name and the date you accept, if a moderator approves your claim.",
  "directory.detail.claim.cancel": "Cancel",
  "directory.detail.claim.submit": "Send to moderators",
  "directory.detail.claim.submitting": "Sending…",
  "directory.detail.claim.errorToast":
    "Couldn't send your claim. Please try again.",
  "directory.detail.claim.errorTitle": "We couldn't send your claim",
  "directory.detail.claim.cause.alreadyYours":
    "You already own this place, so there is nothing to claim.",
  "directory.detail.claim.cause.hasOwner":
    "This place already has an owner. If the listing is wrong or misrepresents you, file a dispute and a moderator will look into it.",
  "directory.detail.claim.successAriaLabel": "Claim received",
  "directory.detail.claim.successTitle": "Got it. We're",
  "directory.detail.claim.successEm": "on it.",
  "directory.detail.claim.successBody":
    "A moderator will review your claim on {name}. You can see where it stands whenever you like.",
  "directory.detail.claim.doneCta": "Done",
  // The published claim policy, served by GET /listings/claim-policy. The day
  // count is the server's; only the sentence around it ships in the bundle.
  "directory.detail.claim.policyTitle": "What helps, and how long it takes",
  "directory.detail.claim.policyTurnaround_one":
    "A moderator decides within {count} day of you sending this.",
  "directory.detail.claim.policyTurnaround_other":
    "A moderator decides within {count} days of you sending this.",
  "directory.detail.claim.policyHintsLabel":
    "Anything like this in your note makes the review quicker:",
  "directory.detail.claim.trackCta": "See the claims you've filed",
  // BF-05: /local/directory/claims, where a claimant follows their own claims.
  "directory.myClaims.backLabel": "Local directory",
  "directory.myClaims.title": "Claims you've filed",
  "directory.myClaims.sub":
    "Every request you've sent to take over a listing somebody else added, and where each one stands.",
  "directory.myClaims.turnaround_one":
    "A moderator decides each claim within {count} day of it being filed.",
  "directory.myClaims.turnaround_other":
    "A moderator decides each claim within {count} days of it being filed.",
  "directory.myClaims.checkBack":
    "Come back here whenever you want to see where a claim has got to.",
  "directory.myClaims.loading": "Loading your claims…",
  // Read out by the page's persistent status region once the list settles.
  // Never rendered on screen: the visible page already says both of these in
  // its own words.
  "directory.myClaims.announceEmpty": "No claims yet.",
  "directory.myClaims.announceCount_one": "1 claim.",
  "directory.myClaims.announceCount_other": "{count} claims.",
  "directory.myClaims.empty.title": "You haven't claimed a listing yet",
  "directory.myClaims.empty.description":
    "If you run a place that is already in the local directory, open its page and choose to claim it. A moderator reads every request, and if it checks out the listing becomes yours: its reviews, its details, everything.",
  "directory.myClaims.empty.action": "Browse the local directory",
  "directory.myClaims.status.pending": "Waiting for review",
  "directory.myClaims.status.approved": "Approved",
  "directory.myClaims.status.declined": "Declined",
  "directory.myClaims.reference": "Reference {reference}",
  "directory.myClaims.filedOn": "Filed on {date}",
  "directory.myClaims.waiting_one": "Waiting {count} day so far.",
  "directory.myClaims.waiting_other": "Waiting {count} days so far.",
  "directory.myClaims.decisionDue": "A decision is due by {date}.",
  "directory.myClaims.decisionOverdue":
    "This one was due by {date}. It is still in the queue, and a moderator will get to it.",
  "directory.myClaims.reviewedOn": "Reviewed on {date}.",
  "directory.myClaims.outcome.approved":
    "The listing is yours. You can edit it now, and it sits with your places on your profile.",
  "directory.myClaims.outcome.declined":
    "This one was not approved. You can claim it again if something has changed since.",
  "directory.myClaims.noteLabel": "What you told the moderators",
  "directory.myClaims.viewListing": "See {name} in the directory",
  "directory.myClaims.editListing": "Edit {name}",
  "directory.detail.mapAria": "Map showing where {name} is",
  "directory.detail.accessLabel": "Access",
  "directory.detail.trust.lastVerifiedLabel": "Last verified",
  "directory.detail.runBy": "Run by <a>{name}</a>",
  "directory.detail.onQueerPulse": "On QueerPulse",
  "directory.detail.addedByMember": "Added by a member",
  // Shown when the backend reports `ownerId === null`. TWO situations
  // produce that: staff authoring an entry for a business that has not
  // joined, and a member erasing their account, which nulls the column via
  // `ON DELETE SET NULL` and leaves their venue live and unowned. The line
  // therefore states the claim status and says nothing about who wrote the
  // entry, because in the second situation a member did. See the long
  // comment in DirectoryAsideFooter.tsx before editing this string.
  "directory.detail.unclaimedNote": "Nobody has claimed this listing yet.",
  "directory.detail.savedByMembers_one": "Saved by {count} member",
  "directory.detail.savedByMembers_other": "Saved by {count} members",
  "directory.detail.membersHereLately": "Members here lately",
  "directory.detail.upcomingHere": "Upcoming here",
  "directory.detail.upcomingRunBy": "Coming up",
  "directory.detail.upcoming.addToCalendar": "Add to calendar:",
  "directory.detail.upcoming.googleCalendar": "Google Calendar",
  "directory.detail.upcoming.downloadIcs": ".ics",
  "directory.detail.upcoming.runBy": "Run by {name}",
  "directory.detail.galleryAria": "Photos of {name}",
  "directory.detail.viewPhoto": "View photo",
  "directory.detail.reposition.open": "Reposition photos",
  "directory.detail.reposition.toolbarAria": "Photo positions",
  "directory.detail.reposition.hint":
    "Drag each photo to move it inside its frame and use its slider to zoom. Visitors see exactly what you see here.",
  "directory.detail.reposition.viewAria": "Preview at",
  "directory.detail.reposition.viewDesktop": "Desktop",
  "directory.detail.reposition.viewPhone": "Phone",
  "directory.detail.reposition.save": "Save positions",
  "directory.detail.reposition.saving": "Saving positions",
  "directory.detail.reposition.cancel": "Cancel",
  "directory.detail.reposition.saved": "Photo positions saved",
  "directory.detail.reposition.frameAria": "Photo {index} of {count}: {alt}",
  "directory.detail.reposition.frameAriaNoAlt": "Photo {index} of {count}",
  "directory.detail.reposition.frameHint":
    "Drag to move the photo. Arrow keys move it too, and plus or minus zooms.",
  "directory.detail.reposition.zoomAria": "Zoom photo {index}",
  "directory.detail.reposition.zoomValue": "{zoom}x",
  "directory.detail.reposition.discard.title":
    "Discard your photo position changes?",
  "directory.detail.reposition.discard.body":
    "The photos go back to their last saved positions.",
  "directory.detail.reposition.discard.confirm": "Discard changes",
  "directory.detail.reposition.discard.keep": "Keep editing",
  "directory.detail.reposition.leaveConfirm":
    "Your new photo positions are unsaved. Leave this page and lose them?",
  "directory.detail.reposition.error.notFound":
    "This listing was removed or hidden, so the photo positions were not saved.",
  "directory.detail.reposition.error.notManager":
    "You no longer manage this listing, so the photo positions were not saved.",
  "directory.detail.reposition.error.notAdmin":
    "Your account no longer has admin access, so the photo positions were not saved.",
  "directory.detail.reposition.error.notLive":
    "This listing is paused or off the directory right now, so the photo positions were not saved.",
  "directory.detail.reposition.error.photoNotInGallery":
    "One of these photos was removed from the listing in the meantime, so nothing was saved. Reload the page to see the current photos.",
  "directory.detail.reposition.error.invalid":
    "The server could not accept a photo reference or the request itself, so the photo positions were not saved. Reload the page and try again.",
  "directory.detail.reposition.error.restricted":
    "A moderation restriction is in effect on your account, so the photo positions were not saved. Listings cannot be changed while the restriction lasts.",
  "directory.detail.reposition.error.signedOut":
    "Your session ended. Sign in again, then save the positions.",
  "directory.detail.reposition.error.rateLimited":
    "Too many saves in a short time. Wait a minute, then save again.",
  "directory.detail.reposition.error.offline":
    "You're offline. Your changes are still here, save again once you're connected.",
  "directory.detail.reposition.error.unreachable":
    "QueerPulse could not be reached. Your changes are still here, try saving again.",
  "directory.detail.reposition.error.server":
    "Our server had a problem saving the positions. Your changes are still here, try again.",
  "directory.detail.reposition.error.refused":
    "The server refused this save (error {status}). Your changes are still here.",
  "directory.detail.lightboxClose": "Close",
  "directory.detail.prevPhoto": "Previous photo",
  "directory.detail.nextPhoto": "Next photo",
  "directory.detail.action.directions": "Directions",
  "directory.detail.action.call": "Call",
  "directory.detail.action.share": "Share",
  "directory.detail.action.save": "Save",
  "directory.detail.action.saved": "Saved",
  "directory.detail.action.saveSignIn": "Sign in to save this space",

  // ── Moderator band (`DirectoryStaffBand`), the plum strip above the
  //    breadcrumb. Shown only to a directory moderator (admins included), and
  //    never inside the admin moderation drawer, which is already that surface.
  //    It states only what the listing payload can back: there is no
  //    moderation `status` field on a directory place, so nothing here claims
  //    one.
  "directory.detail.staffBand.label": "Moderator view",
  "directory.detail.staffBand.reference": "Ref {reference}",
  "directory.detail.staffBand.safeSpace.verified": "Safe space verified",
  "directory.detail.staffBand.safeSpace.verifiedTier":
    "Safe space verified, tier {tier}",
  "directory.detail.staffBand.safeSpace.suspended":
    "Safe-space badge suspended",
  "directory.detail.staffBand.safeSpace.removed": "Safe-space badge removed",
  "directory.detail.staffBand.dueForReReview": "Badge due for re-review",
  "directory.detail.staffBand.editListing": "Edit listing",
  "directory.detail.staffBand.openInQueue": "Open in listings queue",
  "directory.detail.staffBand.safeSpaceReview": "Safe-space review",

  // ── Owner band (`DirectoryOwnerBand`), the jade-edged card under the
  //    breadcrumb. Shown only to the member who owns this listing. The
  //    confirm-details prompt appears only while the details are stale or were
  //    never confirmed, so it stays useful instead of becoming a standing nag.
  "directory.detail.ownerBand.title": "Your listing",
  "directory.detail.ownerBand.freshness.fresh":
    "You confirmed these details on {date}. Visitors can see they are recent.",
  "directory.detail.ownerBand.freshness.stale":
    "You last confirmed these details on {date}, more than six months ago. A quick check keeps the hours worth trusting.",
  "directory.detail.ownerBand.freshness.unconfirmed":
    "You have not confirmed these details yet. Visitors are told so, so a first check is worth a minute.",
  "directory.detail.ownerBand.confirm": "Confirm details are still right",
  "directory.detail.ownerBand.confirmToast":
    "Thank you. Your listing now shows as confirmed today.",
  "directory.detail.ownerBand.confirmError":
    "That did not save. Please try again.",
  "directory.detail.ownerBand.confirmErrorTitle":
    "We couldn't confirm your details",

  // ── Visitor view (`DirectoryVisitorViewToggle`, `DirectoryVisitorViewBar`).
  //    A moderator or owner can preview the listing as any visitor sees it. The
  //    toggle sits in the moderator and owner bands; the strip replaces them
  //    while the preview lasts.
  "directory.detail.visitorView.enter": "View as visitor",
  "directory.detail.visitorView.label": "Viewing as a visitor",
  "directory.detail.visitorView.exit": "Exit visitor view",
  "directory.relative.yesterday": "Yesterday",
  "directory.relative.twoDaysAgo": "2 days ago",
  "directory.relative.threeDaysAgo": "3 days ago",
  "directory.relative.lastWeek": "last week",
  "directory.days.monday": "Monday",
  "directory.days.tuesday": "Tuesday",
  "directory.days.wednesday": "Wednesday",
  "directory.days.thursday": "Thursday",
  "directory.days.friday": "Friday",
  "directory.days.saturday": "Saturday",
  "directory.days.sunday": "Sunday",

  "directory.editThisListing": "Edit this listing",

  // ── Review stamp (`PageReviewStamp`), shared by the two Lisbon guidance
  //    pages, /local/visas and /local/arriving. One date and a named owner,
  //    deliberately with NO cadence attached: nothing schedules a re-read of
  //    these pages, so "reviewed quarterly" would be the same kind of
  //    unbacked claim the stamp exists to replace. `{date}` is localized by
  //    `fmt.date`. Each page supplies its own "check it yourself" line below.
  "reviewStamp.reviewed": "Last reviewed by the QueerPulse team on {date}.",

  // ── Arriving (new-to-Lisbon guide) — fully translated (LOC-13). The
  //    neighbourhood, health, housing, organisation and checklist copy used to
  //    be hardcoded English inside `arrivingPage.data.ts` /
  //    `arrivingPageCards.data.ts` and could not be translated at all. It now
  //    lives here in both catalogs. What stays in the data files is the
  //    non-translatable spine: Lisbon place names and organisation names
  //    (proper nouns, identical in both languages), destinations, and icons.
  "arriving.meta.title": "New to Lisbon? A queer newcomer's guide",
  "arriving.meta.description":
    "A practical starting guide for LGBTQ+ people new to Lisbon, welcoming neighbourhoods, health resources, housing basics, key organisations, and first steps.",
  "arriving.hero.eyebrow": "New to Lisbon",
  "arriving.hero.title": "Queer and new to Lisbon? <em>Welcome.</em>",
  "arriving.hero.body":
    "This city has a lot for us, a real, rooted queer community, welcoming neighbourhoods, organisations doing serious work, and people who will genuinely help you settle in. Here's what to know first.",
  "arriving.review.verify":
    "Rents, fees and opening hours move faster than this page does. Treat everything here as a starting point and confirm the current detail with the service itself.",

  // Shown beside a link whose destination needs a QueerPulse account, so a
  // logged-out reader knows before they click.
  "arriving.memberOnly": "Members only",

  // ── Arrival checklist. Ticks are stored in the reader's own browser; there
  //    is no account behind it and nothing is sent anywhere.
  "arriving.checklist.eyebrow": "Your first fortnight",
  "arriving.checklist.title": "The things worth doing <em>early.</em>",
  "arriving.checklist.intro":
    "Paperwork, a doctor, a room, and one room full of people. Tick these off as you go. The list stays in this browser, so you can close the tab and come back to it.",
  "arriving.checklist.progress": "{done} of {total} done",
  "arriving.checklist.reset": "Start over",
  "arriving.checklist.storedHere":
    "Saved in this browser, on this device. Nothing is sent anywhere and nobody else can see it.",
  "arriving.checklist.steps.nif.title": "Get a NIF",
  "arriving.checklist.steps.nif.note":
    "The Portuguese tax number. Almost nothing else works without it: a lease, a phone contract, a bank account. Make it the first errand.",
  "arriving.checklist.steps.nif.linkLabel": "Visas and residency",
  "arriving.checklist.steps.sns.title": "Register with the SNS",
  "arriving.checklist.steps.sns.note":
    "Once you have a NIF, register at your local Centro de Saúde. That is what gets you a médico de família on the national health service.",
  "arriving.checklist.steps.sns.linkLabel": "sns.gov.pt",
  "arriving.checklist.steps.doctor.title": "Ask for an affirming GP",
  "arriving.checklist.steps.doctor.note":
    "The health service covers trans healthcare, and which doctor you land with still matters a lot. Sort this while nothing is urgent.",
  "arriving.checklist.steps.doctor.linkLabel": "The trans healthcare guide",
  "arriving.checklist.steps.room.title": "Start the room search early",
  "arriving.checklist.steps.room.note":
    "Central rooms go within days. Begin looking before you arrive if you can, and keep looking after you take the first one.",
  "arriving.checklist.steps.room.linkLabel": "The housing board",
  "arriving.checklist.steps.rights.title":
    "Read the tenant basics before you sign",
  "arriving.checklist.steps.rights.note":
    "What a landlord can ask for, what a deposit can be, and what has to be in writing. Ten minutes now saves a bad year.",
  "arriving.checklist.steps.rights.linkLabel": "Tenant rights",
  "arriving.checklist.steps.crisis.title": "Save one number for a bad day",
  "arriving.checklist.steps.crisis.note":
    "ILGA Portugal runs a support line for discrimination, violence and crisis, and can point you towards legal aid. Put it in your phone while everything is calm.",
  "arriving.checklist.steps.crisis.linkLabel": "ilga-portugal.pt",
  "arriving.checklist.steps.gathering.title":
    "Go to one event in your first two weeks",
  "arriving.checklist.steps.gathering.note":
    "Reading about a city is a different thing from standing in a room in it. One evening changes how the whole month feels.",
  "arriving.checklist.steps.gathering.linkLabel": "What's coming up",
  "arriving.checklist.steps.community.title":
    "Join one community that meets in person",
  "arriving.checklist.steps.community.note":
    "Pick the one that meets near you. Turning up twice is what turns strangers into people you know.",
  "arriving.checklist.steps.community.linkLabel": "Browse communities",

  // ── Neighbourhoods. The notes used to name-drop members who exist only in
  //    the demo registry and could never be linked to a real profile; they now
  //    say something true about the place instead.
  "arriving.neighbourhoods.eyebrow": "Lisbon's neighbourhoods",
  "arriving.neighbourhoods.title": "Where queer life <em>happens.</em>",
  "arriving.neighbourhoods.intro":
    "Lisbon's queer life spreads across several pockets, each with its own character. Here's an honest guide to where the community is.",
  "arriving.hoods.principeReal.tag": "Social · Creative",
  "arriving.hoods.principeReal.body":
    "The heart of queer social life in Lisbon. A garden square, wine bars, independent bookshops, and a lot of queer creatives. The most visible of the pockets and the easiest to walk into.",
  "arriving.hoods.principeReal.note":
    "A good first walk if you want to feel the city without planning anything.",
  "arriving.hoods.mouraria.tag": "Activism · Community",
  "arriving.hoods.mouraria.body":
    "A neighbourhood that has always made room for the outsider. Fado roots, a large immigrant community, and much of the city's queer organising.",
  "arriving.hoods.mouraria.note":
    "Where a lot of the organising and mutual aid actually happens.",
  "arriving.hoods.bairroAlto.tag": "Nightlife · Arts",
  "arriving.hoods.bairroAlto.body":
    "Small bars, independent music venues, late nights, and a long queer history. Where queer Lisbon goes to dance.",
  "arriving.hoods.bairroAlto.note":
    "Loud after 10pm and very quiet in the morning.",
  "arriving.hoods.caisDoSodre.tag": "Creative · Riverside",
  "arriving.hoods.caisDoSodre.body":
    "Creative energy by the river. Independent studios, cultural spaces, and Pink Street. Where new Lisbon meets old Lisbon.",
  "arriving.hoods.caisDoSodre.note":
    "Home to Pink Street, the city's best-known queer bar strip.",
  "arriving.hoods.arroios.tag": "Growing · Affordable",
  "arriving.hoods.arroios.body":
    "More affordable, more diverse, and growing fast as a home for queer newcomers and creatives priced out of Príncipe Real. Excellent food, tight community.",
  "arriving.hoods.arroios.note":
    "One of the most diverse neighbourhoods in the city, and a sensible place to look for a room.",
  "arriving.hoods.marvila.tag": "Industrial · New Lisbon",
  "arriving.hoods.marvila.body":
    "Warehouses, studios, and a quieter kind of creative life. Further out, and increasingly home to people who want space to make things.",
  "arriving.hoods.marvila.note":
    "Good for studios and larger rooms at lower rent.",

  // ── Health. Every card links to a real destination: an official Portuguese
  //    service, a public QueerPulse guide, or an organisation's own site.
  "arriving.health.eyebrow": "Health",
  "arriving.health.title":
    "Healthcare in Lisbon, <em>what you need to know.</em>",
  "arriving.health.intro":
    "Portugal has a national health service (SNS) that you can register with. Trans-affirming care has improved significantly, but it takes knowing where to go.",
  "arriving.health.cards.sns.title": "Registering with the SNS",
  "arriving.health.cards.sns.body":
    "Register with the Serviço Nacional de Saúde once you have a NIF. You are entitled to a médico de família. Ask at your local Centro de Saúde: Arroios, Mouraria and Príncipe Real all have active ones.",
  "arriving.health.cards.sns.linkLabel": "sns.gov.pt",
  "arriving.health.cards.trans.title": "Trans-affirming care",
  "arriving.health.cards.trans.body":
    "Portugal's Gender Identity Law is among the most progressive in Europe, and the SNS provides trans healthcare including hormones. Finding a GP who is comfortable with it is the part worth preparing for.",
  "arriving.health.cards.trans.linkLabel": "The trans healthcare guide",
  "arriving.health.cards.mental.title": "Mental health support",
  "arriving.health.cards.mental.body":
    "Moving is heavy even when it is the right move: a new language, a new kind of visibility, and nobody who has known you for years. Peer support and lower-cost options exist here.",
  "arriving.health.cards.mental.linkLabel": "Mental health resources",
  "arriving.health.cards.crisis.title": "Crisis and discrimination",
  "arriving.health.cards.crisis.body":
    "ILGA Portugal runs a support line for LGBTQ+ people facing crisis, discrimination or violence, and can connect you with legal aid. The line is mostly Portuguese-language, so bring someone who speaks it if that helps.",
  "arriving.health.cards.crisis.linkLabel": "ilga-portugal.pt",

  // ── Housing. The market card carries no link on purpose: it describes a
  //    situation rather than pointing at a destination.
  "arriving.housing.eyebrow": "Housing",
  "arriving.housing.title": "Finding a place to live, <em>honestly.</em>",
  "arriving.housing.intro":
    "Lisbon's housing market is expensive and competitive. Here's an honest picture of what to expect, and where to get help.",
  "arriving.housing.cards.market.title": "What the market is actually like",
  "arriving.housing.cards.market.body":
    "Rents have risen steeply over the past five years, and a room in a central neighbourhood is most people's largest monthly cost by a distance. Set your budget from what is actually being asked this month, on the housing board and the listing sites. Arroios and Mouraria still offer better value. Good listings go within days, so move quickly when you see one.",
  "arriving.housing.cards.board.title": "Rooms shared inside the community",
  "arriving.housing.cards.board.body":
    "Members post rooms, sublets and shares on the QueerPulse housing board. The best leads usually arrive through people.",
  "arriving.housing.cards.board.linkLabel": "The housing board",
  "arriving.housing.cards.rights.title": "Know what you are signing",
  "arriving.housing.cards.rights.body":
    "Portuguese tenancy law gives you more than a rushed landlord will mention: what a deposit can be, how much notice you are owed, and what has to be in writing.",
  "arriving.housing.cards.rights.linkLabel": "Tenant rights",
  "arriving.housing.cards.visas.title": "Residency and housing at once",
  "arriving.housing.cards.visas.body":
    "If you are sorting a residency permit at the same time as a lease, the order of the paperwork matters. The NIF comes first, and almost everything else follows it.",
  "arriving.housing.cards.visas.linkLabel": "Visas and residency",
  "arriving.housing.cards.ask.title": "Ask out loud",
  "arriving.housing.cards.ask.body":
    "Saying you're looking for a room or a short sublet and arriving next month is a completely normal thing to post here. People answer it. Someone usually knows someone.",
  "arriving.housing.cards.ask.linkLabel": "Go to the forum",

  // ── Organisations. Each row links to the organisation's own site, which is
  //    reachable without a QueerPulse account.
  "arriving.orgs.eyebrow": "Organisations",
  "arriving.orgs.title": "Know these <em>three first.</em>",
  "arriving.orgs.intro":
    "These three are the most likely to be useful in your first weeks, for legal support, mental health, or simply finding the community. Each one opens the organisation's own site.",
  "arriving.orgs.items.ilga.body":
    "Portugal's leading LGBTQ+ rights organisation. Legal support, anti-discrimination advice, housing referrals, a support line, and community programming. The first call for anything serious.",
  "arriving.orgs.items.opusDiversidades.body":
    "Psychological, social, and legal support for LGBTQ+ people, with a focus on migrants, trans people, and anyone in a vulnerable spot. A good place to start if the move or the new visibility is weighing on you.",
  "arriving.orgs.items.redeExAequo.body":
    "A youth-focused LGBTQ+ association with active groups in Lisbon. Peer support, advocacy, and a gentle space for people who are younger or still working things out.",

  // ── First step. Real upcoming gatherings, live in both modes. This section
  //    used to advertise one hardcoded card dated 14 June 2026.
  "arriving.firstStep.eyebrow": "Your first step",
  "arriving.firstStep.title": "Come to something <em>in person.</em>",
  "arriving.firstStep.intro":
    "Everything above helps. The thing that changes a first month is walking into a room. Here's what's coming up.",
  "arriving.firstStep.eventMeta": "{hood} · {time}",
  "arriving.firstStep.loading": "Loading what's coming up",
  "arriving.firstStep.error":
    "The event list didn't load just now. Try again in a moment.",
  "arriving.firstStep.retry": "Try again",
  "arriving.firstStep.empty":
    "Nothing is on the calendar right now. New events go up most weeks, so it's worth looking again soon.",
  "arriving.firstStep.emptyCta": "See the events page",
  "arriving.firstStep.allCta": "See every event",
  "arriving.firstStep.locked":
    "The event calendar lives inside QueerPulse. Members can see what's on this week and say they're coming.",

  // ── Communities. Real communities from the same source the discover grid
  //    reads, each linking to its own page.
  "arriving.commQuick.eyebrow": "Where to start",
  "arriving.commQuick.title": "Communities for <em>new arrivals.</em>",
  "arriving.commQuick.intro":
    "Welcoming communities that meet in person, here in the city. Pick one and turn up twice.",
  "arriving.commQuick.browseCta": "Browse all communities",
  "arriving.commQuick.loading": "Loading communities",
  "arriving.commQuick.empty":
    "Nothing is open for new arrivals right now. The full list is still worth a browse.",
  "arriving.commQuick.locked":
    "Communities live inside QueerPulse, so members can talk to each other without an audience.",

  "arriving.outro.title": "Ready to meet <em>the community?</em>",
  "arriving.outro.sub":
    "Join QueerPulse and get access to the full network, members, events, board, and everything else on this page.",
  "arriving.outro.memberSub":
    "Find an event near you and meet people in person while you settle into Lisbon.",
  "arriving.outro.memberCta": "Browse events",

  // ── Visas & Residency — page/section chrome + the visa/legal guidance
  //    itself (platform-authored, ships in the bundle, no `api/` fetch —
  //    same status as the Constitution). Handled with extra care per the
  //    i18n brief §6: official Portuguese terms (NIF, NISS, AIMA, SNS,
  //    Certificado de Registo, União de Facto, Autorização de Residência,
  //    IFICI, recibos verdes, Conservatória) are already Portuguese and are
  //    kept byte-identical in both catalogs. The "Community note" quotes
  //    attributed to named/anonymous members, and the reviewed-lawyers'
  //    names/quotes, are testimonial content — left English, same precedent
  //    as `directoryPlaces.ts` reviews.
  "visas.meta.title": "Visas and residency in Portugal for LGBTQ+ people",
  "visas.meta.description":
    "Community guidance on EU and non-EU visa routes, residency permits, and same-sex partner immigration in Portugal, plus reviewed immigration lawyers. This is not legal advice.",
  "visas.hero.eyebrow": "Visas & Residency · Portugal",
  "visas.hero.title": "Portugal, legally. <em>Your path to residency.</em>",
  "visas.hero.sub":
    "Practical information about visas, residency, and citizenship in Portugal, and what queer couples and families need to know that the official guidance doesn't always say clearly.",
  "visas.hero.note":
    "Community information. This is not legal advice: immigration law changes, so always verify with a specialist.",
  "visas.review.verify":
    "Verify before you apply. This page names the rules and the office that publishes each figure, and it prints no income thresholds or fees of its own: those are reset every year, and a stale number is the one thing here that could cost you an application.",
  "visas.routePicker.label": "Where are you <em>starting from?</em>",
  "visas.routePicker.euCitizen.name": "EU / EEA citizen",
  "visas.routePicker.euCitizen.desc":
    "Free movement applies. Registration is simple but required.",
  "visas.routePicker.euCitizen.cta": "EU Citizens",
  "visas.routePicker.remoteWorker.name": "Remote worker / passive income",
  "visas.routePicker.remoteWorker.desc":
    "Living on savings, rental income, freelance, or remote employment.",
  "visas.routePicker.remoteWorker.cta": "D7 Visa",
  "visas.routePicker.digitalNomad.name": "Digital nomad",
  "visas.routePicker.digitalNomad.desc":
    "Working remotely for a non-Portuguese employer, higher income.",
  "visas.routePicker.digitalNomad.cta": "Digital Nomad (D8)",
  "visas.routePicker.jobOffer.name": "Job offer in Portugal",
  "visas.routePicker.jobOffer.desc":
    "You have or are seeking employment with a Portuguese entity.",
  "visas.routePicker.jobOffer.cta": "Work Visas",
  "visas.routePicker.partner.name": "Joining a partner here",
  "visas.routePicker.partner.desc":
    "Your partner is in Portugal already or moving with you.",
  "visas.routePicker.partner.cta": "Bringing a Partner",

  "visas.tabs.eu.label": "EU Citizens",
  "visas.tabs.eu.headTitle": "EU & EEA <em>citizens</em>",
  "visas.tabs.eu.headText":
    "EU and EEA citizens have the right to live and work in Portugal without a visa. You still need to register, and for queer couples, there are specific things to know about bringing a non-EU partner.",
  "visas.tabs.eu.card1.eyebrow": "Registration",
  "visas.tabs.eu.card1.title": "Certificado de Registo",
  "visas.tabs.eu.card1.body":
    "EU citizens staying more than 3 months must register at their local Câmara Municipal. You'll need your passport, proof of address, and proof of income or employment. The certificate is usually issued the same day. There is a small fee, set by each Câmara: ask yours what it is today.",
  "visas.tabs.eu.card1.tag": "Simple, low cost",
  "visas.tabs.eu.card2.eyebrow": "Your rights",
  "visas.tabs.eu.card2.title": "What EU residency gives you",
  "visas.tabs.eu.card2.body":
    "Full access to the SNS health system (with NISS), the right to work without restriction, the right to vote in local and European elections, and the right to bring family members. After 5 years of continuous legal residence, you can apply for permanent residency. Citizenship by naturalisation asks EU nationals for 7 years of legal residence since the Nationality Law changed in 2026: see the Citizenship tab.",
  "visas.tabs.eu.card3.eyebrow": "Non-EU partner",
  "visas.tabs.eu.card3.title": "Family reunification for same-sex partners",
  "visas.tabs.eu.card3.body":
    "Once you hold your Certificado de Registo, your non-EU spouse or partner applies at AIMA for a residence card as the family member of an EU citizen (Cartão de Residência de familiar de cidadão da União). They will need your certificate, proof of the relationship and their passport. This runs under EU free-movement rules, which set no minimum residence period before your partner can apply, and the law gives AIMA up to 3 months to issue the card. Check the current documents and waiting times at aima.gov.pt.",
  "visas.tabs.eu.card3.tag": "Full partner rights",
  "visas.tabs.eu.card3.link": "Partner visa details",

  "visas.tabs.d7.label": "D7, Passive Income",
  "visas.tabs.d7.headTitle": "D7, <em>Passive Income Visa</em>",
  "visas.tabs.d7.headText":
    'The D7 is Portugal\'s "passive income" or "retirement" visa. Despite the name, it\'s used by anyone with a stable income from remote work, freelancing, pensions, rental income, or investments. One of the most popular routes for queer people relocating to Portugal.',
  "visas.tabs.d7.card1.eyebrow": "Who it's for",
  "visas.tabs.d7.card1.title": "Eligibility",
  "visas.tabs.d7.card1.body":
    "Non-EU citizens who can demonstrate a stable passive or remote income. The minimum income threshold is pegged to the Portuguese minimum wage, which is reset every year, and some consulates want to see significantly more. Get the current figure from AIMA and from the consulate you will apply at before you build a case around it. Applications are made at the Portuguese consulate in your home country before arriving.",
  "visas.tabs.d7.card1.tag": "Apply before arriving",
  "visas.tabs.d7.card1.link": "The current threshold at aima.gov.pt",
  "visas.tabs.d7.card2.eyebrow": "What you get",
  "visas.tabs.d7.card2.title": "Visa conditions",
  "visas.tabs.d7.card2.body":
    "Initial visa valid for 4 months; exchange for a 2-year residency permit (Autorização de Residência) on arrival in Portugal. Renewable for 3 years, then permanent residency. You must spend at least 6 months per year in Portugal to maintain it. Partners and dependent children can be included.",
  "visas.tabs.d7.card3.eyebrow": "Tax",
  "visas.tabs.d7.card3.title": "IFICI tax regime",
  "visas.tabs.d7.card3.body":
    "Portugal replaced the NHR scheme at the end of 2023 with the IFICI regime (informally called NHR 2.0). It's now targeted at qualifying professions (tech, research, arts). General D7 holders no longer qualify automatically. Your income will be taxed as a standard resident. Get tax advice before moving.",
  "visas.tabs.d7.card3.link": "Tax advice contacts",
  "visas.tabs.d7.step1.title":
    "Apply at the Portuguese consulate in your country",
  "visas.tabs.d7.step1.text":
    "Submit proof of income, clean criminal record, health insurance, and proof of accommodation in Portugal.",
  "visas.tabs.d7.step1.note": "2–8 weeks processing",
  "visas.tabs.d7.step2.title": "Arrive in Portugal with your visa",
  "visas.tabs.d7.step2.text":
    "You have 4 months to book your AIMA appointment and exchange your visa for a residency permit.",
  "visas.tabs.d7.step3.title": "AIMA appointment",
  "visas.tabs.d7.step3.text":
    "AIMA (replaced SEF in 2023) handles residency permits. Book early. Waits can be long. Bring all original documents.",
  "visas.tabs.d7.step3.note": "Book online at aima.gov.pt",
  "visas.tabs.d7.step4.title": "Receive your AR card",
  "visas.tabs.d7.step4.text":
    "Your Autorização de Residência card is your proof of legal residency. Keep it safe. It's used for everything.",

  "visas.tabs.d8.label": "Digital Nomad (D8)",
  "visas.tabs.d8.headTitle": "Digital Nomad <em>Visa (D8)</em>",
  "visas.tabs.d8.headText":
    "Portugal's D8 visa, introduced in 2022, is designed for remote workers employed by or providing services to companies outside Portugal. Higher income threshold than D7 but increasingly popular.",
  "visas.tabs.d8.card1.eyebrow": "Requirements",
  "visas.tabs.d8.card1.title": "What you need to qualify",
  "visas.tabs.d8.card1.body":
    "Proof of remote employment or contracts with non-Portuguese clients. The income requirement is typically four times the Portuguese minimum wage, and that wage is reset every year, so take the current figure from AIMA rather than from any page quoting an amount. Health insurance with Portugal coverage. Clean criminal record. Portuguese NIF (can be obtained before the visa in some cases).",
  "visas.tabs.d8.card1.tag": "Higher income bar than D7",
  "visas.tabs.d8.card1.link": "The current threshold at aima.gov.pt",
  "visas.tabs.d8.card2.eyebrow": "Process",
  "visas.tabs.d8.card2.title": "How to apply",
  "visas.tabs.d8.card2.body":
    "Like the D7, applications are made at the Portuguese consulate before arrival. On arrival, you exchange for a 2-year residency permit. Family members (including same-sex partners) can be included on the application, or join you later through family reunification, which usually asks you to hold your permit for 2 years first: see the “Bringing a Partner” tab.",
  "visas.tabs.d8.card3.eyebrow": "IFICI / Tax",
  "visas.tabs.d8.card3.title": "Tax treatment",
  "visas.tabs.d8.card3.body":
    "D8 holders working in qualifying tech or research roles may qualify for the IFICI regime (20% flat income tax for up to 10 years). This is not automatic. You must apply and your profession must qualify. Check with a tax specialist before assuming you'll benefit.",
  "visas.tabs.d8.card3.link": "Tax advice",

  "visas.tabs.work.label": "Work Visas",
  "visas.tabs.work.headTitle": "Work <em>visas</em>",
  "visas.tabs.work.headText":
    "If you have a job offer from a Portuguese employer, or are seeking one, there are specific visa routes. These are generally more straightforward than passive income visas but require employer involvement.",
  "visas.tabs.work.card1.eyebrow": "D1 visa",
  "visas.tabs.work.card1.title": "Employment visa",
  "visas.tabs.work.card1.body":
    "The standard route for non-EU workers with a job offer from a Portuguese employer. Your employer usually needs to show they couldn't fill the role with an EU citizen first, though this requirement is often waived in practice for skilled roles. Apply at the consulate with your employment contract.",
  "visas.tabs.work.card2.eyebrow": "Job seeker",
  "visas.tabs.work.card2.title": "Job Seeker Visa",
  "visas.tabs.work.card2.body":
    "180-day visa allowing you to come to Portugal to find work. Requires proof of sufficient funds and qualifications. Once you find a job, you can convert to a D1 work visa without leaving the country. Useful if you want to arrive before securing employment.",
  "visas.tabs.work.card2.tag": "180 days to find work",
  "visas.tabs.work.card3.eyebrow": "Self-employed",
  "visas.tabs.work.card3.title": "Independent worker (D2)",
  "visas.tabs.work.card3.body":
    "For freelancers and independent professionals who have identified clients or opportunities in Portugal. You'll need a business plan and evidence of prospective income. Registering as a trabalhador independente (recibos verdes) is the tax structure most self-employed residents use.",

  "visas.tabs.partner.label": "Bringing a Partner",
  "visas.tabs.partner.headTitle": "Bringing a <em>partner</em>",
  "visas.tabs.partner.headText":
    "Portugal recognises same-sex marriage, civil partnership, and long-term cohabitation. What this means for residency depends on your nationalities and which visa route you're using, but the community news is broadly good.",
  "visas.tabs.partner.card1.eyebrow": "Same-sex marriage",
  "visas.tabs.partner.card1.title": "Portugal fully recognises your marriage",
  "visas.tabs.partner.card1.body":
    "Portugal has recognised same-sex marriage since 2010. A legal marriage anywhere in the world is recognised for residency purposes in Portugal. Your spouse qualifies for family reunification whatever their nationality or the country where you married. When you can apply depends on how long you have held your own residence permit: see “The process for partners”.",
  "visas.tabs.partner.card1.tag": "Full legal recognition",
  "visas.tabs.partner.card2.eyebrow": "Not married",
  "visas.tabs.partner.card2.title": "Partners without formal status",
  "visas.tabs.partner.card2.body":
    "If you're not married, long-term cohabitation (união de facto, typically 2+ years) is recognised for family reunification purposes. You'll need to document your relationship, shared bills, joint accounts, correspondence. Getting married or entering a civil partnership first is often simpler administratively.",
  "visas.tabs.partner.card3.eyebrow": "EU citizen + non-EU partner",
  "visas.tabs.partner.card3.title": "The Coman ruling",
  "visas.tabs.partner.card3.body":
    "The 2018 EU Court of Justice ruling (Coman v. Romania) established that EU member states must recognise same-sex spouses of EU citizens for the purposes of free movement, even countries that don't have same-sex marriage. This means an EU citizen can bring their same-sex spouse to Portugal regardless of their home country's stance.",
  "visas.tabs.partner.card3.tag": "EU court protection",
  "visas.tabs.partner.card3.link": "Talk to an immigration lawyer",
  "visas.tabs.partner.card4.eyebrow": "Family reunification",
  "visas.tabs.partner.card4.title": "The process for partners",
  "visas.tabs.partner.card4.body":
    "Once you hold your own residence permit, you apply at AIMA for family reunification with your partner. Since the Foreigners Law changed in October 2025, you usually need 2 years of legal residence before you can apply. That drops to 15 months if you lived together for at least 18 months before you moved, and there is no wait if you have children under 18 together or hold a highly qualified, EU Blue Card or investment permit. AIMA asks for your residence card, proof of the relationship, adequate housing and enough income without social support, and has up to 9 months to decide, extendable once in exceptional cases. Check the rules in force at aima.gov.pt before you plan around a date.",

  "visas.tabs.citizenship.label": "Citizenship",
  "visas.tabs.citizenship.headTitle":
    "Citizenship & <em>permanent residency</em>",
  "visas.tabs.citizenship.headText":
    "Permanent residency opens after 5 years of legal residence. Naturalisation as a Portuguese citizen takes longer: the Nationality Law changed in 2026 and now asks for 10 years, or 7 for EU and Portuguese-speaking nationals.",
  "visas.tabs.citizenship.card1.eyebrow": "Timeline",
  "visas.tabs.citizenship.card1.title": "7 to 10 years to citizenship",
  "visas.tabs.citizenship.card1.body":
    "You can apply for Portuguese citizenship after 10 years of legal residence, or 7 if you hold the nationality of an EU country or a Portuguese-speaking country. Periods with a valid residence title add up even with gaps between them, as long as they all fall within a 12-year window (9 for EU and Portuguese-speaking nationals).",
  "visas.tabs.citizenship.card1.tag": "EU passport included",
  "visas.tabs.citizenship.card1.link": "Read the Nationality Law in force",
  "visas.tabs.citizenship.card1.body2":
    "You also need a test or certificate in Portuguese language and culture, knowledge of the rights and duties of citizens, and no final prison sentence of more than 3 years for the serious crimes the law lists.",
  "visas.tabs.citizenship.card1.body3":
    "Applications already pending when the new rules took effect in May 2026 keep the earlier 5-year rule. These rules were rewritten in 2025 and 2026, so read the text in force before you plan around a date.",
  "visas.tabs.citizenship.card2.eyebrow": "Permanent residency",
  "visas.tabs.citizenship.card2.title": "Alternative to citizenship",
  "visas.tabs.citizenship.card2.body":
    "You can also apply for permanent residency (Autorização de Residência Permanente) after 5 years of legal residence. It gives you an indefinite right to stay, asks for basic Portuguese, and leaves your nationality as it is. Some people choose this route to keep only their original passport.",
  "visas.tabs.citizenship.card3.eyebrow": "Portuguese language",
  "visas.tabs.citizenship.card3.title": "Language and culture test",
  "visas.tabs.citizenship.card3.body":
    "Citizenship now asks for a test or certificate showing you know the Portuguese language and culture, its history and national symbols. Nationals of Portuguese-speaking countries are presumed to meet the language part. The CAPLE and CIPLE exams have long been the usual proof, at A2 level; the government is updating the regulation, so check which tests and levels count today. The community forum has recommendations for queer-friendly Portuguese teachers.",
  "visas.tabs.citizenship.card3.link": "Language learning resources",

  "visas.ground.title": "On the <em>ground</em>",
  "visas.ground.sub": "Practical first steps regardless of your visa route.",
  "visas.ground.nif.label": "First",
  "visas.ground.nif.title": "NIF, Tax number",
  "visas.ground.nif.body":
    "You need a Número de Identificação Fiscal for almost everything: opening a bank account, signing a lease, buying a phone plan. Get it at the Finanças office with your passport. EU citizens: bring passport. Non-EU: bring passport + address proof. Can also use a fiscal representative service if you're not yet in Portugal.",
  "visas.ground.niss.label": "Second",
  "visas.ground.niss.title": "NISS, Social security",
  "visas.ground.niss.body":
    "Your Número de Identificação de Segurança Social gives you access to SNS healthcare and records contributions. Register at your local Centro de Emprego e Formação Profissional or Segurança Social office. Required before you can access SNS appointments.",
  // Note: the source component (`visas.data.ts`) said "NHS appointments"
  // here — the UK's health service, not Portugal's. Corrected to SNS per the
  // i18n brief's "flag/fix an English-source bug, don't faithfully translate
  // it" rule; flagged in the sweep report.
  "visas.ground.aima.label": "Key office",
  "visas.ground.aima.title": "AIMA",
  "visas.ground.aima.body":
    "AIMA (Agência para a Integração, Migrações e Asilo) replaced SEF in October 2023. It handles all residency permits, renewals, and family reunification. Book appointments online at aima.gov.pt. Waits are long, book immediately on arrival.",
  "visas.ground.sns.label": "Healthcare",
  "visas.ground.sns.title": "SNS access",
  "visas.ground.sns.body":
    "Register with a GP (Centro de Saúde) in your area using your AR card or EU registration certificate plus NISS. Wait times are long. Many community members use private health insurance alongside SNS access. See the Wellbeing page for queer-friendly healthcare providers.",

  "visas.lawyers.title": "Community-reviewed <em>immigration lawyers</em>",
  "visas.lawyers.emptyBody":
    "We're building a community-reviewed directory of LGBTQ+-friendly immigration lawyers. It isn't ready yet. Until it is, the best recommendations come from members who've been through the process. Ask in the visa forum thread.",
  "visas.lawyers.forumCta": "Ask the visa forum thread",

  "visas.outro.title": "You're building a life <em>here.</em>",
  "visas.outro.sub": "The paperwork is temporary. The community is permanent.",
  "visas.outro.settlingCta": "Settling in guide",
  "visas.outro.askCta": "Ask the community",

  // ── Map (queer Lisbon city guide) — page/filter/sidebar chrome. Venue
  //    names/addresses/hours/notes (`map.data.ts`) are business-directory
  //    content — left English, same precedent as `directoryPlaces.ts`.
  //    Bairro (neighbourhood) names are Lisbon proper nouns — kept identical.
  //    Filter `type`/`vibe` ids stay canonical English strings (stored/filter
  //    values); only their display labels below are translated.
  "map.filter.type.all": "All",
  "map.filter.type.bar": "Bar",
  "map.filter.type.club": "Club",
  "map.filter.type.cafe": "Café",
  "map.filter.type.clinic": "Clinic",
  "map.filter.type.bookshop": "Bookshop",
  "map.filter.type.sauna": "Sauna",
  "map.filter.type.communitySpace": "Community",
  "map.filter.type.barbershop": "Barbershop / Salon",
  "map.filter.type.gym": "Gym / Fitness",
  "map.sidebar.allVenues": "All places",
  "map.sidebar.acrossLisbon": "Across Lisbon · {count}",
  "map.sidebar.venueCount_one": "<b>{count}</b> place",
  "map.sidebar.venueCount_other": "<b>{count}</b> places",
  "map.sidebar.clear": "Clear",
  "map.sidebar.backToAll": "All places",
  "map.sidebar.empty": "No places match these filters.",
  "map.jumpToList": "View the list · {count}",
  "map.fullscreen.enter": "Full screen",
  "map.fullscreen.exit": "Exit full screen",
  "map.venueCard.beenCount_one": "<b>{count}</b> person been here",
  "map.venueCard.beenCount_other": "<b>{count}</b> people been here",
  "map.venueCard.beenThere": "Been there",
  "map.venueCard.markBeen": "I've been here",
  "map.venueCard.accessible": "Wheelchair accessible",
  // Bairro is a Lisbon proper noun — identical in both catalogs, only the
  // surrounding phrase is translated.
  "map.mapError": "The map could not load. The venue list below still works.",
  "map.mapLoading": "Bringing the map to <em>life</em>…",
  "map.pinAria": "{name}, {type}",
  "map.pin.meetingPoint": "Meeting point",
  "map.clusterAria_one": "{count} place here, zoom in",
  "map.clusterAria_other": "{count} places here, zoom in",

  // ── Local — combined list/map venue explorer.
  "local.cat.nightlife": "Nightlife",
  "local.view.list": "List",
  "local.view.map": "Map",
  "local.view.online": "Online",
  "local.view.toggleAria": "Choose list, map or online view",
  "local.card.seeFullDetails": "See full details",
  "local.filter.searchPlaceholder": "Search places and venues…",
  "local.filter.categoryLabel": "Place type",
  "local.filter.refine": "Refine",
  "local.filter.verifiedSafeSpaces": "Verified safe spaces",
  "local.filter.ownedByLabel": "Who runs it",
  "local.filter.ownedByNote":
    "In the owner's own words. Pick more than one to see places matching any of them.",
  "local.filter.filters": "Filters",
  "local.filter.hideFilters": "Hide filters",
  "local.filter.quickFiltersLabel": "Quick filters",
  "local.filter.openNow": "Open now",
  "local.filter.outAndAbout": "Out and about",
  "local.filter.adult": "Show 18+ shops",
  "local.filter.adultActive": "18+ shops shown",
  "local.filter.categoryLabelOnline": "What they sell",
  "local.filter.accessLabel": "Access needs",
  "local.filter.accessNote":
    "Shows places that have answered yes to everything you pick. A place nobody has asked about stays out of the results.",
  "local.filter.entryLabel": "How to get in",
  "local.filter.entryNote":
    "Pick one. A place nobody has told us about stays out of the results.",
  "local.filter.payLabel": "Ways to pay",
  "local.filter.payNote": "Shows places that take every way you pick.",
  "local.filter.langLabel": "Languages",
  "local.filter.langNote":
    "Shows places that speak any of the languages you pick.",
  "local.filter.practiceLabel": "Inclusion practices",
  "local.filter.practiceNote":
    "Shows places that follow every practice you pick, in their own words.",
  "local.filter.moreFilters.show": "Show more filters",
  "local.filter.languages.showMore": "Show more languages",
  "local.filter.languages.showFewer": "Show fewer languages",
  "local.filter.moreFilters.hide": "Hide more filters",
  "local.filter.moreFilters.label": "Details and amenities",
  "local.filter.moreFilters.note":
    "Shows places that have said yes to everything you pick.",
  // Shown under the sort control while "use my location" is on, saying what the
  // position is doing for the sort the member picked. The two work together;
  // neither replaces the other.
  "local.filter.sortNoteHood":
    "Neighbourhoods are ordered by how close they are, and so are the places in each one.",
  "local.filter.sortNoteName":
    "Kept alphabetical. Your location still puts a walking time on every card.",
  // ── Use my location. Opt-in, reversible, and never leaves the device.
  "local.nearMe.on": "Use my location",
  "local.nearMe.off": "Turn off my location",
  "local.nearMe.asking": "Finding you…",
  "local.nearMe.privacy": "Your location stays on this device.",
  "local.nearMe.onNote":
    "Walking times are on. Your location stays on this device.",
  "local.nearMe.denied":
    "Location is off for this site. You can turn it back on in your browser settings.",
  "local.nearMe.timeout": "That took too long. Try again whenever you like.",
  "local.nearMe.unavailable":
    "Your device could not work out where you are right now.",
  // Blocked site: the browser's own button where it exists, and a way to the
  // setting everywhere (LocationHelpModal).
  "local.nearMe.deniedRecoverable":
    "Location is off for this site. Press the button to allow it again.",
  "local.nearMe.help.open": "Show me how",
  "local.nearMe.help.stillOff": "Still not working?",
  "local.nearMe.help.title": "Turn your location back on",
  "local.nearMe.help.sub":
    "Your browser is blocking location for this site, and only you can change that. Here is where the setting lives.",
  "local.nearMe.help.chromium.title": "In Chrome, Edge or Brave",
  "local.nearMe.help.chromium.step1":
    "Click the icon at the left end of the address bar to see the <b>site information</b>.",
  "local.nearMe.help.chromium.step2":
    "Switch <b>Location</b> on, or set it to <b>Allow</b>.",
  "local.nearMe.help.chromium.step3":
    "Come back here and press <b>Try again</b>.",
  "local.nearMe.help.safari.title": "In Safari",
  "local.nearMe.help.safari.step1":
    "In the menu bar, choose <b>Safari</b>, then <b>Settings</b>.",
  "local.nearMe.help.safari.step2":
    "Open the <b>Websites</b> tab and pick <b>Location</b> in the list on the left.",
  "local.nearMe.help.safari.step3":
    "Set this site to <b>Ask</b> or <b>Allow</b>, then press <b>Try again</b>.",
  "local.nearMe.help.firefox.title": "In Firefox",
  "local.nearMe.help.firefox.step1":
    "Click the <b>permissions</b> icon at the left end of the address bar.",
  "local.nearMe.help.firefox.step2":
    "Clear the block next to <b>Access your location</b>.",
  "local.nearMe.help.firefox.step3":
    "Reload the page, then press <b>Use my location</b>.",
  "local.nearMe.help.ios.title": "On iPhone or iPad",
  "local.nearMe.help.ios.step1":
    "In Safari, open the <b>page menu</b> next to the address and choose <b>Website Settings</b>.",
  "local.nearMe.help.ios.step2":
    "Set <b>Location</b> to <b>Ask</b> or <b>Allow</b>.",
  "local.nearMe.help.ios.step3":
    "Using another browser? Open <b>Settings</b>, then <b>Apps</b>, pick that browser and allow <b>Location</b>.",
  "local.nearMe.help.android.title": "On Android",
  "local.nearMe.help.android.step1":
    "Tap the icon at the left end of the address bar to see the <b>site information</b>.",
  "local.nearMe.help.android.step2":
    "Tap <b>Permissions</b>, then switch <b>Location</b> on.",
  "local.nearMe.help.android.step3": "Come back here and tap <b>Try again</b>.",
  "local.nearMe.help.other.title": "In your browser",
  "local.nearMe.help.other.step1":
    "Open the <b>site settings</b> for this page, usually from the icon at the left end of the address bar.",
  "local.nearMe.help.other.step2":
    "Set <b>Location</b> to <b>Allow</b> or <b>Ask</b>.",
  "local.nearMe.help.other.step3": "Come back here and press <b>Try again</b>.",
  "local.nearMe.help.systemTitle": "Still off?",
  "local.nearMe.help.system.mac":
    "Your Mac can switch location off for a whole browser. Open <b>System Settings</b>, then <b>Privacy & Security</b>, then <b>Location Services</b>, and switch your browser on.",
  "local.nearMe.help.system.windows":
    "Windows can switch location off for every app. Open <b>Settings</b>, then <b>Privacy & security</b>, then <b>Location</b>, and switch location services on.",
  "local.nearMe.help.system.ios":
    "Your device can switch location off for Safari as a whole. Open <b>Settings</b>, then <b>Privacy & Security</b>, then <b>Location Services</b>, and set <b>Safari Websites</b> to <b>While Using the App</b>.",
  "local.nearMe.help.system.android":
    "Your phone can switch location off entirely. Swipe down from the top of the screen and make sure <b>Location</b> is on.",
  "local.nearMe.help.system.other":
    "Your device can also switch location off for every app. Check its privacy or location settings, then press <b>Try again</b>.",
  "local.nearMe.help.tryAgain": "Try again",
  "local.nearMe.walkChip": "{minutes} min walk",
  "local.nearMe.walkAria": "About {minutes} minutes on foot from you",
  "local.filter.showResults_one": "Show {count} place",
  "local.filter.showResults_other": "Show {count} places",
  "local.filter.showResultsOnline_one": "Show {count} business",
  "local.filter.showResultsOnline_other": "Show {count} businesses",
  "local.venue.back": "Back to the map",
  "local.venue.address": "Address",
  "local.venue.hours": "Hours",
  "local.venue.accessible": "Wheelchair accessible",
  "local.venue.onMap": "See it on the map",
  "local.venue.been_one": "{count} person has been here",
  "local.venue.been_other": "{count} people have been here",

  // ── Constitution: governance/constitutional copy (`ConstitutionPage.tsx`,
  //    `constitution.data.tsx`). Platform-authored, ships in the bundle, no
  //    `api/` fetch. It describes only what QueerPulse does today: every rule
  //    the system does not implement (paid tiers, an assembly, circles,
  //    budget percentages, partnership caps, expansion conditions,
  //    dissolution, amendment votes) was invented and has been removed. An
  //    article says plainly when a rule is still being drafted. No version
  //    numbers, adoption dates or authorship claims belong here until a real
  //    adoption happens.
  "constitution.meta.title":
    "QueerPulse's constitution: what is written down so far",
  "constitution.meta.description":
    "QueerPulse's constitution in plain language: purpose, membership, vouching, decisions and moderation as they work today, with the rules still being drafted marked as such.",
  "constitution.artNumLabel": "Article",
  "constitution.hero.eyebrow": "Constitution · working draft",
  "constitution.hero.title": "The <em>rulebook,</em> as far as it is written.",
  "constitution.hero.dek1":
    "The working charter of the <b>volunteer collective</b> that runs QueerPulse. It isn't a legal document, and there's no registered company or association behind QueerPulse yet.",
  "constitution.hero.dek2":
    "It is intentionally short and describes only how QueerPulse works today. Where a rule is still being drafted, the article says so. Anything more detailed lives in the Code of Conduct.",

  "constitution.art1.toc": "I · Purpose",
  "constitution.art1.title": "Purpose",
  "constitution.art1.clause1":
    "QueerPulse exists to provide <strong>professional, social, cultural and material support</strong> to LGBTQ+ people in the city of Lisbon.",
  "constitution.art1.clause2":
    "QueerPulse runs <strong>without profit,</strong> as a volunteer collective. It isn't a registered company or association yet. If that ever changes, this document changes with it.",

  "constitution.art2.toc": "II · Members",
  "constitution.art2.title": "Members",
  "constitution.art2.clause1":
    "A <strong>member</strong> is a person who joined by invitation or through a request our team reviewed, and who accepted the Code of Conduct.",
  "constitution.art2.clause2":
    "Membership has no fee and no tiers today. Every member has the same standing.",
  "constitution.art2.clause3":
    "No member's status (including age, nationality, language, identity, occupation, or visibility) affects their voting rights or treatment in moderation.",

  "constitution.art3.toc": "III · Vouching",
  "constitution.art3.title": "Vouching",
  "constitution.art3.clause1":
    "Existing members can <strong>vouch</strong> for new members and invite people to join.",
  "constitution.art3.clause2":
    "Each member has a monthly limit on invites and a daily limit on vouches. Our team sets the limits, and they exist to keep a vouch meaningful.",

  "constitution.art4.toc": "IV · Decisions",
  "constitution.art4.title": "How decisions are <em>made</em>",
  "constitution.art4.clause1":
    "QueerPulse has no assembly yet. A body that decides for the whole membership is <strong>being drafted,</strong> and until it exists this document describes none.",
  "constitution.art4.clause2":
    "Members can already open a motion on the Governance page. A motion needs co-signatures from other members before it can reach a vote, our team reviews it first, and each motion shows its own tally and outcome.",

  "constitution.art5.toc": "V · Team and council",
  "constitution.art5.title": "The team and the <em>council</em>",
  "constitution.art5.clause1":
    "Day-to-day running, moderation included, is done by the volunteer team.",
  "constitution.art5.clause2":
    "An advisory council is <strong>being appointed.</strong> Its seats appear on the Governance page once they are filled. Standing groups for areas such as grants or editorial work are still being drafted.",

  "constitution.art6.toc": "VI · Money",
  "constitution.art6.title": "Money",
  "constitution.art6.clause1":
    "Rules on how money is received and spent, including how much must go to community programmes, are <strong>being drafted.</strong> This document sets no percentage yet.",
  "constitution.art6.clause2":
    "Any finances the team publishes appear in the Finances section of the Governance page and in the Transparency Report. The figures are entered by the volunteer team.",

  "constitution.art7.toc": "VII · Speech",
  "constitution.art7.title": "Speech & <em>moderation</em>",
  "constitution.art7.clause1":
    "The community is moderated according to the Code of Conduct.",
  "constitution.art7.clause2":
    "<strong>QueerPulse does not act on criticism of itself.</strong> The Code of Conduct lists criticism of the platform, including criticism of the people who run it, among the things moderators leave alone.",
  "constitution.art7.clause3":
    "Moderation decisions can be appealed <strong>once,</strong> to a moderator who was not part of the original decision. The share of decisions overturned on appeal is counted from the moderation record and published in the Transparency Report.",

  "constitution.art8.toc": "VIII · Removal",
  "constitution.art8.title": "Removal",
  "constitution.art8.clause1":
    "Members can be removed only through the enforcement ladder in §04 of the Code of Conduct.",
  "constitution.art8.clause2":
    "Removal can be appealed <strong>once,</strong> to a moderator who was not part of the original decision. The Code of Conduct sets the deadlines.",
  "constitution.art8.clause3":
    "A removed member's data is handled as the Privacy Policy describes.",

  "constitution.art9.toc": "IX · Still being drafted",
  "constitution.art9.title": "Still being <em>drafted</em>",
  "constitution.art9.clause1":
    "Partnerships with other organisations, opening QueerPulse in other cities, winding the collective down and amending this document have no rules in this Constitution yet.",
  "constitution.art9.clause2":
    "Everything above describes how QueerPulse works today. When a rule changes, this page changes with it.",

  "constitution.footer.version":
    "<b>Working draft.</b> It changes as QueerPulse does.",
  "constitution.footer.readCodeOfConduct": "Read the Code of Conduct",

  // ── Resource Library — page/filter/card chrome. `RESOURCES` entries
  //    (name/desc/tags — a short, hand-curated list of real external
  //    organisations, kept distinct from the editorial guide grid below) is
  //    directory-style content, same precedent as `directoryPlaces.ts` /
  //    the Platforms page below — left English. `LIBRARY_SUBPAGES`
  //    label/blurb are short platform-authored teaser chrome — translated.
  //    CNT-11: the guide grid itself is real, backend-driven data — its
  //    search/filter/card chrome lives under the shared `resources:library.*`
  //    keys (see resources.ts) so it isn't duplicated per-catalog.
  "resourceLibrary.meta.title":
    "Queer resources in Lisbon: health, legal, housing and money support",
  "resourceLibrary.meta.description":
    "Things that actually help: community-written guides plus a short list of trusted organisations, for health, legal, housing, finance and trans life in queer Lisbon.",
  "resourceLibrary.hero.eyebrow": "Resource Library",
  "resourceLibrary.hero.title": "Things that <em>actually help.</em>",
  "resourceLibrary.hero.sub":
    "Community-maintained guides, organisations, contacts, and QueerPulse tools, in one searchable place.",
  "resourceLibrary.stats.resources": "resources",
  "resourceLibrary.stats.categories": "categories",
  "resourceLibrary.stats.communityLabel": "Community",
  "resourceLibrary.stats.maintained": "maintained",
  "resourceLibrary.search.placeholder": "Search resources…",
  "resourceLibrary.results_one": "{count} result",
  "resourceLibrary.results_other": "{count} results",
  "resourceLibrary.empty": "No resources match. Try a broader filter.",
  "resourceLibrary.emptyUnreviewed":
    "No guides have been through editorial review yet. A guide appears here once an editor has read it end to end and confirmed it is accurate.",
  "resourceLibrary.card.visitSite": "Visit site",
  "resourceLibrary.orgs.title": "Organisations doing this <em>every day.</em>",
  "resourceLibrary.orgs.lead":
    "A short list of Lisbon and Portugal-wide organisations we trust, for support QueerPulse doesn't provide directly.",
  "resourceLibrary.outro.title": "Know something <em>missing?</em>",
  "resourceLibrary.outro.sub":
    "Every resource here was added by a community member. If something helped you and isn't listed, tell us.",
  "resourceLibrary.outro.cta": "Suggest a resource",
  "resourceLibrary.subpages.eyebrow": "Learn & belong",
  "resourceLibrary.subpages.title": "Start with the basics",
  "resourceLibrary.subpages.queer101.label": "Queer 101",
  "resourceLibrary.subpages.queer101.blurb":
    "New here? Start with the basics, identities, language, and community.",
  "resourceLibrary.subpages.glossary.label": "Glossary",
  "resourceLibrary.subpages.glossary.blurb":
    "Plain-language definitions for the words the community uses.",
  "resourceLibrary.subpages.intersectionality.label": "Intersectionality",
  "resourceLibrary.subpages.intersectionality.blurb":
    "How overlapping identities shape our experiences, and our organising.",
  "resourceLibrary.loadError.title": "We could not load the guides",
  "resourceLibrary.loadError.description":
    "The library did not load. This is a connection problem and says nothing about what we have reviewed. Try again in a moment.",

  // ── Platforms (the wider queer web) — page/filter chrome. `PLATFORMS`
  //    entries (name/desc — named third-party apps/orgs) are directory-style
  //    content, same precedent as Resource Library above — left English.
  "platforms.meta.title": "Queer platforms and organisations worth knowing",
  "platforms.meta.description":
    "A directory of dating apps, media, professional networks and advocacy organisations useful to queer people, including Portugal-specific groups like ILGA Portugal.",
  "platforms.hero.eyebrow": "Queer platforms",
  "platforms.hero.title": "The wider <em>queer web.</em>",
  "platforms.hero.sub":
    "Apps, media, professional networks, and advocacy organisations that are genuinely useful for queer people, beyond QueerPulse itself.",
  "platforms.filter.all": "All",
  "platforms.filter.dating": "Dating & Social",
  "platforms.filter.media": "News & Media",
  "platforms.filter.professional": "Professional Networks",
  "platforms.filter.advocacy": "Advocacy & Rights",
  "platforms.filter.health": "Health & Wellbeing",
  "platforms.filter.portugal": "Portugal & Lisbon",
  "platforms.note.body":
    "<b>A note on this list:</b> We include platforms we think are genuinely useful for queer people. This is not an endorsement of any company's practices. Always make your own informed choices about data, safety, and privacy, especially on dating and social apps.",
  "platforms.outro.title": "Something missing? <em>Tell us.</em>",
  "platforms.outro.sub":
    "Know a platform, resource, or community that should be here? Suggest it and we'll add it to the directory.",
  "platforms.outro.cta": "Suggest a platform",

  // ── Submit Partner Application — "Apply to partner" form chrome
  //    (`SubmitPartnerApplicationPage.tsx`, `SubmitPartnerFields.tsx`,
  //    `submitPartnerApplication.data.ts`, `useSubmitPartnerForm.ts`). All
  //    platform-authored form/validation copy. `REGION_OPTIONS`/
  //    `DEFAULT_REGION_LABEL` keep the canonical `Region` id ("pt"/"eu"/
  //    "int") as the stored value; only the displayed label is translated
  //    (i18n brief §5.1).
  // PRD-266: the application endpoint is member-guarded and stamps a NOT NULL
  // submitter, so a signed-out visitor gets a real prompt rather than a 401.
  "submitPartner.signedOut.title": "Sign in to apply",
  "submitPartner.signedOut.body":
    "A partner application is tied to an account, because that account is where the answer lands. Sign in and we bring you straight back here with what you already typed.",
  "submitPartner.signedOut.signInCta": "Sign in and continue",
  "submitPartner.signedOut.contactCta": "Just ask a question instead",

  // PRD-263: an approved partner can now maintain its own public profile at
  // /account/partner-profile. Tier, since and the card kicker stay staff-set.
  "partnerProfileEdit.meta.title": "Your partner profile",
  "partnerProfileEdit.meta.description":
    "Keep your organisation's public page on QueerPulse accurate: contact details, description, tags and funding.",
  "partnerProfileEdit.hero.eyebrow": "Partners · Your profile",
  "partnerProfileEdit.hero.title": "Keep your page <em>true.</em>",
  "partnerProfileEdit.hero.sub":
    "This is the page people find when they are looking for you. Change what changed, save, and it is live.",
  "partnerProfileEdit.empty.title": "You do not maintain a partner profile",
  "partnerProfileEdit.empty.body":
    "This page is for organisations already approved as partners. If yours has been approved and you cannot see it here, ask us to move the profile to your account.",
  "partnerProfileEdit.empty.applyCta": "Apply to partner",
  "partnerProfileEdit.picker.label": "Which organisation?",
  "partnerProfileEdit.staffFields.title": "Set by the partnerships team",
  "partnerProfileEdit.staffFields.tier": "Partnership tier",
  "partnerProfileEdit.staffFields.since": "Partner since",
  "partnerProfileEdit.staffFields.eyebrow": "Card kicker",
  "partnerProfileEdit.staffFields.note":
    "These four say something about the relationship between us, so we set them together rather than either side setting them alone. Ask us and we will change them.",
  "partnerProfileEdit.fields.regionLabel.label": "Region, as it should read",
  "partnerProfileEdit.fields.regionLabel.helper":
    'The words printed on your card, for example "Portugal" or "Lisbon and Setúbal".',
  "partnerProfileEdit.fields.about.label": "About your organisation",
  "partnerProfileEdit.fields.about.helper":
    "A few paragraphs, separated by a blank line. This is the long text on your page.",
  "partnerProfileEdit.fields.funding.label": "How you are funded",
  "partnerProfileEdit.fields.funding.helper":
    "People read this. Say where the money comes from, plainly.",
  "partnerProfileEdit.fields.phone.label": "Phone",
  "partnerProfileEdit.fields.phoneNote.label": "When to call",
  "partnerProfileEdit.fields.phoneNote.helper":
    'For example "Weekdays, 14:00 to 20:00". Leave it empty if the line is always open.',
  "partnerProfileEdit.actions.save": "Save changes",
  "partnerProfileEdit.actions.saving": "Saving\u2026",
  "partnerProfileEdit.actions.viewPublic": "See your public page",
  "partnerProfileEdit.savedToast": "Saved. Your public page is up to date.",
  "partnerProfileEdit.errorToast": "Could not save your profile.",
  "submitPartner.hero.eyebrow": "Partners · Apply",
  "submitPartner.hero.title": "Apply to <em>partner.</em>",
  "submitPartner.hero.sub":
    "QueerPulse partnerships are operational and hands-on. Tell us who you are and what you do, honestly, and we'll read every word.",
  "submitPartner.success.title": "Application",
  "submitPartner.success.em": "received.",
  "submitPartner.success.closeLabel": "Back to partners",
  "submitPartner.success.step1":
    "It's pending review with the partnerships team",
  "submitPartner.success.step2": "We read every application, however rough",
  "submitPartner.success.step3":
    "We'll be in touch, a yes, a not-yet, or a question",
  "submitPartner.success.body":
    "Thank you for reaching out. Your application is in. Nothing goes live until we've talked it through with you.",
  "submitPartner.actions.sending": "Sending…",
  "submitPartner.actions.submit": "Submit application",
  "submitPartner.actions.cancel": "Cancel",

  "submitPartner.fields.sectionOrg": "Your organisation",
  "submitPartner.fields.name.label": "Organisation name",
  "submitPartner.fields.name.placeholder": "e.g. Casa T",
  "submitPartner.fields.orgType.label": "Organisation type",
  "submitPartner.fields.orgType.helper":
    "Just the kind of organisation you are. We add the “Partner ·” label.",
  "submitPartner.fields.orgType.placeholder": "e.g. Community health clinic",
  "submitPartner.fields.city.label": "City / base",
  "submitPartner.fields.city.placeholder": "e.g. Lisbon",
  "submitPartner.fields.region.label": "Region",
  "submitPartner.fields.logo.label": "Logo mark",
  "submitPartner.fields.logo.derivedHelper":
    "Auto-filled from your name, edit it if you'd rather set the badge yourself.",
  "submitPartner.fields.logo.placeholder": "e.g. CT",
  "submitPartner.fields.sectionPitch": "The pitch",
  "submitPartner.fields.tagline.label": "One-line tagline",
  "submitPartner.fields.tagline.helper":
    "The single sentence that captures what you do.",
  "submitPartner.fields.tagline.placeholder":
    "A Lisbon drop-in where nobody waits for care alone.",
  "submitPartner.fields.desc.label": "Short description",
  "submitPartner.fields.desc.helper":
    "One or two sentences shown on the listing card.",
  "submitPartner.fields.desc.placeholder":
    "What your organisation does, in plain language, and who it serves in Lisbon.",
  "submitPartner.fields.tags.label": "Tags",
  "submitPartner.fields.tags.pickerHelper": "Pick up to 3 that fit your work.",
  "submitPartner.fields.tags.count": "{count}/{max}",
  "submitPartner.fields.sectionContact": "How to reach you",
  "submitPartner.fields.website.label": "Website",
  "submitPartner.fields.website.placeholder": "e.g. casat.pt",
  "submitPartner.fields.email.label": "Contact email",
  "submitPartner.fields.email.placeholder": "e.g. ola@casat.pt",
  "submitPartner.fields.requiredError": "This field is required.",
  "submitPartner.form.sinceDefault": "Applying · {year}",

  "submitPartner.region.pt": "Portugal",
  "submitPartner.region.eu": "Europe",
  "submitPartner.region.int": "International",

  "submitPartner.tips.readEvery.title": "We read every application",
  "submitPartner.tips.readEvery.body":
    "Partnerships here are operational and hands-on. Tell us what your organisation actually does and who it serves, in concrete terms.",
  "submitPartner.tips.sharedValues.title": "Built on shared values",
  "submitPartner.tips.sharedValues.body":
    "We prioritise organisations that centre the identities marginalised within queer spaces as well as outside them. Say where your work sits.",
  "submitPartner.tips.whatNext.title": "What happens next",
  "submitPartner.tips.whatNext.body":
    "Your application arrives as pending. A member of the team reviews it, and we'll be in touch, whether it's a yes, a not-yet, or a question.",
  "submitPartner.errorFrame": "Couldn't send your application",
  "submitPartner.cause.alreadyPending":
    "You already applied for this organisation. We'll get back to you.",

  // ── SecurityPolicyPage.tsx — vulnerability disclosure ──────────────────────────
  // The acknowledgement credits (securityPolicy.data.ts SECURITY_HALL_OF_FAME) are
  // attribution records: researcher names plus the vuln type/date they
  // reported. They stay in English like the other stored/record values noted at
  // the top of this file, and the grid is hidden entirely while the list is
  // empty, so no credit is ever invented.
  "securityPolicy.meta.title": "Security & vulnerability disclosure",
  "securityPolicy.meta.description":
    "How to report a security vulnerability in QueerPulse, what is in scope, and what happens after you report it.",
  "securityPolicy.hero.eyebrow": "Vulnerability disclosure",
  "securityPolicy.hero.titleTop": "Found something?",
  "securityPolicy.hero.titleEm": "Tell us.",
  "securityPolicy.hero.sub":
    "We take security seriously. If you've found a vulnerability in QueerPulse, we want to know about it. This page explains how to report it, what to expect, and how we handle disclosures.",

  "securityPolicy.commitment.eyebrow": "Our commitment",
  "securityPolicy.commitment.title": "We won't <em>punish</em> good faith.",
  "securityPolicy.commitment.body1":
    "Security researchers who report vulnerabilities in good faith will not face legal action from us. We will not contact your employer, ISP, or law enforcement unless you use your access to harm members. We believe security research makes everyone safer, and we're grateful when people take the time to report what they find.",
  "securityPolicy.commitment.body2":
    "We ask that you give us reasonable time to fix an issue before disclosing it publicly. In return, we aim to reply to your report as soon as we can, keep you updated on progress, and credit you in our security acknowledgements if you'd like.",

  "securityPolicy.scope.eyebrow": "Scope",
  "securityPolicy.scope.title": "What's <em>in scope.</em>",
  "securityPolicy.scope.inLabel": "In scope",
  "securityPolicy.scope.outLabel": "Out of scope",
  "securityPolicy.scope.in.1": "queerpulse.com and *.queerpulse.com",
  "securityPolicy.scope.in.2": "Authentication & session management",
  "securityPolicy.scope.in.3": "Data access & privilege escalation",
  "securityPolicy.scope.in.4": "Stored and reflected XSS",
  "securityPolicy.scope.in.5": "CSRF on authenticated endpoints",
  "securityPolicy.scope.in.6": "SQL injection",
  "securityPolicy.scope.in.7": "Insecure direct object references",
  "securityPolicy.scope.in.8": "Sensitive data exposure",
  "securityPolicy.scope.out.1": "Denial of service attacks",
  "securityPolicy.scope.out.2": "Social engineering of our team",
  "securityPolicy.scope.out.3": "Physical attacks against infrastructure",
  "securityPolicy.scope.out.4": "Spam or rate-limiting bypass",
  "securityPolicy.scope.out.5":
    "Infrastructure and services run by third parties (report those to the provider)",
  "securityPolicy.scope.out.6": "Clickjacking on non-sensitive pages",
  "securityPolicy.scope.out.7": "Missing security headers (report only)",

  "securityPolicy.process.eyebrow": "Process",
  "securityPolicy.process.aria": "What happens after you report",
  "securityPolicy.process.title": "What happens <em>after you report.</em>",
  "securityPolicy.process.step1.title": "Acknowledgement",
  "securityPolicy.process.step1.text":
    "We'll confirm receipt and let you know we're looking at it.",
  "securityPolicy.process.step1.note": "We aim to reply as soon as we can",
  "securityPolicy.process.step2.title": "Assessment",
  "securityPolicy.process.step2.text":
    "We'll investigate and assess the severity. We'll keep you updated and may ask follow-up questions. If we can't reproduce it, we'll tell you why.",
  "securityPolicy.process.step2.note": "Timing depends on the report",
  "securityPolicy.process.step3.title": "Fix",
  "securityPolicy.process.step3.text":
    "For confirmed vulnerabilities, we'll fix and deploy a patch. The timeline depends on severity. Critical issues are treated as emergencies.",
  "securityPolicy.process.step3.note": "The most severe issues come first",
  "securityPolicy.process.step4.title": "Disclosure",
  "securityPolicy.process.step4.text":
    "We'll coordinate a disclosure timeline with you. We'll credit you in our security acknowledgements unless you prefer anonymity.",
  "securityPolicy.process.step4.note": "Timeline agreed with you",

  "securityPolicy.ack.eyebrow": "Acknowledgements",
  "securityPolicy.ack.title": "Security <em>researchers</em> who've helped.",
  "securityPolicy.ack.body":
    "We're grateful to the following researchers who disclosed vulnerabilities responsibly. (Listed with permission.)",
  "securityPolicy.ack.empty":
    "Nobody is credited here yet. Report something and, if you'd like the credit, your name goes up.",

  "securityPolicy.report.titleTop": "Report a",
  "securityPolicy.report.titleEm": "vulnerability",
  "securityPolicy.report.body":
    "Encrypt your report using our PGP key and email us. Please include steps to reproduce, the potential impact, and any proof of concept.",
  "securityPolicy.report.cta": "Email security team",
  "securityPolicy.pgp.label": "PGP public key",
  "securityPolicy.pgp.copyCta": "Copy key",
  "securityPolicy.pgp.copied": "PGP key copied.",
  "securityPolicy.pgp.copyFailed": "Copy failed. Select and copy manually.",
  "securityPolicy.pgp.unavailable":
    "We haven't published a key yet. Email us in plain text and we'll agree on an encrypted channel before you send any detail.",

  "securityPolicy.outro.titleTop": "Security is",
  "securityPolicy.outro.titleEm": "community work.",
  "securityPolicy.outro.sub":
    "Thank you to everyone who helps keep QueerPulse safe.",
  "securityPolicy.outro.cta": "Contact the security team",

  // ── Accessibility statement (/policies/accessibility) ──────────────────
  // LG-01. A published accessibility statement. QueerPulse publishes it by
  // choice: our reading of Decreto-Lei n.º 82/2022 (the Portuguese
  // transposition of the European Accessibility Act) is that its Article 2(3)
  // service list and its Article 2(5)(b) microenterprise exemption both put
  // this platform outside its scope today. See the `legal.*` keys below and
  // queerpulse-backend/docs/ops/accessibility-legal-basis.md. Every
  // claim below is drawn from something checkable in this repository
  // (eslint.a11y.config.js, scripts/report-a11y.mjs, src/test/a11y.test.tsx,
  // e2e/contrast.spec.ts, docs/production-readiness/contrast-audit.md). Do not
  // add a claim here that nothing in the codebase backs.
  "accessibilityStatement.meta.title": "QueerPulse accessibility statement",
  "accessibilityStatement.meta.description":
    "How accessible QueerPulse is today, measured against WCAG 2.2 Level AA: what we check, what we know falls short, how to report a barrier, and what to do if our answer is not good enough.",
  "accessibilityStatement.title": "Accessibility <em>statement</em>",
  "accessibilityStatement.meta.prepared": "Prepared {date}",
  "accessibilityStatement.meta.reviewed": "Last reviewed {date}",
  "accessibilityStatement.meta.standard": "Measured against {standard}",
  "accessibilityStatement.standard": "WCAG 2.2 Level AA",
  "accessibilityStatement.plain.text":
    "We aim for WCAG 2.2 Level AA and we are partly there. Automated checks run on every build and are held at zero failures. Nobody has yet tested this platform with a screen reader in a session we can point to, and some of our brand colour falls short of the contrast we ask of ourselves. Both are written out below, with a way to tell us what we missed.",

  "accessibilityStatement.commitment.title": "Our commitment",
  "accessibilityStatement.commitment.p1":
    "We publish this because members rely on it. A platform whose whole point is that you can be yourself somewhere has to be usable by all of you, and writing down where we actually are is the only way to be held to that.",
  "accessibilityStatement.commitment.p2":
    "We work to the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA. EN 301 549, the European accessibility standard, requires Level AA of WCAG 2.1. WCAG 2.2 contains everything in 2.1 and adds to it, so we aim at the newer version.",
  "accessibilityStatement.commitment.p3":
    "We publish this by choice. Our reading of the Portuguese law, set out in the next section, is that nothing currently obliges us to. We would rather be measurable than be exempt.",
  "accessibilityStatement.commitment.p4":
    "Most of what follows is enforced by the build. Where it is not, we say so.",

  "accessibilityStatement.scope.title": "What this statement covers",
  "accessibilityStatement.scope.p1":
    "This statement applies to the QueerPulse web application, including the phone experience and the installable app, which are the same application.",
  "accessibilityStatement.scope.p2":
    "Cinema, Studio and Culture are excluded. None of them has launched, each resolves to a plain not-launched page, and there is no content behind them to make accessible yet. This statement will be extended to cover each one on the day it opens.",
  "accessibilityStatement.scope.p3":
    "What members write and upload belongs to them. We provide the fields and the prompts that let someone describe an image or spell out how to get into a venue. We cannot promise that every member fills them in.",

  "accessibilityStatement.legal.title": "Where the law stands",
  "accessibilityStatement.legal.p1":
    "Portugal transposed the European Accessibility Act, Directive (EU) 2019/882, as <lei>Decreto-Lei n.º 82/2022</lei>. It came into force on 7 December 2022 and applies to services provided from 28 June 2025. Two things in it mean it very likely does not reach QueerPulse today.",
  "accessibilityStatement.legal.services":
    "<strong>The list of services it covers.</strong> Article 2(3) names electronic communications; access to audiovisual media services; specified parts of air, bus, rail and waterborne passenger transport; interactive transport terminals; consumer banking and financial services; e-books and their dedicated software; e-commerce services; and the handling of 112 emergency calls. A non-commercial community platform is on none of those lists. The only heading it could fall under is e-commerce, and QueerPulse has no payment processor of any kind and takes no money from anyone.",
  "accessibilityStatement.legal.microenterprise":
    "<strong>The microenterprise exemption.</strong> Article 2(5)(b) says the decree-law does not apply to microenterprises providing the services in Article 2(3). A microenterprise, in the definition the decree-law takes from the Directive, employs fewer than 10 people and has an annual turnover or annual balance sheet total of no more than 2 million euros.",
  "accessibilityStatement.legal.p2":
    "Paid ticketing on events is an open product question here. If QueerPulse ever sells anything, it plausibly becomes an e-commerce service under Article 2(3)(g). Article 13(2)(b) would then ask us to explain publicly, in writing and orally, how the service meets the applicable accessibility requirements, unless the microenterprise exemption still covered us. We write that down as a trigger to go and check, and we make no prediction about what the answer would be.",
  "accessibilityStatement.legal.p3":
    "The accessibility statement most people have in mind comes from a different law. The Web Accessibility Directive, (EU) 2016/2102, transposed here as Decreto-Lei n.º 83/2018, binds public sector bodies. QueerPulse is not one.",
  "accessibilityStatement.legal.disclaimerLabel": "Not legal advice",
  "accessibilityStatement.legal.disclaimer":
    "This section is a summary of how the people who run QueerPulse read the law as it applies to us. No lawyer has reviewed it, it is not legal advice, and you should not rely on it for your own situation. If you think we have read it wrong, tell us and we will go and check.",

  "accessibilityStatement.status.title": "Conformance status",
  "accessibilityStatement.status.p1":
    "QueerPulse is <strong>partially conformant</strong> with WCAG 2.2 Level AA. Partially conformant means most of the standard is met and some parts are not. The parts we know fall short are listed further down, by name.",
  "accessibilityStatement.status.p2":
    "We hold no accessibility certification and we claim none. No external auditor has assessed this platform.",

  "accessibilityStatement.works.title": "What works today",
  "accessibilityStatement.works.intro":
    "Each of these is in the product now and has a check behind it that would fail the build if it were removed.",
  "accessibilityStatement.works.keyboard":
    "<strong>Keyboard.</strong> Every page opens with a skip-to-content link that jumps past the navigation, and anything you can reach with Tab draws a visible focus outline. That outline is drawn in two tones so it stays visible on our light pages and on our dark panels alike: 5.38:1 on the cream background, 12.6:1 on plum.",
  "accessibilityStatement.works.dialogs":
    "<strong>Dialogs.</strong> Opening a dialog moves focus into it, Tab stays inside it, Escape closes the topmost one, and closing returns focus to the control that opened it.",
  "accessibilityStatement.works.forms":
    "<strong>Forms.</strong> Every visible label is tied to its control, error text is announced and linked to the field it belongs to, helper text is announced with the field, and required fields are marked for screen readers as well as for the eye.",
  "accessibilityStatement.works.landmarks":
    "<strong>Structure and navigation.</strong> Each page carries exactly one main landmark. A test asserts that directly on the homepage, and the axe pass enforces the same rule across the other ten pages it covers. Pages outside those eleven are unchecked. Moving between pages announces the new page and lands focus in its content, which a single-page application does not do on its own.",
  "accessibilityStatement.works.motion":
    "<strong>Motion.</strong> When your device asks for reduced motion, animation and smooth scrolling switch off across the whole interface. Settings also carries a Reduce motion switch for anyone whose device says otherwise.",
  "accessibilityStatement.works.status":
    "<strong>Status messages.</strong> Confirmations are announced politely and failures interrupt, so an error is hard to miss.",
  "accessibilityStatement.works.language":
    "<strong>Language.</strong> The page declares its language and updates it when you switch between English and Portuguese, so a screen reader reads it in the right voice.",

  "accessibilityStatement.shortfalls.title": "What is not fully accessible",
  "accessibilityStatement.shortfalls.intro":
    "These are the shortfalls we know about. Each names the reason and whatever alternative exists today. If you hit something that is not on this list, please tell us, because it means we did not know.",
  "accessibilityStatement.shortfalls.colour":
    "<strong>Our coral, used for emphasis.</strong> Measured against our cream page background it reaches 2.63:1, and against white 2.91:1, below the 4.5:1 that Level AA asks for body text. Emphasised words are always italic too, so the colour is never the only signal. Wherever the colour carries meaning you have to read, such as a form error, a required-field mark or a success line, we use darker coral and jade variants that pass. The sweep across the rest of the interface has not been done.",
  "accessibilityStatement.shortfalls.preferences":
    "<strong>Accessibility settings that do nothing yet.</strong> The Accessibility section of Settings lists high contrast, larger text, a dyslexia-friendly typeface, wider letter spacing, stronger focus rings, larger touch targets and a colour theme. Every one of those is labelled Coming soon and is switched off in the interface, so it cannot report a change we do not make. Two controls there are real: Reduce motion and the skip-to-content link.",
  "accessibilityStatement.shortfalls.textSize":
    "<strong>Text sizing.</strong> Type is set in pixels throughout, so changing your browser's default font size does not resize it. Browser and system zoom work normally and the layout reflows down to phone widths. The text-size control in Settings is one of the Coming soon ones.",
  "accessibilityStatement.shortfalls.focusAfterError":
    "<strong>Focus after a failed submit.</strong> A helper that moves focus to the first field with an error exists and is wired into one form so far. Everywhere else the error is still announced and still linked to its field, and focus stays where you left it.",
  "accessibilityStatement.shortfalls.sample":
    "<strong>Automated checks cover a sample of pages.</strong> The test suite runs axe-core over eleven representative pages and the colour-contrast pass runs in a real browser over six. The application has around 140 page components, so most pages have never been machine-checked one by one. The sample was chosen to cover the shared building blocks, which is where most defects live.",
  "accessibilityStatement.shortfalls.assistiveTech":
    "<strong>No assistive-technology testing on record.</strong> No screen reader, switch device or voice-control session has been run through this platform and written down. Automated tools find a minority of accessibility problems, so this is the largest gap in what we know, and closing it is the next thing on this list.",
  "accessibilityStatement.shortfalls.pdf":
    "<strong>One downloadable PDF.</strong> The press kit offers a printable brand reference as a PDF, and it has not been checked for tagging or reading order. The same colour values ship beside it as a plain text file, which any assistive technology reads correctly.",
  "accessibilityStatement.shortfalls.language":
    "<strong>Two interface languages.</strong> The interface is available in English and Portuguese. Anything a member or an editor writes stays in the language they wrote it in, and we do not translate it.",

  "accessibilityStatement.prepared.title": "How this statement was prepared",
  "accessibilityStatement.prepared.p1":
    "This is a self-assessment, prepared by the people who build QueerPulse from the accessibility tooling in the codebase and the written audits kept beside it. No external body was involved and no user testing informed it.",
  "accessibilityStatement.prepared.lint":
    "<strong>Lint rules that block the build.</strong> Every accessibility rule from eslint-plugin-jsx-a11y runs over the whole codebase. Nine are hard errors, covering text alternatives for images, valid ARIA attributes and roles, and labels tied to their controls. The rest are held to a budget of zero warnings by a check that runs first in the build, so a single new warning anywhere fails it.",
  "accessibilityStatement.prepared.axe":
    "<strong>axe-core in the test suite.</strong> Eleven representative pages are rendered through the real router and scanned with axe-core, with nothing quarantined and no rule suppressed except the one a headless renderer cannot compute.",
  "accessibilityStatement.prepared.contrast":
    "<strong>Colour-contrast measurement.</strong> Every colour pair the interface actually renders was computed against the WCAG formula, written up, and either fixed or given a variant that passes. A browser-based contrast pass over six pages guards against regressions.",
  "accessibilityStatement.prepared.p2":
    "Automated tools catch a minority of accessibility problems, commonly put at somewhere between a third and a half. Everything a machine cannot see, and the whole question of whether this platform is genuinely usable with a screen reader, remains unverified. That is why the next section matters more than the two above it.",

  "accessibilityStatement.feedback.title": "Tell us about a barrier",
  "accessibilityStatement.feedback.p1":
    "If something here blocks you, tell us. You do not need an account and you do not need to know why it is broken. Describe what you were trying to do and what happened instead, and name the page if you can.",
  "accessibilityStatement.feedback.p2":
    "Use the contact form and pick <strong>Accessibility</strong> as the topic. The message is stored for the people who run the platform, who read every one.",
  "accessibilityStatement.feedback.p3":
    "Any reply to your report is written by a person on our team to the address you give us. We aim to answer within {days} working days. If your report is about something that is keeping you out of your own account, say so and it moves to the front.",
  "accessibilityStatement.feedback.cta": "Report an access barrier",

  "accessibilityStatement.enforcement.title": "If our answer is not enough",
  "accessibilityStatement.enforcement.p1":
    "If we do not reply, or the reply leaves the barrier standing, here is where to go next, in the order that is most likely to help you.",
  "accessibilityStatement.enforcement.tellUs":
    "<strong>Tell us first.</strong> The contact form on the Accessibility topic stores your report for the people who run the platform, and it is the fastest route to getting the barrier looked at. Everything below assumes that route has already failed you.",
  "accessibilityStatement.enforcement.idipd":
    "<strong>IDiPD.</strong> The Instituto para os Direitos das Pessoas com Deficiência, I. P. is the Portuguese body that follows the implementation of Decreto-Lei 82/2022 and promotes the rights of disabled people. Article 36 also makes it the body that forwards complaints sent to it directly on to whichever regulator is responsible. It was called the Instituto Nacional para a Reabilitação, I. P. until Decreto-Lei n.º 60/2026 renamed it. Its contact details live on <idipd>its own site</idipd>, where they stay current.",
  "accessibilityStatement.enforcement.regulator":
    "<strong>The sectoral regulator, if we ever fall under Article 28.</strong> Decreto-Lei 82/2022 gives enforcement to a different regulator for each category of service rather than to one accessibility body. E-commerce services fall to ANACOM. As set out above, we do not believe QueerPulse is a service the decree-law currently covers, so this route may well not be open to you today. We would rather say that plainly than send you to a regulator who has to turn you away.",
  "accessibilityStatement.enforcement.p2":
    "None of this replaces the courts or any other right you hold. If you want to complain and you are not sure where to start, IDiPD is the right first door.",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // PRD-36 — PRD-36 - 'Message this business' on a directory listing: the contact-row affordance, its unavailable reasons, and the private enquiry composer. Sits under the existing marketing:directory.detail.* copy alongside claim/questions. PT follows the catalog's own terminology: a listing is a 'ficha', the business is 'negocio', the venue is 'espaco'.
  // PRD-36b — PRD-36b. Told to the member BEFORE the composer opens, from GET /directory/:slug/contact. A cap is not the business being unreachable, so the copy says the member has already written rather than that the place has gone, and it never states or implies that anything is emailed. {when} is Intl.RelativeTimeFormat output ('in 20 hours' / 'dentro de 20 horas'), rounded up so the sentence never promises a moment earlier than the truth. The clearsIn line is appended only when there is a real future instant to give.
  // PRD-37 — PRD-37. The partner-application success screen and the form's 'what happens next' tip both promised 'we'll be in touch', which QueerPulse cannot keep: the platform sends no email and never will. All three keys ALREADY EXIST in en/marketing.ts and pt/marketing.ts. These are REPLACEMENT VALUES for those existing keys, not new keys, and no key is added or removed. Approving or rejecting a partner application now emits a decision notification, and the applicant can read the outcome on their submissions page, so the copy points at those two places instead of at an inbox.
  // FE Task 3 (business mailboxes, spec 2026-09-20): the delivery promise "It arrives as a direct message from your account" stops being true. An enquiry now lands in the listing's mailbox, read by whoever runs it. deliveryNote, sub and successBody are REPLACEMENT VALUES for these existing keys only; no key is added or removed.
  "directory.detail.enquiry.cta": "Message this business",
  "directory.detail.enquiry.deliveryNote":
    "It lands in this business's mailbox, and only the people who run this listing can read it.",
  "directory.detail.enquiry.replyNote":
    "They can reply to this straight away. You can send more once they do.",
  "directory.detail.enquiry.existingThreadCta":
    "Open the conversation you already have",
  "directory.detail.enquiry.signInPrompt":
    "Signed-in members can write to a business here, without handing over a phone number or an email address.",
  "directory.detail.enquiry.signInCta": "Sign in",
  "directory.detail.enquiry.loadErrorTitle":
    "We could not check whether this business can be messaged",
  "directory.detail.enquiry.loadErrorBody":
    "The rest of the listing is fine. Only this one check did not come back.",
  "directory.detail.enquiry.unavailable.unclaimed":
    "Nobody has claimed this listing yet, so there is no mailbox behind it. If you run {name}, claim the listing and members will be able to reach you here.",
  "directory.detail.enquiry.unavailable.noAccount":
    "This listing is not attached to an account that can receive messages, so the contact details above are the way to reach it.",
  "directory.detail.enquiry.unavailable.ownListing":
    "This listing is yours, so there is nobody here for you to write to.",
  "directory.detail.enquiry.unavailable.blocked":
    "This business cannot be reached from your account.",
  "directory.detail.enquiry.ariaLabel": "Write to {name}",
  "directory.detail.enquiry.sub":
    "It reaches this listing's mailbox, and the reply comes from the business.",
  "directory.detail.enquiry.cancel": "Cancel",
  "directory.detail.enquiry.error.rateLimited":
    "You've reached the limit for messages to businesses for now. Give them a chance to reply, then try again later.",
  "directory.detail.enquiry.error.notAllowed":
    "This business cannot be reached from your account.",
  "directory.detail.enquiry.error.unavailable":
    "This listing can no longer be messaged through QueerPulse. Try the contact details on the page.",
  "directory.detail.enquiry.error.gone":
    "This listing is no longer available, so your message was not sent.",
  "directory.detail.enquiry.error.generic":
    "Your message did not send. Try again in a moment.",
  "directory.detail.enquiry.successAriaLabel":
    "Your message to {name} was sent",
  "directory.detail.enquiry.successTitle": "Message",
  "directory.detail.enquiry.successEm": "sent",
  "directory.detail.enquiry.successBody":
    "It is in {name}'s mailbox, where the people who run it can reply as {name}.",
  "directory.detail.enquiry.successReplyStep":
    "{name} can reply to this straight away. You'll be able to send more once they do.",
  "directory.detail.enquiry.openThreadCta": "Open the conversation",
  "directory.detail.enquiry.doneCta": "Done",
  "directory.detail.enquiry.limit.thisBusiness":
    "You have already written to {name} today. Give them a chance to reply before writing again.",
  "directory.detail.enquiry.limit.directory":
    "You have written to a lot of businesses today, so this is paused for now.",
  "directory.detail.enquiry.limit.clearsIn": "You can write again {when}.",

  // ── Meet the team on business pages (2026-10-19) ──
  "directory.detail.team.title": "Meet the <em>team</em>",
  "directory.detail.team.sub":
    "The people who work here. Tap one to open their page",
  "directory.detail.team.memberChip": "Member",
  "directory.detail.team.showAll": "Show all {count}",
  "directory.detail.team.showFewer": "Show fewer",
  "listBusiness.editor.section.team": "Team",
  "listBusiness.editor.nav.awaitingCount_one":
    "{count} waiting for your answer",
  "listBusiness.editor.nav.awaitingCount_other":
    "{count} waiting for your answer",
  "listBusiness.team.intro":
    "Show the personas and members who work here on your page. Each one appears once they say yes",
  "listBusiness.team.notLiveNotice":
    "Your listing needs to be live and shown in the directory before you can invite or approve anyone",
  "listBusiness.team.search.label": "Find a persona by name or @handle",
  "listBusiness.team.search.placeholder": "Name or @handle",
  "listBusiness.team.search.hint": "Type at least 2 characters",
  "listBusiness.team.search.empty": "No published persona matches that",
  "listBusiness.team.search.loadError":
    "We couldn't search right now. Try again",
  "listBusiness.team.search.resultCount_one": "{count} persona found",
  "listBusiness.team.search.resultCount_other": "{count} personas found",
  "listBusiness.team.candidate.pending": "Waiting for an answer",
  "listBusiness.team.candidate.accepted": "On the team",
  "listBusiness.team.candidate.askedYou": "Asked to join",
  "listBusiness.team.roleLabel.label": "Role on your page (optional)",
  "listBusiness.team.roleLabel.placeholder": "Resident artist",
  "listBusiness.team.roleLabel.hint": "One line, up to 40 characters",
  "listBusiness.team.inviteCta": "Invite to team",
  "listBusiness.team.inviteAria": "Invite to team: {name}",
  "listBusiness.team.inviteHeading": "Invite to your team",
  "listBusiness.team.invite.tabsLabel": "Who to invite",
  "listBusiness.team.invite.tab.personas": "Personas",
  "listBusiness.team.invite.tab.members": "Members",
  "listBusiness.team.member.hint":
    "Invite one of your connections. They show on your page once they accept",
  "listBusiness.team.member.searchLabel":
    "Find a member among your connections",
  "listBusiness.team.member.loadingConnections": "Loading your connections",
  "listBusiness.team.member.noConnections":
    "You have no connections to invite yet",
  "listBusiness.team.member.connectionsLoadError":
    "We couldn't load your connections. Try again",
  "listBusiness.team.member.allListed":
    "Everyone here is already invited or on your team",
  "listBusiness.team.member.inviteCta": "Invite member to team",
  "listBusiness.team.member.inviteAria": "Invite member to team: {name}",
  "listBusiness.team.member.sendingCta": "Sending invite",
  "listBusiness.team.member.meta": "Member · @{slug}",
  "listBusiness.team.requests.heading": "Asking to join",
  "listBusiness.team.approveCta": "Approve",
  "listBusiness.team.approveAria": "Approve {name}",
  "listBusiness.team.declineCta": "Decline",
  "listBusiness.team.declineAria": "Decline {name}",
  "listBusiness.team.invites.heading": "Invites sent",
  "listBusiness.team.cancelInviteCta": "Cancel invite",
  "listBusiness.team.cancelInviteAria": "Cancel invite: {name}",
  "listBusiness.team.accepted.heading": "On your page",
  "listBusiness.team.accepted.count": "{count} of {max}",
  "listBusiness.team.accepted.empty":
    "Nobody shows on your page yet. Invite a persona or a member, or approve a request",
  "listBusiness.team.moveUpAria": "Move {name} up",
  "listBusiness.team.moveDownAria": "Move {name} down",
  "listBusiness.team.movedStatus": "{name} is now {position} of {count}",
  "listBusiness.team.editRoleCta": "Edit role",
  "listBusiness.team.editRoleAria": "Edit role: {name}",
  "listBusiness.team.saveRoleCta": "Save role",
  "listBusiness.team.cancelEditCta": "Cancel",
  "listBusiness.team.removeCta": "Remove from team",
  "listBusiness.team.removeAria": "Remove from team: {name}",
  "listBusiness.team.removeConfirm.title": "Remove {name} from your team?",
  "listBusiness.team.removeConfirm.titleHidden":
    "Remove this persona from your team?",
  "listBusiness.team.removeConfirm.titleHiddenMember":
    "Remove this member from your team?",
  "listBusiness.team.removeConfirm.body":
    "This persona stops showing on your page straight away. You can invite it again later",
  "listBusiness.team.removeConfirm.bodyMember":
    "This member stops showing on your page straight away. You can invite them again later",
  "listBusiness.team.hiddenPersona.name":
    "A persona that isn't visible right now",
  "listBusiness.team.hiddenPersona.hint":
    "It shows on your page again once it's visible",
  "listBusiness.team.hiddenMember.name": "A member who isn't visible right now",
  "listBusiness.team.hiddenMember.hint":
    "They show on your page again once they're visible",
  "listBusiness.team.toast.invited": "Invite sent",
  "listBusiness.team.toast.added": "Added to your team",
  "listBusiness.team.toast.declined": "Request declined",
  "listBusiness.team.toast.cancelled": "Invite cancelled",
  "listBusiness.team.toast.removed": "Removed from your team",
  "listBusiness.team.toast.roleSaved": "Role saved",
  "listingTeam.errors.personaNotFound": "We couldn't find that persona",
  "listingTeam.errors.listingNotFound":
    "We couldn't find that business. It may be hidden right now",
  "listingTeam.errors.linkGone": "This was already answered or withdrawn",
  "listingTeam.errors.personaIneligible":
    "This persona can join a team once it's published, has a handle and is visible to members or everyone",
  "listingTeam.errors.listingNotLive":
    "The business needs to be live and shown in the directory first",
  "listingTeam.errors.alreadyPendingInvite":
    "An invite for this persona is already waiting for an answer",
  "listingTeam.errors.alreadyPendingRequest":
    "A request from this persona is already waiting for an answer",
  "listingTeam.errors.alreadyAccepted": "This persona is already on the team",
  "listingTeam.errors.cooldown":
    "This was declined recently. You can ask again from {date}",
  "listingTeam.errors.cooldownLater":
    "This was declined recently. You can ask again later",
  "listingTeam.errors.teamFull":
    "This team is full. A business can show up to {max} people",
  "listingTeam.errors.memberNotFound":
    "That member isn't one of your connections, or isn't available right now",
  "listingTeam.errors.memberIneligible":
    "This member can't join a team right now. Their profile needs to be open and visible",
  "listingTeam.errors.memberFull":
    "This member is already on {max} teams, the most they can join",
  "listingTeam.errors.memberFullYou":
    "You are already on {max} teams, the most you can join",
  "listingTeam.errors.memberAlreadyPendingInvite":
    "An invite for this member is already waiting for an answer",
  "listingTeam.errors.memberAlreadyAccepted":
    "This member is already on the team",
  "listingTeam.errors.memberCooldown":
    "This member declined recently. You can invite them again from {date}",
  "listingTeam.errors.memberCooldownLater":
    "This member declined recently. You can invite them again later",
  "listingTeam.errors.pendingFullListing":
    "You have {max} invites and requests waiting. Answer or cancel some before sending more",
  "listingTeam.errors.pendingFullPersona":
    "This business has too many requests waiting right now. Try again later",
  "listingTeam.errors.personaFull":
    "This persona is already on {max} teams, the most it can join",
  "listingTeam.errors.personaRequestsFull":
    "This persona has {max} requests waiting. Cancel one to send another",
  "listingTeam.errors.notAccepted": "This link already ended",
  "listingTeam.errors.orderMismatch": "The team just changed. Try again",
  "listingTeam.errors.tooFast":
    "You are doing this too quickly. Wait a minute and try again",
  "listingTeam.errors.offline":
    "We couldn't reach QueerPulse. Check your connection and try again",
  "listingTeam.errors.timedOut":
    "QueerPulse took too long to answer. Try again in a moment",
  "listingTeam.errors.serverProblem":
    "Our server had a problem with this. Try again in a moment",
  "listingTeam.errors.genericStatus":
    "Something went wrong (error {status}). Try again",
  "listingTeam.errors.generic": "Something went wrong. Try again",
  "volunteerTeam.invites.title": "Team invites",
  "volunteerTeam.invites.note":
    "You appear on a team once you accept its invite.",
  "volunteerTeam.invites.roleAtOrg": "{role} at {org}",
  "volunteerTeam.invites.invitedBy": "{name} invited you onto this team",
  "volunteerTeam.actions.accept": "Accept invite",
  "volunteerTeam.actions.decline": "Decline invite",
  "volunteerTeam.actions.leave": "Leave team",
  "volunteerTeam.status.invited":
    "You're invited onto this team. You appear in \"Who's already in\" once you accept.",
  "volunteerTeam.status.accepted": "You're on this team.",
  "volunteerTeam.status.pendingForPoster": "Waiting on an answer from {names}",
  "volunteerTeam.error.inviteGone": "This invite is no longer open.",
  "volunteerTeam.error.closed":
    "This opportunity has closed, so its team takes no one else.",
  "volunteerTeam.error.generic": "We couldn't save your answer. Try again.",
};
