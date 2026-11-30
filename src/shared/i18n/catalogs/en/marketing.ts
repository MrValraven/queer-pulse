import type { Catalog } from "../../types";

/**
 * Marketing — English source catalog. Covers the informational/legal/press
 * pages under `src/features/marketing/`: About, Accessibility, Activism,
 * Code of Conduct, Cookies, DSAR, Guidelines, Help, the shared LegalDoc
 * chrome, the List-Your-Business wizard pills, Manifesto, Partners, Press
 * Kit, Privacy, and Terms. `pt/marketing.ts` mirrors this key-for-key.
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
    "A single line shown big and italic at the top of your page. <em>Make it the heart of what you do.</em>",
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

  // ── Changelog — page chrome. The 19 dated release entries (title/body/tag)
  //    are historical release notes — left English due to volume; flagged in
  //    the sweep report rather than rushed.
  "changelog.hero.backLabel": "Roadmap",
  "changelog.meta.title": "QueerPulse changelog: what changed, and when",
  "changelog.meta.description":
    "Every update to QueerPulse in reverse order, from new features to small fixes, so you always know what is different and why.",
  "changelog.hero.eyebrow": "Platform changelog",
  "changelog.hero.title": "What's <em>changed,</em>",
  "changelog.hero.titleLine2": "and when.",
  "changelog.hero.sub":
    "Every update to QueerPulse, in reverse order. We publish changes here so you always know what's different and why. Nothing happens without a record.",
  "changelog.hero.backText": "Back to Roadmap",
  "changelog.filterAria": "Filter updates by type",
  "changelog.filter.all": "All",
  "changelog.filter.feature": "Features",
  "changelog.filter.improvement": "Improvements",
  "changelog.filter.infrastructure": "Infrastructure",
  "changelog.filter.fix": "Fixes",
  "changelog.controls.expandAll": "Expand all",
  "changelog.controls.collapseAll": "Collapse all",
  "changelog.release.highlights": "Highlights",
  "changelog.release.count.feature_one": "{count} feature",
  "changelog.release.count.feature_other": "{count} features",
  "changelog.release.count.improvement_one": "{count} improvement",
  "changelog.release.count.improvement_other": "{count} improvements",
  "changelog.release.count.fix_one": "{count} fix",
  "changelog.release.count.fix_other": "{count} fixes",
  "changelog.release.count.infrastructure_one": "{count} infrastructure change",
  "changelog.release.count.infrastructure_other":
    "{count} infrastructure changes",
  // Release headlines, one per shipping day (see changelogReleases.ts).
  "changelog.releases.2026-11-30.headline":
    "Book clubs get their own home, and events can take RSVPs on another site.",
  "changelog.entries.cinema-reads-well-everywhere.title":
    "Cinema reads well on every screen",
  "changelog.entries.cinema-reads-well-everywhere.body":
    "Every Cinema page stays dark and legible in light mode and fits phones, from browse to the player.",
  "changelog.entries.cinema-credits-film-personas.title":
    "Films credit your film and video personas",
  "changelog.entries.cinema-credits-film-personas.body":
    "Submitting a film lists only your film and video personas, and you can create one right there.",
  "changelog.entries.filter-chips-with-results-first.title":
    "Filter chips with results come first",
  "changelog.entries.filter-chips-with-results-first.body":
    "In every chip filter, the options that still find someone sit at the top and the ones at 0 move below.",
  "changelog.entries.feed-posts-in-plain-type.title":
    "Feed posts are easier to read",
  "changelog.entries.feed-posts-in-plain-type.body":
    "Post text, event descriptions and member bios in the feed now use the app's plain, upright type.",
  "changelog.entries.ask-to-join.title": "Asking to join is clearer",
  "changelog.entries.ask-to-join.body":
    "Every invite button now says what it opens, and asking starts with whether you know a member.",
  "changelog.entries.cinema-instagram-posts.title":
    "Cinema Instagram posts and carousels in admin Marketing",
  "changelog.entries.cinema-instagram-posts.body":
    "Admins can download three Cinema feed posts in English and Portuguese, with carousel slides saved as one ZIP.",
  "changelog.entries.cinema-open-call-story.title":
    "A Cinema open call story in admin Marketing",
  "changelog.entries.cinema-open-call-story.body":
    "Admins can download an Instagram story, in English and Portuguese, inviting queer filmmakers to show their films on Cinema.",
  "changelog.entries.cinema-for-invited-members.title":
    "Cinema opens for invited members",
  "changelog.entries.cinema-for-invited-members.body":
    "Watch queer films free with Cinema access, request access from the Cinema page, and send your film to our team through Submit.",
  "changelog.entries.member-photo-reposition.title":
    "Reposition your photo on member cards",
  "changelog.entries.member-photo-reposition.body":
    "Drag and zoom your photo on the directory card preview, and members see it framed that way.",
  "changelog.entries.poem-reader-contents.title":
    "Poems open beside the poet's whole collection",
  "changelog.entries.poem-reader-contents.body":
    "The reader lists every poem beside the one you're reading, with text size and copy buttons in a quiet top bar.",
  "changelog.entries.studio-readable-links.title":
    "Studio links read as what they open",
  "changelog.entries.studio-readable-links.body":
    "Playlist, album and track links now carry the name and a short code, and every older link still opens.",
  "changelog.entries.external-rsvp-links.title":
    "Events can take RSVPs on another site",
  "changelog.entries.external-rsvp-links.body":
    "Hosts add a Shotgun or Eventbrite link, and guests can still mark themselves going here.",
  "changelog.entries.event-links-follow-renames.title":
    "Renaming an event moves its link",
  "changelog.entries.event-links-follow-renames.body":
    "The link follows the new name, and every older link still opens the event.",
  "changelog.releases.2026-11-29.headline":
    "Instagram stories for events and Studio music, and installing the app shows its progress.",
  "changelog.releases.2026-11-24.headline":
    "Pulse Live adds TV pairing, practice lobbies and winner badges; listings load in place.",
  "changelog.releases.2026-11-23.headline":
    "Community badges, Quick Exit on every page and tighter privacy for everyone.",
  "changelog.releases.2026-11-22.headline":
    "Cultural Production's task list groups work by status and filters without flicker.",
  "changelog.releases.2026-11-20.headline":
    "Communities start from a phone, and the team gets Cultural Production to plan events.",
  "changelog.releases.2026-11-16.headline":
    "Leads get staff in charge, drafts wait on a Continue card, and admin gets a redesign.",
  "changelog.releases.2026-11-14.headline":
    "Leads gets a cleaner list, a sectioned Add lead form and a lead page that opens to read.",
  "changelog.releases.2026-11-13.headline":
    "Build VJ sequences of clips and scenes that play and loop on their own.",
  "changelog.releases.2026-11-09.headline":
    "Stop every live VJ screen at once, or move them all to a simple renderer from the remote.",
  "changelog.releases.2026-11-08.headline":
    "The bell and the notifications page on a computer now lead with the photo and the message.",
  "changelog.releases.2026-11-07.headline":
    "A new VJ operator role, failed actions now say why, and editors can unpublish with Undo.",
  "changelog.releases.2026-11-06.headline":
    "The VJ screen gets a live effects engine, and the remote plays scenes, set lists and MIDI.",
  "changelog.releases.2026-11-05.headline":
    "Personas get a redesigned directory and a team-picked wall of faces.",
  "changelog.releases.2026-11-04.headline":
    "Host an event offers the hosting guide or the form, and the Events page fits a phone.",
  "changelog.releases.2026-11-03.headline":
    "Team rows on a business listing fit a phone screen.",
  "changelog.releases.2026-11-02.headline":
    "Gigs get a rebuilt editor, and admins can pick partner businesses for the directory.",
  "changelog.releases.2026-11-01.headline":
    "Discography and Mixes on a persona page point to Studio for uploads.",
  "changelog.releases.2026-10-30.headline":
    "Businesses can add members to their team, and long voucher lists on member profiles fold into a short caption.",
  "changelog.releases.2026-10-29.headline":
    "Studio spotlights an Artist of the month and New stars, and music managers get a new role.",
  "changelog.releases.2026-10-28.headline":
    "Studio gets a new light mode, liked albums join the sidebar, and its page plays artists.",
  "changelog.releases.2026-10-27.headline":
    "A Now playing panel and your listening page in Studio, plus pages for each audience.",
  "changelog.releases.2026-10-26.headline":
    "Bulk invite refresh and revoke, Studio resume and landing page, a crisp iPhone bar.",
  "changelog.releases.2026-10-21.headline":
    "Invite connections to events you're going to, Studio genre tiles and a smoother seek bar.",
  "changelog.releases.2026-10-20.headline":
    "Architect personas, calendar-style feed events, and phone menus that close on page change.",
  "changelog.releases.2026-10-19.headline":
    "Tattoo artists get bookable pages, Studio music plays in chats, plus copyright claims.",
  "changelog.releases.2026-10-14.headline":
    "Studio adds podcasts, spoken word and performance audio, moods, scenes, staff picks, genre and mood radio, persona credits, a full player, scheduled releases and press kits.",
  "changelog.releases.2026-10-13.headline":
    "Studio gains playlists, follows and genre browsing, admin Marketing gets printable flyers, and you find your work by typing it.",
  "changelog.releases.2026-10-12.headline":
    "Host with guest communities, filter listings by what they offer, and listen in Studio.",
  "changelog.releases.2026-10-08.headline":
    "Businesses with no shop can list, and hosts edit events in a wider, guided editor.",
  "changelog.releases.2026-10-07.headline":
    "Online businesses get their own listing form, and you check guests in from Manage.",
  "changelog.releases.2026-10-06.headline":
    "Funding calls, fundraisers, real events for visitors and a language that follows you.",
  "changelog.releases.2026-10-05.headline":
    "Chats you have read stay read, BIPOC-run listing tags, and one log of every staff action.",
  "changelog.releases.2026-10-02.headline":
    "The directory gets an Online tab and tags for who runs a business, and personas can import a podcast feed.",
  "changelog.releases.2026-09-30.headline":
    "A new sign-in page with a living Q, and your data export covers nearly all your account.",
  "changelog.releases.2026-09-29.headline":
    "A redesigned editor desk, Blip and Tea stickers, and takedown notices with appeals.",
  "changelog.releases.2026-09-28.headline":
    "Go together for people going solo, QueerPulse Ambassadors and game master personas.",
  "changelog.releases.2026-09-25.headline":
    "Four new forum categories, in-app QueerPulse links, and a change history for listings.",
  "changelog.releases.2026-09-24.headline":
    "Therapist personas get a full profile page, and the directory map grows into full screen.",
  "changelog.releases.2026-09-23.headline":
    "Owners can ask for spaces from mod tools, and the directory map goes full-screen.",
  "changelog.releases.2026-09-22.headline":
    "You can reply as your business, and communities can open spaces.",
  "changelog.releases.2026-09-20.headline":
    "The team can put a place in your name, and messages carry stickers.",
  "changelog.releases.2026-09-18.headline":
    "Chat photos go from camera to caption in one screen, and back returns to your chats.",
  "changelog.releases.2026-09-16.headline":
    "Groups get consent-based invitations, block and report, and a way to end or hand one over.",
  "changelog.releases.2026-09-15.headline":
    "Chats reach their whole history, you choose what they reveal, and reports carry context.",
  "changelog.releases.2026-09-14.headline":
    "Chat photos open full screen with zoom and swipe, and closed communities stay closed.",
  "changelog.releases.2026-09-12.headline":
    "Your Now card shows what your openness does, and listing photos come from your uploads.",
  "changelog.releases.2026-09-11.headline":
    "Hosts create events in five short chapters, and guides get a full editor.",
  "changelog.releases.2026-09-10.headline":
    "Every chat can carry its own wallpaper, in a colour you choose.",
  "changelog.releases.2026-09-09.headline":
    "Hosts run an event from its own page, and the changelog reads as releases.",
  "changelog.releases.2026-09-08.headline":
    "Bios can link people and places, and the account menu switches language and theme.",
  "changelog.releases.2026-09-06.headline":
    "Housing, messages, the forum, the magazine and events all get a full pass.",
  "changelog.releases.2026-09-03.headline":
    "The installed app opens on a heartbeat to your feed, and community pages fit a phone.",
  "changelog.releases.2026-09-01.headline":
    "What you submit reaches a person, and every filter says what it would leave.",
  "changelog.releases.2026-08-31.headline":
    "Everything you sent us in one place, a way to write to a business, and a deep safety pass.",
  "changelog.releases.2026-08-30.headline":
    "See your persona as a visitor does, and every neighbourhood shows how many live there.",
  "changelog.releases.2026-08-29.headline":
    "Pages open the moment you click, and events and communities tidy their toolbars.",
  "changelog.releases.2026-08-28.headline":
    "Communities and the directory fold their filters away, and pages get to the point.",
  "changelog.releases.2026-08-27.headline":
    "Guides appear once an editor has checked them, and the rules open beside the queue.",
  "changelog.releases.2026-08-26.headline":
    "The housing board opens, hosts run their own door, and you can put something to a vote.",
  "changelog.releases.2026-08-25.headline":
    "Business pages are rebuilt, your profile says what you do, and issues run the desk.",
  "changelog.releases.2026-08-24.headline":
    "See your community's card as you edit it, and persona banners keep your framing.",
  "changelog.releases.2026-08-23.headline":
    "Communities get co-owners and announcements, and you choose how much each one reaches you.",
  "changelog.releases.2026-08-22.headline":
    "Communities can give you a membership card, with a design tool, two sides and print.",
  "changelog.releases.2026-08-21.headline":
    "Lock-screen notifications can hide, communities get tags, and your menu installs the app.",
  "changelog.releases.2026-08-20.headline":
    "Message someone new from your inbox, subscribe to your events calendar, and members vote.",
  "changelog.releases.2026-08-19.headline":
    "Badges and levels are redesigned, and Getting Started XP shows up again.",
  "changelog.releases.2026-08-18.headline":
    "Choose who sees your profile, claim a listing, and add events to your calendar.",
  "changelog.releases.2026-08-14.headline":
    "Earn XP, levels and badges, reframe your photos, and add translations of a poem.",
  "changelog.releases.2026-08-13.headline":
    "Housing gets a map and viewings, verification has a path, and first steps get a checklist.",
  "changelog.releases.2026-08-12.headline":
    "Vetted housing groups, explainable flatmate matches, and block and report in messages.",
  "changelog.releases.2026-08-11.headline":
    "Personas get a huge pass with galleries and drag-to-reorder, and poems read in full.",
  "changelog.releases.2026-08-10.headline":
    "Persona pages and the magazine desk are redesigned, and you can manage all your uploads.",
  "changelog.releases.2026-08-09.headline":
    "Vouch for a safe space, and settings and profile editing get easier on your phone.",
  "changelog.releases.2026-08-05.headline":
    "Save events into collections, follow topics, and see every mention in one place.",
  "changelog.releases.2026-08-04.headline":
    "Your feed shows community activity, the forum grows up, and your profile fits your phone.",
  "changelog.releases.2026-08-03.headline":
    "Search spans the whole platform, notification settings work, and stories come as slides.",
  "changelog.releases.2026-07-31.headline":
    "Place pages get a redesign, and reviews show who wrote them.",
  "changelog.releases.2026-07-30.headline":
    "Search arrives, verified safe spaces join the directory, and cinema streams real films.",
  "changelog.releases.2026-07-29.headline":
    "Group chats, message search and GIFs land in chat, and events get one home.",
  "changelog.releases.2026-07-28.headline":
    "Events get photo galleries, mentions arrive, and messages can push to your phone.",
  "changelog.releases.2026-07-25.headline":
    "Subprofiles get richer, and messages gain edit, reply and long-press actions.",
  "changelog.releases.2026-07-23.headline":
    "Housing and flatmate directories open to members, and routing is tidied up.",
  "changelog.releases.2026-07-22.headline":
    "The local directory and its venues open on an interactive map.",
  "changelog.releases.2026-07-21.headline":
    "A one-time Genesis flow sets up the platform's first administrator.",
  "changelog.releases.2026-07-20.headline":
    "QueerPulse installs as an app, and deploys ship reliably.",
  "changelog.releases.2026-07-19.headline":
    "Pages load faster, and official accounts wear a staff badge.",
  "changelog.releases.2026-07-18.headline":
    "Accessibility fixes and interface polish reach the whole app.",
  "changelog.releases.2026-07-17.headline":
    "The whole interface speaks Portuguese, switchable from the nav.",
  "changelog.releases.2026-07-16.headline":
    "Subprofiles let you hold several public presences under one account.",
  "changelog.releases.2026-07-15.headline":
    "The app runs on its real backend, with demo mode alongside.",
  "changelog.releases.2026-07-06.headline":
    "A redesigned landing page welcomes visitors.",
  "changelog.releases.2026-07-05.headline":
    "Cinema and Studio join the platform.",
  "changelog.releases.2026-07-03.headline":
    "Event tickets can be bought directly on the platform.",
  "changelog.releases.2026-07-01.headline":
    "A directory of local queer-friendly businesses opens, and owners can add their own.",
  "changelog.releases.2026-06-30.headline":
    "Sign-up runs on invitations, with a reworked onboarding to match.",
  "changelog.releases.2026-06-29.headline":
    "Moderation tools, event management and a trust network arrive.",
  "changelog.releases.2026-06-28.headline":
    "Member-run communities and a discussion forum launch together.",
  "changelog.releases.2026-06-20.headline":
    "New members get a guided onboarding and a smoother sign-in.",
  "changelog.releases.2026-06-10.headline":
    "QueerPulse goes live with its core pages and community navigation.",
  "changelog.tag.report": "Open the report form",
  "changelog.tag.changelog": "See the changelog",
  "changelog.entries.architect-personas.title":
    "Architects get their own persona",
  "changelog.entries.architect-personas.body":
    "Built work, projects, competitions and awards, for buildings, interiors, landscape and cities.",
  "changelog.entries.feed-upcoming-calendar-tiles.title":
    "Upcoming events in the feed read like a calendar",
  "changelog.entries.feed-upcoming-calendar-tiles.body":
    "Each event gets a date tile, today stands out in plum, and the line below shows the day, time and place.",
  "changelog.entries.feed-event-cards-show-date.title":
    "Event cards in the feed show when the event happens",
  "changelog.entries.feed-event-cards-show-date.body":
    "The day and time replace the posted date, and past events say when they took place.",
  "changelog.entries.events-hide-empty-highlights.title":
    "Events hides the highlights row when it has nothing to show",
  "changelog.entries.events-hide-empty-highlights.body":
    "With one upcoming event, the Worth showing up for heading no longer sits above an empty grid.",
  "changelog.entries.studio-creator-phone-layout.title":
    "Studio's creator pages fit a phone",
  "changelog.entries.studio-creator-phone-layout.body":
    "The top bar scrolls away, cards use the full width and the release button stays inside its card.",
  "changelog.entries.studio-resume-fades-in.title":
    "Songs ease back in when you press play",
  "changelog.entries.studio-resume-fades-in.body":
    "Resuming after a pause brings the sound up from silence in under half a second, so it never lands at full volume.",
  "changelog.entries.studio-player-go-to-track.title":
    "Jump back to the song you're playing",
  "changelog.entries.studio-player-go-to-track.body":
    "From anywhere in QueerPulse, the player's arrow or its settings panel takes you to that track's Studio page.",
  "changelog.entries.hide-community-events.title":
    "Hide events from communities you pick",
  "changelog.entries.hide-community-events.body":
    "Choose them in Browse, on an event card or in Settings, and their events stop showing up for you.",
  "changelog.entries.event-payment-details.title":
    "Tell guests how to pay for your event",
  "changelog.entries.event-payment-details.body":
    "Paid events can carry a payment link and instructions, like MB WAY or cash at the door.",
  "changelog.entries.finance-ledger-breakdown-bar.title":
    "Clearer income and spending cards",
  "changelog.entries.finance-ledger-breakdown-bar.body":
    "One bar shows each line's share of the total, and any amount still missing a line shows up as its own row.",
  "changelog.entries.landing-visitor-preview-links.title":
    "Preview the landing pages as a visitor",
  "changelog.entries.landing-visitor-preview-links.body":
    "Quick links in admin open the homepage and Studio the way signed-out visitors see them, with no sign-out.",
  "changelog.entries.spending-total-from-lines.title":
    "Spending total adds itself up",
  "changelog.entries.spending-total-from-lines.body":
    "The finance editor sums the shown spending lines into the total, and every expense reads as a negative.",
  "changelog.entries.studio-leftovers-sweep.title": "Studio loose ends tied up",
  "changelog.entries.studio-leftovers-sweep.body":
    "Studio now follows the light theme on its landing and sign-in pages, shows share cards with a retry, and sends one new-release push per artist a day.",
  "changelog.entries.profile-hosted-events.title":
    "See the events a member hosts",
  "changelog.entries.profile-hosted-events.body":
    "Member profiles list the events they host or co-host, upcoming dates first, with past ones in a fold.",
  "changelog.entries.choose-your-studio-page-header.title":
    "Choose what tops your Studio page",
  "changelog.entries.choose-your-studio-page-header.body":
    "Artists pick a banner, their round avatar or both, and see each one live from Edit Studio page.",
  "changelog.entries.more-ambassador-focus-areas.title":
    "Staff can give ambassadors more focus areas",
  "changelog.entries.more-ambassador-focus-areas.body":
    "New ones cover disability, harm reduction, faith and online safety, and you can filter the directory by each.",
  "changelog.entries.one-player-menu-at-a-time.title":
    "The player opens one menu at a time",
  "changelog.entries.one-player-menu-at-a-time.body":
    "Opening the queue closes the player options, and opening the options closes the queue.",
  "changelog.entries.genesis-closes-after-use.title":
    "Genesis closes for good once it has been used",
  "changelog.entries.genesis-closes-after-use.body":
    "The bootstrap page checks first and shows it is closed, with no claim or invite button left to press.",
  "changelog.entries.landing-page-visit-counts.title":
    "See landing page visits in the admin dashboard",
  "changelog.entries.landing-page-visit-counts.body":
    "Anonymous daily counts by source show which posts and links bring people to the homepage.",
  "changelog.entries.sign-in-with-an-email-code.title":
    "Sign in with a code sent to your email",
  "changelog.entries.sign-in-with-an-email-code.body":
    "Members on Proton or any other mail can sign in with a 6-digit code, and invited newcomers can join the same way.",
  "changelog.entries.pause-member-invites.title":
    "Admins can pause one member's invites",
  "changelog.entries.pause-member-invites.body":
    "Members whose invites are paused see why on every invite screen and keep the rest of their account.",
  "changelog.entries.invite-quotas-search.title":
    "Search members when setting invite limits",
  "changelog.entries.invite-quotas-search.body":
    "Admins see each member's invites this month against their limit, and can change it inline.",
  "changelog.entries.more-menu-clears-studio-player.title":
    "Search in the More menu no longer hides behind the Studio player",
  "changelog.entries.more-menu-clears-studio-player.body":
    "On a phone, the menu now leaves room above the player, so its last link stays in view.",
  "changelog.entries.listing-bands-fit-phones.title":
    "Fit the listing owner and moderator bands on phones",
  "changelog.entries.listing-bands-fit-phones.body":
    "The owner card loses its empty gap, and the moderator buttons share one row with the eye up top.",
  "changelog.entries.audience-links-move-to-admin.title":
    "Open the audience pages from the admin dashboard",
  "changelog.entries.audience-links-move-to-admin.body":
    "Quick links in admin now open all four, and the homepage drops its four-tile strip.",
  "changelog.entries.welcome-email-send-count.title":
    "Welcome emails show how often they went out",
  "changelog.entries.welcome-email-send-count.body":
    "The invite card counts each welcome email sent and asks before sending another copy.",
  "changelog.entries.community-filters-show-counts.title":
    "Community filters show how many results match",
  "changelog.entries.community-filters-show-counts.body":
    "Every filter on the Community pages counts its matches, and an option with none goes unclickable.",
  "changelog.entries.directory-filters-show-counts.title":
    "Directory filters show how many places match",
  "changelog.entries.directory-filters-show-counts.body":
    "Each chip in the filter sidebar counts its places, and a chip with none goes unclickable.",
  "changelog.entries.queue-health-at-a-glance.title":
    "Read moderation queue health at a glance",
  "changelog.entries.queue-health-at-a-glance.body":
    "Each queue shows bars against its warning levels, with totals and a refresh button on top.",
  "changelog.entries.safe-space-card-stops-floating.title":
    "Keep the safe-space cards in place on phones",
  "changelog.entries.safe-space-card-stops-floating.body":
    "The share card on a verified listing now scrolls with the page and leaves the promises below it clear.",
  "changelog.entries.studio-always-dark.title": "Studio is always dark",
  "changelog.entries.studio-always-dark.body":
    "Every Studio page now opens in dark mode, and the rest of QueerPulse keeps the theme you picked.",
  "changelog.entries.event-producer-page-revamp.title":
    "See what's on next, then the nights behind it",
  "changelog.entries.event-producer-page-revamp.body":
    "Event producer pages list what's coming up and past events by year, with poster dates, and each event opens with its line-up, venue and an Add to calendar button.",
  "changelog.entries.poet-page-revamp.title":
    "Read a poet's work like a book, poem after poem",
  "changelog.entries.poet-page-revamp.body":
    "Poems group by year, the reader sets verse with hanging indents, and Next poem moves through the collection.",
  "changelog.entries.persona-professions-by-work-area.title":
    "Find personas by the same work areas you pick when you join",
  "changelog.entries.persona-professions-by-work-area.body":
    "The Profession filter groups its chips under areas like Music or Food & drink, with clearer headings.",
  "changelog.entries.official-replies-reach-team-mailbox.title":
    "Older replies reach the QueerPulse Team mailbox",
  "changelog.entries.official-replies-reach-team-mailbox.body":
    "Members who answered our messages before the mailbox opened now show up there for staff.",
  "changelog.entries.persona-photo-on-every-layout.title":
    "Persona pages show their profile photo on every layout",
  "changelog.entries.persona-photo-on-every-layout.body":
    "Event producers, studios, designers and galleries without a banner had no picture on their page.",
  "changelog.entries.rsvp-notice-names-event.title":
    "RSVP notices name the event",
  "changelog.entries.rsvp-notice-names-event.body":
    "When someone RSVPs, your bell now shows which of your events they are coming to.",
  "changelog.entries.more-sheet-professional-card.title":
    "The Professional directory leads the More menu on phones",
  "changelog.entries.more-sheet-professional-card.body":
    "It now takes the coral card in Community, and Communities left the menu since the bottom bar already has it.",
  "changelog.entries.notifications-content-first-on-desktop.title":
    "Notifications lead with the photo on a computer too",
  "changelog.entries.notifications-content-first-on-desktop.body":
    "The bell and the notifications page now show the portrait photo and the message first, with the type and time below.",
  "changelog.entries.notifications-page-on-phones.title":
    "A cleaner notifications page on phones",
  "changelog.entries.notifications-page-on-phones.body":
    "Bigger portrait photos, the message first with its type and time below, and the filters on one row.",
  "changelog.entries.studio-payment-methods-save.title":
    "Studio payment methods save again",
  "changelog.entries.studio-payment-methods-save.body":
    "Adding the ways buyers can pay you in Studio failed every time, and now it saves.",
  "changelog.entries.studio-purchase-notices.title":
    "Studio purchase notices in your language",
  "changelog.entries.studio-purchase-notices.body":
    "Purchase pushes arrive in Portuguese, and a persona report can name a payment that was never confirmed.",
  "changelog.entries.invite-pickers-keep-unticked-picks.title":
    "Invite pickers keep someone you untick",
  "changelog.entries.invite-pickers-keep-unticked-picks.body":
    "After a new search, unticking a person you picked keeps them in the list so you can tick them again.",
  "changelog.entries.failed-actions-say-why.title":
    "Failed actions now say why",
  "changelog.entries.failed-actions-say-why.body":
    "Forms, uploads and replies name the real cause, such as a lost connection or a full event.",
  "changelog.entries.vj-remote-descriptions.title":
    "See what every VJ control does and which effects are on",
  "changelog.entries.vj-remote-descriptions.body":
    "A ? button explains each dock control, and a strip above the pads lists the effects on with one-tap off.",
  "changelog.entries.partner-cards-redesign.title":
    "Richer partner cards in the directory",
  "changelog.entries.partner-cards-redesign.body":
    "Partner businesses get a wide card with their photo, a Partner label and our team's note about them.",
  "changelog.entries.quick-start-community.title":
    "Start a community from your phone in three steps",
  "changelog.entries.quick-start-community.body":
    "Name it, say who it's for and open it, then a checklist on its page lists what to add next.",
  "changelog.entries.own-profile-preview-inert.title":
    "Previewing your profile as a visitor can't reach yourself",
  "changelog.entries.own-profile-preview-inert.body":
    "The Open to chips and board replies stay inert in the preview, so no request can go to your own account.",
  "changelog.entries.studio-persona-owner-names.title":
    "Studio artists named after their craft show who they are",
  "changelog.entries.studio-persona-owner-names.body":
    "A persona still called Poet or Musician now reads as its linked owner's name beside the craft.",
  "changelog.entries.chat-event-link-cards.title":
    "Event links in chat show the event",
  "changelog.entries.chat-event-link-cards.body":
    "A shared event shows its cover, date and place, and an event you can't open tells you so.",
  "changelog.entries.chat-back-keeps-conversation.title":
    "Going back on a phone returns you to your chat",
  "changelog.entries.chat-back-keeps-conversation.body":
    "Open an event from a conversation, go back, and you land in that same conversation.",
  "changelog.entries.sign-in-loader-vouch-tree.title":
    "Signing in now grows your vouch tree",
  "changelog.entries.sign-in-loader-vouch-tree.body":
    "Faces branch out from you as in our launch film while your feed gets ready.",
  "changelog.entries.community-discussion-tidier.title":
    "Community discussions are easier to read and reply to",
  "changelog.entries.community-discussion-tidier.body":
    "Start a discussion from the top of the tab, see when each reply was posted, and reply comfortably on a phone.",
  "changelog.entries.members-tab-cards-fit-any-screen.title":
    "Member cards on a community's Members tab line up on any screen",
  "changelog.entries.members-tab-cards-fit-any-screen.body":
    "Every card's buttons sit along the bottom, badges share one row, and phones get a tidy list.",
  "changelog.entries.studio-share-submenu.title":
    "Studio menus gather every way to share under Share",
  "changelog.entries.studio-share-submenu.body":
    "On phones it opens in place with a way back, and on computers it opens to the side.",
  "changelog.entries.dialog-close-easier-to-tap.title":
    "Closing a dialog is easier to tap",
  "changelog.entries.dialog-close-easier-to-tap.body":
    "The close button on every dialog and sheet has a full-size touch target on any screen.",
  "changelog.entries.book-clubs-own-home.title":
    "Book clubs have their own home",
  "changelog.entries.book-clubs-own-home.body":
    "Start a book club in one short form, find them at Book clubs, and keep them apart from your communities.",
  "changelog.entries.instagram-story-studio.title":
    "Share Studio music to your Instagram story",
  "changelog.entries.instagram-story-studio.body":
    "Tracks, releases, playlists and lyric lines make a story image, and phones go straight to the share sheet.",
  "changelog.entries.instagram-story-events.title":
    "Share events to your Instagram story",
  "changelog.entries.instagram-story-events.body":
    "Public events, and any event you host, make a story image from the cover photo with the link copied.",
  "changelog.entries.admin-members-sort.title": "Sort the admin member list",
  "changelog.entries.admin-members-sort.body":
    "Order members by name either way, or by who joined most recently or longest ago.",
  "changelog.entries.notifications-celebrate-good-news.title":
    "Notifications celebrate your good news",
  "changelog.entries.notifications-celebrate-good-news.body":
    "Every kind gets its own icon and colour, and approvals or wins glow warm with a star and sparkles.",
  "changelog.entries.page-endings-for-members.title":
    "Public pages stop asking members to join",
  "changelog.entries.page-endings-for-members.body":
    "Signed-in members now get a button into a related part of QueerPulse at the end of 14 pages.",
  "changelog.entries.community-reply-threads.title":
    "Community replies open as threads",
  "changelog.entries.community-reply-threads.body":
    "Replies show each member's photo, you can edit or delete your own, and more replies load in place.",
  "changelog.entries.sign-in-constellation-loader.title":
    "Signing in now draws your people together",
  "changelog.entries.sign-in-constellation-loader.body":
    "Coloured dots gather round you and link up while your feed gets ready, then open onto it.",
  "changelog.entries.communities-header-spotlight.title":
    "Communities page opens on a featured community",
  "changelog.entries.communities-header-spotlight.body":
    "The header now shows the featured community beside the title, with its photo, next event and a way in.",
  "changelog.entries.feed-newest-joined-week-first.title":
    "Newest joiners come first in the feed",
  "changelog.entries.feed-newest-joined-week-first.body":
    "The people who joined this week now show above last week's, whoever you already know among them.",
  "changelog.entries.communities-on-one-page.title": "Communities on one page",
  "changelog.entries.communities-on-one-page.body":
    "Your communities sit at the top for a quick way back, and a Joined / Not joined switch filters the directory.",
  "changelog.entries.feed-cards-fit-phones-and-tablets.title":
    "Feed cards tidied up for phones and tablets",
  "changelog.entries.feed-cards-fit-phones-and-tablets.body":
    "Count me in and Reply share one row, Connect folds to an icon in lists, and the community name shows once.",
  "changelog.entries.events-page-on-phones.title":
    "Events page rebuilt for phones and dark mode",
  "changelog.entries.events-page-on-phones.body":
    "Filters open in a sheet, tapping a calendar day shows its events right below, and cards lead with what matters.",
  "changelog.entries.watch-the-app-install.title":
    "See the app install as it happens",
  "changelog.entries.watch-the-app-install.body":
    "After you accept the install, a screen follows it, and you can keep browsing until a notice says it is ready.",
  "changelog.entries.quiz-win-badges.title":
    "Winners of official quiz nights earn badges",
  "changelog.entries.quiz-win-badges.body":
    "Our team attaches badges to an event's quiz games, and winners find each one on their Badges page.",
  "changelog.entries.pulse-live-tv-pairing.title":
    "Pair the big screen with a code",
  "changelog.entries.pulse-live-tv-pairing.body":
    "Open /play/tv on any TV and type its code on your remote; helpers can run the game from their phone.",
  "changelog.entries.pulse-live-studio-tools.title":
    "Build quizzes faster in the studio",
  "changelog.entries.pulse-live-studio-tools.body":
    "Paste questions or import a CSV, try one round on its own and print host and answer sheets.",
  "changelog.entries.pulse-live-practice-and-teams.title":
    "Rehearse in a practice lobby",
  "changelog.entries.pulse-live-practice-and-teams.body":
    "Practice games keep no results, teams get a beat to talk it over and a warm-up round can open the night.",
  "changelog.entries.pulse-live-giving-link.title":
    "Invite players to give at the end",
  "changelog.entries.pulse-live-giving-link.body":
    "When an event's community takes donations, the end screen links everyone to its giving page.",
  "changelog.entries.pulse-live-steadier-nights.title":
    "Keep live games steady on busy Wi-Fi",
  "changelog.entries.pulse-live-steadier-nights.body":
    "Phones reconnect by themselves after a blip or an update, and every refusal names its reason.",
  "changelog.entries.pulse-live-join-from-link.title":
    "Join a game straight from its link",
  "changelog.entries.pulse-live-join-from-link.body":
    "Signed out, the join link shows the game's name and status, with one tap to sign in and play.",
  "changelog.entries.community-insights-load-again.title":
    "Community insights open again",
  "changelog.entries.community-insights-load-again.body":
    "Member counts and weekly trends load again for the people who run a community.",
  "changelog.entries.iphone-install-screenshots.title":
    "iPhone install steps come with screenshots",
  "changelog.entries.iphone-install-screenshots.body":
    "Each step shows Safari's own screens in your language, with the button to tap circled.",
  "changelog.entries.back-keeps-your-place.title": "Back keeps your place",
  "changelog.entries.back-keeps-your-place.body":
    "Going back lands where you left the page, even on long lists that take a moment to fill in.",
  "changelog.entries.listing-page-skeleton.title": "See listings load in place",
  "changelog.entries.listing-page-skeleton.body":
    "Opening a listing shows the page's outline while it loads, then it fades in with every photo ready.",
  "changelog.entries.vj-default-cut.title": "VJ screens cut by default",
  "changelog.entries.vj-default-cut.body":
    "A new show switches clips instantly, and fades or other transitions are one tap away on the remote.",
  "changelog.entries.community-composer-formatting.title":
    "Write community posts with formatting",
  "changelog.entries.community-composer-formatting.body":
    "Pulse and Discussion get the forum's toolbar, a field that grows and a preview, so long posts stay readable.",
  "changelog.entries.quicker-app-install.title":
    "Install the app straight from the homepage",
  "changelog.entries.quicker-app-install.body":
    "On a phone, one tap opens Android's install dialog or the steps for your browser, Instagram included.",
  "changelog.entries.community-badges.title":
    "Communities celebrate their members with badges and gifts",
  "changelog.entries.community-badges.body":
    "Members earn badges by taking part and wear one by their name, and staff can send gifts as thanks.",
  "changelog.entries.quick-exit-everywhere.title":
    "Quick Exit works from every page",
  "changelog.entries.quick-exit-everywhere.body":
    "It signs you out and clears what this device kept, from the feed, a chat or a profile.",
  "changelog.entries.community-ownership-offers.title":
    "Community ownership moves by offer",
  "changelog.entries.community-ownership-offers.body":
    "The new owner accepts or declines, and a badge tells them when an offer is waiting.",
  "changelog.entries.invite-request-email-code.title":
    "Asking for an invite confirms your email first",
  "changelog.entries.invite-request-email-code.body":
    "You enter a code we send to your email before your request goes to our team.",
  "changelog.entries.private-members-stay-private.title":
    "Private members stay out of the member list and search",
  "changelog.entries.private-members-stay-private.body":
    "Members who choose Network only show to their direct connections.",
  "changelog.entries.hide-profile-from-them.title":
    "Hide your profile from one person",
  "changelog.entries.hide-profile-from-them.body":
    "Pick Hide my profile from them on any profile and that person stops seeing yours.",
  "changelog.entries.security-privacy-hardening.title":
    "Stronger security and privacy protections",
  "changelog.entries.security-privacy-hardening.body":
    "Anonymous posts and personas stay anonymous, photo links no longer name the poster, and sign-in is tighter.",
  "changelog.entries.cultural-production-task-list.title":
    "A sharper task list in Cultural Production",
  "changelog.entries.cultural-production-task-list.body":
    "Tasks group by status with their own due column, and the status menu opens cleanly over every row.",
  "changelog.entries.cultural-production.title":
    "Cultural Production for the team that runs QueerPulse events",
  "changelog.entries.cultural-production.body":
    "Event ideas, a shared task list with assignees and due dates, and guides that become an event's tasks.",
  "changelog.entries.vj-custom-speed.title":
    "Type any VJ speed, like 0.85x or 1.15x",
  "changelog.entries.vj-custom-speed.body":
    "Under the speed presets on the remote, a number field sets the live clip anywhere from 0.25x to 4x.",
  "changelog.entries.vj-fallback-transitions-cut.title":
    "VJ screens cut straight to the next clip when a transition can't play",
  "changelog.entries.vj-fallback-transitions-cut.body":
    "Zoom blur, glitch and luma fade on the backup renderer, or a flash the screen holds back, now hard cut.",
  "changelog.entries.admin-console-redesign.title":
    "Every admin page now shares one calm, compact design",
  "changelog.entries.admin-console-redesign.body":
    "A new sidebar, a Cmd+K page search, a real alerts list and one set of tabs, tables and notices.",
  "changelog.entries.staff-leads-assignees.title":
    "Staff can put teammates in charge of a lead",
  "changelog.entries.staff-leads-assignees.body":
    "Each lead shows who follows it up, the list filters to yours, and the Leads badge counts yours or nobody's.",
  "changelog.entries.listing-draft-continue.title":
    "Unfinished listings wait for you to continue",
  "changelog.entries.listing-draft-continue.body":
    "Leaving the business form on your phone keeps every edit, and coming back opens a Continue card at your step.",
  "changelog.entries.leads-list-and-add-lead-tidied.title":
    "A cleaner leads list and Add lead form",
  "changelog.entries.leads-list-and-add-lead-tidied.body":
    "Rows show overdue follow-ups and last activity at a glance, and Add lead groups its fields into sections.",
  "changelog.entries.lead-page-opens-to-read.title":
    "A lead's page opens as a clean record you can read",
  "changelog.entries.lead-page-opens-to-read.body":
    "Details sit in one card, the form opens only on Edit details, and Back to leads keeps your filters.",
  "changelog.entries.lead-stage-moves-undo-cleanly.title":
    "Move a lead's stage from the list and undo it cleanly",
  "changelog.entries.lead-stage-moves-undo-cleanly.body":
    "The move saves at once, and Undo takes it back for 10 minutes without a second line in the lead's history.",
  "changelog.entries.vj-sequences.title": "VJ sequences that play themselves",
  "changelog.entries.vj-sequences.body":
    "Line up clips and scenes with their own lengths, then press Play and let them run and loop.",
  "changelog.entries.vj-simple-renderer.title":
    "Simple renderer for VJ screens",
  "changelog.entries.vj-simple-renderer.body":
    "One switch on the remote moves every screen to plain clip fades and back, with no reload.",
  "changelog.entries.vj-live-connections.title":
    "See and stop live VJ screens and remotes",
  "changelog.entries.vj-live-connections.body":
    "The VJ library lists every connected screen and remote, and Stop everything frees them in one tap.",
  "changelog.entries.vj-smooth-fades-and-pack-switch.title":
    "Smooth VJ fades and pack switches",
  "changelog.entries.vj-smooth-fades-and-pack-switch.body":
    "Video to video fades keep the screen's full frame rate, and the remote grid crossfades between packs.",
  "changelog.entries.vj-ping-pong-no-flash.title":
    "Ping-pong clips turn without a flash",
  "changelog.entries.vj-ping-pong-no-flash.body":
    "A bouncing video holds its frame while it jumps back, so the far end no longer blinks on screen.",
  "changelog.entries.bulk-actions-skip-unchanged-listings.title":
    "Bulk listing actions only offer real changes",
  "changelog.entries.bulk-actions-skip-unchanged-listings.body":
    "Publish live and Back to review switch off when every selected listing is already there, and a mixed selection names how many will move.",
  "changelog.entries.vj-gifs-load-on-projector.title":
    "GIFs load on the VJ projector again",
  "changelog.entries.vj-gifs-load-on-projector.body":
    "The site's security rules stopped the screen reading its cached GIFs, so every GIF clip failed to play.",
  "changelog.entries.vj-operator-role.title":
    "Give staff VJ access without the admin console",
  "changelog.entries.vj-operator-role.body":
    "A new VJ operator role opens the clip library, the projector screen and the phone remote, and nothing else.",
  "changelog.entries.vj-clip-load-reasons.title":
    "See why a VJ clip won't load on the screen",
  "changelog.entries.vj-clip-load-reasons.body":
    "The remote says what to try next, and GIFs the decoder refuses now play through the browser.",
  "changelog.entries.unpublish-pieces-from-the-desk.title":
    "Unpublish pieces from the desk",
  "changelog.entries.unpublish-pieces-from-the-desk.body":
    "One Unpublish button on the board or row menu, a pick of draft or review in the confirm, then Undo.",
  "changelog.entries.vj-effects-engine.title":
    "VJ screens get a live effects engine",
  "changelog.entries.vj-effects-engine.body":
    "34 effects, beat-timed cuts, a crossfader mix layer and a flash limit that keeps every screen safe",
  "changelog.entries.vj-playable-remote.title":
    "The VJ remote plays like an instrument",
  "changelog.entries.vj-playable-remote.body":
    "Effect pads, tap tempo, keyboard and MIDI control, and the beat read from the screen's microphone",
  "changelog.entries.vj-scenes-and-set-lists.title":
    "Save VJ looks as scenes and play them in set lists",
  "changelog.entries.vj-scenes-and-set-lists.body":
    "Recall a look in one tap, step through a set list, and show the linked event's card with its QR",
  "changelog.entries.persona-type-change.title":
    "Change a persona's type and keep everything on it",
  "changelog.entries.persona-type-change.body":
    "Switch a persona to another type in its group. Its handle, followers, credits and posts stay, and sections the new type doesn't use are hidden until you switch back.",
  "changelog.entries.admin-vj-screen-and-remote.title":
    "Run visuals for DJ sets from your phone",
  "changelog.entries.admin-vj-screen-and-remote.body":
    "Clips and GIFs go into packs, fade or cut on a projector screen, and keep playing through wifi drops",
  "changelog.entries.staff-leads-directory.title":
    "Staff keep one shared list of the people they reach out to",
  "changelog.entries.staff-leads-directory.body":
    "Each lead holds its links, dated notes, a stage and a follow-up date, plus their persona once they join.",
  "changelog.entries.lyric-timing-keeps-page-scrolling.title":
    "Close Time the lyrics and the page scrolls again",
  "changelog.entries.lyric-timing-keeps-page-scrolling.body":
    "Switching between Tap along and Paste LRC used to leave the page frozen until a refresh.",
  "changelog.entries.studio-track-rows-open-smoothly.title":
    "Open a release in Your numbers and its tracks glide in",
  "changelog.entries.studio-track-rows-open-smoothly.body":
    "All the tracks open and fold together in one smooth motion, with the arrow turning in step.",
  "changelog.entries.business-event-public-address.title":
    "Run an event from your business and its address fills in",
  "changelog.entries.business-event-public-address.body":
    "A business's public address shows to everyone on the event page, with no RSVP needed to see it.",
  "changelog.entries.persona-wall-curation.title":
    "See the personas our team picked at the top of the people directory",
  "changelog.entries.persona-wall-curation.body":
    "Our team picks the first faces, and the rest fill in by endorsements, follows, newest or a daily shuffle.",
  "changelog.entries.persona-following-grid.title":
    "See the personas you follow as portrait cards",
  "changelog.entries.persona-following-grid.body":
    "Each card says when you started following, and unfollowing keeps the card in place so you can undo.",
  "changelog.entries.persona-directory-credits.title":
    "Browse personas in a redesigned directory",
  "changelog.entries.persona-directory-credits.body":
    "Cards show who each persona was credited with, and a Made together strip lists recent shared work.",
  "changelog.entries.profile-theme-removed.title":
    "Profile theme is gone from Settings",
  "changelog.entries.profile-theme-removed.body":
    "The pride flag cover picker never showed on your public profile, so we took it out of Settings.",
  "changelog.entries.footer-evenly-balanced.title":
    "Footer reads as one balanced block",
  "changelog.entries.footer-evenly-balanced.body":
    "Link columns spread evenly beside the brand, and the language switch sits opposite the copyright line.",
  "changelog.entries.browse-pages-share-members-layout.title":
    "Personas, communities, volunteering and housing match Members",
  "changelog.entries.browse-pages-share-members-layout.body":
    "Each now opens with the Members header and filters from the same sidebar, a bottom sheet on phones.",
  "changelog.entries.housing-dark-badges-pt-counts.title":
    "Housing labels show in dark mode",
  "changelog.entries.housing-dark-badges-pt-counts.body":
    "Type badges read on dark cards, the map list docks when narrow, and member counts follow your language.",
  "changelog.entries.directory-fits-phones.title":
    "The business directory fits a phone",
  "changelog.entries.directory-fits-phones.body":
    "One tidy toolbar, the place count beside Use my location, and the first place on the first screen.",
  "changelog.entries.events-page-fits-phones.title":
    "The Events page fits a phone",
  "changelog.entries.events-page-fits-phones.body":
    "Event cards, tabs and the calendar turn compact on small screens, so Browse shows about five events at once.",
  "changelog.entries.host-event-choice-modal.title":
    "Choose how to start hosting an event",
  "changelog.entries.host-event-choice-modal.body":
    "Host an event on the Events page now asks whether you want the hosting guide or the event form.",
  "changelog.entries.team-rows-fit-a-phone.title": "Team rows fit on a phone",
  "changelog.entries.team-rows-fit-a-phone.body":
    "On a narrow screen the order arrows sit beside the name, and Edit role and Remove from team share one line.",
  "changelog.entries.add-a-month-of-events.title":
    "Add a month of events at once",
  "changelog.entries.add-a-month-of-events.body":
    "Hosts with early access pick dates on a calendar and publish one event per date from one of their events.",
  "changelog.entries.past-events-sit-at-their-date.title":
    "Past events sit at their date in the feed",
  "changelog.entries.past-events-sit-at-their-date.body":
    "An event posted after it took place now sits in the feed at the date it happened.",
  "changelog.entries.local-directory-filters-sidebar.title":
    "Local directory filters sit in a sidebar",
  "changelog.entries.local-directory-filters-sidebar.body":
    "Like on Members, filters fold into sections beside the places, so the list, map and shops start higher up.",
  "changelog.entries.chat-composer-above-iphone-keyboard.title":
    "Chat box stays above the iPhone keyboard",
  "changelog.entries.chat-composer-above-iphone-keyboard.body":
    "On iOS 26 the conversation now fits the visible screen, so you see what you type and no gap sits below.",
  "changelog.entries.read-ticks-on-every-message.title":
    "Read ticks on every message",
  "changelog.entries.read-ticks-on-every-message.body":
    "When someone reads a few messages in a row, each one you sent now shows the read ticks.",
  "changelog.entries.photo-uploads-say-to-wait.title":
    "Photo uploads tell you to wait",
  "changelog.entries.photo-uploads-say-to-wait.body":
    "While a photo uploads, it says it can take up to a minute, so nobody adds the same photo twice.",
  "changelog.entries.admin-member-drawer-see-profile.title":
    "Admins can open a member's profile from the member panel",
  "changelog.entries.admin-member-drawer-see-profile.body":
    "A See profile button sits first in the panel footer and goes straight to that member's page.",
  "changelog.entries.persona-long-names-fit.title":
    "Long persona names fit on the first screen",
  "changelog.entries.persona-long-names-fit.body":
    "Poster-style pages shrink a long name to two or three lines, so your actions stay in view.",
  "changelog.entries.studio-playlist-save-waits-for-a-change.title":
    "Saving playlist details waits for a change",
  "changelog.entries.studio-playlist-save-waits-for-a-change.body":
    "Save details stays greyed out until you edit the name, description or who it shows as.",
  "changelog.entries.studio-top-listeners-on-by-default.title":
    "Top listeners are on by default",
  "changelog.entries.studio-top-listeners-on-by-default.body":
    "Artists see you among their top listeners as your account, and you can turn it off on any artist page.",
  "changelog.entries.studio-new-album-opens-at-top.title":
    "Opening another album starts at the top",
  "changelog.entries.studio-new-album-opens-at-top.body":
    "Picking a release from More from on an album or artist page now lands you at its cover.",
  "changelog.entries.studio-long-titles-fit.title":
    "Long release titles fit in Studio",
  "changelog.entries.studio-long-titles-fit.body":
    "Albums, singles and tracks with a very long title shrink to three lines, so the cover and Play stay in view.",
  "changelog.entries.chat-photos-swipe-smoothly.title":
    "Photos in chat slide smoothly as you swipe",
  "changelog.entries.chat-photos-swipe-smoothly.body":
    "The next photo comes in beside the one you're dragging, and a quick flick is enough to move on.",
  "changelog.entries.more-menu-icon-grid.title":
    "The More menu on mobile is now calmer and on brand",
  "changelog.entries.more-menu-icon-grid.body":
    "Communities and local businesses lead as coral and plum cards, with every other page in one quiet list.",
  "changelog.entries.gigs-editor-redo.title":
    "Manage your gigs in a rebuilt persona editor section",
  "changelog.entries.gigs-editor-redo.body":
    "Each gig shows its date, venue, doors time and status, and a form adds a poster, ticket link and live preview.",
  "changelog.entries.directory-partners.title":
    "See the businesses we partner with at the top of the directory",
  "changelog.entries.directory-partners.body":
    "Admins pick up to 12 partner businesses with an optional note, shown in a row above the directory results.",
  "changelog.entries.listing-editor-tabs-under-top-bar.title":
    "Place editor tabs stay pinned under the top bar on phones",
  "changelog.entries.listing-editor-tabs-under-top-bar.body":
    "They sit right below the bar and rise with it as you scroll, so the form no longer shows above them.",
  "changelog.entries.poster-persona-banners.title":
    "Show your banner on Poster persona pages",
  "changelog.entries.poster-persona-banners.body":
    "It now runs full width across the top of the page, and the Banner edge setting works there too.",
  "changelog.entries.chat-reaches-screen-edge.title":
    "Chats on iPhone reach the bottom of the screen",
  "changelog.entries.chat-reaches-screen-edge.body":
    "The installed app drops the empty strip that sat under the message box.",
  "changelog.entries.musician-page-name-higher.title":
    "Musician pages put the name higher up the page",
  "changelog.entries.musician-page-name-higher.body":
    "The name now sits over the cover photo, and the Musician and Founding artist tags share one line.",
  "changelog.entries.persona-studio-music-chapters.title":
    "Upload releases from your persona page chapters",
  "changelog.entries.persona-studio-music-chapters.body":
    "Discography and Mixes now link to the Studio upload, or let you request Studio access from the editor.",
  "changelog.entries.business-team-members.title":
    "Add members to your business team",
  "changelog.entries.business-team-members.body":
    "A business can invite its connections onto its team, and they appear on its page once they accept.",
  "changelog.entries.compact-voucher-roster.title":
    "Keep long voucher lists short on member profiles",
  "changelog.entries.compact-voucher-roster.body":
    "A few faces and names show first, and the full list opens under the row.",
  "changelog.entries.studio-tiled-layout.title":
    "Studio pages sit in separate tiles on desktop",
  "changelog.entries.studio-tiled-layout.body":
    "The rail, the page and the Now playing panel are rounded tiles with a gap between them.",
  "changelog.entries.studio-your-profile.title":
    "Open your own Studio profile from the account menu",
  "changelog.entries.studio-your-profile.body":
    "Your playlists, top artists, followed artists and recent plays sit together on one private page.",
  "changelog.entries.send-welcome-email-from-approvals.title":
    "Send the welcome email from the approvals queue",
  "changelog.entries.send-welcome-email-from-approvals.body":
    "Reviewers send the invite email in one click from an approved request, in English or Portuguese.",
  "changelog.entries.bulk-refresh-and-revoke-invites.title":
    "Refresh or revoke many invites at once",
  "changelog.entries.bulk-refresh-and-revoke-invites.body":
    "Admins can pick invites to refresh or revoke together, or bring every expired invite back in one go.",
  "changelog.entries.coverless-personas-skip-the-banner.title":
    "Persona pages without a banner open on the name",
  "changelog.entries.coverless-personas-skip-the-banner.body":
    "The empty striped band is gone, so the avatar and name sit right under the nav until a cover is added.",
  "changelog.entries.profile-activity-timeline.title":
    "Read a profile's recent activity as a timeline",
  "changelog.entries.profile-activity-timeline.body":
    "Moments are grouped by week with when each one happened, and a re-published persona shows only once.",
  "changelog.entries.studio-track-byline-links.title":
    "Jump from a track to its album or artist",
  "changelog.entries.studio-track-byline-links.body":
    "Tap the artist or album name under a track title and the page glides over, cover and all.",
  "changelog.entries.studio-sliders-easier-to-grab.title":
    "Drag the Studio player's sliders with ease",
  "changelog.entries.studio-sliders-easier-to-grab.body":
    "The handles are bigger, the equaliser bands run longer and crossfade and equaliser now share one look.",
  "changelog.entries.member-growth-shows-real-total.title":
    "Member growth shows your real total",
  "changelog.entries.member-growth-shows-real-total.body":
    "The admin chart now tracks total members week by week, and the leftover Pride label is gone.",
  "changelog.entries.event-map-pins-your-address.title":
    "Event maps pin the address once you RSVP",
  "changelog.entries.event-map-pins-your-address.body":
    "Once you are going, Getting there pins the exact address on the map so you can find the door.",
  "changelog.entries.feature-usage-reach-over-time.title":
    "See reach day by day on feature usage",
  "changelog.entries.feature-usage-reach-over-time.body":
    "Each feature shows daily bars against the previous period with its dates, and opens into a full chart.",
  "changelog.entries.member-growth-range-and-hover.title":
    "Pick the range on the member growth chart",
  "changelog.entries.member-growth-range-and-hover.body":
    "Switch between 4 weeks and a full year, and hover anywhere on the line to read that week.",
  "changelog.entries.crisp-app-bar-on-iphone.title":
    "Top bar icons stay sharp on iPhone",
  "changelog.entries.crisp-app-bar-on-iphone.body":
    "Top bar icons and unread badges look crisp on iPhone now that the bar is a solid strip like the bottom tabs.",
  "changelog.entries.trust-network-ties-in-full-colour.title":
    "Trust network ties show in full colour",
  "changelog.entries.trust-network-ties-in-full-colour.body":
    "Mutual, invited and withdrawn vouches now match the legend, so the rings read at a glance.",
  "changelog.entries.studio-account-menu-clears-the-player.title":
    "Sign out stays clear of the music player",
  "changelog.entries.studio-account-menu-clears-the-player.body":
    "The Studio account menu now ends above the player bar, so its last rows are always reachable.",
  "changelog.entries.studio-resume-where-you-left-off.title":
    "Pick up Studio where you left off",
  "changelog.entries.studio-resume-where-you-left-off.body":
    "Switch on Resume and your queue comes back after you close the tab, with Recently played on this device.",
  "changelog.entries.staff-pdf-page-tool.title": "A PDF page tool for staff",
  "changelog.entries.staff-pdf-page-tool.body":
    "Staff can remove, rotate, reorder, merge and split PDF pages in the browser, and files stay on the device.",
  "changelog.entries.listing-menu-subsections.title":
    "Menus get sub-sections, with prices per glass and per bottle",
  "changelog.entries.listing-menu-subsections.body":
    "List Red, White and Rosé under Wines, each wine with an optional glass price and bottle price.",
  "changelog.entries.directory-menu-peek.title":
    "A listing's menu shows a short peek and opens on request",
  "changelog.entries.directory-menu-peek.body":
    "The menu section starts folded to its first dishes and opens with one click; jump chips no longer clip on hover.",
  "changelog.entries.listing-view-as-visitor.title":
    "View a listing as a visitor",
  "changelog.entries.listing-view-as-visitor.body":
    "Moderators and owners can preview their listing page without any moderator, admin or owner controls.",
  "changelog.entries.listing-photo-reposition.title":
    "Reposition the photos on your listing page",
  "changelog.entries.listing-photo-reposition.body":
    "Owners, co-managers and admins can drag and zoom each gallery photo in place, and check it at phone size.",
  "changelog.entries.listing-public-questions-removed.title":
    "Public questions on listings are gone",
  "changelog.entries.listing-public-questions-removed.body":
    "Listing pages no longer have a public questions section. Use Message this business to write to them directly.",
  "changelog.entries.calendar-location-is-the-street-address.title":
    "Calendar entries now use the street address",
  "changelog.entries.calendar-location-is-the-street-address.body":
    "People going and hosts get the exact address, so Google, Apple and Outlook can map the event.",
  "changelog.entries.listing-whats-here-rows.title":
    "Listing pages group “What's here” into rows",
  "changelog.entries.listing-whats-here-rows.body":
    "Each group shows an icon and its name beside its pills, so even a long list stays compact.",
  "changelog.entries.studio-artist-spotlight.title":
    "Meet the Artist of the month and New stars in Studio",
  "changelog.entries.studio-artist-spotlight.body":
    "Music managers now curate all of Studio home from the admin, including both new sections.",
  "changelog.entries.music-manager-producer.title":
    "Run QueerPulse music events with a new staff role",
  "changelog.entries.music-manager-producer.body":
    "Music managers book Studio artists, run the guest list and the door, and Music is now its own event family.",
  "changelog.entries.now-playing-no-side-scroll.title":
    "Now playing stays still sideways",
  "changelog.entries.now-playing-no-side-scroll.body":
    "The More actions label in the Studio side panel no longer lets the column slide left and right.",
  "changelog.entries.notifications-show-their-text.title":
    "Notifications always show their text",
  "changelog.entries.notifications-show-their-text.body":
    "Rows in the bell and on the notifications page no longer open blank while your language is still loading.",
  "changelog.entries.bandcamp-artist-links.title":
    "Bandcamp links open the artist page",
  "changelog.entries.bandcamp-artist-links.body":
    "A Bandcamp name on a profile now links to name.bandcamp.com, where the music actually lives.",
  "changelog.entries.studio-buy-music.title":
    "Buy music straight from Studio artists",
  "changelog.entries.studio-buy-music.body":
    "You pay the artist directly, they confirm, then you download and can join the Supported by wall.",
  "changelog.entries.menu-currency.title": "Currency for your whole menu",
  "changelog.entries.menu-currency.body":
    "Pick one currency for your whole menu at the top of the editor. Each price field now takes a number and shows your currency next to it, and your page shows the amounts in that currency.",
  "changelog.entries.studio-gapless-badge.title":
    "See when a release plays without gaps",
  "changelog.entries.studio-gapless-badge.body":
    "A small icon by the track title explains why crossfade rests between that release's tracks",
  "changelog.entries.studio-shelves-console.title":
    "Curate Studio shelves with the covers up front",
  "changelog.entries.studio-shelves-console.body":
    "The featured slot is a hero card, shelves show cover sleeves, and the picker lists new releases first",
  "changelog.entries.studio-landing-v2.title":
    "Hear Studio artists before you join",
  "changelog.entries.studio-landing-v2.body":
    "The Studio page plays tracks from its artists, makes the case to artists, and lets members ask for access.",
  "changelog.entries.studio-several-genres.title":
    "Pick several genres for a release",
  "changelog.entries.studio-several-genres.body":
    "Albums, EPs and singles can carry up to five genres, and the first one leads.",
  "changelog.entries.studio-daylight-light-mode.title":
    "Studio gets a new light mode",
  "changelog.entries.studio-daylight-light-mode.body":
    "White pages, quiet greys and one coral for play and likes, with each release header tinted by its cover.",
  "changelog.entries.large-photos-upload.title":
    "Upload big phone photos without an error",
  "changelog.entries.large-photos-upload.body":
    "Big phone photos now shrink to size before they upload and look just as sharp on the platform.",
  "changelog.entries.library-folders-open-smoothly.title":
    "Open and close Library folders smoothly",
  "changelog.entries.library-folders-open-smoothly.body":
    "A folder's cards now ease in and fold away gently, and everything below glides along without a jump.",
  "changelog.entries.studio-liked-genre-filter.title":
    "Filter your Liked songs by genre",
  "changelog.entries.studio-liked-genre-filter.body":
    "Genre chips sit above your Liked songs, each with how many of your likes it holds, and a tap shows just that genre.",
  "changelog.entries.studio-welcome-once-per-account.title":
    "Studio welcome shows once per account",
  "changelog.entries.studio-welcome-once-per-account.body":
    "Finish the welcome once and every device you sign in on skips it and keeps your genre and mood picks.",
  "changelog.entries.studio-sidebar-covers.title":
    "Covers in the open Studio sidebar",
  "changelog.entries.studio-sidebar-covers.body":
    "With the sidebar open, every playlist, album and show sits beside its cover so you can spot it at a glance.",
  "changelog.entries.studio-menus-stay-below-header.title":
    "Studio menus stay out of the top bar",
  "changelog.entries.studio-menus-stay-below-header.body":
    'A "..." menu now closes once you scroll its button under the top bar, so it never covers the search.',
  "changelog.entries.studio-folded-sidebar.title":
    "A cleaner folded sidebar in Studio",
  "changelog.entries.studio-folded-sidebar.body":
    "Every icon and cover lines up on one centred column, and the page you're on lights up as a soft tile.",
  "changelog.entries.toasts-paper-slip.title":
    "A new look for confirmation messages",
  "changelog.entries.toasts-paper-slip.body":
    "A status mark that draws itself, room for a line of context, and several at once fold into a stack.",
  "changelog.entries.studio-hero-fits-now-playing.title":
    "Studio pages fit beside Now playing",
  "changelog.entries.studio-hero-fits-now-playing.body":
    "With Now playing open, buttons fold to icons to stay on one line and the cover tint runs under the panel.",
  "changelog.entries.studio-like-albums.title":
    "Like albums, shows and playlists",
  "changelog.entries.studio-like-albums.body":
    "Albums, shows and playlists get a heart in place of Save, and what you like sits beside your playlists.",
  "changelog.entries.badge-drawer-layout.title": "A tidier badge detail sheet",
  "changelog.entries.badge-drawer-layout.body":
    "Even spacing between sections, a cleaner stats strip, and a profile toggle that reads well on phones.",
  "changelog.entries.persona-open-studio-page.title":
    "Jump from a persona to its Studio page",
  "changelog.entries.persona-open-studio-page.body":
    "Artist personas now carry an Open Studio page button for anyone with Studio access.",
  "changelog.entries.studio-view-as-visitor.title":
    "See your Studio page as a visitor",
  "changelog.entries.studio-view-as-visitor.body":
    "Artists can preview their own Studio page with the owner tools hidden, then exit back to editing.",
  "changelog.entries.studio-link-previews.title":
    "Studio links preview when you share them",
  "changelog.entries.studio-link-previews.body":
    "A Studio link sent on WhatsApp, Instagram or iMessage shows its title, blurb and a picture of Studio.",
  "changelog.entries.studio-now-playing-panel.title":
    "A Now playing panel in Studio",
  "changelog.entries.studio-now-playing-panel.body":
    "The artist behind each track sits beside any Studio page, with their bio, Follow, events and support links.",
  "changelog.entries.studio-your-listening.title":
    "Your listening page, play counts and supporters in Studio",
  "changelog.entries.studio-your-listening.body":
    "Anonymous play counts for artists, your top artists, a history you can pause or clear, and opt-in supporters.",
  "changelog.entries.audience-landing-pages.title":
    "Pages for businesses, communities, performers and practitioners",
  "changelog.entries.audience-landing-pages.body":
    "Four new pages show each group what QueerPulse does for them, with sample listings, events and persona pages.",
  "changelog.entries.studio-dashboard-extras.title":
    "Follower growth, playlists and milestones on your Studio dashboard",
  "changelog.entries.studio-dashboard-extras.body":
    "See weekly new followers, the public playlists with your tracks, a release checklist and milestones to share.",
  "changelog.entries.studio-landing-page.title":
    "New Studio landing page with real screens",
  "changelog.entries.studio-landing-page.body":
    "Visitors see Studio in screenshots, how it compares with big streaming apps, and how to request an invite.",
  "changelog.entries.studio-playlist-folders.title":
    "File your playlists into folders",
  "changelog.entries.studio-playlist-folders.body":
    "Group playlists into folders in your library and the sidebar, and only you see how you file them.",
  "changelog.entries.studio-artist-banner-hero.title":
    "Give your Studio page a wide photo",
  "changelog.entries.studio-artist-banner-hero.body":
    "Add a cover photo to your artist page and pick a full-bleed layout or your avatar over the photo.",
  "changelog.entries.studio-select-many-tracks.title":
    "Pick several tracks at once",
  "changelog.entries.studio-select-many-tracks.body":
    "Long-press or tick rows, then queue, save or remove the whole batch from the bar that slides up.",
  "changelog.entries.studio-menus-everywhere.title":
    "Right-click or long-press anything in Studio",
  "changelog.entries.studio-menus-everywhere.body":
    "Cards, rows and playlists open the same action menu, and it stays open when you lift your finger.",
  "changelog.entries.studio-one-button-look.title":
    "One button style across Studio",
  "changelog.entries.studio-one-button-look.body":
    "Studio buttons now share one look with stronger contrast and a full-size touch target on phones.",
  "changelog.entries.studio-calmer-now-playing.title":
    "A calmer Now playing screen",
  "changelog.entries.studio-calmer-now-playing.body":
    "Cover and controls fit every screen, swipes skip without a flash and More opens as a sheet on phones.",
  "changelog.entries.studio-single-key-shortcuts-switch.title":
    "Turn single-key player shortcuts off",
  "changelog.entries.studio-single-key-shortcuts-switch.body":
    "A new Settings switch turns off the Studio player's letter-key shortcuts if they get in your way.",
  "changelog.entries.toasts-clear-the-notch.title":
    "Notifications clear the iPhone notch",
  "changelog.entries.toasts-clear-the-notch.body":
    "In the installed iPhone app, notifications now sit below the status bar, sharp and readable.",
  "changelog.entries.rsvp-connection-invites.title":
    "Bring connections to an event, each with their own invite",
  "changelog.entries.rsvp-connection-invites.body":
    "Pick connections in your RSVP. They accept with their own details, and hosts approve on invite-only events.",
  "changelog.entries.trust-network-filters-redesigned.title":
    "Cleaner trust network filters",
  "changelog.entries.trust-network-filters-redesigned.body":
    "Standing and connection type are colour-coded chips, and dates have quick ranges like the last 3 months.",
  "changelog.entries.studio-genre-mood-tiles.title":
    "Browse Studio genres and moods as colour tiles",
  "changelog.entries.studio-genre-mood-tiles.body":
    "Each genre and mood gets its own colour, a drawn motif and the cover of its newest release.",
  "changelog.entries.studio-rail-exit.title":
    "Leave Studio from the bottom of the sidebar",
  "changelog.entries.studio-rail-exit.body":
    "A Back to QueerPulse row now sits at the foot of the sidebar, and the logo opens Studio home.",
  "changelog.entries.cleaner-playlist-owner-view.title":
    "Manage your playlists from a cleaner page",
  "changelog.entries.cleaner-playlist-owner-view.body":
    "Delete and Leave sit apart in red in the quiet menu, and on desktop each row's buttons show on hover or focus.",
  "changelog.entries.studio-open-call-story.title":
    "A Studio open call story in admin Marketing",
  "changelog.entries.studio-open-call-story.body":
    "Admins can download an Instagram story, in English and Portuguese, inviting queer musicians and DJs in Lisbon to add their music to Studio.",
  "changelog.entries.playlist-invite-refusal-reasons.title":
    "A refused playlist invite now says why",
  "changelog.entries.playlist-invite-refusal-reasons.body":
    "Inviting editors names the reason each person can't join, such as having no Studio access yet.",
  "changelog.entries.studio-seek-bar.title":
    "Scrub through Studio tracks with a smoother seek bar",
  "changelog.entries.studio-seek-bar.body":
    "Hover shows the time you would jump to, a drag seeks once on release, and tapping the length shows time left.",
  "changelog.entries.rsvp-guest-stepper.title":
    "Choose how many people you bring with a plus and minus stepper",
  "changelog.entries.rsvp-guest-stepper.body":
    "Seat icons show your party at a glance, and the row fits on one line on a phone at any size.",
  "changelog.entries.team-portrait-cards.title":
    "Meet the team shows each member as a portrait card",
  "changelog.entries.team-portrait-cards.body":
    "Bigger photos over a tinted band, each @handle, the role as a coral pill and four cards to a row on desktop.",
  "changelog.entries.team-shows-persona-owner.title":
    "Business teams show the person behind each persona",
  "changelog.entries.team-shows-persona-owner.body":
    'A linked persona named just "Poet" or "Developer" now shows its owner\'s name and initials in Meet the team.',
  "changelog.entries.studio-headers-fit.title":
    "Studio headers fit their text again",
  "changelog.entries.studio-headers-fit.body":
    "Album and playlist pages keep Play and Shuffle on one row on tablets, and the QueerPulse wordmark has no gap.",
  "changelog.entries.studio-keeps-playing-when-locked.title":
    "Studio keeps playing on a locked Android phone",
  "changelog.entries.studio-keeps-playing-when-locked.body":
    "A song change with the screen off used to stop the music a few seconds into the next track.",
  "changelog.entries.studio-listening-sidebar.title":
    "Studio's sidebar is for listening",
  "changelog.entries.studio-listening-sidebar.body":
    "Your playlists now fill the sidebar, and creator tools live in your profile menu.",
  "changelog.entries.studio-play-without-gaps.title":
    "Releases can play without gaps",
  "changelog.entries.studio-play-without-gaps.body":
    "Crossfade now blends album tracks at a steady volume, and marked live albums and mixes run straight through.",
  "changelog.entries.studio-waveform-shows-loud-songs.title":
    "Loud songs get a real waveform in Studio",
  "changelog.entries.studio-waveform-shows-loud-songs.body":
    "Waveforms follow how loud each moment of a song is, so mastered tracks show their quiet and busy parts.",
  "changelog.entries.nav-closes-on-page-change.title":
    "Phone menus close when you change page",
  "changelog.entries.nav-closes-on-page-change.body":
    "Tap a tab or the bell with the You or More menu open and it slides shut as the new page opens.",
  "changelog.entries.community-giving.title": "Communities get a Support tab",
  "changelog.entries.community-giving.body":
    "Owners list donation links, MB WAY numbers and IBANs, and anyone can open or copy them in one tap.",
  "changelog.entries.mobile-profile-trust.title":
    "Phone profiles show who vouched and who you both know",
  "changelog.entries.mobile-profile-trust.body":
    "Under the bio you now see the faces and names behind each vouch, plus your mutual connections.",
  "changelog.entries.studio-safety-moderation.title":
    "Studio adds content warnings and copyright claims",
  "changelog.entries.studio-safety-moderation.body":
    "Tracks can carry a warning that asks before playing, and our team reviews each copyright claim.",
  "changelog.entries.community-volunteering-tab.title":
    "Find volunteer roles inside each community",
  "changelog.entries.community-volunteering-tab.body":
    "A Volunteering tab lists a community's open roles, and the people who run it can post one from there.",
  "changelog.entries.volunteer-closed-signups.title":
    "Closed volunteer roles stop taking sign-ups",
  "changelog.entries.volunteer-closed-signups.body":
    "Roles posted by private communities also stay off the public volunteering board.",
  "changelog.entries.admin-creator-drafts.title":
    "Creator drafts in the admin dashboard",
  "changelog.entries.admin-creator-drafts.body":
    "Admins preview unfinished community, persona and business drafts and can message the owner to help.",
  "changelog.entries.drafts-saved-to-your-account.title":
    "Drafts follow you across devices",
  "changelog.entries.drafts-saved-to-your-account.body":
    "Event, community and listing edit drafts now save to your account, so another device picks them up.",
  "changelog.entries.trust-network-rebuilt-for-admins.title":
    "Trust network rebuilt for safety reviews",
  "changelog.entries.trust-network-rebuilt-for-admins.body":
    "Case triage with reasons, an invite tree, filters, a list view, share links and a layout that works on phones.",
  "changelog.entries.tattoo-artist-pages.title":
    "Tattoo artists get a page to book from",
  "changelog.entries.tattoo-artist-pages.body":
    "Books status, prices, healed and scar work, guest spots and a shop, with client photos blurred until tapped.",
  "changelog.entries.business-team.title": "Meet the team on business pages",
  "changelog.entries.business-team.body":
    "Businesses show the personas who work there, and each persona links back to where it works.",
  "changelog.entries.studio-wav-aiff-uploads.title":
    "Upload WAV and AIFF masters to Studio",
  "changelog.entries.studio-wav-aiff-uploads.body":
    "Drop WAV or AIFF masters into Studio and your browser turns them into MP3 before they upload.",
  "changelog.entries.studio-rich-cards.title":
    "Share Studio music into chats and posts",
  "changelog.entries.studio-rich-cards.body":
    "Tracks, releases and playlists play right inside DMs, groups, posts, the feed, the forum and persona pages.",
  "changelog.entries.studio-collaborative-playlists.title":
    "Edit Studio playlists together",
  "changelog.entries.studio-collaborative-playlists.body":
    "Invite connections or your persona's co-owners to edit a Studio playlist with you.",
  "changelog.entries.event-cover-posters.title":
    "Event covers take vertical posters",
  "changelog.entries.event-cover-posters.body":
    "Upload your event's poster as the cover and it shows in full, framed by a soft blur of itself.",
  "changelog.entries.event-description-limit.title":
    "Event descriptions stop at 1,200 characters",
  "changelog.entries.event-description-limit.body":
    "The counter and the server use the same limit, so what you write fits the board card.",
  "changelog.entries.feed-connect-shows-pending.title":
    "Feed cards show Pending after you ask to connect",
  "changelog.entries.feed-connect-shows-pending.body":
    "A refresh no longer resets the button to Connect, and tapping it shows the request already waiting.",
  "changelog.entries.chat-stays-with-the-newest-message.title":
    "Messages stay on screen while you type on iPhone",
  "changelog.entries.chat-stays-with-the-newest-message.body":
    "Typing keeps your newest message in view, the header on screen and the message box resting on the keyboard.",
  "changelog.entries.manifesto-links-open-in-place.title":
    "Read where we stand without leaving the homepage",
  "changelog.entries.manifesto-links-open-in-place.body":
    "Where we stand and How we keep this safe now open as short summaries, each linking to the full page.",
  "changelog.entries.unread-count-in-browser-tab.title":
    "Unread count in the browser tab",
  "changelog.entries.unread-count-in-browser-tab.body":
    "The tab title reads like (3) QueerPulse, counting your unread chats and notifications together.",
  "changelog.entries.tags-and-snippets-type-normally.title":
    "Item tags take a comma, and code snippets a new line",
  "changelog.entries.tags-and-snippets-type-normally.body":
    "A comma or Enter you just typed no longer vanishes, so several tags and multi-line snippets can be typed, not only pasted.",
  "changelog.entries.directory-online-tab.title":
    "The directory gets an Online tab",
  "changelog.entries.directory-online-tab.body":
    "Queer-owned and queer-friendly businesses that only exist online get their own view beside List and Map.",
  "changelog.entries.online-only-businesses-no-blank-location.title":
    "Online-only businesses no longer show a blank location",
  "changelog.entries.online-only-businesses-no-blank-location.body":
    "Their page header reads Online only instead of two stray dots, and they never take a pin on the map.",
  "changelog.entries.item-editor-drawer-redesign.title":
    "A clearer drawer for editing persona items",
  "changelog.entries.item-editor-drawer-redesign.body":
    "Content sits in one column with settings in a side rail, and the footer says why Save is or isn't ready.",
  "changelog.entries.collaborators-from-your-connections.title":
    "Credit collaborators from your connections",
  "changelog.entries.collaborators-from-your-connections.body":
    "The collaborator picker now searches only people you're connected with. Credits you already gave others stay, and you can remove them.",
  "changelog.entries.new-sections-show-in-preview.title":
    "New sections appear in the live preview",
  "changelog.entries.new-sections-show-in-preview.body":
    "The first item added to an empty section, or a new Spotlight, no longer stays invisible in the preview.",
  "changelog.entries.product-manager-and-cultural-producer-roles.title":
    "Two new staff roles: Product Manager and Cultural Producer",
  "changelog.entries.product-manager-and-cultural-producer-roles.body":
    "Product Manager looks after the roadmap, feature usage and ideas queue; Cultural Producer, the landing page, press kit and films.",
  "changelog.entries.persona-preview-shows-every-edit.title":
    "The persona preview shows every edit as you make it",
  "changelog.entries.persona-preview-shows-every-edit.body":
    "Social links and Part of links now appear before you save, and the preview scrolls to the block you're filling in.",
  "changelog.entries.descriptions-keep-line-breaks.title":
    "Item descriptions keep their line breaks",
  "changelog.entries.descriptions-keep-line-breaks.body":
    "On your persona page, in the preview and in the Studio lightbox, lines and paragraphs read the way you wrote them.",
  "changelog.entries.game-master-page-blocks.title":
    "Game master pages are easier to fill in",
  "changelog.entries.game-master-page-blocks.body":
    "At the table splits into titled cards, formats and safety tools say what each option means, and systems offer one-tap suggestions.",
  "changelog.entries.campaigns-and-sessions-in-your-words.title":
    "Campaigns and sessions fit how tables actually run",
  "changelog.entries.campaigns-and-sessions-in-your-words.body":
    "A campaign says when you play in your own words, like Sundays, fortnightly. Sessions get day and time pickers and read Table full when full.",
  "changelog.entries.second-starred-item-stays.title":
    "A second starred item no longer disappears",
  "changelog.entries.second-starred-item-stays.body":
    "Only the item in your Spotlight leaves its section. Any other starred item stays on your page.",
  "changelog.entries.gathering-names-its-community.title":
    "An event's page names the community it's hosted with",
  "changelog.entries.gathering-names-its-community.body":
    "It shows in the header and under the host, linked. A private community's name shows only to its members and the organisers.",
  "changelog.entries.hosting-with-a-community-is-for-its-team.title":
    "Only a community's owners, co-owners and mods can host with it",
  "changelog.entries.hosting-with-a-community-is-for-its-team.body":
    "Hosting with a community puts its name on the event, so the picker lists only communities you help run.",
  "changelog.entries.host-with-a-community-is-not-visibility.title":
    "Hosting with a community no longer reads as a visibility setting",
  "changelog.entries.host-with-a-community-is-not-visibility.body":
    "The picker now says Host it with a community, and that this doesn't change who can see it. A Public event can have one too.",
  "changelog.entries.launch-films-and-marketing-videos.title":
    "Launch films, made from QueerPulse itself",
  "changelog.entries.launch-films-and-marketing-videos.body":
    "Three short films built from the app's own design and words, with a score generated in code, that staff preview in Admin.",
  "changelog.entries.podcast-feed-import.title":
    "Import a podcast's episodes from its feed",
  "changelog.entries.podcast-feed-import.body":
    "Paste your feed in the persona editor. New episodes wait for you to publish them, or publish themselves if you switch that on.",
  "changelog.entries.video-and-audio-persona-kinds.title":
    "Personas for video creators, podcast producers and radio hosts",
  "changelog.entries.video-and-audio-persona-kinds.body":
    "Four new kinds, and the create picker now suggests kinds that fit the work on your profile.",
  "changelog.entries.who-owns-and-runs-it-tags.title":
    "Show who owns and runs a business",
  "changelog.entries.who-owns-and-runs-it-tags.body":
    "Owners can tag a listing as run by women, trans or non-binary people, and the directory can filter by it.",
  "changelog.entries.listing-photos-use-the-photo-picker.title":
    "Listing, review and space photos use the photo picker",
  "changelog.entries.listing-photos-use-the-photo-picker.body":
    "Pick from past uploads or add a new one, confirm before removing, and see the cover cropped like your card.",
  "changelog.entries.persona-next-saves-chapter.title":
    "Next saves your persona's page blocks",
  "changelog.entries.persona-next-saves-chapter.body":
    "Moving on to the next chapter, or to Get it live, saves what you just changed.",
  "changelog.entries.publish-listing-confirm.title":
    "Confirm a listing before it goes live",
  "changelog.entries.publish-listing-confirm.body":
    "Publish live now asks first, from a queue row, the preview or a bulk selection, before members can see it.",
  "changelog.entries.every-sent-invite-shows.title":
    "Every invite you have sent shows in your list",
  "changelog.entries.every-sent-invite-shows.body":
    "Show more loads your older sent invites 20 at a time, and each tab counts every invite it holds.",
  "changelog.entries.forum-replies-read-as-a-tree.title":
    "Forum replies connect like a conversation tree",
  "changelog.entries.forum-replies-read-as-a-tree.body":
    "Lines link each reply to the one it answers. Tap a line to fold that branch; long threads open in place.",
  "changelog.entries.persona-chats-name-the-person.title":
    "Chats with a persona named after its craft show who is behind it",
  "changelog.entries.persona-chats-name-the-person.body":
    'A linked persona still named after its craft reads "Owner Name | Craft" in chats, quotes and push alerts.',
  "changelog.entries.listing-wizard-phone-and-dark-fixes.title":
    "Listing forms fit small phones and read in dark mode",
  "changelog.entries.listing-wizard-phone-and-dark-fixes.body":
    "The step bar shows in dark mode, stays on screen at 375px, and the editor's save bar clears the tab bar.",
  "changelog.entries.admin-listing-edits-save-anywhere.title":
    "Editing a listing in admin saves from any step",
  "changelog.entries.admin-listing-edits-save-anywhere.body":
    "Live listings get Save and publish, and the page names the listing and its status.",
  "changelog.entries.listing-languages-asked-once.title":
    "Languages asked once when listing a place",
  "changelog.entries.listing-languages-asked-once.body":
    "Spoken languages now sit only in their own field, so the tag picker keeps all six slots for other things.",
  "changelog.entries.no-focus-frame-around-pages.title":
    "No more stray red lines around the page",
  "changelog.entries.no-focus-frame-around-pages.body":
    "Opening a page after using the keyboard no longer draws a focus frame across the whole screen.",
  "changelog.entries.flat-success-in-dialogs.title":
    "Confirmations inside a dialog sit flat",
  "changelog.entries.flat-success-in-dialogs.body":
    "Sending a message or flagging a safe space now ends on a done state drawn right on the dialog.",
  "changelog.entries.listing-queue-row-edit.title":
    "Edit a listing straight from the review queue",
  "changelog.entries.listing-queue-row-edit.body":
    "Admins get an Edit button on every listing nobody owns yet, beside View live.",
  "changelog.entries.admin-listing-full-editor.title":
    "Staff edit listings with every field owners have",
  "changelog.entries.admin-listing-full-editor.body":
    "The admin listing editor now has the menu, services and shop lists, accessibility answers and dated hours.",
  "changelog.entries.admin-listing-edit-jump-ahead.title":
    "Staff can skip straight to any step when editing a listing",
  "changelog.entries.admin-listing-edit-jump-ahead.body":
    "Every step pill on the edit page opens its step, while the steps before it are complete.",
  "changelog.entries.notes-on-declined-invite-requests.title":
    "Staff can keep notes on declined invite requests",
  "changelog.entries.notes-on-declined-invite-requests.body":
    "A private note on each declined request records the why, with who edited it last. Applicants never see it.",
  "changelog.entries.member-cards-full-photo.title":
    "Member cards lead with a full-height photo",
  "changelog.entries.member-cards-full-photo.body":
    "On desktop, feed and directory cards show the photo beside the details, or big initials when there is none.",
  "changelog.entries.online-listings-drop-place-fields.title":
    "Online-only businesses get a page that fits them",
  "changelog.entries.online-listings-drop-place-fields.body":
    "No directions, neighbourhood, hours or step-free questions; the online-only choice now comes first when you list.",
  "changelog.entries.community-invite-search-every-connection.title":
    "Community invites search all your connections",
  "changelog.entries.community-invite-search-every-connection.body":
    "Anyone past the first twenty is reachable, and invitations go only to people you are connected to.",
  "changelog.entries.draft-history-compact-timeline.title":
    "A tidier version history in the article editor",
  "changelog.entries.draft-history-compact-timeline.body":
    "Each saved version fits on one line, the newest is marked, and long histories fold away.",
  "changelog.entries.decided-requests-show-what-they-sent.title":
    "Decided requests keep what the applicant sent",
  "changelog.entries.decided-requests-show-what-they-sent.body":
    "Open a decided request to re-read their message, city, how they heard about us and who vouched.",
  "changelog.entries.iphone-push-keeps-arriving.title":
    "iPhone notifications keep arriving",
  "changelog.entries.iphone-push-keeps-arriving.body":
    "Push notifications on iPhone keep arriving after days away from the app, for messages and everything else.",
  "changelog.entries.lists-survive-failed-page.title":
    "Lists keep what they loaded",
  "changelog.entries.lists-survive-failed-page.body":
    "When loading more fails, the rows you have stay put and a Retry appears under them.",
  "changelog.entries.errors-follow-your-language.title":
    "Error messages follow your language",
  "changelog.entries.errors-follow-your-language.body":
    "Portuguese readers see refusals in Portuguese, and daily limits say plainly what happened.",
  "changelog.entries.update-always-finishes.title": "Updating never gets stuck",
  "changelog.entries.update-always-finishes.body":
    "The update card shows a progress line and always reloads, even in a tab opened with a hard refresh.",
  // 6 Oct 2026: carried scan rows (PRD-320, PRD-323, PRD-325, PRD-327, PRD-329, ENG-190).
  "changelog.entries.gathering-links-from-feed-open.title":
    "Event links from the feed now open",
  "changelog.entries.gathering-links-from-feed-open.body":
    "Links in the feed and notifications open the right event, past ones included, which show that they ended.",
  "changelog.entries.new-member-cards-show-what-you-share.title":
    "New member cards show what you have in common",
  "changelog.entries.new-member-cards-show-what-you-share.body":
    "Their own words lead, shared interests come first, and several newcomers fold into one card.",
  "changelog.entries.connect-request-note-when-answering.title":
    "See what someone wrote before answering their request",
  "changelog.entries.connect-request-note-when-answering.body":
    'The "asked you first" panel now quotes their message and reason, with all three answers on one row.',
  "changelog.entries.message-arrival-chime.title":
    "A soft chime when a message arrives",
  "changelog.entries.message-arrival-chime.body":
    "Plays with the new-message banner, skips muted chats, and turns off under Settings, Notifications.",
  "changelog.entries.new-members-grouped-by-week.title":
    "Newcomers grouped by the week they joined",
  "changelog.entries.new-members-grouped-by-week.body":
    "Each week gets its own card on the All tab, and Show all now unfolds smoothly.",
  "changelog.entries.gathering-venue-fills-address.title":
    "Linking a venue fills in its address",
  "changelog.entries.gathering-venue-fills-address.body":
    "Pick a place from the directory and its street address comes with it, so you only add how to get in.",
  "changelog.entries.gathering-cohosts-and-venue-stand-out.title":
    "Co-hosts are tagged and the venue leads on an event",
  "changelog.entries.gathering-cohosts-and-venue-stand-out.body":
    "Who's going marks co-hosts beside the host, and the venue name now opens Getting there in large type.",
  "changelog.entries.checkin-tab.title": "Check in guests from Manage",
  "changelog.entries.checkin-tab.body":
    "Scan cards back to back, search the whole list and keep the screen awake in focus mode at the door.",
  "changelog.entries.manage-field-editors.title":
    "Edit each event detail in its own editor",
  "changelog.entries.manage-field-editors.body":
    "Date, time, capacity and description each open a focused editor, and a date change now really saves.",
  "changelog.entries.film-preview-sound-at-once.title":
    "Marketing film previews play their music at once",
  "changelog.entries.film-preview-sound-at-once.body":
    "Each film ships a pre-recorded score, so the preview skips the wait while the music is composed.",
  "changelog.entries.film-full-screen-fills-the-window.title":
    "Marketing films expand in one smooth motion",
  "changelog.entries.film-full-screen-fills-the-window.body":
    "Full screen now fills the window in place, so the film grows and shrinks without the browser's jump.",
  "changelog.entries.resize-keeps-your-place.title":
    "Resizing the window keeps your place",
  "changelog.entries.resize-keeps-your-place.body":
    "Tabs and typed text survive crossing to phone width, and the Manage tab row shows its full focus ring.",
  "changelog.entries.feed-holds-still-while-loading.title":
    "The feed holds still as more cards load",
  "changelog.entries.feed-holds-still-while-loading.body":
    "New-member cards you can already see stay the same as you scroll, and later joiners get their own card.",
  "changelog.entries.tag-people-in-gathering-descriptions.title":
    "Tag members and businesses in event descriptions",
  "changelog.entries.tag-people-in-gathering-descriptions.body":
    "Type @ or b/ as you write, and tagged members and business owners get a mention notification.",
  "changelog.entries.edit-notified-count.title":
    "See how many guests an edit really notified",
  "changelog.entries.edit-notified-count.body":
    "The count after saving shows who was told about a new time or place, and it's hidden for other edits.",
  "changelog.entries.empty-now-card-leads-with-doors.title":
    "A Now card with no status leads with what you are open to",
  "changelog.entries.empty-now-card-leads-with-doors.body":
    "Visitors see the doors up top with no empty heading, and you get a prompt that opens the editor.",
  "changelog.entries.forum-post-menu-opens-smoothly.title":
    "The menu on forum posts and replies opens smoothly",
  "changelog.entries.forum-post-menu-opens-smoothly.body":
    "It fades in and grows out of the three-dot button, and appears instantly with reduced motion on.",
  "changelog.entries.social-profile-link-shows-destination.title":
    "Applicant links show where they really go",
  "changelog.entries.social-profile-link-shows-destination.body":
    "Reviewers see a new-tab icon on every social profile link, and the real address whenever the spelling looks unusual.",
  "changelog.entries.invite-social-profile.title":
    "Share a social profile when you ask to join",
  "changelog.entries.invite-social-profile.body":
    "It's optional and only our review team sees it, and it helps us welcome new people faster.",
  "changelog.entries.other-approval-note.title":
    "Explain an Other approval in your own words",
  "changelog.entries.other-approval-note.body":
    "Picking Other when welcoming someone in now asks for a short note, shown on the decided request.",
  "changelog.entries.tidier-applicant-card.title":
    "A tidier header on join requests",
  "changelog.entries.tidier-applicant-card.body":
    "The select box moves to the corner, and a request shows a red chip only once it is past due.",
  "changelog.entries.copy-applicant-email.title":
    "Copy an applicant's email in one click",
  "changelog.entries.copy-applicant-email.body":
    "Decided join requests have a copy button beside the email, ready to paste into your invite message.",
  "changelog.entries.out-and-about-access-questions.title":
    "Out-and-about listings ask their own access questions",
  "changelog.entries.out-and-about-access-questions.body":
    "Tours and mobile services answer access questions about the route, and event cards show who runs them.",
  "changelog.entries.suggested-people-reasons-line-up.title":
    "People you might know reasons line up across the cards",
  "changelog.entries.suggested-people-reasons-line-up.body":
    "Why each person is suggested now sits just above Connect, on the same line in every card.",
  "changelog.entries.tab-unread-count-clears.title":
    "The unread count in the browser tab clears when you read",
  "changelog.entries.tab-unread-count-clears.body":
    "On some pages the (1) stayed in the tab title after the bell emptied, until you reloaded.",
  "changelog.entries.share-my-plans-in-the-header.title":
    "Share my plans moves up to the event's header",
  "changelog.entries.share-my-plans-in-the-header.body":
    "Once you're going, a shield icon beside Add to calendar sends your plans to someone you trust.",
  "changelog.entries.studio-v2.title":
    "Playlists, follows and genres in Studio",
  "changelog.entries.studio-v2.body":
    "Make and share playlists, follow artists for new releases, browse by genre and see your numbers as an artist.",
  "changelog.entries.studio-phone-tabs.title":
    "Studio tabs and a side menu on phones",
  "changelog.entries.studio-phone-tabs.body":
    "Home, Search, Library and Open calls sit in a bottom bar, and your avatar opens the rest of Studio.",
  "changelog.entries.readable-placeholder-initials.title":
    "Easier-to-read initials on photo placeholders",
  "changelog.entries.readable-placeholder-initials.body":
    "Initials and labels on empty photo circles now meet contrast guidelines in light and dark mode.",
  "changelog.entries.studio-light-mode-account-menu.title":
    "Studio in light mode, with its own account menu",
  "changelog.entries.studio-light-mode-account-menu.body":
    "Studio follows your app theme, and your avatar opens your library, artist pages and a way back to QueerPulse.",
  "changelog.entries.studio-v2-fixes.title":
    "Clearer Studio pages, steady track order",
  "changelog.entries.studio-v2-fixes.body":
    "Studio pages read clearly on phones and in Portuguese, and removing a failed upload keeps your track order.",
  "changelog.entries.studio-liked-songs.title":
    "Like a song and keep it in Liked songs",
  "changelog.entries.studio-liked-songs.body":
    "Tap the heart on any track and it lands in a private playlist every member has from day one.",
  "changelog.entries.studio-close-player.title":
    "Close the Studio player when you are done",
  "changelog.entries.studio-close-player.body":
    "A close button stops the audio and hides the bar until you play something new.",
  "changelog.entries.studio-smooth-waveform.title":
    "The Studio player bar moves smoothly",
  "changelog.entries.studio-smooth-waveform.body":
    "The waveform glides every frame, and play, volume, track changes and the bar itself ease into place.",
  "changelog.entries.studio-queue-clears-nav.title":
    "The Studio queue sits below the site menu",
  "changelog.entries.studio-queue-clears-nav.body":
    "Outside Studio, the open queue starts under the menu bar, so its heading and close button stay in view.",
  "changelog.entries.studio-artist-kinds.title":
    "Podcasts, spoken word and performance audio in Studio",
  "changelog.entries.studio-artist-kinds.body":
    "Podcasters, poets and performers release in Studio: shows with episodes, transcripts and credited sources.",
  "changelog.entries.studio-listening.title": "A full player in Studio",
  "changelog.entries.studio-listening.body":
    "A queue, a Now playing screen, synced lyrics, chapters for mixes, a waveform, even loudness, crossfade, a sleep timer and keyboard shortcuts.",
  "changelog.entries.studio-v3-artist-tools.title":
    "Scheduled releases, press kits and updates in Studio",
  "changelog.entries.studio-v3-artist-tools.body":
    "Schedule releases with Notify me, share private previews, add buy links, print a one-sheet and post updates.",
  "changelog.entries.studio-discovery.title":
    "Discover Studio music by mood, scene and staff picks",
  "changelog.entries.studio-discovery.body":
    "Play genre or mood radio, and credit personas on your tracks once the credited artist accepts.",
  "changelog.entries.studio-open-pages.title":
    "Studio help, rights and settings are open",
  "changelog.entries.studio-open-pages.body":
    "Help, Rights, Terms and Settings now work for everyone with Studio access, a withdrawn release explains itself, and artists can dispute a takedown.",
  "changelog.entries.see-everyone-going.title":
    "See everyone going to an event",
  "changelog.entries.see-everyone-going.body":
    'Tap "+N more" under Who\'s going to open the rest of the list right there, minus anyone going privately.',
  "changelog.entries.pending-ownership-claims-count.title":
    "Waiting ownership claims show a count",
  "changelog.entries.pending-ownership-claims-count.body":
    "The admin rail and the claims tab count claims that wait, and approving one now asks you to confirm first.",
  "changelog.entries.balanced-headline-wraps.title":
    "Headlines no longer strand their last word",
  "changelog.entries.balanced-headline-wraps.body":
    "Page titles split evenly across lines, so a hero like the host guide's keeps its phrase together.",
  "changelog.entries.host-guide-fits-phones.title":
    "The host guide reads better on phones",
  "changelog.entries.host-guide-fits-phones.body":
    "Steps get the full screen width, format cards turn into compact rows, and the repeated create button is gone.",
  "changelog.entries.forum-compose-fits-phones-unfollows-stick.title":
    "Forum posts fit phones, unfollows stick",
  "changelog.entries.forum-compose-fits-phones-unfollows-stick.body":
    "Writing a forum post fits phone screens, and a persona you unfollow leaves your list right away.",
  "changelog.entries.calendar-entries-carry-description-and-host.title":
    "Calendar entries carry the event's description",
  "changelog.entries.calendar-entries-carry-description-and-host.body":
    "The notes hold the description, who hosts it and for which communities, above the link.",
  "changelog.entries.community-menu-local-places.title":
    "Local places now live in the Community menu",
  "changelog.entries.community-menu-local-places.body":
    "The directory and Housing sit in Events & places and Partners in People, so the top bar has one menu less.",
  "changelog.entries.marketing-flyers.title":
    "Event flyers and team tee files in admin Marketing",
  "changelog.entries.marketing-flyers.body":
    "Admins can view and download the first event flyer and the team tee's print files, ready for the print shop.",
  "changelog.entries.search-first-work-picker.title":
    "Find your work by typing it",
  "changelog.entries.search-first-work-picker.body":
    '"What do you do?" opens on a search box, with every field tucked into 10 groups to browse.',
  "changelog.entries.taken-down-gatherings-off-venue-pages.title":
    "Taken-down events leave venue pages",
  "changelog.entries.taken-down-gatherings-off-venue-pages.body":
    "They also stop counting toward the badge that says a venue hosts events.",
  "changelog.entries.settings-save-bar-on-phones.title":
    "The Settings save bar fits on phones",
  "changelog.entries.settings-save-bar-on-phones.body":
    "It stays clear of the field you just changed, and picker chips are a full thumb's height on touch.",
  "changelog.entries.guest-communities-on-gatherings.title":
    "Host an event with other communities",
  "changelog.entries.guest-communities-on-gatherings.body":
    "Invite other communities as guests: once their team accepts, it lists on their page and reaches their members.",
  "changelog.entries.studio-v1.title": "Listen and upload in Studio",
  "changelog.entries.studio-v1.body":
    "Members with Studio access play releases by musician and DJ personas anywhere in the app and upload their own.",
  "changelog.entries.private-notes-on-invites.title":
    "Private notes on the invites you send",
  "changelog.entries.private-notes-on-invites.body":
    "Jot down who each invite is for, when you create it or later. Only you and our team see it.",
  "changelog.entries.admin-refresh-expired-invites.title":
    "Admins can refresh anyone's expired invite",
  "changelog.entries.admin-refresh-expired-invites.body":
    "The same link works again for 7 days, and the sender keeps their monthly invites.",
  "changelog.entries.anonymous-vouches-stay-anonymous-in-notifications.title":
    "Anonymous vouches stay anonymous in notifications",
  "changelog.entries.anonymous-vouches-stay-anonymous-in-notifications.body":
    "Your bell and phone alerts say someone vouched for you, and older alerts stop naming the voucher.",
  "changelog.entries.update-card-waits-for-member-pages.title":
    "The update card waits until you are in",
  "changelog.entries.update-card-waits-for-member-pages.body":
    "It shows on your feed and other member pages, so signing up or signing in is never interrupted.",
  "changelog.entries.calendar-entries-link-to-the-gathering.title":
    "Calendar entries link back to the event",
  "changelog.entries.calendar-entries-link-to-the-gathering.body":
    "Adding an event to your calendar puts its QueerPulse link in the event's notes.",
  "changelog.entries.access-answers-lead-with-what-is-there.title":
    "Access answers lead with what is there",
  "changelog.entries.access-answers-lead-with-what-is-there.body":
    "Confirmed features form a light list and gaps share one quiet line; an unanswered event hides it.",
  "changelog.entries.gathering-shows-community-avatar.title":
    "An event shows its community's avatar",
  "changelog.entries.gathering-shows-community-avatar.body":
    "Under Hosted with, the community's own image replaces the generic icon whenever one is set.",
  "changelog.entries.listing-photo-buttons-easier-to-tap.title":
    "Photo buttons are easier to tap when you list a business",
  "changelog.entries.listing-photo-buttons-easier-to-tap.body":
    "On phones the upload buttons are full-size, and the preview's Add cover photo appears once the earlier steps are done.",
  "changelog.entries.listing-cover-photo.title":
    "Give your listing its own cover photo",
  "changelog.entries.listing-cover-photo.body":
    "A small cover photo for your directory card, separate from your gallery; without one, the card shows your wide shot.",
  "changelog.entries.no-fixed-premises-listings.title":
    "List a business that has no shop",
  "changelog.entries.no-fixed-premises-listings.body":
    "Tours and mobile services say where in Lisbon they work, and events can name the business that runs them.",
  "changelog.entries.listing-attributes.title":
    "Listings now say what they offer, and you can filter by it",
  "changelog.entries.listing-attributes.body":
    "Owners tick what fits their place and pick three for the card, and you filter by way in, payment or language.",
  "changelog.entries.wider-gathering-editor.title":
    "Edit your event in a wider, guided editor",
  "changelog.entries.wider-gathering-editor.body":
    "Jump between sections, see what changed on a live card preview, and get asked before edits are lost.",
  "changelog.entries.date-fields-keep-your-hour.title":
    "Date fields step and type hours correctly",
  "changelog.entries.date-fields-keep-your-hour.body":
    "Arrow keys move 11 AM to noon, typing 12 keeps both digits, and Escape closes only the calendar.",
  "changelog.entries.more-gathering-themes.title":
    "Choose from many more event themes",
  "changelog.entries.more-gathering-themes.body":
    "Themes now cover who it's for, language, access and mood, grouped so the right three are quick to find.",
  "changelog.entries.checkin-guest-details.title":
    "See a guest's photo and details at the door",
  "changelog.entries.checkin-guest-details.body":
    "Tap a guest to see their photo and RSVP answers before you check them in.",
  "changelog.entries.listed-venue-address-open.title":
    "See a listed venue's address before you RSVP",
  "changelog.entries.listed-venue-address-open.body":
    "Events at a business from the directory show its street address to everyone, as its own page does.",
  "changelog.entries.smoother-checkin-moves.title":
    "Checking in or undoing a guest moves them smoothly",
  "changelog.entries.smoother-checkin-moves.body":
    "A guest now folds out of one list and into the other, so no row slides over another mid-move.",
  "changelog.entries.smoother-focus-mode.title":
    "Focus mode opens and closes smoothly",
  "changelog.entries.smoother-focus-mode.body":
    "The guest list glides between its spot on the page and full screen while the page fades out behind it.",
  "changelog.entries.gathering-guest-preview.title":
    "Preview your event as a guest",
  "changelog.entries.gathering-guest-preview.body":
    "Hosts can see their event page as a member, a guest who's going, or someone on the waitlist.",
  "changelog.entries.roomier-venue-editor.title":
    "Pick an event's venue from a full list",
  "changelog.entries.roomier-venue-editor.body":
    "The venue editor opens wide, with nearby places in view and a row to use any name you type.",
  "changelog.entries.bell-hide-keeps-notifications.title":
    "Hide notifications from the bell and keep them on the page",
  "changelog.entries.bell-hide-keeps-notifications.body":
    "Deleting one from the Notifications page now asks first, then removes it on every device.",
  "changelog.entries.share-plans-side-by-side.title":
    "Share your plans picks and writes side by side",
  "changelog.entries.share-plans-side-by-side.body":
    "The connection list and your message sit in two columns, and the search stays in view as you scroll.",
  "changelog.entries.forum-replies-read-as-one-conversation.title":
    "Forum replies read as one conversation",
  "changelog.entries.forum-replies-read-as-one-conversation.body":
    "Replies are grouped by space and thread lines, Report sits in the reply menu, and edits show beside the date.",
  "changelog.entries.gathering-where-map.title":
    "Events show where they are on a map",
  "changelog.entries.gathering-where-map.body":
    "On a computer the venue sits on a map beside the details, with a button that opens directions in Google Maps.",
  "changelog.entries.thread-mentions-read-as-names.title":
    "Thread mentions read as names",
  "changelog.entries.thread-mentions-read-as-names.body":
    "Someone you tag in a forum or community thread now shows up by name, wherever they sit in the directory.",
  "changelog.entries.online-listings-own-fields.title":
    "Online businesses get their own listing form",
  "changelog.entries.online-listings-own-fields.body":
    "Online shops show how they ship, take payment and meet clients, with their own categories and shop items.",
  "changelog.entries.film-instagram-post-cut.title":
    "Render the Pro film as an Instagram post",
  "changelog.entries.film-instagram-post-cut.body":
    "A 1080 by 1350 portrait cut with its own layout for every scene, plus a 16:9 and 4:5 switch in the preview.",
  "changelog.entries.online-card-shows-its-website.title":
    "Online business cards show their own website",
  "changelog.entries.online-card-shows-its-website.body":
    "The little browser bar on each Online tab card names the shop's site, or its Instagram when it has no site.",
  "changelog.entries.logo-concepts-from-the-q.title":
    "Compare logo concepts built from the sign-in Q",
  "changelog.entries.logo-concepts-from-the-q.body":
    "The team previews three marks and five Thread variants in each colourway and avatar size, then downloads them.",
  "changelog.entries.smooth-tab-switching.title":
    "Switching tabs glides instead of jumping",
  "changelog.entries.smooth-tab-switching.body":
    "The underline slides to the tab you pick, and an event's Manage panels ease in from that side.",
  "changelog.entries.venue-change-opens-search.title":
    "Change on a linked venue lets you pick another",
  "changelog.entries.venue-change-opens-search.body":
    "Pressing Change in Edit venue or the create wizard now opens the directory search, with the cursor ready.",
  "changelog.entries.manage-description-keeps-line-breaks.title":
    "Event descriptions keep their line breaks in Manage and the feed",
  "changelog.entries.manage-description-keeps-line-breaks.body":
    "Paragraphs and spacing show on the Overview tab and on feed cards exactly as you typed them.",
  "changelog.entries.message-sound-plays-reliably.title":
    "The new-message sound plays reliably",
  "changelog.entries.message-sound-plays-reliably.body":
    "The first message after you open the app chimes too, and the sound comes back after your phone locks.",
  "changelog.entries.agenda-sections-spaced.title":
    "My Events sections have room to breathe",
  "changelog.entries.agenda-sections-spaced.body":
    '"Already happened" no longer sits flush against the card above, and event cards get a little more padding.',
  "changelog.entries.event-menu-stays-anchored.title":
    "Event menus stay beside their event",
  "changelog.entries.event-menu-stays-anchored.body":
    "The More menu in My Events follows its card as you scroll and opens upward near the bottom of the screen.",
  "changelog.entries.lineup-invites.title":
    "Performers accept a lineup invite before they're listed",
  "changelog.entries.lineup-invites.body":
    "Hosts invite connections or anyone going, and the performer joins or declines from their notification.",
  "changelog.entries.lineup-editor-in-manage.title":
    "Guests can see an event's lineup",
  "changelog.entries.lineup-editor-in-manage.body":
    "Hosts tag people from the Manage page, and the event page lists them once someone is tagged.",
  "changelog.entries.date-pickers-take-keyboard-focus.title":
    "Date pickers and host tools work from the keyboard",
  "changelog.entries.date-pickers-take-keyboard-focus.body":
    "Opening a date picker or the host menu now puts focus inside it, so the arrow keys work straight away.",
  "changelog.entries.gathering-share-menu.title":
    "Share events, communities, places and articles any way you like",
  "changelog.entries.gathering-share-menu.body":
    "One Share menu: send in a message, on WhatsApp or to any app, or copy a ready message with the link.",
  "changelog.entries.events-browse-poster-cards.title":
    "Browsing events feels like a poster wall",
  "changelog.entries.events-browse-poster-cards.body":
    "Next up becomes a big poster you can save, and each event gets a ticket card with its date and who is going.",
  "changelog.entries.hidden-going-counts-stay-hidden.title":
    "Hidden going counts stay hidden on lists",
  "changelog.entries.hidden-going-counts-stay-hidden.body":
    "When a host turns off the attendee count, lists, the homepage and the event page stop sending the number.",
  "changelog.entries.calendar-fits-every-month.title":
    "Your events calendar fits every month",
  "changelog.entries.calendar-fits-every-month.body":
    "Months that start midweek no longer spill the day grid past the edge of the calendar card.",
  "changelog.entries.gathering-description-keeps-line-breaks.title":
    "Event descriptions keep their paragraphs",
  "changelog.entries.gathering-description-keeps-line-breaks.body":
    "Line breaks and spacing a host types now show on the event page exactly as written.",
  "changelog.entries.my-events-ended-greyed-at-bottom.title":
    "See finished events greyed out at the bottom of My events",
  "changelog.entries.my-events-ended-greyed-at-bottom.body":
    "The page now reads today's real date, so an event that has ended stops showing as upcoming.",
  "changelog.entries.gathering-live-card-sits-straight.title":
    "A straight preview when your event goes live",
  "changelog.entries.gathering-live-card-sits-straight.body":
    'The card beside "Your event is live" now sits level, so it reads like it will on the board.',
  "changelog.entries.film-preview-full-screen.title":
    "Watch marketing films full screen",
  "changelog.entries.film-preview-full-screen.body":
    "The film grows smoothly out of the preview and glides back, and the controls step aside while it plays.",
  "changelog.entries.film-preview-closes-at-once.title":
    "Closing a film preview no longer freezes the page",
  "changelog.entries.film-preview-closes-at-once.body":
    "The soundtrack is composed out of sight and kept, so reopening a film plays it with sound at once.",
  "changelog.entries.spending-lines-split-into-items.title":
    "Spending lines split into items",
  "changelog.entries.spending-lines-split-into-items.body":
    "Admins list what each spending line covers, like hosting and AI tools, and the public breakdown adds them up.",
  "changelog.entries.feed-gatherings-show-their-photo.title":
    "Events in the feed show their photo",
  "changelog.entries.feed-gatherings-show-their-photo.body":
    "An event with a cover photo now leads its feed card with it, and each card has one Details button.",
  "changelog.entries.feed-cards-keep-their-column.title":
    "Feed cards stay put when one expands",
  "changelog.entries.feed-cards-keep-their-column.body":
    "Opening a card only slides the cards below it, and the ones you have seen keep their column.",
  "changelog.entries.dropdown-escape-keeps-dialog-open.title":
    "Escape in a dropdown closes just the dropdown",
  "changelog.entries.dropdown-escape-keeps-dialog-open.body":
    "Your draft stays in the dialog, and Ask to connect keeps its close button in reach as you scroll.",
  "changelog.entries.connect-request-preview.title":
    "See your connection request before you send it",
  "changelog.entries.connect-request-preview.body":
    "On wide screens the request card they'll receive sits beside the form and updates as you type.",
  "changelog.entries.connect-dialog-centred-on-desktop.title":
    "Ask to connect opens in the middle of the screen on desktop",
  "changelog.entries.connect-dialog-centred-on-desktop.body":
    "Wide screens get a centred dialog with rounded corners; phones keep the bottom sheet.",
  "changelog.entries.funding-grants-forum.title":
    "Share open funding calls in the new Funding & Grants forum",
  "changelog.entries.funding-grants-forum.body":
    "Calls show funder, amount and Lisbon deadline, close on time, and saved ones remind you 7 days and 1 day out.",
  "changelog.entries.community-fundraisers.title":
    "Ask the community to back your fundraiser",
  "changelog.entries.community-fundraisers.body":
    "Moderators check every crowdfunding page before it goes live, and QueerPulse never handles the money.",
  "changelog.entries.online-listings-get-their-own-tags.title":
    "Online businesses get tags that fit them",
  "changelog.entries.online-listings-get-their-own-tags.body":
    "Shipping, ways to pay and sessions replace terraces and DJ nights on online-only listings.",
  "changelog.entries.governance-shows-entered-figures.title":
    "Governance shows only figures people entered",
  "changelog.entries.governance-shows-entered-figures.body":
    "Sample finances and community health figures are off the page until the team publishes a real quarter.",

  "changelog.entries.sober-page-lists-what-exists.title":
    "The Sober page lists only what exists",
  "changelog.entries.sober-page-lists-what-exists.body":
    "Sample events, RSVPs and venue labels are gone, and you can still offer to host one.",

  "changelog.entries.sexual-health-guide-in-portuguese.title":
    "Sexual health guide in Portuguese",
  "changelog.entries.sexual-health-guide-in-portuguese.body":
    "PrEP, testing and HIV information reads in Portuguese, with up-to-date rules on where to collect PrEP.",

  "changelog.entries.safety-messages-reach-team-first.title":
    "Safety messages reach the team first",
  "changelog.entries.safety-messages-reach-team-first.body":
    "A safety concern sent from the contact page now alerts the team and sorts to the top of the inbox.",

  "changelog.entries.data-requests-work-signed-out.title":
    "Data requests explain what to do when signed out",
  "changelog.entries.data-requests-work-signed-out.body":
    "Visitors without a session get a sign-in link back to the form, or a privacy route through Contact.",

  "changelog.entries.volunteer-pages-in-portuguese.title":
    "Volunteer pages in Portuguese",
  "changelog.entries.volunteer-pages-in-portuguese.body":
    "Opportunity pages read fully in Portuguese, and visitors see an explainer before member-only links.",

  "changelog.entries.volunteer-teams-respect-blocks.title":
    "Volunteer pages respect blocks",
  "changelog.entries.volunteer-teams-respect-blocks.body":
    "Public pages name no members to visitors, and a team list leaves out anyone you blocked.",

  "changelog.entries.roadmap-counts-the-board.title":
    "Roadmap numbers count the board",
  "changelog.entries.roadmap-counts-the-board.body":
    "The roadmap header counts shipped, in-progress and planned items live, and visitors sign in before voting.",

  "changelog.entries.newsletter-signup-removed.title":
    "Unused newsletter signup removed",
  "changelog.entries.newsletter-signup-removed.body":
    "The signup stored email addresses with no purpose, so its endpoint and every stored address are gone.",

  "changelog.entries.changemaker-stories-members-only.title":
    "Change maker stories stay members-only",
  "changelog.entries.changemaker-stories-members-only.body":
    "The stories API now asks for a member session, matching the members-only page.",

  "changelog.entries.dates-follow-your-language.title":
    "Dates follow your language",
  "changelog.entries.dates-follow-your-language.body":
    "Privacy, Terms and changelog dates now print in Portuguese for Portuguese readers.",

  "changelog.entries.homepage-shows-real-gatherings.title":
    "Visitors see real events and stories",
  "changelog.entries.homepage-shows-real-gatherings.body":
    "The team can feature public events and published stories on the homepage for people who haven't joined.",
  "changelog.entries.group-join-shows-your-standing.title":
    "Housing groups show where your request stands",
  "changelog.entries.group-join-shows-your-standing.body":
    "Once you've asked to join, the group shows your request is waiting, and Your rooms marks report takedowns.",
  "changelog.entries.expired-listings-come-back-right.title":
    "Expired listings come back the right way",
  "changelog.entries.expired-listings-come-back-right.body":
    "Extend leads when it can relist, lapsed homes close pending viewing requests, and saved homes honour blocks.",
  "changelog.entries.message-rooms-in-housing-groups.title":
    "Message and report rooms in housing groups",
  "changelog.entries.message-rooms-in-housing-groups.body":
    "Rooms in housing groups now show who posted them, with buttons to message the poster or report the room.",
  "changelog.entries.call-off-accepted-viewing.title":
    "Call off an accepted viewing",
  "changelog.entries.call-off-accepted-viewing.body":
    "Either side can cancel a confirmed viewing, and blocking, filling or relisting a home closes its address.",
  "changelog.entries.housing-respects-blocks.title":
    "Housing respects blocks and keeps its record",
  "changelog.entries.housing-respects-blocks.body":
    "Blocked members' homes leave your board and alerts, and a deleted listing keeps its reviews on record.",
  "changelog.entries.safe-space-updates-read-right.title":
    "Safe-space updates read as updates",
  "changelog.entries.safe-space-updates-read-right.body":
    "Nomination and badge updates now arrive in your language, worded as the review news they are.",
  "changelog.entries.language-follows-you.title": "Your language follows you",
  "changelog.entries.language-follows-you.body":
    "Pick English or Portuguese once and every new phone or browser opens in it, push notifications included.",
  "changelog.entries.search-speaks-your-language.title":
    "Search speaks your language",
  "changelog.entries.search-speaks-your-language.body":
    "Page shortcuts are translated, an empty search offers a way forward, and tapped results join your recents.",
  "changelog.entries.lighter-app-install.title": "A lighter app install",
  "changelog.entries.lighter-app-install.body":
    "A first visit now downloads about 3.7 MB less, so the app is ready sooner on mobile data.",
  "changelog.entries.sign-in-keeps-your-link.title":
    "Signing in keeps the link you opened",
  "changelog.entries.sign-in-keeps-your-link.body":
    "Links with a tab, filter or search land exactly where they pointed once you sign in.",
  "changelog.entries.directory-cards-one-line.title":
    "Directory cards line up again",
  "changelog.entries.directory-cards-one-line.body":
    "The accessibility row stays on one line; hover the +N to see the rest.",
  "changelog.entries.who-runs-it-bipoc-tag.title":
    "Listings can show they are BIPOC-run",
  "changelog.entries.who-runs-it-bipoc-tag.body":
    "Owners can now also tag a listing as BIPOC-run, and the directory's Who runs it filter finds it.",
  "changelog.entries.local-filters-skip-empty-results.title":
    "Local filters that would find nothing are greyed out",
  "changelog.entries.local-filters-skip-empty-results.body":
    "Once every place has loaded, a place type, access need or quick filter with no matches can't be picked.",
  "changelog.entries.approvals-record-who-and-why.title":
    "Approvals now record who and why",
  "changelog.entries.approvals-record-who-and-why.body":
    "Welcoming someone in asks for a reason, and the Decided tab names the reviewer and that reason.",
  "changelog.entries.local-filter-chips-stop-flickering.title":
    "Local filter chips no longer blank out when ticked",
  "changelog.entries.local-filter-chips-stop-flickering.body":
    "Ticking or clearing a filter switches it in one step, so its label never fades into the fill.",
  "changelog.entries.bigger-new-member-photos.title":
    "See bigger faces on new member cards",
  "changelog.entries.bigger-new-member-photos.body":
    "On phones, the feed's new member card shows a larger photo with the name and pronouns stacked beside it.",
  "changelog.entries.admin-platform-log.title":
    "See every staff action in one log",
  "changelog.entries.admin-platform-log.body":
    "Filter it by category, time range or member, and admins also see members' public record events.",
  "changelog.entries.admin-platform-log.tag": "Staff tool: the platform log",
  "changelog.entries.back-arrow-after-the-more-menu.title":
    "The back arrow shows again after you open a page from More",
  "changelog.entries.back-arrow-after-the-more-menu.body":
    "Opening a page from More used to hide the arrow for the rest of the visit, on every profile you tapped next.",
  "changelog.entries.saying-hello-no-longer-zooms-iphone.title":
    "Saying hello no longer zooms the page on iPhone",
  "changelog.entries.saying-hello-no-longer-zooms-iphone.body":
    "The message box now uses 16px text, so the tab bar stays fully on screen once you close it.",
  "changelog.entries.dropdowns-reach-every-option-on-phones.title":
    "Dropdowns open taller and reach every option on phones",
  "changelog.entries.dropdowns-reach-every-option-on-phones.body":
    "The last choice no longer hides under the home indicator, and the list shows more rows before scrolling.",
  "changelog.entries.invite-pickers-search-every-connection.title":
    "Invite pickers search all your connections",
  "changelog.entries.invite-pickers-search-every-connection.body":
    "Group chats, events, personas, communities, listings and forum posts now search every connection you have.",
  "changelog.entries.own-messages-stay-yours-after-rename.title":
    "Your messages stay on your side after a username change",
  "changelog.entries.own-messages-stay-yours-after-rename.body":
    "Chats pick up your new @username straight away, so nothing you sent shows as the other person's.",
  "changelog.entries.inbox-no-stale-selection-on-phones.title":
    "Phones no longer highlight the last chat you opened",
  "changelog.entries.inbox-no-stale-selection-on-phones.body":
    "The inbox only marks the open chat when the list and the chat sit side by side, so it never looks unread.",
  "changelog.entries.gathering-page-shows-cover.title":
    "Event pages show their cover photo",
  "changelog.entries.gathering-page-shows-cover.body":
    "The photo the host uploaded now opens the page as a wide banner above the title, on phones too.",
  "changelog.entries.admin-listing-offers-search-members.title":
    "Offer a listing by searching for the member",
  "changelog.entries.admin-listing-offers-search-members.body":
    "Ownership offers and co-manager invites on admin listings find people by name, with no profile slug to type.",
  "changelog.entries.dropdowns-clear-sticky-bars.title":
    "Open dropdowns stay above sticky bars",
  "changelog.entries.dropdowns-clear-sticky-bars.body":
    "The Go together area picker no longer hides its search field under the Back and Next bar.",
  "changelog.entries.read-state-sticks.title": "Chats you have read stay read",
  "changelog.entries.read-state-sticks.body":
    "The unread badge stays cleared after you reopen the app, and each chat opens where you stopped reading.",
  "changelog.entries.staff-page-manage-in-place.title":
    "Staff & roles page you can act on",
  "changelog.entries.staff-page-manage-in-place.body":
    "Photos, search, tier filters, a coverage panel that flags unheld grants, and a Manage drawer on each row.",
  "changelog.entries.communities-header-drops-explainer-link.title":
    "The communities header is shorter",
  "changelog.entries.communities-header-drops-explainer-link.body":
    "The How communities work link under the greeting is gone from My communities and Discover.",
  "changelog.entries.quest-banner-under-nav.title":
    "Quest persona banners reach the top of the page",
  "changelog.entries.quest-banner-under-nav.body":
    "Game master and other quest personas left a dark strip above the cover; it now runs up behind the nav.",
  "changelog.entries.admin-menu-clears-status-bar.title":
    "Staff console and editor desk menus are easy to tap on iPhone",
  "changelog.entries.admin-menu-clears-status-bar.body":
    "In the installed app their top bars sat under the clock and battery; they now start below them.",
  "changelog.entries.hosts-are-going-to-their-own-gathering.title":
    "Hosts are going to their own events",
  "changelog.entries.hosts-are-going-to-their-own-gathering.body":
    "Creating an event saves your seat, and your page shows a hosting panel with a way to Manage.",
  "changelog.entries.cohost-picker-reaches-every-connection.title":
    "Add a cohost now reaches everyone you're connected to",
  "changelog.entries.cohost-picker-reaches-every-connection.body":
    "Typing a name searches all your connections, and what you typed stays when you pick someone else.",
  "changelog.entries.gathering-goes-live-screen.title":
    "A new celebration screen when your event goes live",
  "changelog.entries.gathering-goes-live-screen.body":
    "Your card lands beside a wider panel, the check draws itself, and sharing sits right by the headline.",
  "changelog.entries.edit-gathering-capacity.title":
    "Change an event's capacity after publishing",
  "changelog.entries.edit-gathering-capacity.body":
    "Edit details now has the capacity stepper, and raising it moves people up from the waitlist.",
  "changelog.entries.gathering-invite-reaches-every-connection.title":
    "Invite members now reaches everyone you're connected to",
  "changelog.entries.gathering-invite-reaches-every-connection.body":
    "Search looks through all your connections, and Load more brings in anyone past the first twenty.",
  "changelog.entries.share-kit-story-preview-calendar-picker.title":
    "Preview your story image and pick a calendar after publishing",
  "changelog.entries.share-kit-story-preview-calendar-picker.body":
    "Add to calendar offers Google, Outlook and Yahoo, and the story image shows first with Download and Share.",
  "changelog.entries.gathering-review-step.title":
    "A last review step before your event goes live",
  "changelog.entries.gathering-review-step.body":
    "A sixth step reads back everything you set, with Edit on each part, and Publish now sits there.",
  "changelog.entries.no-connect-to-yourself.title":
    "Your own event no longer offers to connect you to yourself",
  "changelog.entries.no-connect-to-yourself.body":
    "When you host, the RSVP panel drops the host contact button instead of pointing it at you.",
  "changelog.entries.gathering-preview-stays-whole.title":
    "The event preview keeps its full height",
  "changelog.entries.gathering-preview-stays-whole.body":
    "On shorter screens the card preview beside a new event no longer shrinks to its label.",
  "changelog.entries.update-card-version-every-deploy.title":
    "The update card always names the version",
  "changelog.entries.update-card-version-every-deploy.body":
    "Every update now shows its version in the card, including later ones shipped on the same day.",
  "changelog.entries.sign-in-welcome-home.title":
    "Sign-in welcomes you home with a living Q",
  "changelog.entries.sign-in-welcome-home.body":
    "People drift in and link up one handshake at a time to form the QueerPulse Q, beside a warmer welcome.",
  "changelog.entries.sign-in-back-to-home.title": "Sign-in has a way back home",
  "changelog.entries.sign-in-back-to-home.body":
    "Sign-in now has a Back to home link in place of the brand header.",
  "changelog.entries.export-covers-nearly-everything.title":
    "Your data export now covers nearly all of your account",
  "changelog.entries.export-covers-nearly-everything.body":
    "Settings, profile sections, community and event activity, listings and writing now come in your archive.",
  "changelog.entries.erasure-page-for-paused-accounts.title":
    "Paused accounts see what erasure will hand on",
  "changelog.entries.erasure-page-for-paused-accounts.body":
    "If your account is paused, the erasure page lists what you own and what happens to it, and lets you go ahead.",
  "changelog.entries.editor-desk-fits-on-phones.title":
    "Editor desk pieces fit on a phone",
  "changelog.entries.editor-desk-fits-on-phones.body":
    "The piece page no longer runs off a narrow screen, and brief notes stay readable in dark mode.",
  "changelog.entries.quest-personas-adventurer-look.title":
    "Quest personas get an adventurer's handbook look",
  "changelog.entries.quest-personas-adventurer-look.body":
    "Framed panels, bold serif names and a red call to action, in a light and a dark face that follow your theme.",
  "changelog.entries.export-covers-your-whole-account.title":
    "Your data export covers far more of your account",
  "changelog.entries.export-covers-your-whole-account.body":
    "Housing, blocks and reports, sign-in sessions, devices and policy acceptances now come with your archive.",
  "changelog.entries.erasure-leaves-no-trace.title":
    "Erasing your account leaves no trace behind",
  "changelog.entries.erasure-leaves-no-trace.body":
    "Invites no longer reveal an erased address, and your data requests keep none of your words after erasure.",
  "changelog.entries.identity-check-after-a-break.title":
    "Confirming it's you works after a break",
  "changelog.entries.identity-check-after-a-break.body":
    "The check before exporting or deleting your data now refreshes your session first, so a long pause is fine.",
  "changelog.entries.identity-chips-in-portuguese.title":
    "Identities and interests show in Portuguese",
  "changelog.entries.identity-chips-in-portuguese.body":
    "Your identities and what you're here for now read in Portuguese across settings and profiles.",
  "changelog.entries.consent-banner-stays-clear.title":
    "The cookie banner stays clear of other buttons",
  "changelog.entries.consent-banner-stays-clear.body":
    "Quick exit and save bars now sit above the consent banner, and policy prompts cover it until you answer.",
  "changelog.entries.accent-folded-search.title":
    "Search finds words with or without accents",
  "changelog.entries.accent-folded-search.body":
    "Joao finds João and saude finds saúde in communities, events, places, guides, personas and the magazine.",
  "changelog.entries.paged-lists-keep-loaded-items.title":
    "Lists keep what you loaded when more fails to load",
  "changelog.entries.paged-lists-keep-loaded-items.body":
    "The feed, persona directory and volunteer roles show an inline Try again and keep every loaded item.",
  "changelog.entries.camera-and-location-restored.title":
    "Door scanner, chat camera and Near me work again",
  "changelog.entries.camera-and-location-restored.body":
    "A site header was blocking the camera and location for QueerPulse itself; it now allows both here.",
  "changelog.entries.error-messages-in-portuguese.title":
    "Error messages in Portuguese",
  "changelog.entries.error-messages-in-portuguese.body":
    "When something is refused, Portuguese members read why in Portuguese, publish checks included.",
  "changelog.entries.update-card-names-version.title":
    "The update card names the new version",
  "changelog.entries.update-card-names-version.body":
    "When an update is ready, the card now says which version you are about to get.",
  "changelog.entries.magazine-desk-writer-picker.title":
    "Choose the writer when you commission or hand off a piece",
  "changelog.entries.magazine-desk-writer-picker.body":
    "The commission form now keeps its fee and angle, and hand-off can change the writer too.",
  "changelog.entries.magazine-scheduled-pieces-locked.title":
    "Scheduled magazine pieces hold their place until they go live",
  "changelog.entries.magazine-scheduled-pieces-locked.body":
    "A piece with a publish date moves to Ready and stays there until an editor unschedules it.",
  "changelog.entries.magazine-pitch-pass-bell.title":
    "Writers hear when the desk passes on a pitch",
  "changelog.entries.magazine-pitch-pass-bell.body":
    "Passing on a workspace pitch now rings the writer, and each pitch is answered only once.",
  "changelog.entries.takedown-notices-and-appeals.title":
    "Get a notice when something of yours is taken down",
  "changelog.entries.takedown-notices-and-appeals.body":
    "It names the reason and opens straight into the appeal for that decision.",
  "changelog.entries.one-appeal-per-decision.title":
    "Get one appeal per moderation decision",
  "changelog.entries.one-appeal-per-decision.body":
    "A moderator who was not part of the original decision reviews it, and that outcome is final.",
  "changelog.entries.safer-report-forms.title":
    "Report and block forms stop pre-picking a reason",
  "changelog.entries.safer-report-forms.body":
    "Reports about a community now go straight to platform moderators, who act independently of its owners.",
  "changelog.entries.takedowns-reach-everywhere.title":
    "A taken-down event stops reminding people",
  "changelog.entries.takedowns-reach-everywhere.body":
    "It also drops out of subscribed calendars, and a removed volunteering opportunity disappears from listings.",
  "changelog.entries.my-reports-show-what.title":
    "See what each of your reports was about",
  "changelog.entries.my-reports-show-what.body":
    "Every entry now names the post, message, member or other item involved.",
  // Section 11, core member journeys (PRD-01..PRD-18).
  // Menus for bars, cafés and restaurants, 23 Sep 2026.
  "changelog.entries.lighter-first-load.title":
    "Pages start faster on a first visit",
  "changelog.entries.lighter-first-load.body":
    "About 480 KB less JavaScript loads before the first screen, since demo data now loads only where it is used.",
  "changelog.entries.dark-mode-chip-washes.title":
    "Forum, event and partner chips show up in dark mode",
  "changelog.entries.dark-mode-chip-washes.body":
    "Their tinted backgrounds and the block and mute icon discs now follow the theme and stay readable.",
  "changelog.entries.mobile-app-bar-search.title":
    "Search now sits in the mobile app bar",
  "changelog.entries.mobile-app-bar-search.body":
    "One tap opens search on phones, and visitors no longer see a Search link that only leads to sign-in.",
  "changelog.entries.enquiries-share-first-contact-composer.title":
    "Directory and housing enquiries use the shared message composer",
  "changelog.entries.enquiries-share-first-contact-composer.body":
    "Both warn before you share a phone number or IBAN and keep your draft when a send fails.",
  "changelog.entries.homepage-member-feed-cta.title":
    "Members on the homepage get a way back to their feed",
  "changelog.entries.homepage-member-feed-cta.body":
    "Signed-in members see Go to your feed on the hero and closing buttons, which used to offer an invite.",
  "changelog.entries.private-message-files-out-of-media-console.title":
    "Private message files stay out of the media console",
  "changelog.entries.private-message-files-out-of-media-console.body":
    "The staff media browser skips photos and documents sent in DMs, and forced deletes record who did them.",
  "changelog.entries.housing-group-join-requests-reach-staff.title":
    "Housing group join requests reach the staff queue",
  "changelog.entries.housing-group-join-requests-reach-staff.body":
    "Moderators hear about them, and hiding a group listing asks for a reason its poster is told.",
  "changelog.entries.staff-queues-show-load-errors.title":
    "Staff queues say when they could not load",
  "changelog.entries.staff-queues-show-load-errors.body":
    "The dashboard, invite queue and member list show an error with a retry button when a load fails.",
  "changelog.entries.chat-list-keeps-opened-chats-in-place.title":
    "Chat list keeps opened chats in place",
  "changelog.entries.chat-list-keeps-opened-chats-in-place.body":
    "Chats opened from further down stay put as more load, and old file previews and stickers show correctly.",
  "changelog.entries.taken-down-communities-stay-closed.title":
    "Taken-down communities and gated threads stay closed",
  "changelog.entries.taken-down-communities-stay-closed.body":
    "A taken-down community refuses new posts and replies, and reply alerts stop once you lose access to a thread.",
  "changelog.entries.work-taxonomy-isco.title":
    "Job fields and work areas rebuilt on ISCO-08",
  "changelog.entries.work-taxonomy-isco.body":
    "Jobs and profiles share 43 fields with no Other option, and the job board filters by field group.",
  "changelog.entries.shared-values-search-from-first-letter.title":
    "Shared values and craft searches narrow from the first letter",
  "changelog.entries.shared-values-search-from-first-letter.body":
    "Both pickers match word starts as you type, and the persona craft list folds and glides as it narrows.",
  "changelog.entries.community-edit-saves-without-values.title":
    "Community edits say what's missing before you can save",
  "changelog.entries.community-edit-saves-without-values.body":
    "A disabled Save now lists the empty required fields, and communities with no shared values can save again.",
  "changelog.entries.like-forum-threads-from-feed.title":
    "Like forum threads straight from the feed",
  "changelog.entries.like-forum-threads-from-feed.body":
    "The heart on a forum card in your feed is the thread's own like, with the same count.",
  "changelog.entries.sheets-stay-put-on-iphone.title":
    "Pop-up sheets stay put on iPhone",
  "changelog.entries.sheets-stay-put-on-iphone.body":
    "Scrolling to the end of a sheet, like a members-only community card, no longer drags it off screen.",
  "changelog.entries.onboarding-community-join.title":
    "Joining communities during onboarding works again",
  "changelog.entries.onboarding-community-join.body":
    "Communities with house rules now show them before you join, and every join tells you how it went.",
  "changelog.entries.forward-to-any-group.title":
    "Forward a message to any of your groups",
  "changelog.entries.forward-to-any-group.body":
    "The forward picker now finds any of your groups by name, however far down your inbox they sit.",
  "changelog.entries.mentions-respect-private-spaces.title":
    "Mentions in private communities and gated threads stay inside",
  "changelog.entries.mentions-respect-private-spaces.body":
    "A mention there now notifies only people who can read the post, and names resolve only where you can see them.",
  "changelog.entries.emoji-safe-captions.title":
    "Captions and snippets keep every emoji whole",
  "changelog.entries.emoji-safe-captions.body":
    "A caption ending in an emoji at the length limit now sends, and old caption edits show what you wrote.",
  "changelog.entries.stickers-in-portuguese.title":
    "Stickers carry their Portuguese names",
  "changelog.entries.stickers-in-portuguese.body":
    "Sticker names follow your language in chats and previews, and emoji search matches the sticker search field.",
  "changelog.entries.open-chats-stay-current.title": "Open chats stay current",
  "changelog.entries.open-chats-stay-current.body":
    "Renames, pins, mutes and member changes show at once, and retry or forward returns you to the latest message.",
  "changelog.entries.going-visibility-honoured.title":
    "Who can see you're going now works",
  "changelog.entries.going-visibility-honoured.body":
    "My connections and Only the hosts hide you from guest lists and profile activity; hosts see your notes.",
  "changelog.entries.go-together-member-safety.title":
    "Block or report one person in your Go together group",
  "changelog.entries.go-together-member-safety.body":
    "Matched chats show first names only, in mentions and notifications too.",
  "changelog.entries.go-together-host-changes.title":
    "Hosts can switch Go together off or edit a question fairly",
  "changelog.entries.go-together-host-changes.body":
    "Waiting members hear why, and anyone whose question changed is asked again on their card.",
  "changelog.entries.go-together-sturdier.title":
    "Go together groups hold together better",
  "changelog.entries.go-together-sturdier.body":
    "Groups never pass five, leaving after the start keeps your reveal, and deleted events close their chats.",
  "changelog.entries.notifications-sync-across-screens.title":
    "Notifications stay in sync across your screens",
  "changelog.entries.notifications-sync-across-screens.body":
    "Reading or clearing a notification on one device now updates the bell on your other open tabs and devices.",
  "changelog.entries.directory-cards-fit-long-names.title":
    "Directory cards fit long names and narrow columns",
  "changelog.entries.directory-cards-fit-long-names.body":
    "Compact ratings, two-line names and one-row tags keep cards tidy; on phones, nearby places swipe sideways.",
  "changelog.entries.persona-craft-search.title":
    "Search for your craft by name when you start a new persona",
  "changelog.entries.persona-craft-search.body":
    "The first step is wider, offers By craft or Copy one, and helps you pick a close match when nothing fits.",
  "changelog.entries.listings-queue-table.title":
    "The listings moderation queue is now one scannable table",
  "changelog.entries.listings-queue-table.body":
    "Each row shows a photo, category and submitter, with one main action and the rest in its menu.",
  "changelog.entries.listing-actions-menu-animates.title":
    "The listing queue's more-actions menu opens and closes smoothly",
  "changelog.entries.listing-actions-menu-animates.body":
    "It grows out of the three-dot button and folds back into it, and appears instantly with reduced motion on.",
  "changelog.entries.added-listing-next-steps.title":
    "Adding a listing ends with a link to it and a way to add the next",
  "changelog.entries.added-listing-next-steps.body":
    "Staff can start the next listing in one click, and open the directory page of one published straight away.",
  "changelog.entries.empty-search-dropdowns-stay-on-top.title":
    "Dropdowns stay on top when a search finds nothing",
  "changelog.entries.empty-search-dropdowns-stay-on-top.body":
    "The neighbourhood picker when listing a place, and the admin invite filter, now sit above the field below.",
  "changelog.entries.badge-notifications-open-the-badge.title":
    "Badge notifications open the badge you earned",
  "changelog.entries.badge-notifications-open-the-badge.body":
    "Tapping one lands on your badge case with that badge open; a level-up opens the case too.",
  "changelog.entries.listing-review-keeps-line-breaks.title":
    "The listing review step keeps your line breaks",
  "changelog.entries.listing-review-keeps-line-breaks.body":
    "Your description's paragraphs and line breaks show in the final check, as they do in the live preview.",
  "changelog.entries.persona-takedowns-take-effect.title":
    "Moderator takedowns now hide personas",
  "changelog.entries.persona-takedowns-take-effect.body":
    "A removed persona leaves the directory, search and its page, and private personas stay off owners' profiles.",
  "changelog.entries.persona-renames-stay-live.title":
    "Renaming a persona's address keeps it live",
  "changelog.entries.persona-renames-stay-live.body":
    "Old links forward for 30 days, and going pseudonymous now starts fresh with no followers or endorsements.",
  "changelog.entries.persona-editor-save-conflicts.title":
    "The persona editor warns when a co-owner saved first",
  "changelog.entries.persona-editor-save-conflicts.body":
    "A save that would overwrite someone's newer changes stops, and Reload brings in the latest version.",
  "changelog.entries.unclaimed-listings-take-no-questions.title":
    "Unclaimed listings stop taking questions",
  "changelog.entries.unclaimed-listings-take-no-questions.body":
    "With nobody to answer, a listing with no owner hides the ask box and, when empty, the whole section.",
  "changelog.entries.mailbox-staff-names-stay-private.title":
    "Unlinked personas never name who replied",
  "changelog.entries.mailbox-staff-names-stay-private.body":
    "Replies from a persona that keeps its owner private no longer show a staff first name, even on a lock screen.",
  "changelog.entries.suggested-places-notify-suggesters.title":
    "Suggested places now update you by notification",
  "changelog.entries.suggested-places-notify-suggesters.body":
    "Going live, questions, send-backs and removals arrive in your language, with a link and a correction form.",
  "changelog.entries.ambassador-grant-history.title":
    "Ambassador admin gains grant history and paging",
  "changelog.entries.ambassador-grant-history.body":
    "Staff see each member's grant record, perks show the real invite allowance, and staff seats end with the role.",
  "changelog.entries.therapist-registration-self-declared.title":
    "Therapist registration numbers read as self-declared",
  "changelog.entries.therapist-registration-self-declared.body":
    "The green tick is gone, and “Also worth a look” now rotates by page so no therapist holds a permanent slot.",
  "changelog.entries.member-profiles-respect-hiding.title":
    "Members who step away or are taken down stay hidden",
  "changelog.entries.member-profiles-respect-hiding.body":
    "Old links, directory filters and voucher lists respect deactivation, takedowns, private bios and hidden areas.",
  "changelog.entries.membership-cards-respect-suspension.title":
    "Membership cards stop verifying for suspended members",
  "changelog.entries.membership-cards-respect-suspension.body":
    "Door and event check-in refuse suspended members, by card or by name, and card photos follow Show your photo.",
  "changelog.entries.community-rosters-respect-blocks.title":
    "Community member lists respect blocks",
  "changelog.entries.community-rosters-respect-blocks.body":
    "People you blocked, or who blocked you, drop off community member lists; moderators still see everyone.",
  "changelog.entries.forum-review-queue.title":
    "Forum threads held for review have a staff queue",
  "changelog.entries.forum-review-queue.body":
    "Moderators approve or decline them in Forum review, with an optional note the author gets.",
  "changelog.entries.forum-privacy-everywhere.title":
    "Anonymous, scheduled and warned threads stay that way everywhere",
  "changelog.entries.forum-privacy-everywhere.body":
    "The feed, topic pages, profiles, search and bells now hide masked authors, unpublished threads and warnings.",
  "changelog.entries.homepage-faces-respect-privacy.title":
    "The homepage shows only members who chose to be seen",
  "changelog.entries.homepage-faces-respect-privacy.body":
    "Community faces on the landing page skip private, hidden and suspended members and switched-off photos.",
  "changelog.entries.town-square-cross-posting.title":
    '"Also show in the town square" now works',
  "changelog.entries.town-square-cross-posting.body":
    "A community thread you cross-post is readable across the forum, and replies stay with the community.",
  "changelog.entries.forum-co-author-consent.title":
    "Co-authors can take their name off a thread",
  "changelog.entries.forum-co-author-consent.body":
    "Nobody can credit a member who blocked them, and a credited member removes their name from the post menu.",
  "changelog.entries.forum-drafts-and-polls-hold.title":
    "Forum drafts save reliably and polls count one vote each",
  "changelog.entries.forum-drafts-and-polls-hold.body":
    "Autosave recovers from conflicts and saves when you leave, and scheduled deadlines count from publish time.",
  "changelog.entries.erasure-keeps-forum-replies.title":
    "Leaving QueerPulse keeps other members' replies",
  "changelog.entries.erasure-keeps-forum-replies.body":
    "Threads you started stay up without your name where others replied, and unpublished ones are deleted.",
  "changelog.entries.sticker-search.title":
    "Search stickers by name or keyword",
  "changelog.entries.sticker-search.body":
    "Type in the picker to find a sticker across all packs. Names and alt text now come in Portuguese too.",
  "changelog.entries.notifications-say-what-happened.title":
    "Every notification now says what happened",
  "changelog.entries.notifications-say-what-happened.body":
    "Thirty-one generic notifications now name what they're about, and declines show the moderators' reason.",
  "changelog.entries.notification-boundaries-hold.title":
    "Notifications respect your boundaries",
  "changelog.entries.notification-boundaries-hold.body":
    "Hidden photos, blocked people and removed words stay out of your bell, mentions and data export.",
  "changelog.entries.gathering-reminders-follow-settings.title":
    "Event reminders follow your settings",
  "changelog.entries.gathering-reminders-follow-settings.body":
    "Reminders respect your switch and hidden previews, name the event and open it, in your language.",
  "changelog.entries.notification-bell-reads-unread-count.title":
    "Screen readers hear your unread count",
  "changelog.entries.notification-bell-reads-unread-count.body":
    "The bell announces how many notifications are new, and each unread row says so.",
  "changelog.entries.group-history-from-join.title":
    "New group members see messages from when they join",
  "changelog.entries.group-history-from-join.body":
    "Group invite links now expire after 7 days, and the link panel shows when yours runs out.",
  "changelog.entries.private-chat-mentions-stay-private.title":
    "Mentions and previews in private chats stay private",
  "changelog.entries.private-chat-mentions-stay-private.body":
    "Only chat members get its mentions, and previews skip messages sent after you left or by people you block.",
  "changelog.entries.sign-out-clears-message-drafts.title":
    "Signing out clears your unsent messages and drafts",
  "changelog.entries.sign-out-clears-message-drafts.body":
    "Whoever uses the device next finds no half-written message, even if you never opened Messages.",
  "changelog.entries.jump-to-any-message.title":
    "Jump to any message, however old",
  "changelog.entries.jump-to-any-message.body":
    "Search hits and links open the right chat past your first 30, and photo captions can be edited and searched.",
  "changelog.entries.gated-community-joining.title":
    "Joining closed communities works again",
  "changelog.entries.gated-community-joining.body":
    "You can read the house rules, ask to join or accept an invitation, and see or withdraw your pending request.",
  "changelog.entries.community-invites-expire.title":
    "Community invitations now expire and respect blocks",
  "changelog.entries.community-invites-expire.body":
    "Invitations last 30 days and stop working if the sender leaves the mod team or either of you blocks the other.",
  "changelog.entries.community-reads-follow-moderation.title":
    "Hidden and archived communities stay closed",
  "changelog.entries.community-reads-follow-moderation.body":
    "Hidden communities close their posts and roster to outsiders; archived ones stay readable to their members.",
  "changelog.entries.feed-tab-switch-no-stale-cards.title":
    "Feed tabs stop flashing the previous tab's cards",
  "changelog.entries.feed-tab-switch-no-stale-cards.body":
    "A tab that is still loading now shows placeholders until its own posts arrive.",
  "changelog.entries.admin-edit-ownerless-listing.title":
    "Admins can edit an ownerless listing from its page",
  "changelog.entries.admin-edit-ownerless-listing.body":
    "The moderator band on a listing nobody runs yet now carries an Edit listing button for admins.",
  "changelog.entries.profile-recognition-in-rail.title":
    "Level and badges sit under the profile photo",
  "changelog.entries.profile-recognition-in-rail.body":
    "On desktop the level, badges and perks chips join the left column, above the trust signals.",
  "changelog.entries.update-ready-card.title":
    "A calmer card when an update is ready",
  "changelog.entries.update-ready-card.body":
    "It waits in the bottom-right corner, and What changed reloads you straight onto this page.",
  "changelog.entries.one-loader-on-first-load.title":
    "One loader while QueerPulse opens",
  "changelog.entries.one-loader-on-first-load.body":
    "The gathering mark and the QueerPulse wordmark now carry you from sign-in check to page in one unbroken wait.",
  "changelog.entries.work-picker-smooth-motion.title":
    "Pick your work with smooth motion",
  "changelog.entries.work-picker-smooth-motion.body":
    "Chips pop in and out, role lists fold open and buttons glide, in onboarding, Settings and your profile.",
  "changelog.entries.guidelines-checkbox-opens-guidelines.title":
    "Tapping the guidelines checkbox opens the guidelines",
  "changelog.entries.guidelines-checkbox-opens-guidelines.body":
    "In onboarding and invite requests, the locked consent box now opens the guidelines instead of shaking.",
  "changelog.entries.editor-desk-redesign.title":
    "The editor desk gets rebuilt around four bands",
  "changelog.entries.editor-desk-redesign.body":
    "A grouped table with a sticky rail, a peek panel for quick checks, and a drag-and-drop board view.",
  "changelog.entries.editor-desk-planning-tools.title":
    "New planning tools land on the editor desk",
  "changelog.entries.editor-desk-planning-tools.body":
    "A close-week calendar, an issue forecast, time-in-stage tracking, saved views, and presence on pieces.",
  "changelog.entries.editor-desk-workflow.title":
    "Chase drafts, close dates and pitch triage",
  "changelog.entries.editor-desk-workflow.body":
    "Bulk actions chase several writers in sequence, and a published piece leaves Published only by unpublishing.",
  "changelog.entries.editor-desk-due-dates-and-shortcuts.title":
    "Set due dates straight from the desk table",
  "changelog.entries.editor-desk-due-dates-and-shortcuts.body":
    "Undated pieces get a date picker in their row, single-key shortcuts can be switched off, and linked decks publish through their piece's care check.",
  "changelog.entries.onboarding-steps-arrive-sharp.title":
    "Onboarding steps arrive sharp",
  "changelog.entries.onboarding-steps-arrive-sharp.body":
    "Each step now fades in with its text crisp from the first frame, where it used to start out blurry.",
  "changelog.entries.invite-flat-on-phones.title":
    "The invite page lies flat on phones",
  "changelog.entries.invite-flat-on-phones.body":
    'It fills the screen and scrolls like a page, and "Not 18 yet?" now opens right inside the invitation.',
  "changelog.entries.onboarding-age-asked-once.title":
    "Onboarding asks your age once",
  "changelog.entries.onboarding-age-asked-once.body":
    "You confirm you're 18 or older before signing in with Google, so the guidelines step no longer asks again.",
  "changelog.entries.directory-card-shows-tags.title":
    "Directory cards show a place's tags and price",
  "changelog.entries.directory-card-shows-tags.body":
    "Cards on the Local page list the price band and first tags, matching the preview you see while listing.",
  "changelog.entries.meet-ping-404.title": "Meet Ping, on a new 404 page",
  "changelog.entries.meet-ping-404.body":
    "Ping looks around for the missing page, follows your cursor, and offers search and popular places.",
  "changelog.entries.calm-crash-page.title":
    "Our crash screen is now a calm, full page",
  "changelog.entries.calm-crash-page.body":
    "A breathing pulse, plain reassurance that your saved things are safe, and a reload offer if a retry fails.",
  "changelog.entries.branded-page-loader.title":
    "Loading screens pulse with the QueerPulse mark",
  "changelog.entries.branded-page-loader.body":
    "The plain spinner is gone: the mark gathers its dots while coral waves ripple out from its core.",
  "changelog.entries.forum-new-post-tags-from-list.title":
    "New posts pick tags from the forum's tag list",
  "changelog.entries.forum-new-post-tags-from-list.body":
    "Search the list, tap a suggestion or browse every tag by group, so each post lands under a filterable tag.",
  "changelog.entries.directory-drops-member-age-filter.title":
    "Member age filter removed from the directory",
  "changelog.entries.directory-drops-member-age-filter.body":
    "The members sidebar no longer offers a years-on-QueerPulse range, leaving the filters people actually use.",
  "changelog.entries.volunteer-card-community-avatar.title":
    "Volunteer roles show the community's own avatar",
  "changelog.entries.volunteer-card-community-avatar.body":
    "Roles posted for a community carry its picture, and a partner's roles show the partner's own mark.",
  "changelog.entries.blip-and-tea-sticker-packs.title":
    "Two new sticker packs: Blip the mascot and Tea, shade and sparkle",
  "changelog.entries.blip-and-tea-sticker-packs.body":
    "Blip has 22 moods in any colour or flag, and queer slang gets 12 wordless stickers in any accent colour.",
  "changelog.entries.page-change-no-flash.title":
    "Changing pages no longer flashes the old page over the new one",
  "changelog.entries.page-change-no-flash.body":
    "The old page leaves at once, the nav stays put while a page loads, and the new page fades in when ready.",
  "changelog.entries.profile-staff-shield-icon.title":
    "The staff badge on profiles is now a shield beside the name",
  "changelog.entries.profile-staff-shield-icon.body":
    "Hover, tap or focus the shield to read the role; the line under the name keeps only role and pronouns.",
  "changelog.entries.feed-tab-footer-steady.title":
    "Switching feed tabs no longer makes the footer jump",
  "changelog.entries.feed-tab-footer-steady.body":
    "The feed eases straight to the new tab's real height, so the footer settles in one smooth move.",
  "changelog.entries.directory-map-single-load.title":
    "The Local directory map loads in one smooth reveal",
  "changelog.entries.directory-map-single-load.body":
    "Its loading animation runs once, from the first frame straight through to the settled map.",
  "changelog.entries.local-multi-place-types.title":
    "Pick several place types at once in the Local directory",
  "changelog.entries.local-multi-place-types.body":
    "Each type gets its own removable chip, and Clear all and the Refine drawer now animate smoothly.",
  "changelog.entries.map-photo-pins.title":
    "Lisbon map pins show each place's photo and name",
  "changelog.entries.map-photo-pins.body":
    "Category rings frame each photo, clusters show their mix, and a tapped pin opens a card about the place.",
  "changelog.entries.map-holds-zoom-leaving-place.title":
    "The map stays put when you go back to all places",
  "changelog.entries.map-holds-zoom-leaving-place.body":
    "Closing a place card keeps your zoom and neighbourhood, and the other pins reappear around it.",
  "changelog.entries.map-fullscreen-search.title":
    "Search and filter without leaving the full screen map",
  "changelog.entries.map-fullscreen-search.body":
    'On desktop, the search field, "Use my location" and Refine now sit on top of the map in full screen.',
  "changelog.entries.map-streets-read-clearly.title":
    "Streets on the map are easier to follow",
  "changelog.entries.map-streets-read-clearly.body":
    "Every street is now white between soft city blocks, and parish lines fade out as you zoom in.",
  "changelog.entries.map-parish-follows-the-pin.title":
    "Map parishes count places by where their pin sits",
  "changelog.entries.map-parish-follows-the-pin.body":
    "A listing whose neighbourhood names another area still shows under the parish its pin is in.",
  "changelog.entries.admin-member-search-whole-directory.title":
    "Member search in admin finds everyone",
  "changelog.entries.admin-member-search-whole-directory.body":
    "It searches the whole directory on the server, so people past Load more turn up too.",
  "changelog.entries.focus-and-glossary-language-fixes.title":
    "Keyboard focus stays in the page, and glossary chips follow the term language",
  "changelog.entries.focus-and-glossary-language-fixes.body":
    "Pages that show a loading skeleton keep focus inside, and admin headers no longer squash on phones.",
  "changelog.entries.admin-guide-and-glossary-preview.title":
    "Preview guides and glossary terms from the admin console",
  "changelog.entries.admin-guide-and-glossary-preview.body":
    "Editors can read an unreviewed guide exactly as readers will, and check a term in English and Portuguese.",
  "changelog.entries.queerpulse-ambassadors.title":
    "Staff can name QueerPulse Ambassadors",
  "changelog.entries.queerpulse-ambassadors.body":
    "Ambassadors get a tag by their name, 10 extra invites a month and a private circle with its own card.",
  "changelog.entries.volunteer-org-typed-or-linked.title":
    "Type the organisation or link one you run when posting a role",
  "changelog.entries.volunteer-org-typed-or-linked.body":
    "Linking offers only partners you maintain and communities you run, and the post shows the linked name.",
  "changelog.entries.volunteer-why-it-matters-upfront.title":
    "Posting a volunteer role puts why it matters up front",
  "changelog.entries.volunteer-why-it-matters-upfront.body":
    "Why this role matters and who it suits now sit right under the basics; both stay optional.",
  "changelog.entries.volunteer-cause-and-commitment-pickers.title":
    "Cleaner cause and commitment pickers when posting a role",
  "changelog.entries.volunteer-cause-and-commitment-pickers.body":
    "Causes span the full form with a live count and name your lead cause; commitment levels show what they mean.",
  "changelog.entries.volunteer-role-edits-save-only-changes.title":
    "Volunteer role editing gets Save & close",
  "changelog.entries.volunteer-role-edits-save-only-changes.body":
    "Save stays greyed out until you edit something, and a new Save & close button saves and takes you back to the role.",
  "changelog.entries.profile-photos-keep-your-framing.title":
    "Profile photos keep the framing you choose",
  "changelog.entries.profile-photos-keep-your-framing.body":
    "A reframed avatar now saves as framed everywhere, and the reframe screen previews it round and square.",
  "changelog.entries.community-guidelines-in-mod-tools.title":
    "Mod tools show each community's own shared values",
  "changelog.entries.community-guidelines-in-mod-tools.body":
    "Join requests and reports list the shared values mods judge against, with a space's inherited ones first.",
  "changelog.entries.messages-badge-matches-inbox.title":
    "The messages badge always matches your inbox",
  "changelog.entries.messages-badge-matches-inbox.body":
    "After a dropped connection, a chat you open counts as read once you reach its newest message.",
  "changelog.entries.directory-search-finds-professions.title":
    "Find members by what they do",
  "changelog.entries.directory-search-finds-professions.body":
    "Type a profession or field into the member directory search, like nurse or design, to see who does it.",
  "changelog.entries.search-roles-when-picking-work.title":
    "Search for your role when you say what you do",
  "changelog.entries.search-roles-when-picking-work.body":
    "Type a role or field when you join, on your profile or in Settings, to see every match by field.",
  "changelog.entries.screen-info-chips-retired.title":
    "Page titles lose their info buttons",
  "changelog.entries.screen-info-chips-retired.body":
    'The "How to use this" pop-ups are gone from 40 screens; Communities keeps How communities work as a link.',
  "changelog.entries.decided-invite-requests-fold-and-revoke.title":
    "Decided invite requests fold away, filter and revoke",
  "changelog.entries.decided-invite-requests-fold-and-revoke.body":
    "Settled requests open collapsed, filter by claimed link, and a live invite link can be revoked.",
  "changelog.entries.tag-fields-match-everywhere.title":
    "Tag fields look and move the same everywhere",
  "changelog.entries.tag-fields-match-everywhere.body":
    "Chips pop in and slide aside on your profile tags, pronouns, Open to, skills, forum posts and listings.",
  "changelog.entries.suggested-places-held-by-queerpulse.title":
    "Suggested places are held by QueerPulse until the business claims them",
  "changelog.entries.suggested-places-held-by-queerpulse.body":
    "Your name stays off a place you suggest, and admins can edit it, publish it and hand it to its owner.",
  "changelog.entries.list-business-more-neighbourhoods.title":
    "More neighbourhoods when listing a business",
  "changelog.entries.list-business-more-neighbourhoods.body":
    "The list grows from 15 areas to 50, adding Belém, Chiado, Parque das Nações, Almada, Cascais and Sintra.",
  "changelog.entries.profile-actions-toolbar.title":
    "Profile actions moved into a quiet toolbar",
  "changelog.entries.profile-actions-toolbar.body":
    "Edit, preview and the settings menu sit top right on desktop, and in one row under your name on phones.",
  "changelog.entries.go-together.title":
    "Go together: get matched into a small group when you're going solo",
  "changelog.entries.go-together.body":
    "Answer a short questionnaire, opt in on an event, and meet up with 4 or 5 compatible people.",
  "changelog.entries.friendly-businesses-keep-their-listing.title":
    "LGBTQ+ friendly businesses keep their listing",
  "changelog.entries.friendly-businesses-keep-their-listing.body":
    "Members can message them, and nobody else can claim a listing its owner already runs.",
  "changelog.entries.standalone-personas-need-own-address.title":
    "Standalone personas need an address of their own",
  "changelog.entries.standalone-personas-need-own-address.body":
    "You pick a /p/ name before saving, opening it live or publishing, and the persona type alone won't do.",
  "changelog.entries.map-pin-follows-card-hover.title":
    "Map pins light up as you browse the list",
  "changelog.entries.map-pin-follows-card-hover.body":
    "Hover or tab onto a place card and its pin grows with a coral halo, or its cluster does.",
  "changelog.entries.practice-pages-one-place-per-fact.title":
    "Practice pages ask for each detail once",
  "changelog.entries.practice-pages-one-place-per-fact.body":
    "Fees, availability and training each have one home; older answers stay until you move or clear them.",
  "changelog.entries.slimmer-phone-save-bar.title":
    "A slimmer save bar on phones",
  "changelog.entries.slimmer-phone-save-bar.body":
    "Unsaved changes fit on one row with Discard and Save, and Preview moved to the top bar.",
  "changelog.entries.persona-page-in-one-place.title":
    "Edit your whole persona page in one place",
  "changelog.entries.persona-page-in-one-place.body":
    "Every section and photo now sits in Page blocks chapters that follow your page, for every kind of persona.",
  "changelog.entries.every-job-in-the-work-picker.title":
    "Every job in the work picker",
  "changelog.entries.every-job-in-the-work-picker.body":
    "180 more roles across eleven new fields, a Right now option for students and retirees, and a sex work field only your connections see.",
  "changelog.entries.business-work-fields.title":
    "Marketing, operations and HR roles in the member directory",
  "changelog.entries.business-work-fields.body":
    "Five new fields, from people and HR to finance and sales, so office roles have a place to live.",
  "changelog.entries.feed-masonry-layout.title": "Feed cards pack without gaps",
  "changelog.entries.feed-masonry-layout.body":
    "Each card sits right under the one above it, so a tall member card no longer leaves a hole beside it.",
  "changelog.entries.submissions-join-writer-workspace.title":
    "Story submissions move into the writer workspace",
  "changelog.entries.submissions-join-writer-workspace.body":
    "Writers now track their story submissions in a tab at /magazine/writer, and the old tracker link redirects there.",
  "changelog.entries.date-picker-calendar-fits-again.title":
    "Date picker calendars open at their proper size",
  "changelog.entries.date-picker-calendar-fits-again.body":
    "The month grid opens as a compact panel under its field instead of stretching across the screen.",
  "changelog.entries.personas-live-at-one-address.title":
    "Every persona lives at one /p/ address",
  "changelog.entries.personas-live-at-one-address.body":
    "Linked personas get a handle like alex-therapist, and old profile links forward to it.",
  "changelog.entries.quest-personas.title":
    "Personas for game masters, streamers and cosplayers",
  "changelog.entries.quest-personas.body":
    'Twenty new crafts and a Quest page skin, and searching "DM" now finds queer game masters.',
  "changelog.entries.staff-notification-rows-read-cleanly.title":
    "Notifications from staff read cleanly",
  "changelog.entries.staff-notification-rows-read-cleanly.body":
    "The staff badge now sits above the sentence, and co-manager invites name the person as a profile link.",
  "changelog.entries.onboarding-flat-on-phones.title":
    "Onboarding scrolls like a normal page on phones",
  "changelog.entries.onboarding-flat-on-phones.body":
    "Steps sit flat on the page with no floating card, so a swipe always scrolls and every button stays in reach.",
  "changelog.entries.onboarding-fields-clear-the-keyboard.title":
    "Onboarding fields stay in view on iPhone",
  "changelog.entries.onboarding-fields-clear-the-keyboard.body":
    "While the keyboard is up, the Continue bar rests at the end of the step and stops covering your field.",
  "changelog.entries.changelog-releases-open-smoothly.title":
    "Changelog days open smoothly",
  "changelog.entries.changelog-releases-open-smoothly.body":
    "Opening a day on the Changelog now slides its full list into place instead of jumping.",
  "changelog.entries.people-you-might-know-one-row.title":
    "People you might know fits on one row",
  "changelog.entries.people-you-might-know-one-row.body":
    "Four suggestions side by side above the feed, swiping sideways on narrow screens, so the feed stays in view.",
  "changelog.entries.housing-map-like-directory.title":
    "The housing map now works like the directory map",
  "changelog.entries.housing-map-like-directory.body":
    "One pin per neighbourhood, a floating list of homes, full screen, and a map view that stays in the link.",
  "changelog.entries.email-template-editor-save-and-back.title":
    "Email template Save waits for a change, with a way back",
  "changelog.entries.email-template-editor-save-and-back.body":
    "The template editor gains a Back button beside Save and a link above to return to all templates.",
  "changelog.entries.listing-editor-save-needs-changes.title":
    "Listing Save stays off until you change something",
  "changelog.entries.listing-editor-save-needs-changes.body":
    "In the listing editor and its full preview, Save switches on once an edit is actually waiting.",
  "changelog.entries.email-template-mail-client-preview.title":
    "Email templates preview inside a mock mail app",
  "changelog.entries.email-template-mail-client-preview.body":
    "The editor goes full width and the email sits in a desktop inbox or a phone that stays in view.",
  "changelog.entries.listing-preview-full-width.title":
    "Listing preview opens full width, with a save button",
  "changelog.entries.listing-preview-full-width.body":
    "The editor preview shows your page in its real desktop layout, and you can save straight from it.",
  "changelog.entries.location-maps-scroll-zoom.title":
    "Place and housing maps zoom with the scroll wheel",
  "changelog.entries.location-maps-scroll-zoom.body":
    "With the pointer over the map, a wheel or trackpad scroll zooms in and out.",
  "changelog.entries.listing-description-rich-text.title":
    "Listings get one formatted description field",
  "changelog.entries.listing-description-rich-text.body":
    "It replaces the short lines, and bold, lists, quotes and links show as written on the public page.",
  "changelog.entries.mailbox-settings-open-in-switcher.title":
    "Mailbox settings open inside the switcher",
  "changelog.entries.mailbox-settings-open-in-switcher.body":
    "The gear swaps the mailbox list for its settings in the same sheet, with a back arrow to the list.",
  "changelog.entries.unpublished-personas-no-mailbox.title":
    "Personas you never published leave your mailboxes",
  "changelog.entries.unpublished-personas-no-mailbox.body":
    "A draft persona only gets an inbox once published; one unpublished later keeps its conversations.",
  "changelog.entries.directory-map-reaches-hours.title":
    "Bigger map on directory listings",
  "changelog.entries.directory-map-reaches-hours.body":
    'On wide screens the "Where it is" map grows until the card lines up with the bottom of the hours.',
  "changelog.entries.community-suggestions-show-mark.title":
    "Community suggestions show each community's icon and blurb",
  "changelog.entries.community-suggestions-show-mark.body":
    'The "Communities you might like" card now shows each one\'s mark and a two-line description.',
  "changelog.entries.therapist-insurer-picker.title":
    "Therapists pick their insurers from a list",
  "changelog.entries.therapist-insurer-picker.body":
    "Type a few letters to find ADSE, Médis, Multicare and 16 more, or write in any insurer the list lacks.",
  "changelog.entries.inbox-row-menu-under-date.title":
    "Chat list menu sits under the time",
  "changelog.entries.inbox-row-menu-under-date.body":
    "The menu button appears under each chat's time, so the date and icons stay put as you hover a row.",
  "changelog.entries.page-editor-rows-glide.title":
    "Reorder links, topics and every list smoothly",
  "changelog.entries.page-editor-rows-glide.body":
    "Social links, Part of, item links and topics reorder by drag or Alt+arrow, and rows glide into place.",
  "changelog.entries.therapist-expectations-as-rows.title":
    "Page editor lists are now reorderable rows",
  "changelog.entries.therapist-expectations-as-rows.body":
    "Pills and older lists became rows. Enter adds a line, pasting several lines splits them, drag to reorder.",
  "changelog.entries.therapist-approach-rich-text.title":
    "Therapists write their approach in one formatted field",
  "changelog.entries.therapist-approach-rich-text.body":
    "Bold, italics, lists and links now work, and a blank line starts a new paragraph on the page.",
  "changelog.entries.persona-preview-device-morph.title":
    "The persona preview morphs between phone and computer",
  "changelog.entries.persona-preview-device-morph.body":
    "The preview card stays on screen and stretches or shrinks with the dock while the page fades between layouts.",
  "changelog.entries.therapist-cost-rolling-total.title":
    "The therapist cost total rolls to its new price",
  "changelog.entries.therapist-cost-rolling-total.body":
    "Its digits roll up when the monthly price rises and down when it falls, and stay still with reduced motion.",
  "changelog.entries.email-template-editor-compact.title":
    "The email template editor is more compact",
  "changelog.entries.email-template-editor-compact.body":
    "Settings share one row, language and actions share one toolbar, and the live preview starts near the top.",
  "changelog.entries.welcome-email-preview.title":
    "Preview the welcome email before you copy it",
  "changelog.entries.welcome-email-preview.body":
    "Approved join requests open the filled email with the applicant's name, invite link and expiry date.",
  "changelog.entries.numbers-roll-everywhere.title":
    "Numbers roll to their new value across the app",
  "changelog.entries.numbers-roll-everywhere.body":
    "Calculators, votes, reactions, unread badges, filter counts and result totals roll up or down as they change.",
  "changelog.entries.therapist-topics-one-blank-line.title":
    "Therapist topics keep one empty line at a time",
  "changelog.entries.therapist-topics-one-blank-line.body":
    '"Add a line" and Enter now take you to the empty line a topic already has.',
  "changelog.entries.persona-picker-chips-animate.title":
    "Persona pickers animate as you choose",
  "changelog.entries.persona-picker-chips-animate.body":
    "Picked options slide into the chip row above, and the checklist opens and closes smoothly.",
  "changelog.entries.members-results-shuffle.title":
    "Member results shuffle into place when you filter",
  "changelog.entries.members-results-shuffle.body":
    "Cards that still match glide to their new spot, new ones grow in, and the grid never blanks out.",
  "changelog.entries.listing-restore-review.title":
    "Review unsaved listing changes before you bring them back",
  "changelog.entries.listing-restore-review.body":
    "A diff groups every change by area, and you tick which areas come back.",
  "changelog.entries.listing-hours-roomier.title":
    "Roomier opening hours in the listing editor",
  "changelog.entries.listing-hours-roomier.body":
    "Each day gets a switch and its own row, and a + adds a lunch break without crowding the week.",
  "changelog.entries.listing-form-no-contact-email.title":
    "Listing a business no longer asks for your email",
  "changelog.entries.listing-form-no-contact-email.body":
    "The team reaches you through QueerPulse notifications and messages, so we stopped storing a separate address.",
  "changelog.entries.listing-danger-zone-on-demand.title":
    "Listing delete stays tucked away until you ask for it",
  "changelog.entries.listing-danger-zone-on-demand.body":
    "The Danger zone opens from its sidebar link and folds away again when you jump to another section.",
  "changelog.entries.shared-places-show-place-card.title":
    "Places shared in chat show their place card",
  "changelog.entries.shared-places-show-place-card.body":
    "A directory link in a message shows the photo, rating and area, in the bubble and the share preview.",
  "changelog.entries.homepage-community-card-opens-community.title":
    "Community buttons take members straight in",
  "changelog.entries.homepage-community-card-opens-community.body":
    "Signed in, the featured card and the communities explainer both link you to the communities.",
  "changelog.entries.account-menu-clear-labels.title": "Clearer account menu",
  "changelog.entries.account-menu-clear-labels.body":
    "Your personas and Invite someone now say what they are, and no menu label gets cut off.",
  "changelog.entries.chat-list-row-seams.title":
    "Chat list rows sit flush again",
  "changelog.entries.chat-list-row-seams.body":
    "The coloured lines peeking out between conversations, from the hidden swipe actions, are gone.",
  "changelog.entries.therapist-preview-animates-edits.title":
    "Your therapist page preview animates as you edit",
  "changelog.entries.therapist-preview-animates-edits.body":
    "Chips pop in, lines grow into place, and new blocks slide open, matching the editor beside it.",
  "changelog.entries.listing-editor-live-preview.title":
    "See your listing take shape as you edit it",
  "changelog.entries.listing-editor-live-preview.body":
    "Your directory card sits beside the form, and each field outlines where it shows or says who sees it.",
  "changelog.entries.listing-change-history.title":
    "A change history for every listing",
  "changelog.entries.listing-change-history.body":
    "Owners and co-managers see who edited what and when, and which fixes moderation applied.",
  "changelog.entries.persona-editor-wider.title":
    "The persona editor uses the whole screen",
  "changelog.entries.persona-editor-wider.body":
    "On wide screens the editor now stretches to 1680px, giving the form and the live preview more room.",
  "changelog.entries.inbox-row-menu-never-clipped.title":
    "Chat menus on the last rows open in full",
  "changelog.entries.inbox-row-menu-never-clipped.body":
    "Near the bottom of your inbox, the chat options menu now opens upward with every option in view.",
  "changelog.entries.forum-composer-smooth-motion.title":
    "The new-post page moves smoothly",
  "changelog.entries.forum-composer-smooth-motion.body":
    "Panels, chips, tags, menus and dialogs in the forum composer now open, close and swap with gentle motion.",
  "changelog.entries.listing-tags-pick-existing.title":
    "Listing tags come from one shared list",
  "changelog.entries.listing-tags-pick-existing.body":
    "Choose up to six from grouped tags like Live music or Sliding scale, so every listing speaks the same words.",
  "changelog.entries.forum-four-new-categories.title":
    "Four new forum categories",
  "changelog.entries.forum-four-new-categories.body":
    "Meetups & Introductions, Legal & Migration, Love & Relationships and Platform & Feedback join the forum.",
  "changelog.entries.persona-editor-back-button.title":
    "Head back to your personas from a round button",
  "changelog.entries.persona-editor-back-button.body":
    "On wide screens it sits in the margin, so the persona's name lines up with the sidebar below.",
  "changelog.entries.inbox-header-fits-small-phones.title":
    "The Messages header fits on small phones",
  "changelog.entries.inbox-header-fits-small-phones.body":
    "On narrow screens the logo mark steps aside so the wordmark and mailbox switcher stay whole.",
  "changelog.entries.chat-app-links-stay-in-app.title":
    "QueerPulse links open inside the app",
  "changelog.entries.chat-app-links-stay-in-app.body":
    "Tapping one in a chat, forum post, article or guide keeps you in the installed app.",
  "changelog.entries.persona-linking-creator-only.title":
    "Only a persona's creator can link it to their profile",
  "changelog.entries.persona-linking-creator-only.body":
    "Co-owners can still edit everything else, since linking puts the creator's name on the persona.",
  "changelog.entries.persona-creator-handoff.title":
    "Co-owners take over a persona when its creator leaves",
  "changelog.entries.persona-creator-handoff.body":
    "The longest-standing co-owner becomes the creator, and old links to the persona forward to its new address.",
  "changelog.entries.gathering-page-header-toolbar.title":
    "Tidier actions on an event page",
  "changelog.entries.gathering-page-header-toolbar.body":
    "Save, calendar and share are icons beside the title, and hosts find edit, cancel and delete in one menu.",
  "changelog.entries.document-upload-thumbnails.title":
    "Your uploaded PDFs show a proper tile",
  "changelog.entries.document-upload-thumbnails.body":
    "In My uploads, menus and chat documents now show a file tile labelled with their type.",
  "changelog.entries.listing-menus.title":
    "Menus for bars, cafés and restaurants",
  "changelog.entries.listing-menus.body":
    "Food and nightlife listings can now show a sectioned menu with dietary labels, plus a PDF or a link to the full thing.",
  // Shared saved lists become members-only, 23 Sep 2026.
  "changelog.entries.owner-name-from-account.title":
    "Your name on a listing comes from your account",
  "changelog.entries.owner-name-from-account.body":
    "It follows your account name, and “Use a different name” lets you show another one.",
  "changelog.entries.search-shows-loading-state.title":
    "Search shows when it is still looking",
  "changelog.entries.search-shows-loading-state.body":
    "Placeholder rows appear while a search runs, and “No matches” shows only after the answer comes back.",
  "changelog.entries.listing-role-dropdown.title":
    "Pick your role on a listing from a list",
  "changelog.entries.listing-role-dropdown.body":
    "Owner, co-founder, manager, head chef and more; a role saved earlier as free text stays selectable.",
  "changelog.entries.shared-lists-members-only.title":
    "Shared lists open for members only",
  "changelog.entries.shared-lists-members-only.body":
    "A share link now asks the reader to sign in, and every item on the list links through to its page.",
  // Space requests, 23 Sep 2026.
  "changelog.entries.portuguese-loads-on-first-visit.title":
    "Portuguese pages show their text on the first visit",
  "changelog.entries.portuguese-loads-on-first-visit.body":
    "Opening a page in Portuguese no longer leaves headings and labels blank until you switch language.",
  // Email template library, 24 Sep 2026.
  "changelog.entries.email-template-library.title":
    "Email templates in the admin dashboard",
  "changelog.entries.email-template-library.body":
    "Write welcome emails once, in English and Portuguese, and copy them filled in from an approved invite.",
  "changelog.entries.persona-part-of-real-links.title":
    'Persona "Part of" links only name places you belong',
  "changelog.entries.persona-part-of-real-links.body":
    "Pick from communities you're in and events you're going to, and a link drops off once you leave.",
  "changelog.entries.persona-dashboard-list-view.title":
    "See your personas as cards or a list",
  "changelog.entries.persona-dashboard-list-view.body":
    "A switch on your personas page shows compact rows you can still drag to reorder; your choice is remembered.",
  "changelog.entries.persona-preview-owner-name.title":
    "Persona previews use your name when the page is named after its kind",
  "changelog.entries.persona-preview-owner-name.body":
    "A linked page still named after its kind now shows your first name in the editor preview, as it does live.",
  "changelog.entries.persona-address-preview.title":
    "Persona address field shows the full link",
  "changelog.entries.persona-address-preview.body":
    "The site and your profile path sit before the slug, and what you type is tidied into the URL it becomes.",
  "changelog.entries.therapist-page-edit-links.title":
    "Therapists can edit any part of their page from the page itself",
  "changelog.entries.therapist-page-edit-links.body":
    "A pencil beside each section opens the editor right at the field that changes it.",
  "changelog.entries.listing-page-essentials-first.title":
    "Listing pages put the essentials first",
  "changelog.entries.listing-page-essentials-first.body":
    "The description sits under the name, the map moves to the side column, and the forms open on a tap.",
  "changelog.entries.editor-savebar-above-tab-bar.title":
    "The editor's save bar stays visible on phones",
  "changelog.entries.editor-savebar-above-tab-bar.body":
    "It now sits above the bottom tab bar, so Save all changes is always in reach.",
  "changelog.entries.therapist-editor-refined-fields.title":
    "Calmer, clearer fields in the therapist page editor",
  "changelog.entries.therapist-editor-refined-fields.body":
    "Examples read as examples, your quote shows its coral emphasis as you type, and short lists take one tap.",
  "changelog.entries.listing-page-alignment.title":
    "Listing pages line up edge to edge",
  "changelog.entries.listing-page-alignment.body":
    "The breadcrumb, header, hours, map and nearby places now share one left and right edge on every listing.",
  "changelog.entries.directory-map-full-width.title":
    "Directions and a wider map on listings",
  "changelog.entries.directory-map-full-width.body":
    "Take me there and Copy address sit under the full address, and the map spans the whole card.",
  "changelog.entries.save-and-leave-editor.title":
    "Save your edits on the way out",
  "changelog.entries.save-and-leave-editor.body":
    "Personas, settings, your profile, magazine pieces and listings offer Save and leave before you go.",
  "changelog.entries.trade-and-service-professions.title":
    "Pick trades and service jobs as your work",
  "changelog.entries.trade-and-service-professions.body":
    "Six new fields, from Hair & Beauty to Transport, list jobs like Barber, Electrician and Home Care Worker.",
  "changelog.entries.therapist-topics-inline-editor.title":
    "Easier to say what you help with as a therapist",
  "changelog.entries.therapist-topics-inline-editor.body":
    "Topics and their lines are written inline in How you work, laid out the way your page shows them.",
  "changelog.entries.page-change-scroll-flash.title":
    "Changing pages no longer flashes the top of the one you left",
  "changelog.entries.page-change-scroll-flash.body":
    "The page you leave now fades out right where you were reading while the next one loads.",
  "changelog.entries.listing-delete-danger-zone.title":
    "Delete directory listings safely, with a step-by-step check",
  "changelog.entries.listing-delete-danger-zone.body":
    "Owners and moderators see what goes, tick three boxes and type the name before a listing is gone.",
  "changelog.entries.email-template-masthead-design.title":
    "Email templates get a branded plum masthead",
  "changelog.entries.email-template-masthead-design.body":
    "Coral-italic headline words, a bigger button and a plum footer, set to read well on phones too.",
  "changelog.entries.persona-editor-rail-collapse.title":
    "Fold the persona editor's sidebar to icons",
  "changelog.entries.persona-editor-rail-collapse.body":
    "A toggle glides the section list down to an icon strip with labels on hover, and the editor keeps your choice.",
  "changelog.entries.email-template-list-preview.title":
    "Preview email templates from the library list",
  "changelog.entries.email-template-list-preview.body":
    "A window shows the filled-in subject and email with sample values, in English or Portuguese.",
  "changelog.entries.editor-leave-dialog.title":
    "Persona editor sections switch without a warning",
  "changelog.entries.editor-leave-dialog.body":
    "Unsaved changes stay with you across sections, and leaving the editor now asks in our own dialog.",
  "changelog.entries.persona-preview-desktop.title":
    "See your persona on desktop while you edit",
  "changelog.entries.persona-preview-desktop.body":
    "The live preview opens at the width of the device you are on and switches between phone and laptop.",
  "changelog.entries.studio-teaser-page.title":
    "Studio gets a teaser while it's being built",
  "changelog.entries.studio-teaser-page.body":
    "A first listen to artist pages, local live sets and why backing queer musicians near you matters.",
  "changelog.entries.persona-order-glide.title":
    "Reordering your personas glides",
  "changelog.entries.persona-order-glide.body":
    "Drag a persona or press an arrow and every card slides smoothly into its new place.",
  "changelog.entries.cinema-teaser-page.title":
    "Cinema gets a teaser while it's being built",
  "changelog.entries.cinema-teaser-page.body":
    "A first look at the seasons, the local films and why backing queer filmmakers near you matters.",
  "changelog.entries.therapist-fee-quick-picks.title":
    "Therapist fees use quick picks",
  "changelog.entries.therapist-fee-quick-picks.body":
    "How often, payment, receipts and cancellation notice are now chips, shown in each reader's language.",
  "changelog.entries.therapist-page-training-photos.title":
    "Therapist pages show training and practice photos",
  "changelog.entries.therapist-page-training-photos.body":
    "Credentials list the issuer and year, and practice photos open full screen from a tidy grid.",
  "changelog.entries.therapist-page-editor-chapters.title":
    "A clearer editor for therapist pages",
  "changelog.entries.therapist-page-editor-chapters.body":
    "Six chapters in page order, with chips, euro fields, compact rows and a live preview as you type.",
  "changelog.entries.therapist-lived-languages-select.title":
    "Therapists pick languages, methods and who they work with from lists",
  "changelog.entries.therapist-lived-languages-select.body":
    "Tick several in one dropdown, add your own words, and the page shows them in the reader's language.",
  "changelog.entries.therapist-persona-profile.title":
    "Therapist personas get their own profile page",
  "changelog.entries.therapist-persona-profile.body":
    "Fees, sliding scale, a cost calculator, availability, first session, vouches and FAQ, all on one page.",
  "changelog.entries.compact-mailbox-switcher.title":
    "Tidier messages header on phones",
  "changelog.entries.compact-mailbox-switcher.body":
    "The mailbox switcher shows initials on mobile, so the QueerPulse wordmark stays on one line.",
  "changelog.entries.smooth-directory-map-expand.title":
    "Directory map grows into full screen",
  "changelog.entries.smooth-directory-map-expand.body":
    "The map expands out of its place on the page to fill the window, and shrinks back when you close it.",
  "changelog.entries.quieter-community-hero-actions.title":
    "Quieter actions on community pages",
  "changelog.entries.quieter-community-hero-actions.body":
    "Save, Share, notifications and Report sit together as icons; Send in a message moved into the Share menu.",
  "changelog.entries.space-requests.title": "Ask for spaces from mod tools",
  "changelog.entries.space-requests.body":
    "Owners can ask the QueerPulse team to switch spaces on, and approval opens them straight away.",
  // Create a space redesigned, 23 Sep 2026.
  "changelog.entries.create-a-space-redesigned.title":
    "A clearer way to create a space",
  "changelog.entries.create-a-space-redesigned.body":
    "Moderators open it from a button, pick who can join from described cards, and the address fills itself.",
  // Reading groups get their own names, 23 Sep 2026.
  "changelog.entries.reading-groups-get-their-own-names.title":
    "Reading groups get their own names",
  "changelog.entries.reading-groups-get-their-own-names.body":
    "Name your group when you propose it, and its owners can change the book it is reading now.",
  // Housing co-ops become members-only, 23 Sep 2026.
  "changelog.entries.housing-coops-members-only.title":
    "Housing co-ops are now for members",
  "changelog.entries.housing-coops-members-only.body":
    "The co-op directory and the ask-to-join form now sit behind the same sign-in as the rest of housing.",
  // Progress Pride and Intersex sticker art, 23 Sep 2026.
  "changelog.entries.progress-and-intersex-stickers.title":
    "Progress Pride and Intersex stickers",
  "changelog.entries.progress-and-intersex-stickers.body":
    "Uno reverse stickers now include the Progress Pride chevron and the Intersex ring.",
  // Sticker pack builder redesign, 23 Sep 2026.
  "changelog.entries.sticker-pack-builder-redesign.title":
    "The sticker pack builder is clearer and safer",
  "changelog.entries.sticker-pack-builder-redesign.body":
    "Admins pick flags as tiles, preview them in a chat, review before adding, and replace or reorder stickers.",
  // Section 4 (Communities), 6 Sep 2026.
  "changelog.entries.listings-reachable-through-co-managers.title":
    "Co-managers keep a listing reachable without its owner",
  "changelog.entries.listings-reachable-through-co-managers.body":
    "When a listing owner is suspended or their account is gone, active co-managers still receive new enquiries.",
  "changelog.entries.business-chat-clear-is-personal.title":
    "Clearing a business chat only affects you",
  "changelog.entries.business-chat-clear-is-personal.body":
    "Colleagues keep the full history, and your own quotes, pins and downloads keep working.",
  "changelog.entries.listing-answers-earn-no-points.title":
    "Answering listing questions no longer earns points",
  "changelog.entries.listing-answers-earn-no-points.body":
    "Only a listing's own team or moderators can answer, and points you already earned stay yours.",
  "changelog.entries.share-to-chat-shows-a-preview.title":
    "Sharing into a message shows a live preview",
  "changelog.entries.share-to-chat-shows-a-preview.body":
    "The wider share window puts your picks beside the bubble they'll get, link card and note included.",
  "changelog.entries.moderator-band-reaches-the-top.title":
    "The moderator band runs to the top of the page",
  "changelog.entries.moderator-band-reaches-the-top.body":
    "On a listing, the plum moderator band now fills the strip behind the nav as well.",
  "changelog.entries.suggested-communities-no-duplicates.title":
    "Suggested communities no longer repeat in the list",
  "changelog.entries.suggested-communities-no-duplicates.body":
    "Each community shows once on Discover, and the rest of the list now has its own heading.",
  "changelog.entries.directory-map-full-screen.title":
    "The directory map goes full screen",
  "changelog.entries.directory-map-full-screen.body":
    "The list of places now floats over the map, and full screen brings both along.",
  "changelog.entries.pages-stay-in-one-language.title":
    "Pages stay in one language",
  "changelog.entries.pages-stay-in-one-language.body":
    "The homepage no longer shows English text under a Portuguese header while it loads.",
  "changelog.entries.invite-requests-ask-where-you-heard-about-us.title":
    "Invite requests ask where you heard about us",
  "changelog.entries.invite-requests-ask-where-you-heard-about-us.body":
    "A required question on the request form, and reviewers see your answer beside your request.",
  "changelog.entries.photos-match-your-screen-instead-of-a-guess.title":
    "Photos match your screen instead of a guess",
  "changelog.entries.photos-match-your-screen-instead-of-a-guess.body":
    "Images now request the resolution your screen can show, so they load lighter and look sharper. Picking and cropping a photo was rebuilt too.",
  "changelog.entries.you-can-step-back-from-a-connection-without-blocking.title":
    "You can step back from a connection without blocking",
  "changelog.entries.you-can-step-back-from-a-connection-without-blocking.body":
    "Remove connection in the menu asks you to confirm, tells the other person nothing and keeps your messages.",
  // ── Section 10 (Resources, about and civic), 6 Sep 2026 ─────────────────
  "changelog.entries.help-centre-search.title": "Search the help centre",
  "changelog.entries.help-centre-search.body":
    "One search box looks through every answer under every tab, and matches Portuguese with or without accents.",
  "changelog.entries.how-communities-work-fits-on-one-screen.title":
    "How communities work now fits on one screen",
  "changelog.entries.how-communities-work-fits-on-one-screen.body":
    "The three steps to joining sit side by side on one wider screen, with the invite button at the end.",
  "changelog.entries.pick-your-neighbourhood-from-a-list.title":
    "Pick your neighbourhood from a list",
  "changelog.entries.pick-your-neighbourhood-from-a-list.body":
    "Your neighbourhood is a select of 24 Lisbon freguesias plus bairros, and the directory filter uses it too.",
  "changelog.entries.one-place-to-switch-between-light-and-dark.title":
    "One place to switch between light and dark",
  "changelog.entries.one-place-to-switch-between-light-and-dark.body":
    "The footer's second theme switch is gone; light and dark stay in the account menu and the top bar.",
  "changelog.entries.a-library-of-shared-values-to-choose-from.title":
    "A library of shared values to choose from",
  "changelog.entries.a-library-of-shared-values-to-choose-from.body":
    "Browse eighty shared values under ten themes and tick the ones that fit, when founding or editing a community.",
  "changelog.entries.find-any-admin-page-by-name.title":
    "Find any admin page by name",
  "changelog.entries.find-any-admin-page-by-name.body":
    "A search field at the top of the admin menu narrows it to matching pages, and Enter opens the first result.",
  "changelog.entries.delete-a-piece-from-the-desk.title":
    "Delete a piece from the magazine desk",
  "changelog.entries.delete-a-piece-from-the-desk.body":
    "Each row's menu has Delete, with a confirmation listing what goes; a pitch behind it returns to the inbox.",
  "changelog.entries.the-homepage-card-walks-itself.title":
    "The homepage card walks through what we built",
  "changelog.entries.the-homepage-card-walks-itself.body":
    "The card moves on by itself every twenty seconds and stops for good the moment you pick a row.",
  "changelog.entries.tap-what-is-missing-to-go-straight-to-it.title":
    "Tap what is missing to go straight to it",
  "changelog.entries.tap-what-is-missing-to-go-straight-to-it.body":
    "Each checklist line is a button that scrolls to the field, puts your cursor in it and rings it briefly.",
  "changelog.entries.the-gathering-wizard-says-what-it-needs.title":
    "The event wizard says what it needs",
  "changelog.entries.the-gathering-wizard-says-what-it-needs.body":
    "Each step says whether it is required or optional, and a checklist above Continue lists what is missing.",
  "changelog.entries.bio-mentions-read-as-names.title":
    "Bio mentions read as names",
  "changelog.entries.bio-mentions-read-as-names.body":
    "Someone you tag in your bio now shows up by name, wherever they sit in the directory.",
  "changelog.entries.vouching-happens-on-each-profile.title":
    "Vouching happens on a member's profile",
  "changelog.entries.vouching-happens-on-each-profile.body":
    "The separate vouch page and its account menu link are gone. Open someone's profile to vouch for them.",
  "changelog.entries.turn-a-blocked-location-back-on.title":
    "Turn a blocked location back on from the directory",
  "changelog.entries.turn-a-blocked-location-back-on.body":
    "Steps for your own browser and device, and in Chrome a button that asks for location again.",
  "changelog.entries.a-clearer-inbox-filter-row.title":
    "A clearer inbox filter row",
  "changelog.entries.a-clearer-inbox-filter-row.body":
    "Archived and Requests sit at the right edge, Requests has its own icon, and an empty count shows nothing.",
  "changelog.entries.you-can-tell-which-links-leave-queerpulse.title":
    "You can tell which links leave QueerPulse",
  "changelog.entries.you-can-tell-which-links-leave-queerpulse.body":
    "Links in a message now read as links, and the ones that take you off QueerPulse carry a small arrow so you know before you tap.",
  "changelog.entries.links-you-share-preview-in-the-bubble.title":
    "Links you share preview inside the bubble",
  "changelog.entries.links-you-share-preview-in-the-bubble.body":
    "A long tracking address shortens to its site and page, and a message that is only a link becomes the card.",
  "changelog.entries.the-messages-panel-is-just-messages.title":
    "The messages panel is just messages",
  "changelog.entries.the-messages-panel-is-just-messages.body":
    "The notifications bell has left the inbox column; the bell you already know sits on the rest of the platform, one click through the way back.",
  "changelog.entries.sent-messages-settle-instantly.title":
    "Sent messages settle straight away",
  "changelog.entries.sent-messages-settle-instantly.body":
    "The send time shows immediately, the delivery tick keeps its size, and no false seen line flashes.",
  "changelog.entries.other-chats-now-show-their-unread-dot.title":
    "Other chats now show their unread dot",
  "changelog.entries.other-chats-now-show-their-unread-dot.body":
    "A new message in a chat you don't have open lights up its unread dot right away, instead of waiting for a reload.",
  "changelog.entries.inbox-search-stops-flashing-empty.title":
    "Message search stops flashing empty",
  "changelog.entries.inbox-search-stops-flashing-empty.body":
    "The empty state only shows once a real search settles; short queries just ask you to keep typing.",
  "changelog.entries.send-button-waits-for-your-words.title":
    "The send button waits for your words",
  "changelog.entries.send-button-waits-for-your-words.body":
    "Send now sits inside the message box and appears only once you have written something.",
  "changelog.entries.message-box-sits-on-the-keyboard.title":
    "The message box sits on the keyboard",
  "changelog.entries.message-box-sits-on-the-keyboard.body":
    "Tapping to type on an iPhone no longer leaves a tall empty band between the chat and the keyboard.",
  "changelog.entries.photos-you-attach-actually-send.title":
    "Photos you attach now send",
  "changelog.entries.photos-you-attach-actually-send.body":
    "Picking a photo or a file from the attach menu no longer drops it when the menu closes.",
  "changelog.entries.older-messages-keep-their-time.title":
    "Older messages keep their time",
  "changelog.entries.older-messages-keep-their-time.body":
    "Every bubble now shows the hour it was sent, however old, with the date on the separator above it.",
  "changelog.entries.forum-tags-come-from-a-list.title":
    "Pick forum tags from a list",
  "changelog.entries.forum-tags-come-from-a-list.body":
    "Search the vocabulary, quick-add a popular one, or browse every tag by category.",
  "changelog.entries.a-tighter-community-history-log.title":
    "A tighter community history log",
  "changelog.entries.a-tighter-community-history-log.body":
    "Each entry puts the action and who took it on one line, so a third more of the trail fits on screen.",
  "changelog.entries.tidier-chat-message-bar.title": "A tidier message bar",
  "changelog.entries.tidier-chat-message-bar.body":
    "Attach and shortcut buttons moved inside the message box, and one paperclip now opens photos, files and GIFs.",
  "changelog.entries.chat-photo-viewer.title":
    "Open photos full screen in chat",
  "changelog.entries.chat-photo-viewer.body":
    "Pinch or double-tap to zoom, swipe through the rest, and save, reply, forward or star what you're viewing.",
  "changelog.entries.media-caption-screen.title":
    "Caption photos and GIFs before sending",
  "changelog.entries.media-caption-screen.body":
    "Picking a photo or GIF opens a full-screen preview with a caption field, and both go out as one message.",
  "changelog.entries.choose-what-your-chats-reveal.title":
    "Choose what your chats reveal about you",
  "changelog.entries.choose-what-your-chats-reveal.body":
    "Turn off read receipts, typing and online status, each of them reciprocal, and pick who can write to you.",
  "changelog.entries.spot-a-risky-link-or-request.title":
    "Spot a risky link or request in a chat",
  "changelog.entries.spot-a-risky-link-or-request.body":
    "A warning appears when a message moves you to another app, asks for payment or dresses up a link.",
  "changelog.entries.moderators-read-a-report-in-context.title":
    "Moderators read a report in context",
  "changelog.entries.moderators-read-a-report-in-context.body":
    "They can open the 20 messages either side of a report, and every opening lands in the audit log.",
  "changelog.entries.a-message-straight-from-queerpulse.title":
    "A message straight from QueerPulse",
  "changelog.entries.a-message-straight-from-queerpulse.body":
    "Admins can write as QueerPulse to one member or to everyone, so a notice arrives in your chats.",
  "changelog.entries.report-and-block-in-one-move.title":
    "Report a message and block in one move",
  "changelog.entries.report-and-block-in-one-move.body":
    "A reason on its own is enough, you can report anonymously, and blocking offers the recent messages.",
  "changelog.entries.a-deleted-message-can-still-be-reported.title":
    "A deleted message can still be reported",
  "changelog.entries.a-deleted-message-can-still-be-reported.body":
    "Deleting for everyone keeps it 30 days for whoever received it, and moderators see its attachment.",
  "changelog.entries.slow-down-unwanted-first-contact.title":
    "Slow down unwanted first contact",
  "changelog.entries.slow-down-unwanted-first-contact.body":
    "New requests are capped each day and while they wait, and pause when several people report someone.",
  "changelog.entries.erasing-an-account-keeps-a-report-readable.title":
    "Erasing an account keeps an open report readable",
  "changelog.entries.erasing-an-account-keeps-a-report-readable.body":
    "Those messages stay in a thread under report, and elsewhere read as deleted instead of vanishing.",
  "changelog.entries.your-download-carries-what-you-reported.title":
    "Your download carries what you reported",
  "changelog.entries.your-download-carries-what-you-reported.body":
    "The export now adds the messages around yours and the full threads of conversations you reported.",
  "changelog.entries.media-links-and-docs-in-every-chat.title":
    "Find photos, links and documents from any chat",
  "changelog.entries.media-links-and-docs-in-every-chat.body":
    "Open Media, links and docs from the chat menu or group info to browse everything shared there.",
  "changelog.entries.read-recent-chats-offline.title":
    "Read your recent chats offline",
  "changelog.entries.read-recent-chats-offline.body":
    "Recent chats stay on this device so you can reread them without signal, and signing out clears them.",
  "changelog.entries.search-and-filter-starred-messages.title":
    "Search and filter your starred messages",
  "changelog.entries.search-and-filter-starred-messages.body":
    "Find a starred message by its text, sender or chat, or narrow the list to photos, documents or links.",
  "changelog.entries.chat-actions-match-what-you-can-do.title":
    "Search shows group names, and chat actions match what you can do",
  "changelog.entries.chat-actions-match-what-you-can-do.body":
    "Groups you left stop offering Pin or Edit, and a message you deleted for yourself stays hidden in replies.",
  "changelog.entries.chat-photo-albums-message-info.title":
    "Photo albums, message info and who reacted in chats",
  "changelog.entries.chat-photo-albums-message-info.body":
    "Photo bursts fold into a grid, Info shows delivery state, and holding a reaction lists who reacted.",
  "changelog.entries.chat-group-attribution-accessibility.title":
    "Group chats credit the right member and read better aloud",
  "changelog.entries.chat-group-attribution-accessibility.body":
    "Messages from different members no longer merge under one name, and screen readers name each sender once.",
  "changelog.entries.send-several-photos-and-files-at-once.title":
    "Send several photos or files at once, each with a caption",
  "changelog.entries.send-several-photos-and-files-at-once.body":
    "Uploads start as soon as you pick, with progress and cancel, and phones get a camera shortcut.",
  "changelog.entries.forward-to-several-chats.title":
    "Forward a message to up to five chats at once",
  "changelog.entries.forward-to-several-chats.body":
    "You see a preview of what you're forwarding and stay in the conversation you were reading.",
  "changelog.entries.paste-or-drop-files-into-a-chat.title":
    "Paste or drop photos and files straight into a chat",
  "changelog.entries.paste-or-drop-files-into-a-chat.body":
    "The message box also shows how close you are to the 5,000-character limit.",
  "changelog.entries.chat-actions-for-keyboards-and-screen-readers.title":
    "Reactions and message actions work with keyboards and screen readers",
  "changelog.entries.chat-actions-for-keyboards-and-screen-readers.body":
    "Reactions have translated names, arrow keys move through pickers, and pin or star confirms with a notice.",
  "changelog.entries.safety-notice-ignores-dates-and-prices.title":
    "The contact safety notice stops flagging dates and prices",
  "changelog.entries.safety-notice-ignores-dates-and-prices.body":
    "You can also close it, and it stays closed for that conversation.",
  "changelog.entries.reply-to-an-enquiry-straight-away.title":
    "Reply to an enquiry straight away",
  "changelog.entries.reply-to-an-enquiry-straight-away.body":
    "Whoever gets a housing or directory enquiry can answer at once, and your sent requests now sit in Requests.",
  "changelog.entries.send-things-in-a-message.title":
    "Send articles, places and listings in a message",
  "changelog.entries.send-things-in-a-message.body":
    "Pick up to five chats, add a note, and the link arrives with its preview.",
  "changelog.entries.mute-a-chat-for-a-while.title":
    "Mute a chat for 8 hours, a week or for good",
  "changelog.entries.mute-a-chat-for-a-while.body":
    "Mute now sits in the open chat's menu as well, beside a link to everyone you have blocked.",
  "changelog.entries.message-buttons-open-the-right-person.title":
    "Message buttons open a chat with the right person",
  "changelog.entries.message-buttons-open-the-right-person.body":
    "Companies, swaps and event hosts open their own thread, and Say hello now really sends.",
  "changelog.entries.inbox-rows-show-drafts-and-mentions.title":
    "Inbox rows show drafts, mentions and who spoke last",
  "changelog.entries.inbox-rows-show-drafts-and-mentions.body":
    "Rows read Draft:, You: and an @ when you were mentioned, and screen readers hear each state.",
  "changelog.entries.unread-badge-matches-your-inbox.title":
    "The unread badge matches your inbox",
  "changelog.entries.unread-badge-matches-your-inbox.body":
    "Chats you mark unread now count, archived chats leave the badge, and archive or delete offers Undo.",
  "changelog.entries.inbox-says-when-loading-failed.title":
    "The inbox says when something failed to load",
  "changelog.entries.inbox-says-when-loading-failed.body":
    "Inbox, search and member lookup offer a retry, and swiping a chat row works on phones again.",
  "changelog.entries.chat-realtime-reliability.title":
    "Messages keep flowing through reconnects",
  "changelog.entries.chat-realtime-reliability.body":
    "Queued messages send in order from any page, and chat reconnects on its own after a drop.",
  "changelog.entries.scroll-back-through-a-whole-conversation.title":
    "Scroll back through a whole conversation",
  "changelog.entries.scroll-back-through-a-whole-conversation.body":
    "Chats open on New messages, and tapping a quote, pin or search result now finds even older messages.",
  "changelog.entries.group-notifications-say-which-group.title":
    "Group notifications say which group",
  "changelog.entries.group-notifications-say-which-group.body":
    "Lock-screen alerts name the group and the sender, and you hear when someone adds you to a group.",
  "changelog.entries.new-messages-reach-you-inside-the-app.title":
    "New messages reach you while the app is open",
  "changelog.entries.new-messages-reach-you-inside-the-app.body":
    "A banner shows messages from other chats, and tapping a notification opens the chat without reloading.",
  "changelog.entries.signing-out-stops-this-devices-notifications.title":
    "Signing out stops this device's notifications",
  "changelog.entries.signing-out-stops-this-devices-notifications.body":
    "The next person on a shared phone no longer receives your messages, and reading a chat clears its alert.",
  "changelog.entries.photos-in-chat-lost-their-square-corners.title":
    "Photos in chat lost their square corners",
  "changelog.entries.photos-in-chat-lost-their-square-corners.body":
    "Pictures, GIFs and file cards are rounded now, so they sit like the messages around them.",
  "changelog.entries.the-emoji-panel-sits-square.title":
    "The emoji panel sits square",
  "changelog.entries.the-emoji-panel-sits-square.body":
    "Category tabs moved above the search field, the one you are in is underlined, and the columns now end flush on both sides.",
  "changelog.entries.emoji-sections-you-can-jump-between.title":
    "Jump between emoji sections",
  "changelog.entries.emoji-sections-you-can-jump-between.body":
    "The picker labels every group now and highlights the one you are in, so tapping a category glides you straight to it.",
  "changelog.entries.pick-an-emoji-from-the-message-box.title":
    "Pick an emoji from the message box",
  "changelog.entries.pick-an-emoji-from-the-message-box.body":
    "On a computer, search the whole set in English or Portuguese, and the ones you used last wait at the top.",
  "changelog.entries.staff-roles-fold-into-one-panel.title":
    "Staff roles fold into one panel",
  "changelog.entries.staff-roles-fold-into-one-panel.body":
    "A member's drawer says how many of the eight are granted, and opens the toggles only when you ask.",
  "changelog.entries.staff-roles-fold-into-one-panel.tag":
    "Open the member directory",
  "changelog.entries.photos-grow-out-of-the-bubble.title":
    "Tap a photo and it grows from its bubble",
  "changelog.entries.photos-grow-out-of-the-bubble.body":
    "Closing shrinks it back into that same bubble, and a photo scrolled out of view opens with a quiet fade.",
  "changelog.entries.chat-photo-viewer-whatsapp-layout.title":
    "A tidier photo viewer for chat",
  "changelog.entries.chat-photo-viewer-whatsapp-layout.body":
    "The sender's name and time sit up top, quick icons handle save, reply, forward and star, and on desktop a filmstrip lets you jump to any photo in the conversation.",
  "changelog.entries.mutual-connections-show-real-faces.title":
    "Mutual connections show real faces",
  "changelog.entries.mutual-connections-show-real-faces.body":
    "The card on a member's profile carries each shared connection's own photo instead of their initials.",
  "changelog.entries.arrange-the-personas-on-your-profile.title":
    "Arrange the personas on your profile",
  "changelog.entries.arrange-the-personas-on-your-profile.body":
    "Drag them into the order you want, from your personas dashboard. Everyone arranges their own profile.",
  "changelog.entries.edit-a-persona-on-a-phone.title":
    "Edit a persona on a phone",
  "changelog.entries.edit-a-persona-on-a-phone.body":
    "A sticky bar names the section you are in and steps through the rest, a sheet jumps straight to any of them, and the back gesture walks back a section instead of leaving the editor.",
  "changelog.entries.publish-a-persona-knowing-what-is-left.title":
    "Publish a persona knowing what is left",
  "changelog.entries.publish-a-persona-knowing-what-is-left.body":
    "The publish checklist is live as you type, each unfinished thing takes you straight to its field, and a persona can go live before it has any work on it.",
  "changelog.entries.closed-communities-stay-closed.title":
    "Closed communities stay closed",
  "changelog.entries.closed-communities-stay-closed.body":
    "Anyone outside a community that reviews or invites its members now sees a short card with the essentials.",
  "changelog.entries.board-posts-that-breathe.title":
    "Renew a board post, or respond to someone else's",
  "changelog.entries.board-posts-that-breathe.body":
    "Board posts now show how long they have left, who offered to help, and when someone else's post answers yours.",
  "changelog.entries.people-close-by-cards-say-why.title":
    "People close by say why they are close",
  "changelog.entries.people-close-by-cards-say-why.body":
    "Bigger, photo-led cards, each carrying one fact: a vouch, a shared community, an availability or a craft.",
  "changelog.entries.your-now-card-shows-what-your-openness-does.title":
    "Your Now card shows what your openness does",
  "changelog.entries.your-now-card-shows-what-your-openness-does.body":
    "Your boundary note lives here too, plus hello counts per chip and a nudge to swap the quiet ones.",
  "changelog.entries.the-app-opens-on-your-feed-not-a-blank-screen.title":
    "The installed app opens on your feed, not a blank screen",
  "changelog.entries.the-app-opens-on-your-feed-not-a-blank-screen.body":
    "Opening the app on a phone no longer leaves a screenful of empty space above your feed until you scroll.",
  "changelog.entries.admins-see-which-address-you-sign-in-with.title":
    "Admins can see which address a member signs in with",
  "changelog.entries.admins-see-which-address-you-sign-in-with.body":
    "The member drawer shows it part-hidden, and revealing it in full is recorded in the audit log under the admin's name.",
  "changelog.entries.sign-in-with-a-different-google-account.title":
    "Sign in with a different Google account",
  "changelog.entries.sign-in-with-a-different-google-account.body":
    "After a refused sign-in, the button opens Google's account picker instead of reusing the same account.",
  "changelog.entries.listing-photos-come-from-your-uploads.title":
    "Listing photos come from your uploads",
  "changelog.entries.listing-photos-come-from-your-uploads.body":
    "Add photos to your business listing by uploading them, so every picture keeps working and gets the same crop and size care.",
  "changelog.entries.accepting-a-connection-request-works-again.title":
    "Accepting a connection request works again",
  "changelog.entries.accepting-a-connection-request-works-again.body":
    "Accepting had failed since 31 Aug and left the request waiting; those requests can be accepted now.",
  "changelog.entries.read-more-on-a-workshop-persona-keeps-your-place.title":
    "Read more on a Workshop persona keeps your place",
  "changelog.entries.read-more-on-a-workshop-persona-keeps-your-place.body":
    "A long bio now opens below the line you were reading, also on personas with few sections or none.",
  "changelog.entries.listing-photos-flag-problems-before-you-submit.title":
    "Business listing photos flag problems before you submit",
  "changelog.entries.listing-photos-flag-problems-before-you-submit.body":
    "Unsupported file types and files that are too large get flagged on the slot.",
  "changelog.entries.show-a-photo-of-your-certificate-on-a-persona.title":
    "Add a photo of your certificate to a persona",
  "changelog.entries.show-a-photo-of-your-certificate-on-a-persona.body":
    "Credentials and trainings take a diploma photo that opens full size, with a reminder to cover ID numbers.",
  "changelog.entries.the-directory-stops-pitching-invites-to-members.title":
    "The directory stops asking members to request an invite",
  "changelog.entries.the-directory-stops-pitching-invites-to-members.body":
    "Only signed-in members can open the directory, so the join pitch at the bottom is gone.",
  "changelog.entries.list-your-business-from-the-directory-hero.title":
    "List your business from the top of the directory",
  "changelog.entries.list-your-business-from-the-directory-hero.body":
    "The button sits beside the community-verified note, so you no longer scroll past every result to find it.",
  "changelog.entries.reposition-a-photo-you-already-uploaded.title":
    "Reposition a photo you already uploaded",
  "changelog.entries.reposition-a-photo-you-already-uploaded.body":
    "Every photo in Your photos gets a crop button to zoom and move it without uploading it again.",
  "changelog.entries.edit-a-gatherings-care-and-rsvps-after-publishing.title":
    "Edit an event's care and RSVP settings after publishing",
  "changelog.entries.edit-a-gatherings-care-and-rsvps-after-publishing.body":
    "RSVPs can now close when an event starts, and repeating events keep their time when the clocks change.",
  "changelog.entries.calendars-open-in-front-of-dialogs.title":
    "Calendars open in front of dialogs",
  "changelog.entries.calendars-open-in-front-of-dialogs.body":
    "The calendar now opens on top when you pick a date inside an editor, like a persona's training item.",
  "changelog.entries.the-personas-section-shows-who-sees-each-side.title":
    "The personas section shows who sees each side",
  "changelog.entries.the-personas-section-shows-who-sees-each-side.body":
    "Pick a persona to see its page next to who can find it and whether it links back to your name.",
  "changelog.entries.guide-editor-workspace.title":
    "Edit resource guides in a full workspace",
  "changelog.entries.guide-editor-workspace.body":
    "Formatting, live preview, card previews, links to where each guide appears, and drafts kept in your browser.",
  "changelog.entries.create-a-gathering-in-five-short-chapters.title":
    "Create an event in five short chapters with a live preview",
  "changelog.entries.create-a-gathering-in-five-short-chapters.body":
    "Hosts can now add house rules, content notes, themes, RSVP questions and a time when RSVPs close.",
  "changelog.entries.the-landing-page-drops-the-bottom-bar-for-visitors.title":
    "The landing page on a phone drops the bottom bar for visitors",
  "changelog.entries.the-landing-page-drops-the-bottom-bar-for-visitors.body":
    "Signed-out visitors read the pitch full screen, with the footer's links back at the end of the page.",
  "changelog.entries.the-phone-top-bar-slides-away-as-you-scroll.title":
    "The top bar on a phone slides away as you scroll",
  "changelog.entries.the-phone-top-bar-slides-away-as-you-scroll.body":
    "Scroll down to read with the whole screen, and the bar glides back the moment you scroll up.",
  "changelog.entries.communities-takes-the-members-tab.title":
    "Communities takes the Members tab on a phone",
  "changelog.entries.communities-takes-the-members-tab.body":
    "The bottom bar now opens Communities & Collectives, and the members directory sits under More.",
  "changelog.entries.the-bell-opens-your-recent-notifications.title":
    "The bell opens your recent notifications in place",
  "changelog.entries.the-bell-opens-your-recent-notifications.body":
    "Scroll the newest ones from any page, then open the full list from the button at the bottom.",
  "changelog.entries.messages-on-a-phone-gets-its-own-header.title":
    "Messages on a phone gets its own header",
  "changelog.entries.messages-on-a-phone-gets-its-own-header.body":
    "The top bar steps aside there, and a back arrow beside the QueerPulse wordmark takes you where you were.",
  "changelog.entries.writer-and-poet-personas-show-their-photo.title":
    "Writer and poet personas show their photo",
  "changelog.entries.writer-and-poet-personas-show-their-photo.body":
    "Journalists, editors, translators and academics too: an uploaded photo now sits as a portrait above the name.",
  "changelog.entries.writing-a-post-has-a-page-of-its-own.title":
    "Writing a post has a page of its own",
  "changelog.entries.writing-a-post-has-a-page-of-its-own.body":
    "Room to write, a live preview of the card people will see, and threads that already answer your question shown while you type.",
  "changelog.entries.chat-wallpapers-are-patterns.title":
    "Chat wallpapers are patterns now",
  "changelog.entries.chat-wallpapers-are-patterns.body":
    "Six line-drawn patterns to choose from: doodles, botanical, night sky, confetti, waves and terrazzo, or plain.",
  "changelog.entries.pick-a-wallpaper-for-each-chat.title":
    "Pick a wallpaper for each chat",
  "changelog.entries.pick-a-wallpaper-for-each-chat.body":
    "Six background colours and a soft doodle pattern, set per chat or for all of them at once.",
  "changelog.entries.messages-fills-the-screen.title":
    "Messages fills the screen",
  "changelog.entries.messages-fills-the-screen.body":
    "On a computer the site bar steps aside, and your profile, alerts and the way back sit under the inbox.",
  "changelog.entries.the-landing-page-has-its-own-nav.title":
    "The landing page has its own nav",
  "changelog.entries.the-landing-page-has-its-own-nav.body":
    "Signed out, the top bar drops the menus for links to the sections below, sign in and an invite.",
  "changelog.entries.a-long-bio-folds-until-you-open-it.title":
    "A long bio folds until you open it",
  "changelog.entries.a-long-bio-folds-until-you-open-it.body":
    "Member and persona profiles now show the first few lines, with Read more for the rest.",
  "changelog.entries.housing-explains-itself-before-the-door.title":
    "Housing explains itself before asking you to sign in",
  "changelog.entries.housing-explains-itself-before-the-door.body":
    "Signed out, the homepage housing button now opens what housing here is instead of a sign-in screen.",
  "changelog.entries.pick-the-gathering-you-actually-want-to-host.title":
    "Pick the event you actually want to host",
  "changelog.entries.pick-the-gathering-you-actually-want-to-host.body":
    "Nine kinds and fifty-six formats replace the old eight, and the format now sets a sensible size and asks its own questions.",
  "changelog.entries.a-gathering-can-run-past-midnight.title":
    "An event can run past midnight",
  "changelog.entries.a-gathering-can-run-past-midnight.body":
    "Say when yours ends, even when that is four in the morning or three days later.",
  "changelog.entries.the-changelog-reads-as-releases.title":
    "The changelog reads as releases",
  "changelog.entries.the-changelog-reads-as-releases.body":
    "Each day is a collapsible release with a version, a headline, highlights and entries grouped by type.",
  "changelog.entries.run-your-gathering-from-its-own-page.title":
    "Run your event from its own page",
  "changelog.entries.run-your-gathering-from-its-own-page.body":
    "A host strip under the RSVP row lets you edit, cancel or delete the event you are standing on.",
  "changelog.entries.a-persona-page-is-one-colour-again.title":
    "Persona pages open on their own colour",
  "changelog.entries.a-persona-page-is-one-colour-again.body":
    "The strip behind the floating navigation now takes the persona's own ground, in light and dark alike.",
  "changelog.entries.link-people-and-places-from-your-bio.title":
    "Link people and places from your bio",
  "changelog.entries.link-people-and-places-from-your-bio.body":
    "Type @, c/, e/ or t/ in your bio to link a member, community, event or forum thread; nobody is notified.",
  "changelog.entries.see-what-a-save-will-change-before-you-save-it.title":
    "See what a save will change before you save it",
  "changelog.entries.see-what-a-save-will-change-before-you-save-it.body":
    "The settings form lists what Save will write, and a values change says every member must agree again.",
  "changelog.entries.the-tag-list-folds-away-once-you-have-picked.title":
    "The tag list folds away once you have picked",
  "changelog.entries.the-tag-list-folds-away-once-you-have-picked.body":
    "Editing shows only the tags you chose, with a button to open all 53 when you want to change them.",
  "changelog.entries.switch-language-from-your-account-menu.title":
    "Switch language from your account menu",
  "changelog.entries.switch-language-from-your-account-menu.body":
    "English and Português sit beside the light and dark switch in your account menu and phone account sheet.",
  "changelog.entries.the-theme-switch-moves-into-your-account-menu.title":
    "The theme switch moves into your account menu",
  "changelog.entries.the-theme-switch-moves-into-your-account-menu.body":
    "Light and dark sit beside Saved and Settings in your account menu; signed out, it stays in the top bar.",
  "changelog.entries.the-account-menu-drops-the-maintenance-controls.title":
    "The account menu drops the maintenance controls",
  "changelog.entries.the-account-menu-drops-the-maintenance-controls.body":
    "Populate platform, Flow simulations and the Navigation switch show only for platform admins.",
  "changelog.entries.the-homepage-personas-take-turns.title":
    "The homepage personas take turns",
  "changelog.entries.the-homepage-personas-take-turns.body":
    "The showcase advances every twenty seconds, pauses under your pointer and stops for good once you pick one.",
  "changelog.entries.persona-cards-now-show-the-banner.title":
    "Persona cards now show the banner",
  "changelog.entries.persona-cards-now-show-the-banner.body":
    "Directory cards carry your banner up top, framed as you positioned it; without one the colour wash stays.",
  "changelog.entries.save-profile-stays-off-until-you-change-something.title":
    "Save profile stays off until you change something",
  "changelog.entries.save-profile-stays-off-until-you-change-something.body":
    "The button is dimmed until the draft differs, and while it is untouched the other button reads Go back.",
  "changelog.entries.hear-your-name-before-you-save-it.title":
    "Hear your name before you save it",
  "changelog.entries.hear-your-name-before-you-save-it.body":
    "A hear it button under the pronunciation field plays the voice visitors get, so you can adjust the spelling.",
  "changelog.entries.every-cookie-we-set-now-has-its-real-name.title":
    "Every cookie we set now has its real name",
  "changelog.entries.every-cookie-we-set-now-has-its-real-name.body":
    "The page lists the four cookies we set, what each does and how long it lasts, and so do your privacy choices.",
  "changelog.entries.a-safe-space-badge-has-to-be-earned.title":
    "A safe space badge has to be earned",
  "changelog.entries.a-safe-space-badge-has-to-be-earned.body":
    "The three-visit bar is checked before a badge is granted; the team can override with a recorded reason.",
  "changelog.entries.rooms-in-a-vetted-group-are-for-its-members.title":
    "Rooms in a vetted group are for its members",
  "changelog.entries.rooms-in-a-vetted-group-are-for-its-members.body":
    "Rooms in a screened housing group are visible only to its members; the group, city and house rules stay open.",
  "changelog.entries.a-viewing-that-tells-you-what-happened.title":
    "A viewing that tells you what happened",
  "changelog.entries.a-viewing-that-tells-you-what-happened.body":
    "Requests, acceptances, alternative times, refusals and cancellations now reach you as in-app notifications.",
  "changelog.entries.the-exact-address-once-you-connect.title":
    "The exact address, once you connect",
  "changelog.entries.the-exact-address-once-you-connect.body":
    "Listers can add a street address seen only by connections and accepted viewers; others see the neighbourhood.",
  "changelog.entries.an-answer-on-your-housing-application.title":
    "An answer on your housing application",
  "changelog.entries.an-answer-on-your-housing-application.body":
    "A notification tells you when a co-op or vetted group decides, and both pages show where your request stands.",
  "changelog.entries.filter-for-pets-furnishing-and-deposit.title":
    "Filter for pets, furnishing and deposit",
  "changelog.entries.filter-for-pets-furnishing-and-deposit.body":
    "Furnished and Pets welcome are filters, and listers can state a deposit that you can cap in your search.",
  "changelog.entries.a-warning-before-your-listing-expires.title":
    "A warning before your listing expires",
  "changelog.entries.a-warning-before-your-listing-expires.body":
    "Your listing warns you a week before its sixty days run out, and the card shows how many days are left.",
  "changelog.entries.landlord-recommendations-say-what-they-are.title":
    "Landlord recommendations say what they are",
  "changelog.entries.landlord-recommendations-say-what-they-are.body":
    "You say you rented from them and when, it is labelled self-attested and unverified, and they can reply.",
  "changelog.entries.counts-and-dates-you-can-trust.title":
    "Counts and dates you can trust",
  "changelog.entries.counts-and-dates-you-can-trust.body":
    "Directory and safe space counts are live, dates are real, and the visa and arriving guides have a review date.",
  "changelog.entries.reporting-without-an-account.title":
    "Report something without an account",
  "changelog.entries.reporting-without-an-account.body":
    "Reporting while signed out used to fail; it now works from the safety pages, a listing, event or profile.",
  "changelog.entries.report-from-where-you-are.title":
    "Report from where you meet it",
  "changelog.entries.report-from-where-you-are.body":
    "Report an event from its page without joining the guest list; opportunities and profiles have Report too.",
  "changelog.entries.a-receipt-when-you-report.title":
    "A receipt the moment you report",
  "changelog.entries.a-receipt-when-you-report.body":
    "A confirmation with the case reference lands in your notifications, so it survives closing the message.",
  "changelog.entries.every-decision-carries-a-reason.title":
    "Every decision comes with its reason",
  "changelog.entries.every-decision-carries-a-reason.body":
    "A moderator writes the reason you get before recording a warning, restriction, suspension, ban or takedown.",
  "changelog.entries.appeal-dates-you-can-hold-us-to.title":
    "Appeal dates you can hold us to",
  "changelog.entries.appeal-dates-you-can-hold-us-to.body":
    "The appeal page shows how long you have to file, and your appeal shows the date we owe you an answer by.",
  "changelog.entries.guides-and-partners-without-signing-in.title":
    "Public pages that actually load when you are signed out",
  "changelog.entries.guides-and-partners-without-signing-in.body":
    "The glossary, partners, volunteering, governance record and legal aid and testing listings load signed out.",
  "changelog.entries.a-code-to-follow-your-concern.title":
    "A code to follow up a concern you raised",
  "changelog.entries.a-code-to-follow-your-concern.body":
    "Raising a concern without an account gives you a code to check if it is waiting, in review or closed.",
  "changelog.entries.the-decision-log-can-grow.title":
    "The decision log can record the next decision",
  "changelog.entries.the-decision-log-can-grow.body":
    "The governance team can write, edit and reorder public record entries in both languages without a release.",
  "changelog.entries.partners-keep-their-own-page.title":
    "Partners can keep their own page accurate",
  "changelog.entries.partners-keep-their-own-page.body":
    "An approved partner gets an editor for phone, address and description; tier and join date stay with the team.",
  "changelog.entries.one-way-to-apply-as-a-partner.title":
    "One way to apply as a partner",
  "changelog.entries.one-way-to-apply-as-a-partner.body":
    "Both the For Organisations page and the form lead to the real application, and the answer arrives in the app.",
  "changelog.entries.the-glossary-reads-in-portuguese.title":
    "The glossary opens in your language",
  "changelog.entries.the-glossary-reads-in-portuguese.body":
    "Category chips open in your language too, until you flip it, and search reads the Portuguese definitions.",
  "changelog.entries.suggest-a-glossary-term.title": "Suggest a missing term",
  "changelog.entries.suggest-a-glossary-term.body":
    "Suggested words reach the editors, who have a console to add the term and finish its Portuguese definition.",
  "changelog.entries.reach-the-team-behind-an-opportunity.title":
    "Reach the team behind a volunteering opportunity",
  "changelog.entries.reach-the-team-behind-an-opportunity.body":
    "Message the team reaches the poster, and organisers who review applicants see the list on their own posting.",
  "changelog.entries.approved-resources-appear-straight-away.title":
    "An approved resource appears in the directory",
  "changelog.entries.approved-resources-appear-straight-away.body":
    "Approving a member's suggestion publishes the listing in the same step, with the details checked first.",
  "changelog.entries.guides-get-reviewed-on-time.title":
    "Guides get reviewed on time",
  "changelog.entries.guides-get-reviewed-on-time.body":
    "A guide stays hidden until an editor confirms it; overdue guides flag the admin queue and ring the curators.",
  "changelog.entries.the-trans-healthcare-guide-in-portuguese.title":
    "The trans healthcare guide, in Portuguese",
  "changelog.entries.the-trans-healthcare-guide-in-portuguese.body":
    "Clinical pathways and the QTIPOC directory are fully translated, with wait times, costs and legal references.",
  "changelog.entries.forms-instead-of-email-links.title":
    "Forms instead of email links",
  "changelog.entries.forms-instead-of-email-links.body":
    "Suggestions and press questions now go through in-app forms that get a queue and an answer.",
  "changelog.entries.send-a-document-in-a-message.title":
    "You can send a document in a message",
  "changelog.entries.send-a-document-in-a-message.body":
    "Attach a PDF, text file, CSV or spreadsheet up to 20 MB; it arrives as a card with the name, format and size.",
  "changelog.entries.delete-a-message-just-for-you.title":
    "You can delete a message just for you",
  "changelog.entries.delete-a-message-just-for-you.body":
    "Delete for me sits beside delete for everyone; it leaves your view on every device and theirs stays as is.",
  "changelog.entries.mark-a-conversation-unread.title":
    "You can mark a conversation unread",
  "changelog.entries.mark-a-conversation-unread.body":
    "Mark as unread is in the conversation menu, holds on every device and clears when you open the thread again.",
  "changelog.entries.new-messages-reach-you-wherever-you-are.title":
    "New messages reach you wherever you are",
  "changelog.entries.new-messages-reach-you-wherever-you-are.body":
    "Your inbox and unread badge update the moment a message lands in any conversation, closed ones included.",
  "changelog.entries.an-enquiry-reply-no-longer-fails-in-silence.title":
    "An enquiry reply no longer fails in silence",
  "changelog.entries.an-enquiry-reply-no-longer-fails-in-silence.body":
    "Replying to a housing enquiry needs a connection; the thread says so and offers the request right there.",
  "changelog.entries.notifications-you-can-clear-that-open-the-right-thing.title":
    "Notifications you can clear, that open the thing they name",
  "changelog.entries.notifications-you-can-clear-that-open-the-right-thing.body":
    "Rows clear for good on every device, open the post or message they name, and the top count matches the bell.",
  "changelog.entries.hiding-your-photo-now-holds-everywhere.title":
    "Turning off your photo now holds everywhere",
  "changelog.entries.hiding-your-photo-now-holds-everywhere.body":
    "Show your photo runs one check in messages, events, connections, membership cards and your public page.",
  "changelog.entries.someone-you-blocked-can-no-longer-vouch-for-you.title":
    "Someone you blocked can no longer vouch for you",
  "changelog.entries.someone-you-blocked-can-no-longer-vouch-for-you.body":
    "Blocking refuses their vouch and hides an existing one from your profile and count; unblocking restores it.",
  "changelog.entries.a-hidden-vouch-list-no-longer-reads-as-none.title":
    "A hidden vouch list no longer reads as no vouches at all",
  "changelog.entries.a-hidden-vouch-list-no-longer-reads-as-none.body":
    "With a private voucher list, your profile header states the real number and says the names are private.",
  "changelog.entries.a-private-profile-now-says-so-instead-of-looking-abandoned.title":
    "A private profile now says so instead of looking abandoned",
  "changelog.entries.a-private-profile-now-says-so-instead-of-looking-abandoned.body":
    "A private or connections-only profile carries a note saying it was the member's choice and what would change.",
  "changelog.entries.hiding-yourself-now-holds-on-the-people-like-you-row.title":
    "Hiding yourself now holds on the People like you row",
  "changelog.entries.hiding-yourself-now-holds-on-the-people-like-you-row.body":
    "It applies blocks, hiding from one person, Hide me for 24 hours and moderator removals like every other list.",
  "changelog.entries.renaming-your-username-no-longer-breaks-every-link-to-you.title":
    "Renaming your username no longer breaks every link to you",
  "changelog.entries.renaming-your-username-no-longer-breaks-every-link-to-you.body":
    "Old links to your username forward to your new address and say so, on your profile and your public page.",
  "changelog.entries.you-can-search-the-member-directory-by-name.title":
    "You can search the member directory by name",
  "changelog.entries.you-can-search-the-member-directory-by-name.body":
    "A search box matches part of a name and works alongside the filters you already had.",
  "changelog.entries.the-persona-directory-now-searches-all-of-it-at-once.title":
    "The persona directory now searches all of it at once",
  "changelog.entries.the-persona-directory-now-searches-all-of-it-at-once.body":
    "Search runs on the server across every persona, so it sees past the two thousandth one in a single request.",
  "changelog.entries.a-co-owned-persona-link-opens-the-right-persona.title":
    "A co-owned persona opens the right persona",
  "changelog.entries.a-co-owned-persona-link-opens-the-right-persona.body":
    "Each persona has one address on phone and computer, so a link from a co-owner's profile opens the right one.",
  "changelog.entries.no-more-persona-share-links-and-qr-codes-that-lead-nowhere.title":
    "No more persona share links and QR codes that lead nowhere",
  "changelog.entries.no-more-persona-share-links-and-qr-codes-that-lead-nowhere.body":
    "Share, QR code, contact card and View use the real persona address, or show unavailable and say what to do.",
  "changelog.entries.co-owners-are-offered-leave-instead-of-a-delete-that-fails.title":
    "Co-owners are offered Leave instead of a Delete that fails",
  "changelog.entries.co-owners-are-offered-leave-instead-of-a-delete-that-fails.body":
    "Only the creator can Delete, so co-owners get Leave there; the creator's warning counts people correctly.",
  "changelog.entries.the-personas-you-follow-now-have-a-home.title":
    "The personas you follow now have a home",
  "changelog.entries.the-personas-you-follow-now-have-a-home.body":
    "A You follow tab lists everyone you follow, with unfollow on each row, and says when they publish new work.",
  "changelog.entries.badges-levels-and-perks-now-read-in-your-language.title":
    "Badges and levels now read in your language",
  "changelog.entries.badges-levels-and-perks-now-read-in-your-language.body":
    "Badge names, what each takes, the category filters and the seven level names follow your chosen language.",
  "changelog.entries.a-membership-card-check-shows-a-real-role-name.title":
    "A membership card check shows a real role name",
  "changelog.entries.a-membership-card-check-shows-a-real-role-name.body":
    "Scanning a co-owner's card at a door shows the role name; an unfamiliar role falls back to something readable.",
  "changelog.entries.invite-only-communities-can-finally-let-people-in.title":
    "Invite-only communities can finally let people in",
  "changelog.entries.invite-only-communities-can-finally-let-people-in.body":
    "Someone you invite to a private or invite-only community can see it and walk in; you can withdraw the invite.",
  "changelog.entries.your-invitations-now-wait-for-you-in-one-place.title":
    "Your invitations wait for you in one place",
  "changelog.entries.your-invitations-now-wait-for-you-in-one-place.body":
    "A page lists each community that asked you in, who invited you, and open or decline; declining tells nobody.",
  "changelog.entries.an-archived-community-stays-readable-to-its-members.title":
    "An archived community stays readable to the people who built it",
  "changelog.entries.an-archived-community-stays-readable-to-its-members.body":
    "Everyone who was a member keeps reading every post and resource, and nobody can post, reply, react or join.",
  "changelog.entries.leaving-a-community-you-run-now-points-you-somewhere.title":
    "Leaving a community you run now points you somewhere",
  "changelog.entries.leaving-a-community-you-run-now-points-you-somewhere.body":
    "A community cannot be left without a successor, so you now get that said plainly and a route to the handover.",
  "changelog.entries.the-communities-home-tab-shows-your-real-week.title":
    "The communities home tab shows your real week",
  "changelog.entries.the-communities-home-tab-shows-your-real-week.body":
    "The overview reads from your actual communities: what was posted, what is coming up and what awaits you.",
  "changelog.entries.you-can-see-a-communitys-gatherings-before-you-join.title":
    "You can see a community's events before you join",
  "changelog.entries.you-can-see-a-communitys-gatherings-before-you-join.body":
    "Open events show from outside; what the community keeps for members stays private, and the page says so.",
  "changelog.entries.communities-can-set-a-mark-and-a-welcome-note.title":
    "Communities can set a mark and a welcome note",
  "changelog.entries.communities-can-set-a-mark-and-a-welcome-note.body":
    "A small square mark beside the community's name and a welcome note for each arrival; both are optional.",
  "changelog.entries.a-post-taken-down-now-comes-with-a-reason.title":
    "A post taken down now comes with a reason",
  "changelog.entries.a-post-taken-down-now-comes-with-a-reason.body":
    "Moderators can give a reason and cite the house rule; it reaches you and goes into the community's record.",
  "changelog.entries.you-can-take-back-a-request-to-join.title":
    "You can take back a request to join",
  "changelog.entries.you-can-take-back-a-request-to-join.body":
    "The Requested button withdraws your request at no cost, and you can ask again straight away.",
  "changelog.entries.finding-the-busiest-communities-is-instant.title":
    "Finding the busiest communities is instant",
  "changelog.entries.finding-the-busiest-communities-is-instant.body":
    "Sorting Discover by most active happens on our side, so the first results arrive in one go.",
  "changelog.entries.an-outage-no-longer-looks-like-an-empty-page.title":
    "An outage no longer looks like an empty page",
  "changelog.entries.an-outage-no-longer-looks-like-an-empty-page.body":
    "Failed loads now say so and offer Try again; the empty message appears only when there is truly nothing.",
  "changelog.entries.onboarding-never-guesses-your-visibility.title":
    "Onboarding never guesses your visibility",
  "changelog.entries.onboarding-never-guesses-your-visibility.body":
    "The intentions step says when your saved choices did not load and offers a retry; it never writes a guess.",
  "changelog.entries.reporting-a-person-says-what-actually-happens.title":
    "Reporting a person says what actually happens",
  "changelog.entries.reporting-a-person-says-what-actually-happens.body":
    "Its confirmation describes what a moderator will do; the old text was written for flagging a safe-space badge.",
  "changelog.entries.mod-tools-bans-read-in-words-again.title":
    "Mod tools bans read in words again",
  "changelog.entries.mod-tools-bans-read-in-words-again.body":
    "Ban length, the rule citation and the edit-ban editor show in English and Portuguese under Mod tools.",
  "changelog.entries.offline-no-longer-clears-what-youre-typing.title":
    "Losing signal no longer clears what you were typing",
  "changelog.entries.offline-no-longer-clears-what-youre-typing.body":
    "The page stays put with a small bar saying the connection dropped; the offline screen only shows on opening.",
  "changelog.entries.back-button-leaves-an-editor-cleanly.title":
    "Back leaves an editor in one press",
  "changelog.entries.back-button-leaves-an-editor-cleanly.body":
    "Pages that warn about unsaved edits left a hidden step in your history; it is cleaned up however you leave.",
  "changelog.entries.signed-out-tab-bar-is-whole-again.title":
    "The signed-out tab bar is whole again",
  "changelog.entries.signed-out-tab-bar-is-whole-again.body":
    "Without an account, the phone tab bar offers the resource library, the safe-spaces guide and About.",
  "changelog.entries.installing-the-app-takes-one-tap-again.title":
    "Installing the app takes one tap again",
  "changelog.entries.installing-the-app-takes-one-tap-again.body":
    "Install page, dialog and app share the browser's one install offer, so one tap replaces the instructions.",
  "changelog.entries.notification-taps-land-on-the-right-screen.title":
    "Tapping a notification lands on the right screen",
  "changelog.entries.notification-taps-land-on-the-right-screen.body":
    "In the installed app, a message notification finishes opening the conversation before anything interrupts.",
  "changelog.entries.the-installed-app-keeps-itself-current.title":
    "The installed app keeps itself current",
  "changelog.entries.the-installed-app-keeps-itself-current.body":
    "An app left open checks for a new version about once an hour and offers the usual update pill.",
  "changelog.entries.pausing-your-account-now-pauses-it.title":
    "Pausing your account now actually pauses it",
  "changelog.entries.pausing-your-account-now-pauses-it.body":
    "Your profile comes down, you stop being messageable and your session ends; then the confirmation shows.",
  "changelog.entries.pause-and-delete-live-in-one-place.title":
    "Pausing and deleting live in one place",
  "changelog.entries.pause-and-delete-live-in-one-place.body":
    "One page explains what pausing and deleting each do, and every other screen takes you there.",
  "changelog.entries.content-settings-actually-filter-your-feed.title":
    "The content settings on Interests work now",
  "changelog.entries.content-settings-actually-filter-your-feed.body":
    "Turning off dating, mental health, or sexuality and identity hides those communities from your feed only.",
  "changelog.entries.you-can-stop-being-suggested-to-strangers.title":
    "You can stop being suggested to people you have not met",
  "changelog.entries.you-can-stop-being-suggested-to-strangers.body":
    "Under Visibility, leave other people's suggestion strip; you still see suggestions and stay in the directory.",
  "changelog.entries.the-activity-switch-is-one-switch.title":
    "The activity switch is the same switch in both places",
  "changelog.entries.the-activity-switch-is-one-switch.body":
    "Change it in Settings or on your profile and it holds in both, and each says how you currently read.",
  "changelog.entries.answer-a-connection-request-where-you-read-it.title":
    "You can answer a connection request where you read it",
  "changelog.entries.answer-a-connection-request-where-you-read-it.body":
    "The profile offers accept, the notification adds decline, and what you typed follows into the conversation.",
  "changelog.entries.a-gathering-tells-you-when-it-is-nearly-full.title":
    "An event can tell you when it is down to the last few spots",
  "changelog.entries.a-gathering-tells-you-when-it-is-nearly-full.body":
    "Opt in for events you saved or said maybe to: one notification when spots run low, none if seats free up.",
  "changelog.entries.blocked-and-muted-in-one-place.title":
    "Blocked and muted people are in one list",
  "changelog.entries.blocked-and-muted-in-one-place.body":
    "The pane lists everyone you blocked and everyone you muted, with the date and a one-tap undo.",
  "changelog.entries.your-join-request-shows-its-deadline.title":
    "Your join request shows its deadline, and a lapsed invite is not the end",
  "changelog.entries.your-join-request-shows-its-deadline.body":
    "Seven days start when you are told; the status page shows the deadline and can revive a lapsed invite.",
  "changelog.entries.losing-your-google-account-is-no-longer-final.title":
    "Losing your Google account no longer means losing your membership",
  "changelog.entries.losing-your-google-account-is-no-longer-final.body":
    "An admin can reconnect your membership to a new Google account that has proved it controls your address.",
  "changelog.entries.vouching-has-a-front-door.title":
    "Vouching for someone has a way in",
  "changelog.entries.vouching-has-a-front-door.body":
    "The vouching page sits in your account menu and beside your connections; getting started links to it too.",
  "changelog.entries.recognition-counts-people-not-volume.title":
    "Recognition counts people rather than volume",
  "changelog.entries.recognition-counts-people-not-volume.body":
    "Points come only from things another person was part of; badges you earn alone are still yours and shown.",
  "changelog.tag.vouch": "Vouch for someone",

  "changelog.entries.declining-a-connection-request-now-holds.title":
    "Declining a connection request now holds",
  "changelog.entries.declining-a-connection-request-now-holds.body":
    "A repeat request has to wait, the wait grows each time you decline that person, and enough refusals end it.",

  "changelog.entries.you-can-report-a-whole-community.title":
    "You can report a whole community",
  "changelog.entries.you-can-report-a-whole-community.body":
    "From its own page, with reasons like outing, doxxing, harassment, hate speech and discrimination.",

  "changelog.entries.housing-reports-can-reach-the-urgent-queue.title":
    "Housing reports can reach the urgent queue",
  "changelog.entries.housing-reports-can-reach-the-urgent-queue.body":
    "Housing reports offer outing and doxxing as reasons, and an urgent report is never blocked by the weekly cap.",

  "changelog.entries.hiding-a-housing-profile-now-hides-it.title":
    "Hiding a housing profile now hides it",
  "changelog.entries.hiding-a-housing-profile-now-hides-it.body":
    "A flatmate profile or landlord a moderator hides or removes disappears from browse, search and direct links.",

  "changelog.entries.you-choose-whether-a-report-is-anonymous.title":
    "You choose whether a report is anonymous",
  "changelog.entries.you-choose-whether-a-report-is-anonymous.body":
    "Anonymity is your choice, with what each option costs you spelled out; the email field is only an email field.",

  "changelog.entries.barring-someone-forever-needs-two-people.title":
    "Barring someone forever needs two people",
  "changelog.entries.barring-someone-forever-needs-two-people.body":
    "Removal still happens at once and bars them for thirty days; a permanent bar waits for a second owner or mod.",

  "changelog.entries.a-community-can-read-its-own-history.title":
    "A community can read its own history",
  "changelog.entries.a-community-can-read-its-own-history.body":
    "Owners and moderators read the record in Mod tools: removals, role changes, freezes and privacy switches.",

  "changelog.entries.we-now-publish-government-data-requests.title":
    "We now publish government and legal data requests",
  "changelog.entries.we-now-publish-government-data-requests.body":
    "The transparency report has a section for legal demands: how many we received, what they asked, what we did.",

  "changelog.entries.dark-mode-gives-feedback-again.title":
    "Dark mode gives feedback again",
  "changelog.entries.dark-mode-gives-feedback-again.body":
    "Hover and keyboard highlights were nearly invisible on 69 surfaces; fixed, with menu selection and shimmer.",

  "changelog.entries.persona-pages-had-text-you-could-barely-read.title":
    "Persona pages had text you could barely read",
  "changelog.entries.persona-pages-had-text-you-could-barely-read.body":
    "Thirteen skins had quiet text, dates and helper lines too faint; each now clears the 4.5 to 1 contrast floor.",

  "changelog.entries.things-that-were-meant-to-move-now-move.title":
    "Things that were meant to move now move",
  "changelog.entries.things-that-were-meant-to-move-now-move.body":
    "Eleven animations did nothing: dropdowns and date pickers snapped open and persona switches cut; fixed.",

  "changelog.entries.your-identity-details-now-reach-only-real-matches.title":
    "Your identity details now reach only real matches",
  "changelog.entries.your-identity-details-now-reach-only-real-matches.body":
    "Gender identity and safe-space needs on a flatmate profile reach someone only after you both liked each other.",

  "changelog.entries.review-queues-no-longer-hide-people-who-are-waiting.title":
    "Review queues no longer hide people who are waiting",
  "changelog.entries.review-queues-no-longer-hide-people-who-are-waiting.body":
    "The queues silently stopped at the first 200 requests; they now page through all and show the total waiting.",

  "changelog.entries.press-kit-photos-can-be-uploaded-again.title":
    "Press kit photos can be uploaded",
  "changelog.entries.press-kit-photos-can-be-uploaded-again.body":
    "A press contact photo could only be a link; you can upload one now, and links are limited to hosts we serve.",

  "changelog.entries.a-mistyped-address-says-not-found.title":
    "A mistyped address says not found",
  "changelog.entries.a-mistyped-address-says-not-found.body":
    "A damaged identifier in a link answered with a server error; around twenty addresses now say not found.",
  "changelog.tag.about": "Read where we stand",
  "changelog.tag.partners": "See our partners",
  "changelog.tag.aboutCommunities": "See how communities work",
  "changelog.tag.work": "Open your Work hub",
  "changelog.tag.settings": "Notification settings",
  "changelog.tag.privacySettings": "Open your privacy settings",
  "changelog.tag.messages": "Open messages",
  "changelog.tag.createGathering": "Create an event",
  "changelog.tag.startCommunity": "Start a community",
  "changelog.tag.communities": "Browse communities",
  "changelog.tag.bookClubs": "Book clubs",
  "changelog.tag.subprofiles": "See subprofiles",
  "changelog.tag.personas": "See personas",
  "changelog.tag.gettingStarted": "Getting started",
  "changelog.tag.housing": "See housing",
  "changelog.tag.housingViewings": "See your viewings",
  "changelog.tag.directory": "Open the directory",
  "changelog.tag.cinema": "Visit Cinema",
  "changelog.tag.forum": "Visit the forum",
  "changelog.tag.profile": "Open your profile",
  "changelog.tag.sessions": "See your active sessions",
  "changelog.tag.gatherings": "See events",
  "changelog.tag.members": "Meet the members",
  "changelog.tag.events": "Open the Events Hub",
  "changelog.tag.roadmap": "Open the roadmap",
  "changelog.tag.magazine": "Open the magazine",
  "changelog.tag.magazineSections": "Browse by section",
  "changelog.tag.magazineWriter": "Staff tool: the writer workspace",
  "changelog.tag.badges": "See badges & levels",
  "changelog.tag.safety": "See our safety approach",
  "changelog.tag.editProfile": "Edit your profile",
  "changelog.tag.employerReviews": "Read employer reviews",
  "changelog.tag.studio": "Visit the Studio",
  "changelog.tag.search": "Try global search",
  "changelog.tag.topics": "Browse topics",
  "changelog.tag.perks": "See your perks",
  "changelog.tag.volunteer": "Find a way in",
  "changelog.tag.postVolunteer": "Post an opportunity",
  "changelog.tag.comingOut": "Read the coming-out guide",
  "changelog.tag.notifications": "Open your notifications",
  "changelog.tag.connections": "Open your connections",
  "changelog.tag.trustNetwork": "Staff tool: the trust network",
  "changelog.tag.invite": "Invite someone",
  "changelog.tag.imprint": "Read the legal notice",
  "changelog.tag.terms": "Read the terms",
  "changelog.tag.library": "Open the library",
  "changelog.tag.feed": "Open your feed",
  "changelog.tag.myEvents": "Open My Events",
  "changelog.tag.safeSpaces": "Find a safe space",
  "changelog.tag.cookies": "See the full list",
  "changelog.tag.pressKit": "Open the press kit",
  "changelog.tag.pushDevices": "Manage your devices",
  "changelog.tag.magazineDesk": "Staff tool: the editorial desk",
  "changelog.tag.guidelines": "Read the community guidelines",
  "changelog.tag.guideIndex": "Browse every guide",
  "changelog.tag.requestInvite": "Join QueerPulse",
  "changelog.tag.privacy": "Read the privacy policy",
  "changelog.tag.flatmates": "See the flatmate board",
  "changelog.tag.tenantRights": "Know your rights",
  "changelog.tag.workProfile": "Open your work profile",
  "changelog.tag.help": "Open the help centre",
  "changelog.tag.glossary": "Open the glossary",
  "changelog.tag.governance": "See how QueerPulse is run",
  "changelog.tag.appealOutcome": "Check your appeal status",
  "changelog.tag.hateCrime": "Read hate crime resources",
  "changelog.tag.changemakers": "See our Changemakers",
  "changelog.tag.culture": "Visit Culture",
  "changelog.tag.myCards": "See your cards",

  "changelog.entries.menu-resizes-smoothly.title":
    "The main menu changes size smoothly between sections",
  "changelog.entries.menu-resizes-smoothly.body":
    "The open panel eases between heights as you move across top-menu sections; reduced motion keeps it instant.",
  "changelog.entries.nearby-places-full-cards.title":
    "Places within a short walk now show their full card",
  "changelog.entries.nearby-places-full-cards.body":
    "The suggestions use the full local directory card, with photo, safer-space badge, rating and walking distance.",
  "changelog.entries.map-pin-opens-place.title":
    "Tapping a place on the map now opens it",
  "changelog.entries.map-pin-opens-place.body":
    "Tapping a pin drops the area filter and gives the whole side panel to that place, with the map easing in.",
  "changelog.entries.review-line-breaks.title":
    "Reviews keep your paragraphs, and fold up when they run long",
  "changelog.entries.review-line-breaks.body":
    "Paragraph breaks stay exactly as you typed them, and long reviews fold to their first lines behind Read more.",
  "changelog.entries.directory-filters-in-one-row.title":
    "The directory filter bar is now one tidy row",
  "changelog.entries.directory-filters-in-one-row.body":
    "The bar parks below the nav and stays readable; place types moved into Refine, which counts your filters.",
  "changelog.entries.volunteer-applicants-community-organisers.title":
    "Communities can review their own volunteer applicants",
  "changelog.entries.volunteer-applicants-community-organisers.body":
    "Owners, co-owners and moderators of the opportunity's community can read applications and accept or decline.",
  "changelog.entries.invites-go-out-by-hand.title":
    "Approving a join request now says plainly what happens next",
  "changelog.entries.invites-go-out-by-hand.body":
    "It promised an email QueerPulse never sends; now it says invites go out by hand and shows the link to copy.",
  "changelog.entries.sessions-page-links-reach-a-person.title":
    "Your active sessions can now reach a person",
  "changelog.entries.sessions-page-links-reach-a-person.body":
    "The two links open the Account section of Help and the contact form with its topic set to account access.",
  "changelog.entries.mod-tools-sections-fade-in-as-you-switch.title":
    "Mod tools sections arrive instead of snapping into place",
  "changelog.entries.mod-tools-sections-fade-in-as-you-switch.body":
    "Switching between Overview, Requests, Reports and the rest fades and rises in; reduced motion stays instant.",
  "changelog.entries.member-rows-in-mod-tools-hold-their-actions-in-one-menu.title":
    "Managing a community's members reads as a list of people again",
  "changelog.entries.member-rows-in-mod-tools-hold-their-actions-in-one-menu.body":
    "Make a mod, hand over co-ownership or remove a person from one menu button at the end of the row.",
  "changelog.entries.studio-and-cinema-speak-portuguese-in-more-places.title":
    "Studio and Cinema speak Portuguese in more places",
  "changelog.entries.studio-and-cinema-speak-portuguese-in-more-places.body":
    "Buttons, headings, tabs and empty states follow your language; the work itself stays as its author wrote it.",
  "changelog.tag.magazineSearch": "Search the magazine",
  "changelog.tag.resources": "Browse the guides",
  "changelog.tag.readingGroups": "Find a reading group",

  "changelog.tag.arriving": "Just arrived in Lisbon?",
  "changelog.tag.housingGroups": "See housing groups",
  "changelog.entries.post-a-room-in-a-housing-group.title":
    "Share a room inside a housing group",
  "changelog.entries.post-a-room-in-a-housing-group.body":
    "Post a room into a vetted housing group with the rent and access details it asks for; a moderator reads first.",
  "changelog.entries.the-housing-board-is-open.title":
    "The housing board is open",
  "changelog.entries.the-housing-board-is-open.body":
    "Member rooms and homes reach the board after a moderator's review; your listing shows the decision and reason.",
  "changelog.entries.gatherings-say-where-and-what-they-cost.title":
    "Events say where they are and what they cost",
  "changelog.entries.gatherings-say-where-and-what-they-cost.body":
    "Address, directions, neighbourhood and access details are kept and shown; the exact address goes to guests.",
  "changelog.entries.hosts-run-their-own-door.title":
    "Hosts run their own door",
  "changelog.entries.hosts-run-their-own-door.body":
    "Message those coming, check people in at the door, see guests' access needs, and bar someone from one event.",
  "changelog.entries.the-safe-space-badge-has-a-mechanism.title":
    "The safe-space badge means what the page says",
  "changelog.entries.the-safe-space-badge-has-a-mechanism.body":
    "Three members with no stake in a place must visit before the badge, and every decision has a written reason.",
  "changelog.entries.the-directory-answers-is-it-open-and-can-i-get-in.title":
    "Is it open, and can I get in?",
  "changelog.entries.the-directory-answers-is-it-open-and-can-i-get-in.body":
    "It shows whether a place is open now, filters by the access you need, and sorts by nearest with walking time.",
  "changelog.entries.a-venue-is-asked-before-it-hosts-you.title":
    "A venue is asked before it hosts you",
  "changelog.entries.a-venue-is-asked-before-it-hosts-you.body":
    "Naming a business as venue asks its owner to confirm or remove it; until then the event is off its page.",
  "changelog.entries.arriving-points-at-real-things.title":
    "Arriving in Lisbon points at real things",
  "changelog.entries.arriving-points-at-real-things.body":
    "The newcomer page shows real upcoming events, real places and communities, and a two-week checklist.",
  "changelog.entries.what-you-send-in-now-gets-an-answer.title":
    "What you send in now gets an answer",
  "changelog.entries.what-you-send-in-now-gets-an-answer.body":
    "A proposed reading group becomes your community; rooms, landlord tips and introductions get a reasoned answer.",
  "changelog.entries.the-magazine-has-pictures.title":
    "The magazine has pictures",
  "changelog.entries.the-magazine-has-pictures.body":
    "Editors upload lead art and place photos in a story; it runs on the article, the front page and every card.",
  "changelog.entries.an-older-piece-tells-you-where-it-stands.title":
    "An older piece tells you where it stands",
  "changelog.entries.an-older-piece-tells-you-where-it-stands.body":
    "Marked under review, archived or replaced, a piece stays readable with a dated note; it can run in Portuguese.",
  "changelog.entries.corrections-and-content-notes-reach-the-reader.title":
    "Corrections and content notes now reach you",
  "changelog.entries.corrections-and-content-notes-reach-the-reader.body":
    "Corrections appear on the article, dated and in order; content notes sit above the body and can be dismissed.",
  "changelog.entries.the-magazine-front-page-is-editors-work.title":
    "The magazine front page is the editors' work again",
  "changelog.entries.the-magazine-front-page-is-editors-work.body":
    "It opens on the lead story and follows the issue's running order in sections; the masthead names the issue.",
  "changelog.entries.search-the-whole-magazine-archive.title":
    "Search everything the magazine has published",
  "changelog.entries.search-the-whole-magazine-archive.body":
    "Search by headline, standfirst, body and tag, ranked by relevance; article tags are links you can follow.",
  "changelog.entries.a-byline-is-a-person-now.title":
    "A magazine byline is a real person",
  "changelog.entries.a-byline-is-a-person-now.body":
    "Writers get an editable author profile, bylines link to member profiles, and their pieces are credited there.",
  "changelog.entries.your-story-submission-gets-an-answer.title":
    "Your story submission gets a real answer",
  "changelog.entries.your-story-submission-gets-an-answer.body":
    "Editors accept, decline or commission a submission and write you a note; the outcome reaches your tracker.",
  "changelog.entries.every-guide-says-when-it-was-last-checked.title":
    "Every guide says when it was last checked",
  "changelog.entries.every-guide-says-when-it-was-last-checked.body":
    "Every guide carries a review date the team tracks; a new index lists them all, seventeen of which had no link.",
  "changelog.entries.the-reading-group-directory-is-real.title":
    "The reading group directory is real",
  "changelog.entries.the-reading-group-directory-is-real.body":
    "An approved proposal becomes a group you can find, open and ask to join, hosted by whoever proposed it.",
  "changelog.entries.in-this-issue-replaces-the-members-digest.title":
    "“In this issue” replaces the members' digest",
  "changelog.entries.in-this-issue-replaces-the-members-digest.body":
    'The digest lives as an "In this issue" panel on every issue page, plus one notification when an issue ships.',
  "changelog.entries.the-press-kit-carries-real-brand-assets.title":
    "The press kit carries real brand assets",
  "changelog.entries.the-press-kit-carries-real-brand-assets.body":
    "The mark in vector and high resolution, a monochrome version, the app icon, and a colour and type reference.",
  "changelog.entries.cinema-and-culture-say-what-they-are.title":
    "Cinema and Culture stopped advertising what does not exist",
  "changelog.entries.cinema-and-culture-say-what-they-are.body":
    "Cinema and Culture say plainly they are not open yet, and the magazine asks logged-out visitors to sign in.",
  "changelog.entries.an-issue-stays-under-wraps-until-it-ships.title":
    "An issue stays under wraps until it ships",
  "changelog.entries.an-issue-stays-under-wraps-until-it-ships.body":
    "An unpublished issue's number, title, theme and cover are held back from readers; the desk sees everything.",

  "changelog.entries.the-directory-stopped-going-blank.title":
    "The local directory stopped going blank",
  "changelog.entries.the-directory-stopped-going-blank.body":
    "The directory and the list-your-business form could load empty; the category names now stand on their own.",
  "changelog.entries.notification-previews-stay-hidden-on-iphone.title":
    "Hidden notification previews now work on iPhone",
  "changelog.entries.notification-previews-stay-hidden-on-iphone.body":
    "Hiding previews travels with your account, notifications leave us stripped, and it is on by default.",
  "changelog.entries.leaving-no-longer-deletes-other-peoples-gatherings.title":
    "Leaving no longer deletes other people’s events",
  "changelog.entries.leaving-no-longer-deletes-other-peoples-gatherings.body":
    "Erasing an account deleted its events; a future one now passes to a co-host or is cancelled with notice.",
  "changelog.entries.a-new-device-signing-in-tells-you.title":
    "You hear about it when a new device signs in",
  "changelog.entries.a-new-device-signing-in-tells-you.body":
    "An unseen device signing in sends a notification with the device and time; your sessions list names each one.",
  "changelog.entries.nothing-promises-you-an-email-any-more.title":
    "Nothing promises you an email any more",
  "changelog.entries.nothing-promises-you-an-email-any-more.body":
    "Waitlist, listings, Culture pieces and grant applications now say the answer arrives in your notifications.",
  "changelog.entries.the-status-page-works-without-an-account.title":
    "The status page works without an account",
  "changelog.entries.the-status-page-works-without-an-account.body":
    "The page shows real service health and any incidents we have written up.",
  "changelog.entries.data-requests-get-a-real-answer.title":
    "Data requests get a real answer",
  "changelog.entries.data-requests-get-a-real-answer.body":
    "Requests queue by legal deadline; the decision reaches you as a notification with your reference number.",
  "changelog.entries.we-ask-again-when-the-rules-change.title":
    "We ask again when the Terms or Guidelines change",
  "changelog.entries.we-ask-again-when-the-rules-change.body":
    "After a material change you are asked to read what changed and agree again, and we keep a dated record of it.",
  "changelog.entries.iphone-notifications-explain-the-install-step.title":
    "iPhone notifications explain the install step",
  "changelog.entries.iphone-notifications-explain-the-install-step.body":
    "The setting tells you to add QueerPulse to your Home Screen first and links straight to that step.",
  "changelog.entries.a-heads-up-before-your-account-is-deleted.title":
    "A heads-up before your account is deleted",
  "changelog.entries.a-heads-up-before-your-account-is-deleted.body":
    "One notification arrives three days before deletion becomes permanent, and cancelling is still a single step.",
  "changelog.entries.moderators-see-the-positions-at-the-queue.title":
    "Moderators see the positions at the queue",
  "changelog.entries.moderators-see-the-positions-at-the-queue.body":
    "Both report queues open with the three rules that matter most, like never asking anyone to prove gender.",
  "changelog.entries.where-we-stand-intersectionality-and-palestine.title":
    "Where we stand: trans lives, Palestine, and the rest of it",
  "changelog.entries.where-we-stand-intersectionality-and-palestine.body":
    "The About page names intersectionality, trans self-identification, the genocide in Gaza and three commitments.",
  "changelog.entries.directory-cards-show-who-runs-the-place.title":
    "The person who runs a place now shows their face on its card",
  "changelog.entries.directory-cards-show-who-runs-the-place.body":
    "The circle by the owner's name holds their profile photo or initial; an anonymous listing shows neither.",
  "changelog.entries.members-can-put-something-to-a-vote.title":
    "You can put something to a vote",
  "changelog.entries.members-can-put-something-to-a-vote.body":
    "File a motion, gather ten signatures including your own, and the team sets the voting window.",
  "changelog.entries.a-governance-vote-now-needs-enough-people-to-count.title":
    "A governance vote now needs enough people to count",
  "changelog.entries.a-governance-vote-now-needs-enough-people-to-count.body":
    "A result counts only past a quorum of a tenth of active members or ten people, and proposals show turnout.",
  "changelog.entries.anyone-in-a-community-can-flag-an-owner-who-has-gone-quiet.title":
    "Anyone in a community can flag an owner who has gone quiet",
  "changelog.entries.anyone-in-a-community-can-flag-an-owner-who-has-gone-quiet.body":
    "Report an absent owner once a day; if an owner erases their account, a co-owner or moderator takes over.",
  "changelog.entries.the-constitution-links-through-to-the-code-of-conduct.title":
    "The Constitution links through to the Code of Conduct",
  "changelog.entries.the-constitution-links-through-to-the-code-of-conduct.body":
    "Read the Code of Conduct now opens it; Download PDF and See the Assembly went nowhere, so they are gone.",
  "changelog.entries.your-devices-list-stops-collecting-old-sign-ins.title":
    "Your devices list stops collecting old sign-ins",
  "changelog.entries.your-devices-list-stops-collecting-old-sign-ins.body":
    "Signing in replaces this browser's old session, expired sessions drop off, and one button signs out the rest.",
  "changelog.entries.devices-say-when-you-signed-in-and-when-you-were-last-there.title":
    "Each device says when you signed in and roughly when you were last there",
  "changelog.entries.devices-say-when-you-signed-in-and-when-you-were-last-there.body":
    "Signed in shows the real sign-in time on that device, plus a rough last activity line when it has been back.",
  "changelog.entries.profile-sections-share-one-left-edge.title":
    "Every section of your profile lines up down one edge",
  "changelog.entries.profile-sections-share-one-left-edge.body":
    'The sections share one left edge with "Places you run", so the column reads straight, on a phone too.',
  "changelog.entries.my-communities-waits-instead-of-saying-you-have-none.title":
    "My communities waits for your list instead of saying you have none",
  "changelog.entries.my-communities-waits-instead-of-saying-you-have-none.body":
    "A skeleton holds until your memberships load, and the line under the heading waits for the real number.",
  "changelog.entries.say-what-you-do-on-your-profile.title":
    "You can say what you do on your profile, and be found for it",
  "changelog.entries.say-what-you-do-on-your-profile.body":
    'Pick your field and roles in the profile editor; they show under "Works in" and feed the directory filters.',
  "changelog.entries.admin-account-menu-is-real.title":
    "The admin sidebar's account button actually does something now",
  "changelog.entries.admin-account-menu-is-real.body":
    "The button names the account you are signed in as and opens profile, settings, sessions, access and sign out.",
  "changelog.entries.admin-sidebar-grouped-sections.title":
    "The admin sidebar is grouped into sections you can collapse",
  "changelog.entries.admin-sidebar-grouped-sections.body":
    "32 links sit in eight labelled sections; the rail keeps what you left open and closed headings show counts.",
  "changelog.entries.since-friday-panel-removed.title":
    "The magazine desk's Since Friday panel is gone",
  "changelog.entries.since-friday-panel-removed.body":
    "The activity feed reads the same record and every piece keeps its History tab, so the left rail is shorter.",
  "changelog.entries.writer-desk-header-says-whats-due.title":
    "The writer's desk header now says what's due",
  "changelog.entries.writer-desk-header-says-whats-due.body":
    "The header names the page, counts open assignments and the nearest due date, or says your desk is clear.",
  "changelog.entries.editors-can-write-their-own-pieces.title":
    "Magazine editors can write a piece themselves, not only commission one",
  "changelog.entries.editors-can-write-their-own-pieces.body":
    "Write sits beside Commission, skips the brief form, creates the piece with you as writer and opens the editor.",
  "changelog.entries.editor-pages-start-at-the-top.title":
    "The magazine editor's pages no longer start with a band of empty cream",
  "changelog.entries.editor-pages-start-at-the-top.body":
    "Every editor screen reserved space for a navigation bar it never shows; that space is released.",
  "changelog.entries.issue-publish-date-optional.title":
    "A magazine issue no longer needs a date to exist",
  "changelog.entries.issue-publish-date-optional.body":
    "Number, title and theme are enough; the date lives in a Publish date card you can set or clear later.",
  "changelog.entries.cohost-invite-form-reads-properly.title":
    "Inviting a co-host reads properly now",
  "changelog.entries.cohost-invite-form-reads-properly.body":
    "The terms step reads in full in both languages, with the invitee's photo and pronouns and a line on each role.",
  "changelog.entries.desk-activity-reads-in-plain-language.title":
    "Magazine desk activity now reads in plain language",
  "changelog.entries.desk-activity-reads-in-plain-language.body":
    "Activity and a piece's History read as sentences: who did it, what, and when; automatic steps read as System.",
  "changelog.entries.mod-tools-became-a-console.title":
    "Mod tools is now a console with a section rail",
  "changelog.entries.mod-tools-became-a-console.body":
    "It opens on what awaits you, with a rail for Requests, Reports, Members, Invites, Member card and Danger zone.",
  "changelog.entries.share-card-shows-your-own-gathering.title":
    "An event's share card now shows that event",
  "changelog.entries.share-card-shows-your-own-gathering.body":
    "The card shows the event you manage, with title, date, venue and cover photo; Copy gives its public link.",
  "changelog.entries.place-page-reads-in-one-piece.title":
    "A place's page now reads as one thing",
  "changelog.entries.place-page-reads-in-one-piece.body":
    'Hours sit in one card, the week in two columns, live status by the heading; "Where it is" is one card too.',
  "changelog.entries.place-pages-open-all-at-once.title":
    "A place's page now opens with its photos already there",
  "changelog.entries.place-pages-open-all-at-once.body":
    "A short loading screen names the step it is on, and the page arrives with the photos already in place.",
  "changelog.entries.browse-every-tag-by-category.title":
    "Browse every tag by category instead of guessing the word",
  "changelog.entries.browse-every-tag-by-category.body":
    'A "Browse all" button opens the full list by category; tap a tag to add or remove it, or search across all.',
  "changelog.entries.backspace-keeps-your-tags.title":
    "Backspace no longer eats the tags you already picked",
  "changelog.entries.backspace-keeps-your-tags.body":
    "Holding backspace in a tag field clears only the text you are typing; tags come off with the x on the tag.",
  "changelog.entries.map-loader-stays-in-its-panel.title":
    "The directory map now loads inside its own panel",
  "changelog.entries.map-loader-stays-in-its-panel.body":
    "Switching to Map covered the window with a loader; now it fills the map's panel and the page stays put.",
  "changelog.entries.plum-headers-reach-the-top.title":
    "Plum page headers now run all the way to the top",
  "changelog.entries.plum-headers-reach-the-top.body":
    "On Safe spaces, Culture, Jobs and Housing a cream strip stayed behind the floating nav; the plum now fills it.",
  "changelog.entries.footer-closes-the-page.title":
    "Short pages now end at the bottom of the window",
  "changelog.entries.footer-closes-the-page.body":
    "Every page reaches the bottom of the window, so the footer sits low even on your membership cards page.",
  "changelog.entries.tab-title-follows-the-page.title":
    "The browser tab names the page you are on",
  "changelog.entries.tab-title-follows-the-page.body":
    "Pages with their own name set the tab title; every other page shows the plain QueerPulse name as you arrive.",
  "changelog.entries.magazine-issues-run-the-desk.title":
    "Magazine issues now run the desk",
  "changelog.entries.magazine-issues-run-the-desk.body":
    '"New issue" and a switcher arrive; pieces wait in Unassigned until filed, and shipping an issue files them.',
  "changelog.entries.local-map-reads-clearly.title":
    "The local map reads clearly again",
  "changelog.entries.local-map-reads-clearly.body":
    "Streets get a warm scale and an edge, names cut cleanly from the background, and each parish is named once.",
  "changelog.entries.reviews-sort-on-quiet-listings.title":
    "Sorting and filtering reviews now works on quieter listings",
  "changelog.entries.reviews-sort-on-quiet-listings.body":
    "From the second review, sort by newest, oldest, helpful or rating, or keep only those with a photo or answer.",
  "changelog.entries.map-narrows-to-the-area-you-pick.title":
    "Picking an area on the map clears the rest",
  "changelog.entries.map-narrows-to-the-area-you-pick.body":
    "Choosing a parish leaves only that area's pins; click the highlighted area again to bring everything back.",
  "changelog.entries.pages-open-at-the-top.title":
    "Changing pages lands you at the top straight away",
  "changelog.entries.pages-open-at-the-top.body":
    "Browser back still returns you to where you left off, and tapping your current tab still glides up.",
  "changelog.entries.queer-owned-says-queer-owned.title":
    "Queer-owned places say so on their card",
  "changelog.entries.queer-owned-says-queer-owned.body":
    "The badge has three honest steps: verified queer-owned, queer-owned or LGBTQ+ friendly, plus the jade shield.",
  "changelog.entries.review-appears-immediately.title":
    "Your review shows up the moment you post it",
  "changelog.entries.review-appears-immediately.body":
    "The rating counts it at once, and persona pages, housing groups and the roadmap update straight away too.",
  "changelog.entries.star-pickers-follow-your-cursor.title":
    "Star pickers now follow your cursor properly",
  "changelog.entries.star-pickers-follow-your-cursor.body":
    "Stars sit shoulder to shoulder, so anywhere in the row lights the rating you point at and the coral pours in.",
  "changelog.entries.review-stars-hint.title":
    "Reviews now tell you why the post button is greyed out",
  "changelog.entries.review-stars-hint.body":
    "You could write a whole review and find the button dead; now a line beside it asks for stars as you write.",
  "changelog.entries.filters-keep-your-place.title":
    "Filtering a page no longer throws you back to the top",
  "changelog.entries.filters-keep-your-place.body":
    "Ticking a filter, typing a search or switching the directory between map and list keeps you where you were.",
  "changelog.entries.directory-card-cover-photo.title":
    "Your listing's photo now shows up in the directory",
  "changelog.entries.directory-card-cover-photo.body":
    "Cards show the wide photo framed the way you cropped it, and the photos step says which one is your cover.",
  "changelog.entries.persona-banner-reposition.title":
    "Put your persona banner exactly where you want it",
  "changelog.entries.persona-banner-reposition.body":
    'Hover your banner, take "Reposition" and drag the image until the right part is in frame; arrows work too.',

  "changelog.entries.listing-owner-photo.title":
    "The face behind a listing actually shows up",
  "changelog.entries.listing-owner-photo.body":
    'The "Who runs it" card and photos by reviews and questions now load; a hidden photo still shows initials.',
  "changelog.entries.persona-savebar-compact.title":
    "More room to type when editing a persona on a phone",
  "changelog.entries.persona-savebar-compact.body":
    "The unsaved-changes bar shows one line with how many changes are waiting; tap it open for the full list.",
  "changelog.entries.sharper-photos.title":
    "Photos that stay sharp on every screen",
  "changelog.entries.sharper-photos.body":
    "Large uploads shrink in careful stages and save in a newer format, so a banner or profile photo stays sharp.",
  "changelog.entries.listing-pages-rebuild.title":
    "Business pages, rebuilt around what you came to find out",
  "changelog.entries.listing-pages-rebuild.body":
    "It opens with hours, location and ease of access; ask a question in public or mark a review helpful.",
  "changelog.entries.listing-owner-control.title":
    "More control if you run a place",
  "changelog.entries.listing-owner-control.body":
    "Corrections go live as you save; the editor has a preview, holiday hours, closed or moved notices and a pause.",
  "changelog.entries.persona-banner-framing.title":
    "Persona banners, framed the way you framed them",
  "changelog.entries.persona-banner-framing.body":
    "Banners reframe at 3:1, the shape they paint at, so the page keeps what you centred, and upload sharper.",
  "changelog.entries.card-check-page-rebuild.title":
    "The card check page now shows the member\u2019s photo",
  "changelog.entries.card-check-page-rebuild.body":
    "A check returns the card itself: name, pronouns, community, role, number and photo; a failed card says why.",
  "changelog.entries.persona-rights-footer-once.title":
    "One copyright notice per persona page",
  "changelog.entries.persona-rights-footer-once.body":
    "The notice appears once at the end, for all the persona's work; a single poem or artwork still shows its own.",
  "changelog.entries.community-card-live-preview.title":
    "See your community's card while you edit it",
  "changelog.entries.community-card-live-preview.body":
    "The edit dialog draws your card beside the form as you type, so you see a cover crop or short tagline first.",

  "changelog.entries.card-co-owner-role.title":
    "Membership cards name co-owners correctly",
  "changelog.entries.card-co-owner-role.body":
    "Co-owner prints on the card, the holders panel and the scan page, and promoting someone updates it at once.",

  "changelog.entries.profile-community-cards.title":
    "Your communities look the same on your profile as on the communities page",
  "changelog.entries.profile-community-cards.body":
    "They use the communities page card: cover, faces, description, tags, this week's activity and your role badge.",

  "changelog.entries.profile-places-directory-cards.title":
    "Your places look the same on your profile as in the directory",
  "changelog.entries.profile-places-directory-cards.body":
    "They use the local directory card: cover photo, badges, category, tags and today's hours.",

  "changelog.entries.community-co-owners.title":
    "Owners can share a community with a co-owner",
  "changelog.entries.community-co-owners.body":
    "In Mod tools, make any member a co-owner to share requests, moderation and settings; take it back any time.",

  "changelog.entries.card-art-counted-as-in-use.title":
    "Members card artwork now counts as an image in use",
  "changelog.entries.card-art-counted-as-in-use.body":
    "The crest and background picked for a members card count as images in use and link back to the community.",

  "changelog.entries.community-house-rules.title":
    "House rules now come with the invitation",
  "changelog.entries.community-house-rules.body":
    "Join by reading and agreeing to the rules first; if they change, everyone inside is asked once to reread.",
  "changelog.entries.community-removal-bars-return.title":
    "Being removed from a community now means it",
  "changelog.entries.community-removal-bars-return.body":
    "A removed member is barred from coming right back; mods can leave the door open and lift any bar in Mod tools.",
  "changelog.entries.community-announcements.title":
    "Owners can say something that carries",
  "changelog.entries.community-announcements.body":
    "Owners, co-owners and moderators can post an announcement that pins to the top and reaches every member.",
  "changelog.entries.community-notification-levels.title":
    "Choose how much each community reaches you",
  "changelog.entries.community-notification-levels.body":
    "Set each community to everything, announcements only, mentions only or muted from the tab row.",
  "changelog.entries.community-invites-any-time.title":
    "Invite people to your community any time",
  "changelog.entries.community-invites-any-time.body":
    "Invite from Mod tools any time; an invitation is a message, and joining stays the other person's decision.",
  "changelog.entries.community-join-review-context.title":
    "Reviewing a join request shows you the person",
  "changelog.entries.community-join-review-context.body":
    "Requests carry pronouns, time on QueerPulse, shared connections and communities, and a profile link.",
  "changelog.entries.community-resources-shelf.title":
    "A real shelf for a community's links",
  "changelog.entries.community-resources-shelf.body":
    "Owners, co-owners and moderators build a reorderable shelf of links that shows on the About tab.",
  "changelog.entries.community-co-ownership.title":
    "Co-owners, and a way to flag an absent owner",
  "changelog.entries.community-co-ownership.body":
    "A co-owner shares the daily powers, and moderators can ask platform staff to look when an owner goes quiet.",
  "changelog.entries.community-governance-history.title":
    "Every community can see its own history",
  "changelog.entries.community-governance-history.body":
    "Owners, co-owners and moderators can read role changes, removals, lifted bans, pauses and transfers.",
  "changelog.entries.community-public-teaser.title":
    "Share a community with someone outside",
  "changelog.entries.community-public-teaser.body":
    "Owners can turn on a short public page for signed-out visitors that never shows members or posts.",
  "changelog.entries.community-place-and-language.title":
    "Find communities near you, in your language",
  "changelog.entries.community-place-and-language.body":
    "Communities can say where they meet and which languages they use, and Discover filters on both.",
  "changelog.entries.community-welcome-and-search.title":
    "A welcome on arrival, and search inside a community",
  "changelog.entries.community-welcome-and-search.body":
    "Owners can write a greeting new members see once, and a community's posts are searchable across its history.",
  "changelog.entries.community-insight-trends.title":
    "Community stats now show direction",
  "changelog.entries.community-insight-trends.body":
    "The owner's stats panel adds twelve weeks of members and posts, as whole-community totals only.",
  "changelog.entries.community-pause-reason.title":
    "A paused community explains itself honestly",
  "changelog.entries.community-pause-reason.body":
    "The pause banner names which of the three reasons applies, when the pause started, and any moderator's note.",
  "changelog.entries.community-card-covers.title":
    "Communities show their photo",
  "changelog.entries.community-card-covers.body":
    "The cover photo is now the card header, category and access on a dark wash, and every card is the same height.",
  "changelog.entries.community-founded-month.title":
    "Founded, down to the month",
  "changelog.entries.community-founded-month.body":
    "The community page names the founding month as well as the year, written the way your language writes it.",
  "changelog.entries.card-text-legibility.title":
    "Cards you can read across a room",
  "changelog.entries.card-text-legibility.body":
    "Owners pick how a card darkens its background: a panel behind the names, a shade top and bottom, or a veil.",
  "changelog.entries.my-communities-cards.title":
    "Your communities, as communities",
  "changelog.entries.my-communities-cards.body":
    "Your own communities open the page as full cards, each showing how many people were around this week.",
  "changelog.entries.cards-load-whole.title": "Your card arrives in one piece",
  "changelog.entries.cards-load-whole.body":
    "A membership card waits for flag, crest and photo before it shows, with a placeholder holding its shape.",
  "changelog.entries.pronouns-on-membership-cards.title":
    "Pronouns on a membership card",
  "changelog.entries.pronouns-on-membership-cards.body":
    "A community can print profile pronouns beside each name on the card, and any member can switch their own off.",
  "changelog.entries.printed-membership-cards.title":
    "Membership cards you can print",
  "changelog.entries.printed-membership-cards.body":
    "Print a sheet you cut and fold with the same code as the phone card; a replaced card voids every printed copy.",
  "changelog.entries.profile-back-to-origin.title":
    "The way out of a profile goes back where you were",
  "changelog.entries.profile-back-to-origin.body":
    "The link above a profile names the page you came from and lands you at the spot in the list you tapped.",

  "changelog.entries.card-holder-open-card.title":
    "Open a member's card from the holder list",
  "changelog.entries.card-holder-open-card.body":
    "Any row opens that member's real card at full size, with pause, revoke and reinstate on the open card.",

  "changelog.entries.card-photo-legibility.title":
    "Photos that stay readable on any card",
  "changelog.entries.card-photo-legibility.body":
    "Photo and crest get a two-tone edge and a soft shadow, so they hold up on a flag, a photo or a flat colour.",

  "changelog.entries.card-member-photos.title":
    "Photo membership cards, with the last word left to the member",
  "changelog.entries.card-member-photos.body":
    "Profile photos can go on cards so a door can match card to person, and any member can switch their own off.",

  "changelog.entries.card-two-sides.title":
    "Your membership card now has a back, and a front worth looking at",
  "changelog.entries.card-two-sides.body":
    "The front holds flag or colour, crest and your name; the back holds a large code, card number, dates and role.",

  "changelog.entries.cohost-invite-copy.title":
    "Co-host invites read like words again, and Portuguese weeks start on Monday",
  "changelog.entries.cohost-invite-copy.body":
    "Roles, commitments, expired links and the notification read properly, and Portuguese pickers start on Monday.",

  "changelog.entries.card-backgrounds.title":
    "Put a flag, or your own photo, on your community's card",
  "changelog.entries.card-backgrounds.body":
    "Choose one of thirteen pride flags or upload a photo; a fixed scrim keeps the code scannable over it.",

  "changelog.entries.card-designer.title":
    "A real design tool for your community's membership card",
  "changelog.entries.card-designer.body":
    "A full-width canvas with a big live preview, miniature style cards, a light and dark check and expiry date.",

  "changelog.entries.membership-cards.title":
    "Communities can now give you a membership card",
  "changelog.entries.membership-cards.body":
    "A community you belong to can issue a card, covered until you show it, verified by scanning the code.",

  "changelog.entries.push-preview-privacy.title":
    "Hide what your notifications say on a locked screen",
  "changelog.entries.push-preview-privacy.body":
    "A switch under phone notifications keeps sender and text off the lock screen; only the arrival shows.",

  "changelog.entries.honest-success-states.title":
    "Buttons stopped saying things worked when they had not",
  "changelog.entries.honest-success-states.body":
    "Actions now wait for the server's real answer before confirming, and put your content back if the save fails.",

  "changelog.entries.reports-really-filed.title":
    "Reports that fail now say so",
  "changelog.entries.reports-really-filed.body":
    "Every report path confirms only once the report is filed, and keeps what you wrote on screen to try again.",

  "changelog.entries.message-previews-and-drafts.title":
    "Messages you send before a chat exists no longer disappear",
  "changelog.entries.message-previews-and-drafts.body":
    "The first message in a new conversation now arrives, and drafts are kept per account on a shared device.",

  "changelog.entries.moderation-holds.title":
    "Moderator decisions can no longer be undone by the author",
  "changelog.entries.moderation-holds.body":
    "Deletions record who made them, so only a moderator undoes a takedown, and a won appeal puts the content back.",

  "changelog.entries.housing-listings-stay-reviewed.title":
    "Edits to a live listing go back through review",
  "changelog.entries.housing-listings-stay-reviewed.body":
    "Editing the moderated parts of a live listing returns it to review, and asking for a viewing needs the pledge.",

  "changelog.entries.article-titles-render-plain.title":
    "Magazine headlines with an ampersand read properly again",
  "changelog.entries.article-titles-render-plain.body":
    "Headlines are stored as plain text, so & reads properly on the article, its cards and the share preview.",

  "changelog.entries.communities-hub-hero-restore.title":
    "Communities got its welcome back",
  "changelog.entries.communities-hub-hero-restore.body":
    "It sits right under the nav with a title, a line about the space, and the My communities and Discover switch.",

  "changelog.entries.community-tags-discovery.title":
    "Find communities through tags and connections",
  "changelog.entries.community-tags-discovery.body":
    "A community page shows similar communities by shared tags, and Discover surfaces where your connections are.",

  "changelog.entries.community-tags.title": "Communities can now add tags",
  "changelog.entries.community-tags.body":
    "The people who run a community pick up to 8 tags from a curated list; they show on cards and filter Discover.",

  "changelog.entries.account-menu-install-app.title":
    "Install the app from your account menu",
  "changelog.entries.account-menu-install-app.body":
    'On a phone, the account menu has an "Install the app" row with steps for your device, hidden once installed.',

  "changelog.entries.member-directory-filter-crossfade.title":
    "Smoother filtering in the member directory",
  "changelog.entries.member-directory-filter-crossfade.body":
    "Changing a filter cross-fades the grid between results; with reduced motion, results swap instantly.",

  "changelog.entries.excerpt-line-editor-reorder.title":
    "A cleaner way to write and reorder page lines",
  "changelog.entries.excerpt-line-editor-reorder.body":
    "Each excerpt line gets a full-width row: drag the handle or use the arrows to reorder, tap to remove one.",

  "changelog.entries.collaborator-member-picker.title":
    "Credit collaborators by searching for members",
  "changelog.entries.collaborator-member-picker.body":
    "Type a name or handle, pick the member from the list, and they appear as a tag you can remove.",

  "changelog.entries.unified-searchable-select.title":
    "Dropdown menus you can type to search",
  "changelog.entries.unified-searchable-select.body":
    "Type to filter a long list of categories, languages or neighbourhoods; multi-choice picks show as tags.",

  "changelog.entries.persona-date-month-picker.title":
    "Pick a month and year for your work, no more typing it out",
  "changelog.entries.persona-date-month-picker.body":
    "Persona item dates use a month-and-year picker in your language; dates you typed by hand stay as they were.",

  "changelog.entries.unified-date-picker.title":
    "A new date picker across the app, friendlier and fully keyboard-accessible",
  "changelog.entries.unified-date-picker.body":
    "Every date and time field shares one calendar you can type into or jump through by month and year.",

  "changelog.entries.protect-your-work.title": "Protect your work",
  "changelog.entries.protect-your-work.body":
    "Published pieces carry a copyright line, a downloadable authorship record and restorable version history.",

  "changelog.entries.verification-signals-bulk-keyboard.title":
    "Reviewers can spot duplicates, act in bulk, and fly through the queue",
  "changelog.entries.verification-signals-bulk-keyboard.body":
    "Requests show account age, past rejections and a flag when a phone or reference appears on two accounts.",

  "changelog.entries.verification-request-review.title":
    "Request verification, and see where it stands",
  "changelog.entries.verification-request-review.body":
    "Send an email, phone or ID request with a short note, follow it from submitted to a decision, and appeal.",

  "changelog.entries.verification-audit-trail.title":
    "You'll know when your verification status changes",
  "changelog.entries.verification-audit-trail.body":
    "A change to your level sends a notification with the reason, and the console records who decided what.",

  "changelog.entries.community-safety-enforcement.title":
    "Community safety settings that actually do something",
  "changelog.entries.community-safety-enforcement.body":
    "A second vouch is required before someone joins, and auto-freeze pauses posts and joins on a serious report.",

  "changelog.entries.community-settings-persist.title":
    "Community settings that actually save",
  "changelog.entries.community-settings-persist.body":
    "Settings opens name, description, membership mode and rules, and the two safety toggles survive a reload.",

  "changelog.entries.community-health-explainer.title":
    "See exactly how a community's health score is worked out",
  "changelog.entries.community-health-explainer.body":
    "A \"How it's calculated\" view shows the four weighted signals, the community's own numbers and the score bands.",

  "changelog.entries.modals-cover-full-screen.title":
    "Pop-up dialogs now dim the whole screen",
  "changelog.entries.modals-cover-full-screen.body":
    "The dimmed backdrop covers the whole window and the dialog sits centred, on every layout.",

  "changelog.entries.inbox-menu-dropdown-visibility.title":
    "The chat actions menu now shows up properly",
  "changelog.entries.inbox-menu-dropdown-visibility.body":
    "The menu opens above the next chat, so Pin, Favourite and Delete are visible.",

  "changelog.entries.member-directory-filters-fix.title":
    "Member directory filters now actually filter",
  "changelog.entries.member-directory-filters-fix.body":
    "Open to, Where they're based, What they do, Profession, Member age and Languages now work for real.",

  "changelog.entries.directory-ownership-claims.title":
    "Real ownership for the local directory",
  "changelog.entries.directory-ownership-claims.body":
    "The “verified queer-owned” badge means a moderator confirmed it; claim a listing for a business you run.",

  "changelog.entries.session-expired-toast-fix.title":
    "Fixed a false “session expired” message",
  "changelog.entries.session-expired-toast-fix.body":
    "It appears only when you actually had a session that ran out.",

  "changelog.entries.join-request-form-fix.title":
    "Cleaned up the community join request form",
  "changelog.entries.join-request-form-fix.body":
    "The email field is gone, and “how involved would you like to be” shares a step with your note to the mods.",

  "changelog.entries.community-pulse-and-insights.title":
    "Communities now show their real events, discussions, and volunteer opportunities",
  "changelog.entries.community-pulse-and-insights.body":
    "The Events tab lists real upcoming events, the sidebar shows recent discussions, and mods get insights.",
  "changelog.entries.onboarding-identity-and-notifications.title":
    "Onboarding now asks for pronouns and notification preferences",
  "changelog.entries.onboarding-identity-and-notifications.body":
    "Setup has optional steps for pronouns, a short bio and notifications, then points you to Getting Started.",

  "changelog.entries.getting-started-vouch-fix.title":
    "Fixed the “vouch for someone” checklist step",
  "changelog.entries.getting-started-vouch-fix.body":
    "It completes only once you have vouched for someone; being vouched for through an invite was ticking it off.",

  "changelog.entries.admin-invite-quota-controls.title":
    "Admins can set invite quotas per member",
  "changelog.entries.admin-invite-quota-controls.body":
    "The invite oversight page raises or lowers how many invites a specific member can send each month.",

  "changelog.entries.invite-approval-email.title":
    "Invite approvals now send themselves",
  "changelog.entries.invite-approval-email.body":
    "Approving a request emails the applicant their invite link at once; reviewers can still copy it by hand.",

  "changelog.entries.join-request-mutual-member-field.title":
    "Naming a member who can vouch for you is now a real match",
  "changelog.entries.join-request-mutual-member-field.body":
    "The “member who can vouch for you” field is sent on its own, so a reviewer can match it directly.",

  "changelog.entries.post-opportunity-team-picker.title":
    "Posting an opportunity now fills in your own details",
  "changelog.entries.post-opportunity-team-picker.body":
    "Team and contact fills in your handle and partner slug; team members come from a picker of your connections.",

  "changelog.entries.side-quests-getting-started.title":
    "Side quests once you're all set",
  "changelog.entries.side-quests-getting-started.body":
    "Each badge you still lack gets a button to where you earn it, plus any unclaimed perk; four new badges too.",

  // Corrected on 26 Aug 2026. This entry described a send that no code path
  // ever performed. It was wrong on the day it was published.
  "changelog.entries.join-request-invite-email.title":
    "Correction: approved applicants were never emailed an invite",
  "changelog.entries.join-request-invite-email.body":
    "QueerPulse sends no email: approval mints the invite link in the review queue, and a reviewer passes it on.",
  "changelog.entries.article-editor-header-and-send-on.title":
    "Article editor header fixed, and Send on now works",
  "changelog.entries.article-editor-header-and-send-on.body":
    "The toolbar sits flush against the top of the screen, and “Send on” moves the piece to its next stage.",
  "changelog.entries.gathering-rsvp-fix.title":
    "RSVP buttons now confirm your spot",
  "changelog.entries.gathering-rsvp-fix.body":
    "“I'm going” confirms right away, with a toast and a Cancel RSVP option in the same spot.",
  "changelog.entries.add-to-calendar-modal.title":
    "Add events to your calendar",
  "changelog.entries.add-to-calendar-modal.body":
    "A picker offers Google Calendar or a .ics file that works with Apple Calendar, Outlook and most other apps.",
  "changelog.entries.recognition-xp.title": "Earn XP, levels, and badges",
  "changelog.entries.recognition-xp.body":
    "Your checklist, communities, events and connections all earn experience; track it on the Badges page.",

  "changelog.entries.governance-editable-finances.title":
    "Editable finance figures, with a note on where each number comes from",
  "changelog.entries.governance-editable-finances.body":
    "Admins can correct the Finances tab figures, each tagged as placeholder, admin entry or calculated value.",

  "changelog.entries.push-devices-list.title":
    "See and remove every device getting your push notifications",
  "changelog.entries.push-devices-list.body":
    "Settings lists every device registered for push under Notifications; remove any you do not recognise.",

  "changelog.entries.admin-sitewide-announcement.title":
    "Admins can post a sitewide announcement banner",
  "changelog.entries.admin-sitewide-announcement.body":
    "Every visitor sees it, with optional auto-expiry; a member can dismiss it, and an edit brings it back.",

  "changelog.entries.admin-reports-page.title":
    "New consolidated admin Reports page",
  "changelog.entries.admin-reports-page.body":
    "Growth, report volume, community health and governance finances, with a 4 to 26 week range and CSV export.",

  "changelog.entries.magazine-sections-browse.title":
    "Browse the magazine by section",
  "changelog.entries.magazine-sections-browse.body":
    "A Sections page groups every article and issue by editorial section: Features, Interview, Essays and the rest.",

  // Corrected on 26 Aug 2026. This entry announced a real send that never
  // reached anybody; the correction stays in place of a deletion so the record
  // shows what readers were told.
  "changelog.entries.magazine-digest-real-send.title":
    "Correction: issue digests never really sent",
  "changelog.entries.magazine-digest-real-send.body":
    "QueerPulse sends no email, so no digest ever reached an inbox; the desk still assembles an issue's digest.",

  "changelog.entries.magazine-deck-convert-to-article.title":
    "Decks can convert into articles",
  "changelog.entries.magazine-deck-convert-to-article.body":
    "The deck editor carries text, images and stat slides into an article, and flags interactive slides for you.",

  "changelog.entries.magazine-writer-read-brief.title":
    "Writers can read their actual assignment brief",
  "changelog.entries.magazine-writer-read-brief.body":
    "“Read the brief” opens the real brief: the angle, what to include and avoid, the rate, and who commissioned.",

  "changelog.entries.admin-trust-network-cite-evidence.title":
    "Admins can cite evidence from the trust network graph",
  "changelog.entries.admin-trust-network-cite-evidence.body":
    "“Cite” writes a real note describing the vouch relationship to the member's audit trail, ready for review.",

  "changelog.entries.admin-trust-network-ring-detection.title":
    "Trust network ring detection is now a real graph analysis",
  "changelog.entries.admin-trust-network-ring-detection.body":
    "The flag comes from clusters of new accounts vouching only for each other, with no vouch from outside.",

  "changelog.entries.admin-reporter-credibility.title":
    "Moderation queue now shows reporter history alongside reported-party history",
  "changelog.entries.admin-reporter-credibility.body":
    "Each report shows how many the reporter has filed and how many were dismissed, next to the reported member's.",

  "changelog.entries.admin-housing-moderator-role.title":
    "New Housing-only moderator staff role",
  "changelog.entries.admin-housing-moderator-role.body":
    "The role covers Housing listings and groups without the full platform Moderator tier.",

  "changelog.entries.gatherings-manage-attendees-remove-promote.title":
    "Hosts can now remove a guest or promote from the waitlist",
  "changelog.entries.gatherings-manage-attendees-remove-promote.body":
    "On Attendees, removing a guest frees their spot, and Promote pulls a chosen waitlisted guest up, out of turn.",

  "changelog.entries.myevents-calendar-feed-subscribe.title":
    "Subscribe to your events in Google or Apple Calendar",
  "changelog.entries.myevents-calendar-feed-subscribe.body":
    "“Subscribe to your feed” in My Events copies a private link that keeps Google or Apple Calendar up to date.",

  "changelog.entries.gatherings-recap-more-from-host.title":
    "Recaps now point you to more from the same host",
  "changelog.entries.gatherings-recap-more-from-host.body":
    "A recap page lists a few upcoming events from the same host, so you can book the next one from there.",

  "changelog.entries.myevents-rsvp-actions-real.title":
    "My Events actions now actually update your RSVP",
  "changelog.entries.myevents-rsvp-actions-real.body":
    "Maybe, going, accepting or declining an invite, and leaving a waitlist all write to your real RSVP.",

  "changelog.entries.myevents-block-host-real.title":
    '"Block the host" from My Events now really blocks them',
  "changelog.entries.myevents-block-host-real.body":
    "The block option in an event card's menu uses the same block as everywhere else on QueerPulse.",

  "changelog.entries.myevents-reminder-indicator-honest.title":
    "The reminder bell on event cards is now a status, not a toggle",
  "changelog.entries.myevents-reminder-indicator-honest.body":
    "Reminders go to everyone going or maybe going, timed by the reminder lead you set in Preferences.",

  "changelog.entries.gatherings-edit-date-time-fix.title":
    "Editing an event's date and time now actually reschedules it",
  "changelog.entries.gatherings-edit-date-time-fix.body":
    "The date field in Edit details saves a real date, and everyone with an RSVP is told about the change.",

  "changelog.entries.gatherings-cancelled-page-real-content.title":
    "A cancelled event's page now shows the real event",
  "changelog.entries.gatherings-cancelled-page-real-content.body":
    "The cancellation notice carries the real title, date, host and venue of the event that was called off.",

  "changelog.entries.gatherings-cohost-roster-visible.title":
    "Hosts can now see who's already co-hosting",
  "changelog.entries.gatherings-cohost-roster-visible.body":
    "The cohost panel in the manage dashboard lists the people already cohosting your event.",

  "changelog.entries.gatherings-remove-pricing-step.title":
    "Removed the pricing step from creating an event",
  "changelog.entries.gatherings-remove-pricing-step.body":
    "QueerPulse handles no payments, so the ticket-pricing step is gone from the create wizard.",

  "changelog.entries.messages-message-requests.title":
    "Message someone new, right from your inbox",
  "changelog.entries.messages-message-requests.body":
    "A first message from New Message arrives as a request the person accepts or declines, in a new Requests tab.",

  "changelog.entries.messages-mute-conversation.title":
    "Mute a chat's notifications",
  "changelog.entries.messages-mute-conversation.body":
    "Mute sits beside Pin and Favorite; a muted chat keeps its place in the inbox and stops push notifications.",

  "changelog.entries.messages-search-in-chat.title":
    "Search inside a single conversation",
  "changelog.entries.messages-search-in-chat.body":
    "Open a chat and tap the search icon to search that conversation on its own.",

  "changelog.entries.governance-proposals-voting.title":
    "Governance decisions now go to a real community vote",
  "changelog.entries.governance-proposals-voting.body":
    "Removing a council seat needs two thirds, outside funding a majority, with a live tally on Governance.",

  "changelog.entries.governance-figures-honesty.title":
    "Governance's active-member count is now live",
  "changelog.entries.governance-figures-honesty.body":
    "The figure is counted from real accounts, and the page says the team reports finance figures each quarter.",

  "changelog.entries.communities-sister-demo-only.title":
    "Sister-community suggestions stay in demo mode",
  "changelog.entries.communities-sister-demo-only.body":
    'Sister-community and "also in" suggestions run on sample data, so they appear only in the demo.',

  "changelog.entries.communities-category-filter.title":
    "Community category filters work past the first page",
  "changelog.entries.communities-category-filter.body":
    "Category filtering asks the server for matches, so it keeps working once you scroll past the first page.",

  "changelog.entries.communities-archive-reversible.title":
    "Archived communities can be brought back",
  "changelog.entries.communities-archive-reversible.body":
    "Admins can unarchive a community, so archiving one by mistake is reversible.",

  "changelog.entries.changemakers-nomination-reason.title":
    "Changemaker nominations now ask for the sentence they promise",
  "changelog.entries.changemakers-nomination-reason.body":
    "The form has a real field for your sentence about the person, and reviewers can read what you wrote.",

  "changelog.entries.changemakers-nomination-review.title":
    "Changemaker nominations get a real answer",
  "changelog.entries.changemakers-nomination-review.body":
    "Admins can approve or dismiss a nomination, and you are notified of the decision.",

  "changelog.entries.changemakers-connect-honest.title":
    'A Changemaker profile\'s "Connect" button is honest about what it does',
  "changelog.entries.changemakers-connect-honest.body":
    "No member account sits behind a Changemaker profile, so Connect sends you to the general contact channel.",

  "changelog.entries.moderation-assign-to-me.title":
    "Moderators can claim reports in the queue",
  "changelog.entries.moderation-assign-to-me.body":
    'Claim or release a report from the report drawer, and the "Assigned to me" filter reflects real claims.',

  "changelog.entries.moderation-report-history-link.title":
    "See a member's full report history from the queue",
  "changelog.entries.moderation-report-history-link.body":
    'The "prior reports" count on a report links to every other report about that person.',

  "changelog.entries.moderation-resolution-detail.title":
    "Resolved reports show what actually happened",
  "changelog.entries.moderation-resolution-detail.body":
    'Each shows who resolved it, what they decided and when, and "Closed X ago" counts from the resolution time.',

  "changelog.entries.moderation-sla-overdue.title":
    "Overdue reports are flagged in the queue",
  "changelog.entries.moderation-sla-overdue.body":
    "Each report's response deadline shows in the queue, with an overdue badge once it passes.",

  "changelog.entries.moderation-bulk-actions-expanded.title":
    "Bulk moderation now covers warn, suspend, and ban",
  "changelog.entries.moderation-bulk-actions-expanded.body":
    "Suspend comes with a duration picker, and a wave of coordinated reports can be cleared in one pass.",

  "changelog.entries.moderation-appeal-integrity.title":
    "Appeal reviews show the real evidence, and can't be self-reviewed",
  "changelog.entries.moderation-appeal-integrity.body":
    "Reported content sits beside the moderator's summary, and whoever decided the case cannot review the appeal.",

  "changelog.entries.forum-write-rate-limit.title":
    "Forum posting gets its own rate limit",
  "changelog.entries.forum-write-rate-limit.body":
    "Threads, replies and votes now carry their own abuse guard, matching what communities already had.",

  "changelog.entries.forum-first-post-accuracy.title":
    'The "first post" prompt checks your real history',
  "changelog.entries.forum-first-post-accuracy.body":
    "The invitation checks whether you have ever posted, so regulars stop being greeted as newcomers.",

  "changelog.entries.forum-lock-reason.title": "Locked threads can say why",
  "changelog.entries.forum-lock-reason.body":
    "A moderator can add a short reason when locking, and it shows in the locked banner.",

  "changelog.entries.forum-shareable-filters.title":
    "Forum category and sort survive a refresh",
  "changelog.entries.forum-shareable-filters.body":
    "Picking a category or sort tab updates the page link, so a refresh or a shared link keeps your view.",

  "changelog.entries.forum-search-hint.title":
    "Forum search now says what it searches",
  "changelog.entries.forum-search-hint.body":
    "A short hint under the search box explains that it matches thread titles.",

  "changelog.entries.forum-most-helpful-real.title":
    '"Most helpful" sort reflects real votes',
  "changelog.entries.forum-most-helpful-real.body":
    "Sorting replies by most helpful uses real upvotes everywhere, and the top-voted reply carries the star badge.",

  "changelog.entries.recognition-locked-badges-honest.title":
    "The badge case only shows badges you can actually earn",
  "changelog.entries.recognition-locked-badges-honest.body":
    "A few locked badges led nowhere; they stay hidden until there is a real way to earn them.",

  "changelog.entries.recognition-vouch-perk-copy.title":
    '"Vouch access" perk description matches reality',
  "changelog.entries.recognition-vouch-perk-copy.body":
    "Vouching never had a level requirement, so the perk case now says every active member can vouch from day one.",

  "changelog.entries.recognition-visible-on-profiles.title":
    "See other members' level and badges",
  "changelog.entries.recognition-visible-on-profiles.body":
    "Level and badges now show on other members' profiles, so recognition is a visible signal between members.",

  "changelog.entries.vouch-daily-cap.title":
    "A daily cap on vouches, to keep the signal meaningful",
  "changelog.entries.vouch-daily-cap.body":
    "Alongside the cooldown between vouches, a generous daily cap keeps the signal's weight over time.",

  "changelog.entries.magazine-article-publish-schedule.title":
    "Publish and schedule articles for real",
  "changelog.entries.magazine-article-publish-schedule.body":
    "Publish and Schedule in the article editor now work: your piece goes live at once or at a time you pick.",

  "changelog.entries.magazine-writer-draft-paste-fix.title":
    'Pasting a draft into "File a draft" no longer loses it',
  "changelog.entries.magazine-writer-draft-paste-fix.body":
    "Pasted draft text flows into the article editor as real paragraphs, ready to keep shaping.",

  "changelog.entries.magazine-live-discovery.title":
    "The magazine now has somewhere to browse",
  "changelog.entries.magazine-live-discovery.body":
    "The front, issue archive and author pages run on real data, and a new authors directory lists every writer.",

  "changelog.entries.culture-submissions-real.title":
    "Club, Showcase, and Radio submissions are now real",
  "changelog.entries.culture-submissions-real.body":
    "Suggesting a pick, posting a commission project, submitting showcase work and sending a playlist now save.",

  "changelog.entries.culture-radio-honest.title":
    "Radio's controls tell the truth",
  "changelog.entries.culture-radio-honest.body":
    "Play and skip reflect what is actually live, and Become a curator opens the real playlist-submission form.",

  "changelog.entries.newsletter-unsubscribe.title":
    "The newsletter signup is gone",
  "changelog.entries.newsletter-unsubscribe.body":
    "QueerPulse sends no email, so the newsletter signup and its unsubscribe page are removed.",

  "changelog.entries.resources-crisis-hotline-coverage.title":
    "Crisis hotlines now show on every crisis-adjacent resource page",
  "changelog.entries.resources-crisis-hotline-coverage.body":
    "Legal, Trans Healthcare, Harm Reduction, Sexual Health, Safety and Mental Health carry the Wellbeing strip.",

  "changelog.entries.resources-library-consolidated.title":
    "Resources home is now backed by real guide data",
  "changelog.entries.resources-library-consolidated.body":
    "The Resources home shows the same real guides as the rest of the app, with freshness tracked per guide.",

  "changelog.entries.resources-guide-freshness.title":
    "Guides now show when they were last checked",
  "changelog.entries.resources-guide-freshness.body":
    'Every guide card shows the date an editor last verified it, or an honest "not yet verified".',

  "changelog.entries.resources-suggest-edit-expanded.title":
    "Suggest an edit, beyond the Glossary",
  "changelog.entries.resources-suggest-edit-expanded.body":
    "It now opens from Legal, Trans Healthcare, Harm Reduction, Mental Health and the guide library too.",

  "changelog.entries.directory-review-reporting.title":
    "Report a single review in the local directory",
  "changelog.entries.directory-review-reporting.body":
    "Every review on a business page has a Report action; a moderator handles it like any other report.",

  "changelog.entries.directory-search-pagination.title":
    "Faster, more complete search in the local directory",
  "changelog.entries.directory-search-pagination.body":
    "Search filters on our servers and loads more places as you scroll, so a broad search reaches the real count.",

  "changelog.entries.directory-edit-suggestions-applied.title":
    "Accepted listing corrections now actually update the listing",
  "changelog.entries.directory-edit-suggestions-applied.body":
    "An accepted fix to hours, address, phone, website or description updates the listing and notifies its owner.",

  "changelog.entries.housing-my-listings.title":
    "Manage the room or place you posted, from your own My Listings page",
  "changelog.entries.housing-my-listings.body":
    "Edit, mark filled, extend or take down; a listing expires on its own after a couple of months untouched.",

  "changelog.entries.appeal-outcome-tracking.title":
    "Appeal outcomes now show your real status",
  "changelog.entries.appeal-outcome-tracking.body":
    "The outcome page reads straight from the moderator's decision: upheld, overturned, or awaiting review.",

  "changelog.entries.quickexit-more-pages.title":
    "Quick exit is available on more safety pages",
  "changelog.entries.quickexit-more-pages.body":
    "The quick-exit button also appears on Block & Mute, both appeal pages and Safe Space listings.",

  "changelog.entries.legal-links-reconciled.title":
    "Every legal document is now listed in both the footer and the menu",
  "changelog.entries.legal-links-reconciled.body":
    "Footer and About menu now share the same set: privacy, terms, cookies, imprint, guidelines and data requests.",

  "changelog.entries.hate-crime-resources-linked.title":
    "Hate Crime Resources is now linked from the footer",
  "changelog.entries.hate-crime-resources-linked.body":
    "It sits in the footer's Support column, next to Legal Aid and Report & Safety.",

  "changelog.entries.listing-quick-edit.title":
    "Quick edit for your directory listing",
  "changelog.entries.listing-quick-edit.body":
    "Places in your account edits blurb, hours note, phone and website in place; the full editor is a click away.",

  "changelog.entries.topics-follow-notifications-and-directory.title":
    "Following a topic now actually notifies you, plus a new Topics directory",
  "changelog.entries.topics-follow-notifications-and-directory.body":
    "You hear when a thread is posted with a followed tag, and a Topics page in the Community menu lists them all.",

  "changelog.entries.search-topics-real-results.title":
    "Topics now show up in global search",
  "changelog.entries.search-topics-real-results.body":
    'Hashtag topics appear alongside members and communities, and any overflowing category offers a "See all" link.',

  "changelog.entries.feed-connections-tab.title":
    'A new "Connections" tab in your feed',
  "changelog.entries.feed-connections-tab.body":
    "Posts, forum threads and events from your connections, gathered in one place in the feed's tab bar.",

  "changelog.entries.connections-report-now-files.title":
    "Fixed: Reporting a connection now files a real report",
  "changelog.entries.connections-report-now-files.body":
    "Report in a connection's options menu opens the usual reason and detail form and reaches the moderation team.",

  "changelog.entries.getting-started-xp-not-awarded-fix.title":
    "Fixed: Getting Started XP not showing up",
  "changelog.entries.getting-started-xp-not-awarded-fix.body":
    "Your level updates promptly as you complete steps, and each finished step shows the XP it earned.",

  "changelog.entries.badges-levels-v2-redesign.title":
    "Badges & levels redesigned",
  "changelog.entries.badges-levels-v2-redesign.body":
    "A level dial, the badges you are closest to, a filterable badge case, seasonal badges and your XP sources.",

  "changelog.entries.listing-preview-matches-card.title":
    "The listing preview now matches your real directory card",
  "changelog.entries.listing-preview-matches-card.body":
    'The preview is the exact directory card, cover included, with an "Add cover photo" shortcut if you have none.',

  "changelog.entries.profile-shapings-editor.title":
    'Edit your "What shaped me" section',
  "changelog.entries.profile-shapings-editor.body":
    "Add and edit the film, book, song and moment that shaped you from your profile, beside your other lists.",

  "changelog.entries.xp-breakdown.title": "See what earned your XP",
  "changelog.entries.xp-breakdown.body":
    "Getting Started shows your top XP sources; the Badges page breaks down each source and what is still open.",

  "changelog.entries.profile-hero-rail-redesign.title":
    "Profile hero and rail redesigned",
  "changelog.entries.profile-hero-rail-redesign.body":
    "Trust signals like verified, staff and vouch count come with a plain-language explainer, plus a section nav.",
  "changelog.entries.profile-rail-stats-redesign.title":
    "Your profile stats, at a glance",
  "changelog.entries.profile-rail-stats-redesign.body":
    "Connections and vouches show as labeled numbers, and privacy controls moved to a settings menu next to Edit.",
  "changelog.entries.profile-who-sees-what-controls.title":
    "Choose exactly who sees what on your profile",
  "changelog.entries.profile-who-sees-what-controls.body":
    '"Who sees what" holds presets, photo, neighbourhood and voucher switches, and hiding from specific people.',
  "changelog.entries.profile-your-data-panel.title":
    'A "Your data" panel for your account',
  "changelog.entries.profile-your-data-panel.body":
    "Download all QueerPulse holds on you, step away, request erasure with 30 days' grace, or file a data request.",
  "changelog.entries.profile-board-work-name-qr-updates.title":
    "Board posts can be marked found, work entries get a second link, and more",
  "changelog.entries.profile-board-work-name-qr-updates.body":
    "Mark a board post as found, record your name's pronunciation, write a Portuguese bio, and open your QR code.",

  "changelog.entries.gathering-venue-directory-link.title":
    "Link an event's venue to its local directory listing",
  "changelog.entries.gathering-venue-directory-link.body":
    "Search the local directory when setting the venue and pick a real business, so the name links to its listing.",
  "changelog.entries.add-to-calendar-picker-redesign.title":
    "Add to calendar now offers Google, Apple, Outlook, and Yahoo",
  "changelog.entries.add-to-calendar-picker-redesign.body":
    "The picker has a row for each service and uses the event's listed timezone, so times land right.",
  "changelog.entries.local-directory-card-redesign.title":
    "Directory and venue cards now show a photo, rating, and open status",
  "changelog.entries.local-directory-card-redesign.body":
    "Cards now carry a star rating, price and tag pills, a save button and an open-till status around the photo.",

  "changelog.entries.forum-thread-pinning.title":
    "Moderators can pin forum threads to the top",
  "changelog.entries.forum-thread-pinning.body":
    "Pin a thread from its options menu, holding up to 3 above the list on any sort tab; unpin the same way.",

  "changelog.entries.magazine-desk-notifications-cleanup.title":
    "Fewer duplicate desk notifications, and a working Mark all as read",
  "changelog.entries.magazine-desk-notifications-cleanup.body":
    "Repeated edits to one piece by one person collapse into one notification, and the bell badge really clears.",

  "changelog.entries.volunteer-opportunity-edit-parity.title":
    "Editing an opportunity now uses the same form as posting one",
  "changelog.entries.volunteer-opportunity-edit-parity.body":
    "The edit screen now includes the why, tasks and commitment fields.",

  "changelog.entries.local-directory-sort-fix.title":
    "Fixed the Local Business directory's sort menu",
  "changelog.entries.local-directory-sort-fix.body":
    'The Sort menu always has room to show "Featured", "A to Z" and "By neighbourhood" on one line.',

  "changelog.entries.governance-chart-upgrade.title":
    "A clearer income-vs-spending chart in the governance area",
  "changelog.entries.governance-chart-upgrade.body":
    "The quarterly chart fits its space; hover or focus a bar for that quarter's income, spending and surplus.",

  "changelog.entries.landing-live-preview.title":
    "A live homepage preview while curating the landing page",
  "changelog.entries.landing-live-preview.body":
    "Add, reorder, hide or reword a featured card and the preview beside the editor updates instantly.",

  "changelog.entries.personas-in-directory.title":
    "Profile personas show up in the directory",
  "changelog.entries.personas-in-directory.body":
    "Personas linked to your member profile now list alongside standalone ones, which stay pseudonymous.",

  "changelog.entries.therapist-personas-directory.title":
    "Therapist directories, powered by real profiles",
  "changelog.entries.therapist-personas-directory.body":
    "Each community-verified profile shows how they work, fees, availability, where they practise and vouches.",
  "changelog.entries.concern-intake-live.title":
    "Raise a concern, and we'll actually see it",
  "changelog.entries.concern-intake-live.body":
    "Submissions from the governance page land in a staff dashboard where they are triaged and tracked.",

  "changelog.entries.housing-neighbourhoods-map.title":
    "Pick several neighbourhoods, and browse homes on a map",
  "changelog.entries.housing-neighbourhoods-map.body":
    "Filter by several Lisbon neighbourhoods at once, and tap one on the new map view to add it to your filters.",

  "changelog.entries.housing-outro-band.title":
    "A closing invitation on the housing board",
  "changelog.entries.housing-outro-band.body":
    "The board ends with the site's warm closing band, with quick ways to list your space or ask the forum.",

  "changelog.entries.gathering-audience-scope.title":
    "Choose who can see your event",
  "changelog.entries.gathering-audience-scope.body":
    "Choose everyone on QueerPulse, friends of your connections, your connections, one community or invite-only.",

  "changelog.entries.unified-pronoun-picker.title":
    "One consistent pronoun picker across your profiles",
  "changelog.entries.unified-pronoun-picker.body":
    "Profile, work profile and housing draw from one shared list; pick more than one set or add your own.",
  "changelog.entries.work-profile-skills-focus.title":
    "Pick your skills and focus areas on your work profile",
  "changelog.entries.work-profile-skills-focus.body":
    "Choose what you can offer and where you want support; the skills exchange uses them to match you.",
  "changelog.entries.profile-personal-fields.title":
    "Your name, pronouns and location now sit together",
  "changelog.entries.profile-personal-fields.body":
    "Both profile editors open with the three essentials as one block.",
  "changelog.entries.feed-avatar-to-profile.title":
    "Tap anyone's photo in the feed to open their profile",
  "changelog.entries.feed-avatar-to-profile.body":
    "Works on posts, new-member notes, forum threads and event cards alike.",
  "changelog.entries.affirming-housing-baseline.title":
    "Every home and housemate here is LGBTQ+ affirming. Now it's the standard",
  "changelog.entries.affirming-housing-baseline.body":
    "You take a short pledge before posting or reaching out, and every listing carries the badge.",
  // ── Wave B2: verified listings, viewing scheduling, two-sided blind reviews ─
  "changelog.entries.housing-listing-discovery.title":
    "Find the right home, real photos, a filter that fits, and a heads-up when one comes up",
  "changelog.entries.housing-listing-discovery.body":
    "Full-screen captioned photos, filters for price, neighbourhood, bedrooms, access and move-in, saved searches.",

  "changelog.entries.housing-viewings-reviews.title":
    "See a place before you pay, and reviews that can't be gamed",
  "changelog.entries.housing-viewings-reviews.body":
    "Request a video or in-person viewing, see the exact address once accepted, then both sides review blind.",

  // ── Wave B1: housing listing integrity — risk scoring, evidence, transparency ─
  "changelog.entries.housing-listing-integrity.title":
    "Housing listings you can trust a little more",
  "changelog.entries.housing-listing-integrity.body":
    "New listings state access honestly, say whether a member or an agent offers them, and are screened first.",

  // ── Wave A: housing safety, map privacy, messaging safety, flatmates, groups ─
  "changelog.entries.housing-scam-safety-tenant-rights.title":
    "Rent without getting scammed, and know your rights",
  "changelog.entries.housing-scam-safety-tenant-rights.body":
    "A safety note appears when you reach out about a place, and a new Housing safety page covers tenant rights.",

  "changelog.entries.housing-map-area-privacy.title":
    "See the area first, the exact address once you're connected",
  "changelog.entries.housing-map-area-privacy.body":
    "Listings show a neighbourhood-level map that sharpens to the precise spot and full address once you connect.",

  "changelog.entries.messaging-safety-block-report-pii.title":
    "Block, report, and a gentle nudge before you overshare",
  "changelog.entries.messaging-safety-block-report-pii.body":
    "Blocking takes effect at once, and a quiet note appears if a draft holds a phone, email or bank details.",

  "changelog.entries.flatmate-pronoun-pre-share.title":
    "Share your pronouns with a hello, only when you choose",
  "changelog.entries.flatmate-pronoun-pre-share.body":
    "The option sits in your hello to a potential flatmate, off by default and seen only by that person.",

  "changelog.entries.flatmate-discovery-mode.title":
    "A calmer way to browse flatmates",
  "changelog.entries.flatmate-discovery-mode.body":
    "The Discovery view shows one profile at a time with the reason it matched; when you both say yes, say hello.",

  "changelog.entries.vetted-housing-groups.title":
    "Vetted housing groups queer renters actually trust",
  "changelog.entries.vetted-housing-groups.body":
    "Group listings state rent up front and describe accessibility; ask to join and a group member reads it.",

  "changelog.entries.vouch-multiple-relationships.title":
    "Say all the ways you know someone",
  "changelog.entries.vouch-multiple-relationships.body":
    "A vouch can list every relationship at once: friends, collaborators, neighbours, or people you met here.",

  "changelog.entries.getting-started-checklist.title":
    "A gentle checklist for your first steps",
  "changelog.entries.getting-started-checklist.body":
    "Getting started in your account menu lists profile, community, vouch and post, and steps tick themselves off.",

  "changelog.entries.onboarding-set-up-personas-after.title":
    "A calmer welcome, set up personas once you're in",
  "changelog.entries.onboarding-set-up-personas-after.body":
    "Onboarding skips personas; create one for your craft whenever you like from your personas page.",

  "changelog.entries.pin-favorite-chats-inbox-tabs.title":
    "Pin, favorite, and filter your inbox",
  "changelog.entries.pin-favorite-chats-inbox-tabs.body":
    "Pin up to 3 chats to the top, mark favorites, and filter by All, Unread, Favorites or Groups.",

  "changelog.entries.identity-verification-honest-badges.title":
    "Real identity verification with honest badges",
  "changelog.entries.identity-verification-honest-badges.body":
    "Confirm a phone to list or reach out; a partner runs the optional ID check, so we never see your document.",

  "changelog.entries.flatmate-explainable-matching.title":
    "Smarter, explainable flatmate matching",
  "changelog.entries.flatmate-explainable-matching.body":
    "Each match says why: budget, neighbourhood, timing, lifestyle, household basics; a questionnaire sharpens it.",

  "changelog.entries.flatmate-safe-space-identity.title":
    "Say who you are on the flatmate board, on your terms",
  "changelog.entries.flatmate-safe-space-identity.body":
    "Pronouns, gender and what makes a home feel safe are opt-in; you pick who sees them and can clear them.",

  "changelog.entries.privacy-policy-refresh.title":
    "The Privacy Policy now matches what the platform actually does",
  "changelog.entries.privacy-policy-refresh.body":
    "It covers Sign in with Google, push notifications, location and messaging data, and the services we rely on.",

  "changelog.entries.gatherings-manage-rsvp-recap-live.title":
    "Hosting an event now works for real",
  "changelog.entries.gatherings-manage-rsvp-recap-live.body":
    "RSVP and a waitlist sit on the event; hosts edit, cancel, see guests, add co-hosts and post photos.",

  "changelog.entries.coop-template-portuguese.title":
    "The co-op formation templates now speak Portuguese",
  "changelog.entries.coop-template-portuguese.body":
    "The values charter, statutes and share agreement now read in European Portuguese; have a lawyer check them.",

  "changelog.entries.members-explainer-modal.title":
    "The landing “Explore members” button now explains itself",
  "changelog.entries.members-explainer-modal.body":
    "Signed-out visitors get a short note on how membership works, with a way to request an invite or sign in.",

  "changelog.entries.invite-request-mutual-email.title":
    "Asking to join now asks for a member's email",
  "changelog.entries.invite-request-mutual-email.body":
    "Name the email of someone you know here so we can vouch you in faster; the field stays optional.",

  "changelog.entries.report-form-guide-split.title":
    "The report form and the reporting guide are now separate pages",
  "changelog.entries.report-form-guide-split.body":
    "The reporting guide, its principles and the public moderation log now have a dedicated page, linked both ways.",

  "changelog.entries.safety-page-report-form.title":
    "Reporting a concern goes straight to the form",
  "changelog.entries.safety-page-report-form.body":
    "The safety page links to the in-app report form, and its vouching explanation matches how joining works.",

  "changelog.entries.public-profile-eligibility-live.title":
    "Public profiles you can actually earn.",
  "changelog.entries.public-profile-eligibility-live.body":
    "Progress tracks writing you published, events you hosted, vouches, endorsements and time showing up.",

  "changelog.entries.public-profile-eligibility-tracker.title":
    "A clearer path to a public profile.",
  "changelog.entries.public-profile-eligibility-tracker.body":
    "You see the essentials, how contributions, trust and participation add up, and the next step forward.",

  "changelog.entries.how-communities-work-page.title":
    "A clearer welcome to communities",
  "changelog.entries.how-communities-work-page.body":
    "Homepage community cards open a page on how communities work and why they matter before you ask to join.",

  "changelog.entries.guidelines-read-gate.title":
    "Read the guidelines through before you agree",
  "changelog.entries.guidelines-read-gate.body":
    "They open with the hard lines, how to report harm, and what follows a breach, from a warning to removal.",

  "changelog.entries.guidelines-in-sheet.title":
    "Read the community guidelines without losing your place",
  "changelog.entries.guidelines-in-sheet.body":
    "On the invite request and onboarding they slide up in a sheet you read and close in place; your text stays.",

  "changelog.entries.meganav-highlight-illustrations.title":
    "Illustrated menus in the top navigation",
  "changelog.entries.meganav-highlight-illustrations.body":
    "Each menu opens with a hand-drawn scene of its highlight: people event, the city, support, culture, work.",

  "changelog.entries.coming-out-guide-public.title":
    "The coming-out guide is open to everyone again",
  "changelog.entries.coming-out-guide-public.body":
    "It was locked behind sign-in by accident; it is a support page and reads without an account once more.",

  "changelog.entries.poem-editor-v2.title":
    "Writing a poem now feels like writing a poem",
  "changelog.entries.poem-editor-v2.body":
    "A live preview sits beside your text, stanzas drag into place, and each poem gets a shareable link.",

  "changelog.entries.under18-open-invite.title":
    "The under-18 message now opens a door instead of closing one",
  "changelog.entries.under18-open-invite.body":
    "The note leads with what is open to everyone: the library, the magazine and our resources, no account needed.",

  "changelog.entries.communities-explained.title":
    "A clearer look at how communities work",
  "changelog.entries.communities-explained.body":
    "It covers what a community is, how you join and why it matters, with a way into the ones already here.",

  "changelog.entries.smoother-drag-reorder.title": "Smoother drag-to-reorder",
  "changelog.entries.smoother-drag-reorder.body":
    "Grab a persona row by its handle and the others glide out of the way; the arrows stay for keyboard users.",

  "changelog.entries.poem-translations.title": "Add translations of a poem",
  "changelog.entries.poem-translations.body":
    "A poem can hold the original beside its translations, each named, and readers switch with a tap.",

  "changelog.entries.reframe-your-photos.title": "Reframe your photos",
  "changelog.entries.reframe-your-photos.body":
    "Pan and zoom to choose exactly how an uploaded photo is framed before saving, for profiles, personas and more.",

  "changelog.entries.guidelines-agree-self-tick.title":
    "The guidelines box now ticks itself once you've read to the end",
  "changelog.entries.guidelines-agree-self-tick.body":
    "The guidelines open in a sheet, confirm unlocks at the end and ticks the box; a stray click leaves it alone.",

  "changelog.entries.adults-only-explainer-modal.title":
    "“Here's why we're 18+” opens right where you are",
  "changelog.entries.adults-only-explainer-modal.body":
    "A quiet sheet opens over the age check; read it, close it, and everything you typed is still there.",

  "changelog.entries.adults-only-explainer.title":
    "“Here's why we're 18+” now actually says why",
  "changelog.entries.adults-only-explainer.body":
    "Eligibility now explains why QueerPulse is adults-only and why under-18s still belong in queer community.",

  "changelog.entries.persona-excerpt-crash-fix.title":
    "Adding a page excerpt no longer breaks the profile",
  "changelog.entries.persona-excerpt-crash-fix.body":
    "One filled field of an excerpt or menu detail left the page blank; it now shows what you added so far.",

  "changelog.entries.poem-line-break-fix.title": "Poem line breaks now stick",
  "changelog.entries.poem-line-break-fix.body":
    "Pasting a poem ran the lines together; each verse now keeps its own line, exactly as you typed or pasted it.",

  "changelog.entries.poet-rich-poems.title": "Write and read poems in full",
  "changelog.entries.poet-rich-poems.body":
    "Poet profiles get an editor with stanzas, section breaks, notes, italics and bold, and a roomy reading view.",

  "changelog.entries.persona-editor-drag-reorder.title":
    "Drag to reorder items on a persona",
  "changelog.entries.persona-editor-drag-reorder.body":
    "The grip handle drags with a finger or a mouse and the list reshuffles live; the arrows stay for keyboard use.",

  "changelog.entries.persona-item-link-picker-size.title":
    "Fixed oversized inline fields in a few editors",
  "changelog.entries.persona-item-link-picker-size.body":
    "The persona link-type picker, film submission content notes and business photo-link boxes are compact again.",

  "changelog.entries.persona-editor-wide-sheet.title":
    "Editing a persona section now opens a roomy sheet from the bottom",
  "changelog.entries.persona-editor-wide-sheet.body":
    "Projects, roles and photos edit in a wide sheet with fields side by side; phones keep the full-width sheet.",

  "changelog.entries.community-featured-cards.title":
    "Featured communities get the full spotlight card, plus cover photos",
  "changelog.entries.community-featured-cards.body":
    "The homepage card shows cover image, category, who runs it and real member faces; owners can add a cover.",

  "changelog.entries.media-in-use-references.title":
    "See where each uploaded image is used, and what's safe to delete",
  "changelog.entries.media-in-use-references.body":
    "Your uploads and the admin images console link to every place a picture is used and flag unreferenced ones.",

  "changelog.entries.homepage-featured-photo-fix.title":
    "Featured members' photos show on the homepage again",
  "changelog.entries.homepage-featured-photo-fix.body":
    "The spotlight served each portrait as a broken image; it now resolves photos like every other avatar.",

  "changelog.entries.admin-media-filter-by-uploader.title":
    "Admins can filter uploaded images by who sent them",
  "changelog.entries.admin-media-filter-by-uploader.body":
    "Narrow the grid to one member by searching a name or handle, or by tapping an uploader's name on any file.",

  "changelog.entries.persona-preview-banner-bleed.title":
    "Persona banners now run edge-to-edge on your profile",
  "changelog.entries.persona-preview-banner-bleed.body":
    "The cover on the “Also working as” card fills it fully, matching the look on each persona's own page.",

  "changelog.entries.magazine-archive-truthful-hero.title":
    "The magazine archive shows only real editions now",
  "changelog.entries.magazine-archive-truthful-hero.body":
    "Figures like “nine issues since 2024” stay in the preview; the live page opens on the real back issues.",

  "changelog.entries.persona-families-expansion.title":
    "Personas now fit many more crafts",
  "changelog.entries.persona-families-expansion.body":
    "Six new page styles, a salon chair, a runway and a movement poster among them, plus dozens of new professions.",

  "changelog.entries.pole-dancer-persona.title": "Pole dancer personas",
  "changelog.entries.pole-dancer-persona.body":
    "One persona holds both the shows you perform and the classes you teach.",

  "changelog.entries.astrologer-persona.title":
    "New astrologer personas, with their own celestial page",
  "changelog.entries.astrologer-persona.body":
    "The chart page lists your readings numbered like houses, the sky today, and what to bring to a reading.",

  "changelog.entries.crisp-profile-photos.title":
    "Profile photos are sharper on member pages",
  "changelog.entries.crisp-profile-photos.body":
    "The large portrait requests a resolution that matches the space it fills, so it comes through sharp.",

  "changelog.entries.developer-persona-banner.title":
    "Developer personas can show a banner again",
  "changelog.entries.developer-persona-banner.body":
    "Developer, maker and other builder personas were hiding the cover you uploaded; it now shows across the top.",

  "changelog.entries.persona-preview-edit-hidden.title":
    "Previewing your profile as a visitor now hides your Edit controls",
  "changelog.entries.persona-preview-edit-hidden.body":
    "The Edit button disappears in visitor preview, so what you see matches what other people see.",

  "changelog.entries.persona-solo-card-wide.title":
    "A single persona with a cover now fills the space",
  "changelog.entries.persona-solo-card-wide.body":
    "The card lays out wide with the cover beside the details; sparser personas keep the compact card.",

  "changelog.entries.persona-performance-row-mobile.title":
    "Persona performance lists now read cleanly on phones",
  "changelog.entries.persona-performance-row-mobile.body":
    "Year, title and venue each take their own line on a narrow screen, so titles stop breaking letter by letter.",

  "changelog.entries.endorse-persona-by-owner-name.title":
    "Endorsing an unnamed persona now uses your name",
  "changelog.entries.endorse-persona-by-owner-name.body":
    "When a persona is named only after its craft, the endorse dialog speaks of the person by their first name.",

  "changelog.entries.landing-featured-member-card.title":
    "A richer featured-member card on the homepage",
  "changelog.entries.landing-featured-member-card.body":
    "A large portrait, their own words and a profile link, rotating through everyone we have highlighted.",

  "changelog.entries.session-expiry-csrf-fix.title":
    "Fewer surprise “session expired” sign-outs",
  "changelog.entries.session-expiry-csrf-fix.body":
    "A valid session could be signed out, mostly with several tabs open; it now recovers quietly on its own.",

  "changelog.entries.persona-image-remove-confirm.title":
    "A quick check before you remove a persona photo",
  "changelog.entries.persona-image-remove-confirm.body":
    "Removing an avatar, cover or item image asks you to confirm first, so a stray tap on the trash icon is safe.",

  "changelog.entries.persona-craft-pass.title":
    "Personas look and feel better everywhere",
  "changelog.entries.persona-craft-pass.body":
    "Dark mode stays crisp, the directory goes past 40 people and opens faster, and you can preview while editing.",

  "changelog.entries.persona-audit-hardening.title":
    "Personas: a polish and safety pass",
  "changelog.entries.persona-audit-hardening.body":
    "Back warns before losing unsaved edits, and only the creator can rename, unpublish or delete a shared persona.",

  "changelog.entries.persona-followers-owner-view.title":
    "See who follows your persona",
  "changelog.entries.persona-followers-owner-view.body":
    "Open the followers of a persona you own to see who keeps up with your work; for others it stays private.",

  "changelog.entries.persona-image-reuse-uploads.title":
    "Reuse a photo you've already uploaded",
  "changelog.entries.persona-image-reuse-uploads.body":
    "Each image slot offers your past uploads beside a new file, so one shot serves several personas.",

  "changelog.entries.persona-banner-quality.title": "Crisper persona banners",
  "changelog.entries.persona-banner-quality.body":
    "Banners keep more detail, so a full-width cover stays sharp on big screens; re-upload an old one to get it.",

  "changelog.entries.modal-close-scroll-jump.title":
    "No more page jump when closing a dialog",
  "changelog.entries.modal-close-scroll-jump.body":
    "Closing a dialog leaves you exactly where you were, with your scroll position restored instantly.",

  "changelog.entries.persona-gallery-multi-add.title":
    "Add several photos to your gallery at once",
  "changelog.entries.persona-gallery-multi-add.body":
    "Pick a batch from your device or past uploads and they all land in the gallery together, up to six photos.",

  "changelog.entries.persona-gallery-lightbox.title":
    "Tap a persona photo to see it full-screen",
  "changelog.entries.persona-gallery-lightbox.body":
    "The photo opens uncropped, with on-screen arrows and arrow keys to move between shots.",

  "changelog.entries.persona-gig-images.title": "Add a photo to your gigs",
  "changelog.entries.persona-gig-images.body":
    "Gig and show items in the persona editor take an image, so your featured set list has a real photo.",

  "changelog.entries.persona-save-all-changes.title":
    "Save your persona in one go",
  "changelog.entries.persona-save-all-changes.body":
    "A running list shows what you changed, and one Save writes it all.",

  "changelog.entries.persona-page-motion.title":
    "Persona pages that move with you",
  "changelog.entries.persona-page-motion.body":
    "Sections ease into view as you scroll, with a rhythm suited to each look; reduced motion is respected.",

  "changelog.entries.endorse-with-note.title": "Endorse a persona with a note",
  "changelog.entries.endorse-with-note.body":
    "A window takes a short note on why the work is worth backing; tap Endorsed later to edit or withdraw it.",

  "changelog.entries.persona-banner-bleed.title":
    "Let your persona banner bleed into the page",
  "changelog.entries.persona-banner-bleed.body":
    "The Banner edge option under Presence keeps your cover contained or fades it into the page, on every look.",

  "changelog.entries.persona-hero-actions-tidy.title":
    "A tidier action row on persona pages",
  "changelog.entries.persona-hero-actions-tidy.body":
    "Message and Follow lead the row, Share and Report sit in an overflow menu, and your counts rest on one line.",

  "changelog.entries.fix-member-filter-collapse.title":
    "Tidier filters on the member directory",
  "changelog.entries.fix-member-filter-collapse.body":
    "A collapsed filter group shows only its heading, so the panel reads as a clean menu.",

  "changelog.entries.fix-persona-hero-theme-colors.title":
    "Persona status and social links now match your theme",
  "changelog.entries.fix-persona-hero-theme-colors.body":
    "On dark looks like the stage style, availability and social icons follow your persona's colours.",

  "changelog.entries.persona-photo-gallery.title":
    "Add a photo gallery to your persona",
  "changelog.entries.persona-photo-gallery.body":
    "The gallery holds up to six photos.",

  "changelog.entries.persona-project-links.title":
    "Add links to individual projects",
  "changelog.entries.persona-project-links.body":
    "Each project on your persona can carry its own link, such as a GitHub repo.",

  "changelog.entries.fix-persona-avatar-overlap.title":
    "Persona photos no longer overlap the title",
  "changelog.entries.fix-persona-avatar-overlap.body":
    "On some looks the photo spilled out over the name and buttons; it now sits inside its frame at the right size.",

  "changelog.entries.network-modal-search.title": "Search your network lists",
  "changelog.entries.network-modal-search.body":
    "The Connected and Vouched for lists have a search box, so a long list filters down to a name instantly.",

  "changelog.entries.profile-your-network.title":
    "See your network on your own profile",
  "changelog.entries.profile-your-network.body":
    "A private Your network row lists your connections and vouches both ways; tap a chip for the full list.",

  "changelog.entries.fix-page-top-nav-overlap.title":
    "Page content no longer hides under the top menu",
  "changelog.entries.fix-page-top-nav-overlap.body":
    "Every page reserves space for the floating top menu in one shared place, so headings stay clear of it.",

  "changelog.entries.nav-rail-redesign.title": "A clearer main menu",
  "changelog.entries.nav-rail-redesign.body":
    "Pick a section from the rail and its links appear beside it with a small preview, so there is less hunting.",

  "changelog.entries.persona-photo-enlarge.title":
    "Tap a persona's photo to see it full-size",
  "changelog.entries.persona-photo-enlarge.body":
    "The avatar opens full-screen like on a regular profile; tap outside, use close or press Esc to dismiss.",

  "changelog.entries.persona-mobile-hero.title":
    "Personas look at home on your phone",
  "changelog.entries.persona-mobile-hero.body":
    "The header uses the same centred column as your profile, with full-width action buttons within thumb reach.",

  "changelog.entries.fix-persona-save-conflict.title":
    "Saving a second persona no longer throws an error",
  "changelog.entries.fix-persona-save-conflict.body":
    "An address already in use error hit anyone with more than one persona; a blank handle now counts as none.",

  "changelog.entries.magazine-desk-two-tracks.title":
    "Two tracks on the magazine desk: Highlights and Issue",
  "changelog.entries.magazine-desk-two-tracks.body":
    "Highlights stay apart from pieces bound for an issue; switch with a tap and move any piece between them.",

  "changelog.entries.photo-metadata-strip-hardening.title":
    "Stronger removal of hidden location data from your photos",
  "changelog.entries.photo-metadata-strip-hardening.body":
    "Hidden metadata is stripped in your browser before the photo leaves your device, or the upload is blocked.",

  "changelog.entries.fix-persona-cover-overlay-leak.title":
    "Persona banners show cleanly once you upload one",
  "changelog.entries.fix-persona-cover-overlay-leak.body":
    "On musician and DJ personas the empty-state texture kept dimming your banner; it clears once a banner is set.",

  "changelog.entries.members-filter-panel-polish.title":
    "A calmer member-directory filter panel",
  "changelog.entries.members-filter-panel-polish.body":
    "Filters sit in one panel with clean dividers, and every header responds to hover and keyboard focus.",

  "changelog.entries.fix-persona-stage-dark-legibility.title":
    "Persona pages stay readable in dark mode",
  "changelog.entries.fix-persona-stage-dark-legibility.body":
    "The stage and writer styles turned dark on dark; both now stay legible in either theme.",

  "changelog.entries.fix-persona-preview-avatar.title":
    "Persona photos now appear in the live preview, and the avatar is round again",
  "changelog.entries.fix-persona-preview-avatar.body":
    "A fresh avatar or cover shows in the editor preview right away, with no stray square around the avatar.",

  "changelog.entries.fix-vouch-success-self-face.title":
    "Your vouch confirmation now shows your real face",
  "changelog.entries.fix-vouch-success-self-face.body":
    "The confirmation could show a demo profile in your place; it always shows your own avatar and initials now.",

  "changelog.entries.persona-readiness-estimate.title":
    "The persona readiness estimate now reflects what's really left",
  "changelog.entries.persona-readiness-estimate.body":
    "Quick estimate counts all that is still worth adding, like a cover or social link, and fills only when done.",

  "changelog.entries.fix-persona-item-drawer-scroll.title":
    "Scroll to every field when editing a showcase item",
  "changelog.entries.fix-persona-item-drawer-scroll.body":
    "The edit panel for a gig or project stays within the screen on phones, so every field and Save are reachable.",

  "changelog.entries.my-uploads.title":
    "See and manage everything you've uploaded",
  "changelog.entries.my-uploads.body":
    "My uploads in Settings lists every picture you uploaded, flags those in use, and lets you delete duplicates.",

  "changelog.entries.profile-photo-picker.title":
    "Reuse a photo you've already uploaded",
  "changelog.entries.profile-photo-picker.body":
    "The picker sets your profile photo from past uploads, your device or Google, and tidies old uploads.",

  "changelog.entries.fix-persona-image-persistence.title":
    "Uploaded photos stay put after editing",
  "changelog.entries.fix-persona-image-persistence.body":
    "Saving leaves an image you did not touch alone, so persona, profile, work and listing photos stay put.",

  "changelog.entries.dark-ghost-button-contrast.title":
    "Outlined buttons are legible in dark mode",
  "changelog.entries.dark-ghost-button-contrast.body":
    "Outlined buttons like Share were nearly invisible on dark grounds; they now meet contrast guidelines.",

  "changelog.entries.admin-media-delete-and-preview-fix.title":
    "Admins can delete stored files, and large previews no longer hide the controls",
  "changelog.entries.admin-media-delete-and-preview-fix.body":
    "Tall previews are capped so file actions stay reachable, and a file can be deleted from its details panel.",

  "changelog.entries.persona-editor-live-preview.title":
    "The persona editor preview updates as you type",
  "changelog.entries.persona-editor-live-preview.body":
    "Name, tagline, bio, avatar, cover, accent and call to action all update in the preview before you save.",

  "changelog.entries.fix-uploaded-avatar-not-showing.title":
    "Uploaded profile photos now show after saving",
  "changelog.entries.fix-uploaded-avatar-not-showing.body":
    "A saved profile photo could come back broken after a reload; your portrait now shows reliably everywhere.",

  "changelog.entries.fix-image-preview-csp.title":
    "Image previews show again when uploading",
  "changelog.entries.fix-image-preview-csp.body":
    "A security policy blocked the local preview of a freshly picked photo; it now shows while it uploads.",

  "changelog.entries.use-google-profile-photo.title":
    "Use your Google photo on your profile",
  "changelog.entries.use-google-profile-photo.body":
    "If you signed in with Google and have no photo yet, the profile editor offers a Use Google photo button.",

  "changelog.entries.skip-link-keyboard-only.title":
    "“Skip to main content” now stays out of the way",
  "changelog.entries.skip-link-keyboard-only.body":
    "The shortcut sometimes flashed into view during ordinary browsing; it appears only when you tab to it now.",

  "changelog.entries.enlarge-profile-photo.title":
    "Tap a profile photo to see it up close",
  "changelog.entries.enlarge-profile-photo.body":
    "The full version opens large so you see who they are before reaching out; tap anywhere or press Esc to close.",

  "changelog.entries.tap-notification-to-profile.title":
    "Tap a notification to open the profile",
  "changelog.entries.tap-notification-to-profile.body":
    "When someone accepts your invite or connection, the whole notification opens their profile.",

  "changelog.entries.more-push-notifications.title":
    "More of what matters now reaches you as a push",
  "changelog.entries.more-push-notifications.body":
    "Push covers connection requests, mentions, replies on your threads, vouches and changes to events you attend.",

  "changelog.entries.localized-push-notifications.title":
    "Push notifications in your language",
  "changelog.entries.localized-push-notifications.body":
    "With the app set to Portuguese, system pushes like an event reminder arrive in Portuguese.",

  "changelog.entries.magazine-desk-workspace-nav.title":
    "A dedicated workspace for the magazine desk",
  "changelog.entries.magazine-desk-workspace-nav.body":
    "Editor screens get a left-hand navigation with Desk, Pitches and Issue, plus Cmd+K jump-to and Since Friday.",
  "changelog.entries.richer-push-notifications.title":
    "Push notifications that show who and what",
  "changelog.entries.richer-push-notifications.body":
    "A message shows its sender and photo, a reminder shows the event cover, and messages group by conversation.",

  "changelog.entries.admin-uploaded-images.tag":
    "Staff tool: the admin console",
  "changelog.entries.admin-uploaded-images.title":
    "Admins can browse every uploaded image",
  "changelog.entries.admin-uploaded-images.body":
    "Each file shows its owner, storage metadata and a real content-type check, for security review.",

  "changelog.entries.events-and-my-events-merged.title":
    "Events and Your events are now one page",
  "changelog.entries.events-and-my-events-merged.body":
    "Both live at /events with a My events / Discover switch; it opens on your dashboard when you have events on.",

  "changelog.entries.trust-network-legend-withdrawn.title":
    "The trust-network legend now explains dashed lines",
  "changelog.entries.trust-network-legend-withdrawn.body":
    "The legend names the dashed red line as Withdrawn vouch, so a retracted vouch is easy to spot on the map.",

  "changelog.entries.trust-network-replay-timeline.title":
    "Trust Network replay now tells the story person by person",
  "changelog.entries.trust-network-replay-timeline.body":
    "Replay walks one connection at a time in join order, names who joined and when, and lights the side-list row.",

  "changelog.entries.pronouns-on-member-cards.title":
    "Richer new-member cards in the feed",
  "changelog.entries.pronouns-on-member-cards.body":
    "Pronouns beside the name, where someone is based and what they are into; location hides on private profiles.",

  "changelog.entries.onboarding-join-and-leave.title":
    "Join (and leave) communities during sign-up",
  "changelog.entries.onboarding-join-and-leave.body":
    "Tap a joined suggestion again to leave it; suggestions cover only fully open communities you join in one tap.",

  "changelog.entries.saved-and-searched-lists-load.title":
    "Saved events and searched lists load again instead of erroring",
  "changelog.entries.saved-and-searched-lists-load.body":
    "The Saved tab, message search, one-author magazine filter and moderation-queue search return results again.",

  "changelog.entries.admin-overview-stat-grid-responsive.title":
    "The admin dashboard stat cards fit the screen on mobile",
  "changelog.entries.admin-overview-stat-grid-responsive.body":
    "The four headline cards wrap down to two, then one, as the screen narrows, so each stays readable on a phone.",

  "changelog.entries.trust-network-mobile-graph-first.title":
    "The Trust Network opens on the graph on mobile",
  "changelog.entries.trust-network-mobile-graph-first.body":
    "Tap anyone on the connection graph to slide up their vouch details, then swipe it away for the full picture.",

  "changelog.entries.magazine-article-versions.title":
    "Article drafts now keep a full version history",
  "changelog.entries.magazine-article-versions.body":
    "Every filed draft and manual save keeps a version; editors compare it with the current draft and restore any.",

  "changelog.entries.magazine-article-comments.title":
    "Threaded notes on article drafts",
  "changelog.entries.magazine-article-comments.body":
    "Editors can leave notes on an article, reply to each other, and resolve a note once it is handled.",

  "changelog.entries.magazine-desk-live-notifications.title":
    "The magazine desk's activity panel now shows real editorial events",
  "changelog.entries.magazine-desk-live-notifications.body":
    "Each entry says who did what and when, and links straight to the piece.",

  "changelog.entries.magazine-desk-wave-b-fixes.title":
    "Archive search, contents blurbs, and kill-fee terms, now real",
  "changelog.entries.magazine-desk-wave-b-fixes.body":
    "Archive search finds published pieces, contents blurbs save, and contributors see real kill-fee terms.",

  "changelog.entries.magazine-commission-editor-fix.title":
    "Commissioning a piece works on a brand-new magazine",
  "changelog.entries.magazine-commission-editor-fix.body":
    "Commissions on a fresh magazine failed with an editorId error; they now carry your signed-in editor identity.",

  "changelog.entries.magazine-issue-production.title": "Issue production",
  "changelog.entries.magazine-issue-production.body":
    "Set the running order, cover and coverlines, curate the digest and social cards, then ship with a checklist.",

  "changelog.entries.events-page-utility-redesign.title":
    "A cleaner, faster events page",
  "changelog.entries.events-page-utility-redesign.body":
    "The header holds the My events / Discover switch and one place to host, plus a Next up highlight and search.",

  "changelog.entries.magazine-writer-workspace.title": "The writer workspace",
  "changelog.entries.magazine-writer-workspace.body":
    "Writers get one place for their assignments, pitches and payments, where they choose a byline and file drafts.",

  "changelog.entries.persona-discovery-nudges.title":
    "Personas, easier to discover",
  "changelog.entries.persona-discovery-nudges.body":
    "Dismissible nudges to make a persona now sit on your profile, at the foot of the directory and in sign-up.",

  "changelog.entries.magazine-deck-editor-redesign.title":
    "The slide-deck editor, redesigned",
  "changelog.entries.magazine-deck-editor-redesign.body":
    "Now matches the magazine desk, with a live preview, per-slide character budgets and a publish checklist.",

  "changelog.entries.magazine-desk-redesign.title":
    "The magazine editor desk, redesigned",
  "changelog.entries.magazine-desk-redesign.body":
    "A live dashboard with pipeline, board and issue-plan views, a pitch inbox, saved views, Cmd+K and shortcuts.",

  "changelog.entries.persona-directory-redesign.title":
    "The persona directory, redesigned",
  "changelog.entries.persona-directory-redesign.body":
    "Personas now sit in six craft families, from Stage to Table, and cards show tags and a follower count.",

  "changelog.entries.persona-editor-redesign.title":
    "A redesigned editor for your personas",
  "changelog.entries.persona-editor-redesign.body":
    "A section rail on the left, a live preview beside your edits, and richer fields for gigs and projects.",

  "changelog.entries.magazine-article-editor.title":
    "The block-based article editor, live",
  "changelog.entries.magazine-article-editor.body":
    "Write in paragraphs, headings, pull quotes, images, Q&As and stat rows, with a slash menu and word counts.",

  "changelog.entries.magazine-piece-record.title":
    "The full piece record, opened",
  "changelog.entries.magazine-piece-record.body":
    "Brief, care and consent, money, history, reader letters; publishing waits for consent and sensitivity read.",

  "changelog.entries.persona-dashboard-redesign.title":
    "Your personas, in one redesigned dashboard",
  "changelog.entries.persona-dashboard-redesign.body":
    "Each card shows a readiness ring or status pill, availability and co-owners; a new one takes two guided steps.",

  "changelog.entries.persona-pages-redesigned.title":
    "Persona pages, redesigned for every craft",
  "changelog.entries.persona-pages-redesigned.body":
    "A stage marquee with booking details, a studio wall with a lightbox, a workshop sheet or a menu card.",

  "changelog.entries.persona-page-unavailable-reasons.title":
    "Persona pages now tell you why they're unavailable",
  "changelog.entries.persona-page-unavailable-reasons.body":
    "It says private, members-only or removed; your own unpublished page shows a preview with a readiness banner.",

  "changelog.entries.meet-the-table.title": "See who's at the table",
  "changelog.entries.meet-the-table.body":
    "Supper club pages show the table from above, with host, guests and open seats; tap someone to read about them.",

  "changelog.entries.settings-mobile-nav-strips.title":
    "Easier settings and profile editing on your phone",
  "changelog.entries.settings-mobile-nav-strips.body":
    "A compact tab strip stays pinned atop Settings and Edit profile as you scroll, so you can jump to any section.",

  "changelog.entries.places-card-mobile-foot.title":
    "Tidier “Places you run” cards on mobile",
  "changelog.entries.places-card-mobile-foot.body":
    "On a phone the reference number sits on its own row above a clean row of Edit, Delete and View listing.",

  "changelog.entries.vouch-for-a-safe-space.title": "Vouch for a safe space",
  "changelog.entries.vouch-for-a-safe-space.body":
    "Add your vouch to a venue's safe-space page, with an optional note and how you know the place, or anonymously.",

  "changelog.entries.my-events-change-list-live.title":
    "See what's changed in My Events",
  "changelog.entries.my-events-change-list-live.body":
    "The bell opens a running list of updates to events you RSVP'd to or were invited to, each marked unread.",

  "changelog.entries.applications-inside-work-hub.title":
    "Applications moved into your Work hub",
  "changelog.entries.applications-inside-work-hub.body":
    "They sit at the top of Work, alongside mentorship and skills; open Work from the profile menu to find them.",

  "changelog.entries.invite-only-community-tier.title":
    "Invite-only communities are gated again",
  "changelog.entries.invite-only-community-tier.body":
    "Directory cards, the community page and the join sheet now show the real join policy and ask for an invite.",

  "changelog.entries.navbar-wordmark-no-wrap.title":
    "The QueerPulse logo no longer stacks up",
  "changelog.entries.navbar-wordmark-no-wrap.body":
    "The wordmark in the top bar stays on a single line at every screen width.",

  "changelog.entries.mobile-edit-profile-refresh.title":
    "Editing your profile matches the new look",
  "changelog.entries.mobile-edit-profile-refresh.body":
    "On a phone it shares the centered layout, with a round photo up top and Status and Visibility on one line.",

  "changelog.entries.mobile-profile-header-refresh.title":
    "A cleaner profile on your phone",
  "changelog.entries.mobile-profile-header-refresh.body":
    "A centered photo and name, a roomier stats row and tidier buttons make saying hello and vouching clearer.",

  "changelog.entries.profile-edit-save-bar-mobile.title":
    "Saving your profile on a phone just works",
  "changelog.entries.profile-edit-save-bar-mobile.body":
    "Save and Discard sit cleanly above the bottom navigation and share the full width on narrow screens.",

  "changelog.entries.follow-topics-you-care-about.title":
    "Follow the topics you care about",
  "changelog.entries.follow-topics-you-care-about.body":
    "Tap Follow on any topic; your follows are saved to your account and travel with you across devices.",

  "changelog.entries.event-change-alerts.title": "Know when an event changes",
  "changelog.entries.event-change-alerts.body":
    "A notification arrives when an event you RSVP'd to or were invited to moves its time or place.",

  "changelog.entries.forms-that-really-submit.title":
    "Forms across the app now really submit",
  // Body corrected on 26 Aug 2026: "send" read as email. They store; the team
  // picks the submissions up in the app.
  "changelog.entries.forms-that-really-submit.body":
    "Contact, grant, panel and safe-space nomination forms keep what you write for the team to pick up.",

  "changelog.entries.save-events-for-later.title": "Save events for later",
  "changelog.entries.save-events-for-later.body":
    "Tap Save on any event to bookmark it; everything you save shows under the Saved tab in My Events.",

  "changelog.entries.collections-are-here.title":
    "Group your saves into collections",
  "changelog.entries.collections-are-here.body":
    "Gather saved people, places and posts into named collections, such as a reading list or a shortlist of spaces.",

  "changelog.entries.your-mentions-in-one-place.title":
    "Every mention, in one place",
  "changelog.entries.your-mentions-in-one-place.body":
    "An @-mention in a forum thread or a community post lands in your Mentions inbox so you can catch up.",

  "changelog.entries.new-moderation-tools.title":
    "More tools for the moderation team",
  "changelog.entries.new-moderation-tools.body":
    "Verify or restrict a member, manage community moderators, decide reading-group proposals, publish records.",

  "changelog.entries.reports-reach-the-team.title":
    "Reports now reach the moderation team",
  "changelog.entries.reports-reach-the-team.body":
    "A forum-post report reaches moderators reliably, a failed send offers retry, and you can report any reply.",

  "changelog.entries.chat-recovers-after-reconnect.title":
    "Chat catches up when you're back online",
  "changelog.entries.chat-recovers-after-reconnect.body":
    "A failed offline message sends itself on reconnect, and a banner shows when you are offline or reconnecting.",

  "changelog.entries.honest-live-states.title": "What you see is real",
  "changelog.entries.honest-live-states.body":
    "Sample press clippings, voices and inventory are gone, and controls still being wired up are clearly marked.",

  "changelog.entries.community-activity-in-your-feed.title":
    "Your feed now shows what's happening in your communities",
  "changelog.entries.community-activity-in-your-feed.body":
    "Posts, announcements, events, threads and new members flow in; you can share an event or thread there.",

  "changelog.entries.assignable-staff-roles.title":
    "Admins can now assign magazine staff roles",
  "changelog.entries.assignable-staff-roles.body":
    "The member directory grants Magazine Editor or Writer, and the editorial desk follows the Editor role.",
  "changelog.entries.assignable-staff-roles.tag": "Open the member directory",

  "changelog.entries.feed-scroll-no-longer-sticks.title":
    "Your feed scrolls smoothly again",
  "changelog.entries.feed-scroll-no-longer-sticks.body":
    "Mouse or trackpad scrolling over the feed, notifications, members and events could stick; now it scrolls.",

  "changelog.entries.fresh-feed-card-layout.title":
    "A fresh look for your feed",
  "changelog.entries.fresh-feed-card-layout.body":
    "Every card shares one cleaner layout and sits two to a row on wider screens, so you browse more at a glance.",

  "changelog.entries.feature-communities-cta-jump.title":
    "“Choose communities” now takes you straight to the picker",
  "changelog.entries.feature-communities-cta-jump.body":
    "The button on the Communities block opens Edit profile already scrolled to the communities picker.",
  "changelog.entries.feature-communities-cta-jump.tag": "Choose communities",

  "changelog.entries.live-homepage-curated-sections.title":
    "The homepage now shows real, admin-curated people and communities",
  "changelog.entries.live-homepage-curated-sections.body":
    "Member, community and changemaker sections show the team's picks; each stays hidden until something is chosen.",

  "changelog.entries.featured-homepage-consent-toggle.title":
    "Opt in to being featured on the homepage",
  "changelog.entries.featured-homepage-consent-toggle.body":
    'A new Privacy toggle lets admins feature you; it starts off and needs your profile set to "Open to connect".',
  "changelog.entries.featured-homepage-consent-toggle.tag":
    "Open your privacy settings",

  "changelog.entries.mobile-profile-top-breathing-room.title":
    "A calmer top on mobile profiles",
  "changelog.entries.mobile-profile-top-breathing-room.body":
    "Avatar and details sit clear of the header, and the “Queer Pulse” wordmark left the top strip on inner pages.",

  "changelog.entries.accessible-names-screen-readers.title":
    "Screen readers now name every control",
  "changelog.entries.accessible-names-screen-readers.body":
    "Icon-only buttons and switches announce a clear name, and an automatic check keeps it that way.",

  "changelog.entries.icons-not-text-symbols.title":
    "Crisper icons in place of text symbols",
  "changelog.entries.icons-not-text-symbols.body":
    "Arrows, carets, drag handles and clock marks are real icons now, sharp everywhere and read by screen readers.",

  "changelog.entries.message-alerts-out-of-notifications.title":
    "New-message alerts moved out of the notifications centre",
  "changelog.entries.message-alerts-out-of-notifications.body":
    'New direct messages count on the message icon, and "You have a new message" rows leave your Notifications tab.',

  "changelog.entries.shared-ui-consistency.title":
    "Smoother, more consistent dialogs and forms",
  "changelog.entries.shared-ui-consistency.body":
    "Every dialog now traps keyboard focus, closes on Escape in the right order and returns you to where you were.",

  "changelog.entries.balanced-feed-grid.title": "A more balanced home feed",
  "changelog.entries.balanced-feed-grid.body":
    "Light cards like new members sit two or more to a row in a grid, while posts keep the full width.",

  "changelog.entries.moderation-outcome-notifications.title":
    "You'll now hear the outcome of a moderation decision",
  "changelog.entries.moderation-outcome-notifications.body":
    "A warning, suspension or account closure sends the member a notification with the reason and a link to appeal.",

  "changelog.entries.community-page-polish.title":
    "A friendlier community page",
  "changelog.entries.community-page-polish.body":
    "Share it, confirm before leaving, see every upcoming event under Events, and tabs update the link.",

  "changelog.entries.job-application-status.title":
    "See where your job applications stand",
  "changelog.entries.job-application-status.body":
    "The tracker lists what you applied to, when and where each stands; open a card to revisit your answers.",

  "changelog.entries.data-request-history.title":
    "Your data-request history, in one place",
  "changelog.entries.data-request-history.body":
    "The privacy page lists your past requests with their reference and current status, so you can follow one up.",

  "changelog.entries.community-settings-controls.title":
    "Save, archive, or hand over your community",
  "changelog.entries.community-settings-controls.body":
    "Name, description and house rules save for real in the moderation panel; archive or transfer ownership too.",

  "changelog.entries.feed-keeps-loading.title":
    "The feed keeps loading as you scroll",
  "changelog.entries.feed-keeps-loading.body":
    "It stopped after page one; now it loads more at the end, with a keyboard-friendly “Load more” button.",

  "changelog.entries.faster-first-load.title": "A faster first load",
  "changelog.entries.faster-first-load.body":
    "Interface wording loads per screen as needed, so the app opens quicker on a phone or a slow connection.",

  "changelog.entries.readable-text-contrast.title":
    "Easier-to-read text across the app",
  "changelog.entries.readable-text-contrast.body":
    "Captions, hints and labels in collections, the GIF picker and profile cards now meet accessible contrast.",

  "changelog.entries.ios-splash-screens.title":
    "A polished launch screen on iPhone",
  "changelog.entries.ios-splash-screens.body":
    "The home-screen app shows a branded screen while it starts, and Android notifications get a cleaner badge.",

  "changelog.entries.removed-content-stays-hidden.title":
    "Removed content stays hidden everywhere",
  "changelog.entries.removed-content-stays-hidden.body":
    "Takedowns now vanish from DMs, business and housing listings and personas, and no longer count as unread.",
  "changelog.entries.help-demo-example-live-hidden.title":
    "Help panels no longer show demo examples in live mode",
  "changelog.entries.help-demo-example-live-hidden.body":
    "The “In the demo” example at the end of “About this screen” help appears only while you explore the demo.",

  "changelog.entries.smaller-help-icon.title":
    "A smaller “About this screen” help icon",
  "changelog.entries.smaller-help-icon.body":
    "The icon beside a page title used to grow with the heading; it now keeps one discreet size on every screen.",

  "changelog.entries.community-rules-and-tags-polish.title":
    "Clearer house rules and tags in community details",
  "changelog.entries.community-rules-and-tags-polish.body":
    "House rules show their wording in place of an internal code, and About page tags stay legible in dark mode.",

  "changelog.entries.co-owned-subprofiles.title":
    "Co-own a persona with someone else",
  "changelog.entries.co-owned-subprofiles.body":
    "Invite a member to co-own a subprofile; once they accept, you both manage it and it shows on both profiles.",

  "changelog.entries.smoother-mobile-navigation.title":
    "A smoother way to move around on your phone",
  "changelog.entries.smoother-mobile-navigation.body":
    "The tab bar stays in the browser, each tab remembers your place, and tapping the current tab scrolls to top.",

  "changelog.entries.no-sideways-scroll-on-mobile.title":
    "Pages scroll top-to-bottom on your phone again",
  "changelog.entries.no-sideways-scroll-on-mobile.body":
    "Long links, handles and words wrap onto the next line, and the page is held to your screen's width.",

  "changelog.entries.no-placeholder-people-in-live.title":
    "Live mode now shows only real people",
  "changelog.entries.no-placeholder-people-in-live.body":
    'Wellbeing directory, job applications and magazine bylines show real content or a "still being built" note.',

  "changelog.entries.honest-roadmap-promises.title":
    "The roadmap now keeps its promises, and says no, honestly",
  "changelog.entries.honest-roadmap-promises.body":
    'If a Committed date moves you see why, and a "Not building this, and why" list covers turned-down requests.',

  "changelog.entries.invite-resend-and-qr.title":
    "Resend an invite that ran out, and share it with a QR code",
  "changelog.entries.invite-resend-and-qr.body":
    '"Send again" on an expired invite revives the same link for another week, and every invite carries a QR code.',
  "changelog.entries.invite-resend-and-qr.tag": "Invite someone",

  "changelog.entries.smoother-onboarding-first-minutes.title":
    "A gentler welcome for your first few minutes",
  "changelog.entries.smoother-onboarding-first-minutes.body":
    'Leave setup partway and you pick up where you left off; your "here for" tags show on your profile right away.',

  "changelog.entries.events-open-at-top.title": "Events opens at the top",
  "changelog.entries.events-open-at-top.body":
    "Any tab starts at the top of the page, and the browser's Back button still returns you exactly where you were.",
  "changelog.entries.events-open-at-top.tag": "Browse events",

  "changelog.entries.chat-header-tap-to-profile.title": "A calmer chat header",
  "changelog.entries.chat-header-tap-to-profile.body":
    "Tap the name or photo at the top to open their profile; info and starred messages sit together in the corner.",
  "changelog.entries.chat-header-tap-to-profile.tag": "Open messages",

  "changelog.entries.sheet-close-scroll-jump-fix.title":
    "No more jumping back to the top",
  "changelog.entries.sheet-close-scroll-jump-fix.body":
    "Closing the account sheet partway down a page snapped you to the top; the page now stays where you left it.",

  "changelog.entries.mobile-account-you-tab.title":
    "Your account, one tap away on mobile",
  "changelog.entries.mobile-account-you-tab.body":
    "Your photo in the bottom bar opens profile, connections, saved places, applications and settings in one sheet.",

  "changelog.entries.instagram-style-mobile-profile.title":
    "Your profile, redesigned for your phone",
  "changelog.entries.instagram-style-mobile-profile.body":
    "A compact avatar, a stat row of vouches, communities and personas, a highlights strip and swipeable tabs.",

  "changelog.entries.forum-upvotes-tags-search.title":
    "The forum grew up, upvotes, tags, search and lockable threads",
  "changelog.entries.forum-upvotes-tags-search.body":
    "Upvote threads and replies, sort Active or Unanswered, tap tags like #housing; moderators can close a thread.",
  "changelog.entries.forum-upvotes-tags-search.tag": "Open the forum",
  "changelog.entries.list-business-wizard-overhaul.title":
    "Adding your space to the directory just got a lot easier",
  "changelog.entries.list-business-wizard-overhaul.body":
    "It asks only for a name, where it is and a line about why; type the address or drop a pin on the map.",
  "changelog.entries.list-business-wizard-overhaul.tag": "List your space",
  "changelog.entries.mobile-experience-pass.title":
    "The whole app, tuned for your thumb",
  "changelog.entries.mobile-experience-pass.body":
    "Bigger buttons, chips and switches; menus, filters and dialogs rise from the bottom as sheets you flick away.",

  "changelog.entries.magazine-deck-authoring.title":
    "Editors can now build their own interactive decks",
  "changelog.entries.magazine-deck-authoring.body":
    "Five slide layouts, byline and metadata, reader preview, drafts, and publishing with the “Interactive” tag.",
  "changelog.entries.listings-moderation-console.title":
    "The listings queue is now a real moderation console",
  "changelog.entries.listings-moderation-console.body":
    "Pagination, search by name, submitter or reference, sorting, a live count per status and bulk actions.",

  "changelog.entries.magazine-slide-decks.title":
    "Interactive slide-deck stories, now in the magazine",
  "changelog.entries.magazine-slide-decks.body":
    "Stories tagged Interactive read as full-screen slides: text, photos, animated numbers and comparison sliders.",

  "changelog.entries.real-notification-settings.title":
    "Notification settings that actually do something",
  "changelog.entries.real-notification-settings.body":
    "Each alert type switches on or off, phone push included; safety and account messages always come through.",
  "changelog.entries.platform-wide-search.title":
    "Search now covers the whole platform",
  "changelog.entries.platform-wide-search.body":
    "Results add magazine articles, jobs, housing, resources, workshops and subprofiles, in English and Portuguese.",
  "changelog.entries.save-events-communities.title":
    "Save events and communities, and saves that really stick",
  "changelog.entries.save-events-communities.body":
    "The same bookmark saves an event or a community to your collection, and saving jobs and short films sticks.",
  "changelog.entries.invite-revoke-oversight.title":
    "Take back an invite you've sent",
  "changelog.entries.invite-revoke-oversight.body":
    "Revoke a pending invite from your sent list and the link stops working; admins get an Invites view by status.",
  "changelog.entries.moderation-completeness.title":
    "A more complete moderation toolkit",
  "changelog.entries.moderation-completeness.body":
    "Moderators can take down a profile or a review, which stops counting toward the rating, and lift a suspension.",
  "changelog.entries.account-media-safety.title":
    "Safer handles, cleaner storage",
  "changelog.entries.account-media-safety.body":
    "An old username is held 30 days, replaced photos leave storage, and a suspended member's images stop showing.",
  "changelog.entries.legal-notice-imprint.title":
    "A legal notice (imprint) page",
  "changelog.entries.legal-notice-imprint.body":
    "It sits under Policies, linked from the footer, and says who operates QueerPulse and how to reach us.",
  "changelog.entries.messages-list-virtualization.title":
    "Long chats now scroll smoothly, however big they get",
  "changelog.entries.messages-list-virtualization.body":
    "Only the messages near your screen render, so a thread with thousands of them scrolls as lightly as a new one.",
  "changelog.entries.live-mode-honesty-sweep.title":
    "No more placeholder people, fake confirmations or dead-end buttons",
  "changelog.entries.live-mode-honesty-sweep.body":
    "Prototype pages say coming soon in place of invented people, forms with no home say so, cookie choices stick.",
  "changelog.entries.frontend-reliability-hardening.title":
    "Fewer lost drafts, honest error states and safer shared devices",
  "changelog.entries.frontend-reliability-hardening.body":
    "Leaving a half-done edit warns you, errors offer a retry, and saved items and drafts clear when you sign out.",
  "changelog.entries.screen-help-signs.title":
    "“About this screen” help on every feature",
  "changelog.entries.screen-help-signs.body":
    "A small info button beside each screen title opens a short card on what the screen is for and how to use it.",
  "changelog.entries.performance-cost-hardening.title":
    "Faster search, lighter uploads and steadier busy pages",
  "changelog.entries.performance-cost-hardening.body":
    "Search uses text indexes, photos shrink before upload, and busy lists load in pages with a load more button.",
  "changelog.entries.accessibility-i18n-pwa-hardening.title":
    "Accessibility, translation and offline polish",
  "changelog.entries.accessibility-i18n-pwa-hardening.body":
    "Screen readers hear every field label, shared links get a preview image, and going offline shows a real page.",
  "changelog.entries.launch-hardening-p1.title":
    "Safety, honesty and reliability hardening",
  "changelog.entries.launch-hardening-p1.body":
    "Blocking stops messages, presence, typing and push, and hides your profile; event changes refresh at once.",
  "changelog.entries.remove-listings-from-moderation.title":
    "Moderators can remove directory listings",
  "changelog.entries.remove-listings-from-moderation.body":
    "Remove in the review queue deletes a spam or duplicate submission and pulls a live listing off the directory.",

  "changelog.entries.sent-invites-status-filter.title":
    "Filter the invites you've sent by status",
  "changelog.entries.sent-invites-status-filter.body":
    "All, Pending, Accepted and Expired tabs carry a count, and each invite shows its exact send and expiry times.",

  "changelog.entries.onboarding-one-time-guard.title":
    "Finishing onboarding now sticks",
  "changelog.entries.onboarding-one-time-guard.body":
    "Finishing the welcome flow is recorded; landing on it again sends you to your feed, so your choices stay put.",

  "changelog.entries.trust-network-replay-by-joins.title":
    "Trust-network replay now follows the people, connection by connection",
  "changelog.entries.trust-network-replay-by-joins.body":
    "Replay steps through moments people were vouched for, each with equal time, tracking how the community grew.",
  "changelog.entries.trust-network-invite-vs-vouch.title":
    "See who was invited vs vouched for",
  "changelog.entries.trust-network-invite-vs-vouch.body":
    "Invite connections in the admin trust network get their own colour, plus a legend and hover labels.",
  "changelog.entries.chef-mixologist-therapist-personas.title":
    "Three new persona types: chef, mixologist and therapist",
  "changelog.entries.chef-mixologist-therapist-personas.body":
    "Build a subprofile as a chef, mixologist or therapist, each with a starter template and directory filter.",
  "changelog.entries.connections-card-polish.title": "Tidier connection cards",
  "changelog.entries.connections-card-polish.body":
    "The mutuals line renders properly, and the Connected date shows the day and time down to the minute.",
  "changelog.entries.lightbox-focus-a11y.title":
    "Cleaner focus handling in the photo viewer",
  "changelog.entries.lightbox-focus-a11y.body":
    "Focus stays off the hidden close layer behind a full-screen photo, so screen readers and keys keep working.",
  "changelog.entries.directory-detail-polish.title":
    "A redesigned, more accurate place page",
  "changelog.entries.directory-detail-polish.body":
    "Key details in one row, a compact gallery, main actions beside the name, and Open now uses the venue's clock.",
  "changelog.entries.review-author-avatars.title": "See who left a review",
  "changelog.entries.review-author-avatars.body":
    "Reviews show the writer's photo and link the name to the profile; non-member reviews look the same, unlinked.",
  "changelog.entries.verification-in-context.title":
    "How verification works now lives where you're browsing",
  "changelog.entries.verification-in-context.body":
    "The directory has a short explainer, and each verified listing carries a quiet line pointing to the criteria.",
  "changelog.entries.directory-collapsible-filters.title":
    "Tidier filters on the spaces directory",
  "changelog.entries.directory-collapsible-filters.body":
    "Safe-space and vibe filters tuck behind a Refine toggle with an active count; the drawer stays as you left it.",
  "changelog.entries.safe-spaces-in-directory.title":
    "Verified safe spaces now live in the directory",
  "changelog.entries.safe-spaces-in-directory.body":
    "The badge shows on cards, a Verified safe spaces filter narrows the list, and verified places rank first.",

  "changelog.entries.magazine-desk-polish-sweep.title":
    "Polish across the magazine desk",
  "changelog.entries.magazine-desk-polish-sweep.body":
    "Headings hold in dark mode, a linked deck is editable from the desk, and writers control their byline.",

  "changelog.entries.magazine-piece-messaging.title":
    "Editors and writers can now message each other on the piece",
  "changelog.entries.magazine-piece-messaging.body":
    "Questions and chases sit beside the work on the piece itself, and both sides see the whole thread.",

  "changelog.entries.live-press-kit-real-data.title":
    "The press kit now shows real coverage, contacts and figures",
  "changelog.entries.live-press-kit-real-data.body":
    "Coverage and contacts come from what the team publishes, figures from the platform; empty sections hide.",
  "changelog.entries.communities-and-home-merged.title":
    "Communities, all in one place",
  "changelog.entries.communities-and-home-merged.body":
    "Your hub and Discover share one /communities page with a switch, opening on your hub if you belong somewhere.",

  "changelog.entries.silent-session-recovery.title":
    "No more “session expired” flash when you come back",
  "changelog.entries.silent-session-recovery.body":
    "A restorable session comes back silently and you carry on; you are told only when you must sign in.",

  "changelog.entries.session-refresh-csrf-race.title":
    "Smoother session refresh after a token expires",
  "changelog.entries.session-refresh-csrf-race.body":
    "A race in session renewal is fixed: it renews on the first try, with no expired flicker and no wasted request.",

  "changelog.entries.directory-category-unify.title":
    "Directory categories that match everywhere",
  "changelog.entries.directory-category-unify.body":
    "A new place gets the right coloured pin and a matching category on card and filter; Nightlife is now a choice.",

  "changelog.entries.messages-badge-count.title":
    "A faster, accurate unread-messages badge",
  "changelog.entries.messages-badge-count.body":
    "The unread count stays right on every page without loading your inbox in the background, and updates live.",

  "changelog.entries.notifications-coverage.title":
    "Notifications for the things that were quietly slipping by",
  "changelog.entries.notifications-coverage.body":
    "Your bell covers RSVPs, replies, join requests, applications, reviews, accepted invites and resolved reports.",

  "changelog.entries.members-collapsible-filters.title":
    "Collapsible filters on the members directory",
  "changelog.entries.members-collapsible-filters.body":
    "Filter sections show or hide with a toggle, selections stay applied while hidden, and your view is remembered.",
  "changelog.entries.activism-volunteer-merge.title":
    "Activism and Volunteering are now one place",
  "changelog.entries.activism-volunteer-merge.body":
    "Volunteering is the front door: Lisbon opportunities filtered by cause or commitment; /activism still works.",
  "changelog.entries.spaces-map-pins.title":
    "Map pins now show what kind of space each place is",
  "changelog.entries.spaces-map-pins.body":
    "Each pin is a coloured teardrop with a category icon; filter chips share colour and icon as a legend.",
  "changelog.entries.creatives-subprofile.title":
    "The Creatives showcase is now a creative subprofile",
  "changelog.entries.creatives-subprofile.body":
    "Art, music or other creative work lives with subprofiles; the old /magazine/creatives link takes you there.",
  "changelog.entries.moderation-takedowns.title":
    "Moderator hide and remove now actually take content down",
  "changelog.entries.moderation-takedowns.body":
    "Members can't see hidden content, staff still can; removed content shows a removed by a moderator note.",
  "changelog.entries.gathering-create-fix.title":
    "Creating an event works again, and lands on your event",
  "changelog.entries.gathering-create-fix.body":
    "Success appears only once published, See your event opens the real event, and a future start is required.",
  "changelog.entries.directory-photos-crisp.title":
    "Listing cover photos load crisp again",
  "changelog.entries.directory-photos-crisp.body":
    "Cover photos and their upload preview load at full resolution; the header sits clear of the floating nav.",
  "changelog.entries.admin-role-management.title":
    "Admins can promote moderators and admins from the dashboard",
  "changelog.entries.admin-role-management.body":
    "Grant or revoke from a member's detail; the last admin can't be removed, and every change is audited.",
  "changelog.entries.appeal-submission.title":
    "You can now appeal a moderation decision",
  "changelog.entries.appeal-submission.body":
    "Appeal a warning, suspension or ban from your account screen; it goes to a moderator who didn't make the call.",
  "changelog.entries.honest-report-failures.title":
    "Safety reports tell you the truth when they don't send",
  "changelog.entries.honest-report-failures.body":
    "If a report or flag can't reach us, you see an honest error and your words stay in the form to try again.",
  "changelog.entries.directory-filters-and-accurate-recognition.title":
    "Member filters that actually filter, and honest badges & perks",
  "changelog.entries.directory-filters-and-accurate-recognition.body":
    "Directory filters return matching people, and Badges and Perks show real loading, empty and try-again states.",
  "changelog.entries.navigation-resilience.title":
    "Back keeps your place, and the app rides out updates",
  "changelog.entries.navigation-resilience.body":
    "Back returns you to the same scroll spot in a list, and a version shipped mid-visit refreshes the app quietly.",
  "changelog.entries.search-page-launcher.title": "Jump anywhere from search",
  "changelog.entries.search-page-launcher.body":
    "Start typing to jump to Members, Communities, Events, Settings and more; a Pages tab lists every destination.",
  "changelog.entries.donate-honest-live.title":
    "Donations are honest about being pre-launch",
  "changelog.entries.donate-honest-live.body":
    "It asks for no card details while secure payments are wired up, says so, and shows where the money goes.",
  "changelog.entries.gathering-manage-coming-soon.title":
    "Host dashboard is an honest preview",
  "changelog.entries.gathering-manage-coming-soon.body":
    "Live mode shows a clear coming soon; browsing and RSVPs are fully live, and host tools are open in demo mode.",
  "changelog.entries.search-member-avatars.title":
    "See who you're searching for",
  "changelog.entries.search-member-avatars.body":
    "Member results show each person's profile photo in place of a generic icon, so you spot a face at a glance.",
  "changelog.entries.search-real-topics.title": "Search now shows real results",
  "changelog.entries.search-real-topics.body":
    "Trending topics and post counts come from the platform itself, alongside real people, communities and events.",
  "changelog.entries.global-search.title": "Search across QueerPulse",
  "changelog.entries.global-search.body":
    "Find people, communities, events, forum threads and businesses from anywhere with Cmd+K or the search page.",
  "changelog.entries.studio-coming-soon.title":
    "Studio is now an honest preview",
  "changelog.entries.studio-coming-soon.body":
    "The co-op music Studio is still being built, so live shows a clear coming soon; explore it all in demo mode.",
  "changelog.entries.cinema-honest-live.title":
    "Cinema is honest about what's live",
  "changelog.entries.cinema-honest-live.body":
    "Catalogue and playback are real; collections, filmmaker profiles and open calls say coming soon, open in demo.",
  "changelog.entries.cinema-live-streaming.title":
    "Cinema now streams real films",
  "changelog.entries.cinema-live-streaming.body":
    "Browse the real programme, press play to stream a film, and it resumes where you left off next time.",
  "changelog.entries.employer-reviews-live.title": "Employer reviews, for real",
  "changelog.entries.employer-reviews-live.body":
    "Open a real queer-inclusive employer for its full profile and reviews, or write your own anonymous review.",
  "changelog.entries.block-mute-from-profile.title":
    "Block or mute straight from a profile",
  "changelog.entries.block-mute-from-profile.body":
    "A safety menu in the header mutes someone instantly or blocks them after a confirm, with a report option.",
  "changelog.entries.event-push-reminders.title":
    "Set when your event reminders arrive",
  "changelog.entries.event-push-reminders.body":
    "Choose a reminder an hour, a day or a week ahead, and turn on phone push so it reaches you anywhere.",
  "changelog.entries.report-more-surfaces.title":
    "Report anything that doesn't feel right",
  "changelog.entries.report-more-surfaces.body":
    "A discreet Report link on events, businesses, companies, jobs and personas opens the same confidential flow.",
  "changelog.entries.profile-photo-pronouns.title": "Your face, your words",
  "changelog.entries.profile-photo-pronouns.body":
    "Upload a photo in Edit Profile with an instant preview, and write your own pronouns alongside the presets.",
  "changelog.entries.mobile-form-keyboard.title":
    "Forms stay above the keyboard on phones",
  "changelog.entries.mobile-form-keyboard.body":
    "iOS sheets lift above the keyboard so submit stays in view, and the app icon gets long-press shortcuts.",

  "changelog.entries.magazine-real-content.title":
    "The magazine shows real issues, always",
  "changelog.entries.magazine-real-content.body":
    "The archive and writer pages load real editions, with their own loading and error states while they arrive.",

  "changelog.entries.community-roadmap.title":
    "The roadmap is now yours to shape",
  "changelog.entries.community-roadmap.body":
    "See what is shipped, building and planned, vote for what matters, or submit an idea; we read every suggestion.",

  "changelog.entries.listing-photos.title": "Photos on your business listing",
  "changelog.entries.listing-photos.body":
    "Upload your photos and preview your listing before you publish.",

  "changelog.entries.business-page-live.title": "Business pages come to life",
  "changelog.entries.business-page-live.body":
    "Real venue photos fill a full-screen gallery, and opening hours carry a live Open now or Closed status.",

  "changelog.entries.business-actions.title": "Save, share, and get directions",
  "changelog.entries.business-actions.body":
    "An action bar offers directions, call, share or save in one tap; saved spots show how many members saved them.",

  "changelog.entries.business-reviews-trust.title": "Reviews that go both ways",
  "changelog.entries.business-reviews-trust.body":
    "Owners reply to reviews, pages show the star breakdown, and you can report a listing or suggest an edit.",

  "changelog.entries.business-discovery.title":
    "Find your way around the directory",
  "changelog.entries.business-discovery.body":
    "Related places nearby, languages spoken on-site and a way back to the directory; events link to their page.",

  "changelog.entries.directory-filters-upgrade.title":
    "The business directory got a lot easier to filter",
  "changelog.entries.directory-filters-upgrade.body":
    "Search reads descriptions and tags, sort A to Z or by neighbourhood, and filters sit in a shareable link.",
  "changelog.entries.public-profile-badge.title":
    '"Go public" now lives on your profile',
  "changelog.entries.public-profile-badge.body":
    "A quiet badge beside your name shows how public profiles unlock and switches yours on; only you can see it.",

  "changelog.entries.here-for-hero.title": '"Here for" now leads your profile',
  "changelog.entries.here-for-hero.body":
    "What you are looking for now sits at the top, beside your name and bio, and stays easy to keep private.",

  "changelog.entries.directory-view-switcher.title":
    "A clearer List / Map switch",
  "changelog.entries.directory-view-switcher.body":
    "List and map are one labelled toggle with icons beside the directory's results count, easy to tap on a phone.",

  "changelog.entries.profile-links-fix.title": "Profile links that behave",
  "changelog.entries.profile-links-fix.body":
    "A bare Instagram handle now works as a profile link, and the field stays put when a hint appears below it.",

  "changelog.entries.subprofiles-showcase.title": 'A richer "Also working as"',
  "changelog.entries.subprofiles-showcase.body":
    "Persona cards show featured work, links, availability, follower and endorsement counts; edit yours there.",

  "changelog.entries.real-directory-map.title":
    "A real map on every directory listing",
  "changelog.entries.real-directory-map.body":
    "Open a business or space and its location shows on the interactive Lisbon map, pinned where the owner put it.",

  "changelog.entries.reply-threads.title": "Reply to any comment in the forum",
  "changelog.entries.reply-threads.body":
    "Your reply nests under the comment it answers, and deep threads collapse into one line you tap to expand.",

  "changelog.entries.copy-subprofile.title": "Copy an existing persona",
  "changelog.entries.copy-subprofile.body":
    "Starting a new subprofile? Copy one you already have, everything or only the content, and tweak from there.",

  "changelog.entries.smoother-chat.title": "Smoother, more responsive chat",
  "changelog.entries.smoother-chat.body":
    "Typing keeps the thread steady, swipe to reply follows your finger, and new messages settle in on their own.",

  "changelog.entries.invite-state-page.title": "A clearer invite link page",
  "changelog.entries.invite-state-page.body":
    "An unusable invite link shows the invite, who vouched for you, why it stopped working and the right next step.",

  "changelog.entries.chat-shortcuts.title": "Mention shortcuts in chat",
  "changelog.entries.chat-shortcuts.body":
    "A help button in the composer lists every mention shortcut, @ to t/; tap one to drop it into your message.",

  "changelog.entries.events-hub.title": "One home for events",
  "changelog.entries.events-hub.body":
    "Events and Calendar are one Events Hub: Highlights, Browse, a full calendar and real photos.",

  "changelog.entries.gifs-in-chat.title": "Send GIFs in chat",
  "changelog.entries.gifs-in-chat.body":
    "A GIF button in the composer lets you search or browse what is trending and send one, with safe filtering on.",

  "changelog.entries.privacy-and-speed.title":
    "Stronger privacy and a snappier app",
  "changelog.entries.privacy-and-speed.body":
    "Private personas stay private, blocked people leave the flatmate directory, and message edits apply at once.",

  "changelog.entries.leaner-prerendering.title": "Leaner, faster site builds",
  "changelog.entries.leaner-prerendering.body":
    "Only the essential public page is pre-built for search engines; the sitemap still leads to every public page.",

  "changelog.entries.admin-governance-real-data.title":
    "Governance dashboards now run on real data",
  "changelog.entries.admin-governance-real-data.body":
    "Finance figures, the quarterly chart, the decision log and the moderation audit trail read live data.",

  "changelog.entries.sign-in-fix.title": "Signing in works again",
  "changelog.entries.sign-in-fix.body":
    "An app and server mismatch was blocking sign-in; logging in, signing out and staying signed in all work again.",
  "changelog.entries.accessibility-mobile-polish.title":
    "Easier to tap, easier to navigate",
  "changelog.entries.accessibility-mobile-polish.body":
    "Small buttons have bigger touch areas, hover-only actions work by keyboard, and forms autofill name and email.",
  "changelog.entries.platform-hardening.title": "Under-the-hood hardening",
  "changelog.entries.platform-hardening.body":
    "The API is versioned with public docs, long lists are bounded so pages stay fast, and reporting resists spam.",
  "changelog.entries.composer-reaction-polish.title":
    "A roomier message box and tidier reactions",
  "changelog.entries.composer-reaction-polish.body":
    "The message box fills the composer and grows as you type; tap an emoji you already used to undo the reaction.",
  "changelog.entries.chat-mentions.title": "Mention people and places in chat",
  "changelog.entries.chat-mentions.body":
    "Type @ for a member, or c/ b/ e/ t/ # for a community, business, event, thread or topic, then pick one.",
  "changelog.entries.group-chats.title": "Group chats",
  "changelog.entries.group-chats.body":
    "Start and name a group; admins manage members, receipts show who has read, and a bubble shows who is typing.",
  "changelog.entries.message-search.title": "Search your messages",
  "changelog.entries.message-search.body":
    "Search every conversation for that address, that date or that thing someone said, and jump straight to it.",
  "changelog.entries.link-previews.title": "Links open up",
  "changelog.entries.link-previews.body":
    "A shared link unfurls into a preview card with title and image, so people see where it goes before they tap.",
  "changelog.entries.forward-pin-star.title": "Forward, pin and star",
  "changelog.entries.forward-pin-star.body":
    "Pass a message to another chat, pin the ones a group returns to, and star the ones you want to find again.",
  "changelog.entries.safe-space-view-page.title":
    "Preview safe spaces before verifying",
  "changelog.entries.safe-space-view-page.body":
    "Each listing in the Safe spaces review tool has a View page button that opens its public page in a new tab.",
  "changelog.entries.swipe-members-highlight.title":
    "Swipe through featured members",
  "changelog.entries.swipe-members-highlight.body":
    "The homepage featured member card follows your finger; swipe left or right and it snaps to the next member.",
  "changelog.entries.mention-names.title": "Mentions show real names",
  "changelog.entries.mention-names.body":
    "A mention reads as the full name in chat, the forum and communities, and hovering shows the handle.",
  "changelog.entries.forward-to-groups.title":
    "Forward messages to your groups",
  "changelog.entries.forward-to-groups.body":
    "Long-press any message, pick Forward, and choose any group chat you are part of.",
  "changelog.entries.read-receipts.title": "Delivered and read receipts",
  "changelog.entries.read-receipts.body":
    "Ticks show sent, delivered to their phone and read, so you know where your message got to.",
  "changelog.entries.message-gestures.title": "Swipe to reply, tap to react",
  "changelog.entries.message-gestures.body":
    "Swipe a message sideways to reply to it, and double-tap it to react.",
  "changelog.entries.message-drafts.title": "Your drafts wait for you",
  "changelog.entries.message-drafts.body":
    "An unsent message stays saved in that conversation until you come back to it.",
  "changelog.entries.offline-outbox.title": "Sends that don't get lost",
  "changelog.entries.offline-outbox.body":
    "Send with no signal and the message waits in line, going out the moment you are back online.",
  "changelog.entries.typing-indicator.title":
    "Typing bubble and screen-reader polish",
  "changelog.entries.typing-indicator.body":
    "A gentle bubble shows when the other person is writing, and the chat is easier to follow with a screen reader.",
  "changelog.entries.moderation-actions.title":
    "Every report gets a real decision",
  "changelog.entries.moderation-actions.body":
    "Hide, warn, restrict, remove and more, each with a reason the member reads, and an accurate queue count.",
  "changelog.entries.listing-preview-and-ask.title":
    "Preview a listing, ask a question",
  "changelog.entries.listing-preview-and-ask.body":
    "Moderators see a submitted business exactly as it will appear live and can DM the submitter a question.",
  "changelog.entries.business-map-pin.title": "Put your business on the map",
  "changelog.entries.business-map-pin.body":
    "Paste a Google Maps link to drop a pin on your listing; live listings reach the local map after moderation.",
  "changelog.entries.profile-editing.title": "Edit your profile in place",
  "changelog.entries.profile-editing.body":
    "Edit your board, skills and groups straight on your profile, with a warning before you leave unsaved changes.",
  "changelog.entries.profile-communities-save.title":
    "Featured communities that stay put",
  "changelog.entries.profile-communities-save.body":
    "Pinned communities stay saved across sessions and devices, and visitors see them with your role on each.",
  "changelog.entries.mention-types.title": "More ways to mention",
  "changelog.entries.mention-types.body":
    "Mentions reach topics, businesses, events and threads too, and whoever runs them is notified when tagged.",
  "changelog.entries.clear-errors.title": "Clearer error messages",
  "changelog.entries.clear-errors.body":
    "When something cannot be saved, the message says exactly what went wrong and what to fix.",
  "changelog.entries.messaging-reactions.title": "Smoother message reactions",
  "changelog.entries.messaging-reactions.body":
    "Reactions appear instantly for everyone in the chat, and your own messages hold their place when you react.",
  "changelog.entries.event-photos.title": "Event photo galleries",
  "changelog.entries.event-photos.body":
    "Organisers and attendees can share photos on an event, visible only to those who were there.",
  "changelog.entries.mentions.title": "Mention people and communities",
  "changelog.entries.mentions.body":
    "Type @ to tag a member or c/ to link a community in forum and community replies; anyone mentioned is notified.",
  "changelog.entries.push-notifications.title":
    "Push notifications for messages",
  "changelog.entries.push-notifications.body":
    "Opt in to a phone notification when a direct message arrives while you are away; off by default.",
  "changelog.entries.delete-conversation.title": "Delete a conversation",
  "changelog.entries.delete-conversation.body":
    "Clear a chat from your own inbox while the other person keeps their copy.",
  "changelog.entries.profile-communities.title": "Showcase your communities",
  "changelog.entries.profile-communities.body":
    "Pin the communities you run or belong to on your profile, each with a role badge.",
  "changelog.entries.subprofiles-upgrade.title": "Richer subprofiles",
  "changelog.entries.subprofiles-upgrade.body":
    "Subprofiles gain presence and media, link previews when shared, and QR code and vCard export.",
  "changelog.entries.messaging-upgrades.title": "Messaging improvements",
  "changelog.entries.messaging-upgrades.body":
    "Long-press a message for actions, edit or reply to it, and read a cleaner conversation thread.",
  "changelog.entries.housing.title": "Housing & flatmate directories",
  "changelog.entries.housing.body":
    "Member-only listings for housing, flatmates and friendly landlords, each with a compatibility score.",
  "changelog.entries.routing-cleanup.title": "Routing & path cleanup",
  "changelog.entries.routing-cleanup.body":
    "Conflicting public paths and route edge cases across the app are sorted out.",
  "changelog.entries.maps.title": "Interactive maps",
  "changelog.entries.maps.body":
    "Explore the local directory and venues on an interactive map.",
  "changelog.entries.genesis.title": "Founder bootstrap flow",
  "changelog.entries.genesis.body":
    "A one-time Genesis flow sets up the very first administrator when the platform is stood up.",
  "changelog.entries.pwa-mobile.title": "Install as an app",
  "changelog.entries.pwa-mobile.body":
    "Install it as a progressive web app, with a native-feeling mobile interface, better icons and search metadata.",
  "changelog.entries.deploy-stability.title": "Deploy & build stabilization",
  "changelog.entries.deploy-stability.body":
    "A run of deployment, build and prerendering fixes so the app ships reliably in production.",
  "changelog.entries.performance-staff.title": "Performance & staff badges",
  "changelog.entries.performance-staff.body":
    "Pages load faster, there are more admin routes, and official accounts carry a QueerPulse staff badge.",
  "changelog.entries.accessibility.title": "Accessibility & UI polish",
  "changelog.entries.accessibility.body":
    "Accessibility fixes and a round of interface refinements across the app.",
  "changelog.entries.i18n-complete.title": "Full Portuguese translation",
  "changelog.entries.i18n-complete.body":
    "The whole interface is available in English and Portuguese, switchable from the nav.",
  "changelog.entries.subprofiles.title": "Subprofiles",
  "changelog.entries.subprofiles.body":
    "Create several public presences under one account, for your art, your business or a project.",
  "changelog.entries.live-backend.title": "Live backend",
  "changelog.entries.live-backend.body":
    "The app runs on its real backend with editable profiles, and the standalone demo mode stays available.",
  "changelog.entries.landing.title": "New landing page",
  "changelog.entries.landing.body":
    "A redesigned landing page, along with a round of marketing-site refactors.",
  "changelog.entries.studio-cinema.title": "Cinema & Studio",
  "changelog.entries.studio-cinema.body":
    "Cinema rights pages and Studio production pages joined the platform.",
  "changelog.entries.tickets.title": "Ticketed events",
  "changelog.entries.tickets.body":
    "Pay for event tickets directly on the platform, backed by real event data.",
  "changelog.entries.business-directory.title": "Local business directory",
  "changelog.entries.business-directory.body":
    "A directory of local queer-friendly businesses, with a flow for owners to add their own.",
  "changelog.entries.invite-flow.title": "Invite flow",
  "changelog.entries.invite-flow.body":
    "Sign-up runs on invitations, with a reworked onboarding to go with it.",
  "changelog.entries.moderation-trust.title": "Moderation & trust network",
  "changelog.entries.moderation-trust.body":
    "Moderation tools, event management, admin tooling, and a trust-network graph connecting members.",
  "changelog.entries.communities-forum.title": "Communities & forum",
  "changelog.entries.communities-forum.body":
    "Member-run communities and a long-form discussion forum launched together.",
  "changelog.entries.onboarding.title": "Member onboarding",
  "changelog.entries.onboarding.body":
    "A guided onboarding flow for new members, with a smoother sign-in.",
  "changelog.entries.launch.title": "QueerPulse launches",
  "changelog.entries.launch.body":
    "The first release: the community mega-navigation and the core set of pages went live.",
  "changelog.empty.title": "Nothing logged under that filter yet",
  "changelog.empty.description":
    "No changes of this kind have shipped so far. Clear the filter to see the full history.",
  "changelog.empty.clearCta": "Clear filters",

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
    "Pick from your connections or the communities you belong to.",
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
  "directory.verify.cta": "See the full trust story",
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
  "directory.detail.trust.howLine":
    "This space meets the same criteria as every verified space.",
  "directory.detail.trust.howLink": "How verification works",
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

  "changelog.entries.resource-listings-and-suggestions.title":
    "Real resource listings for Legal Aid & Sexual Health Testing",
  "changelog.entries.resource-listings-and-suggestions.body":
    "An admin-vetted directory shows where one exists; where empty, Suggest a resource feeds an admin review queue.",
  "changelog.tag.legal": "See Legal Aid",

  "changelog.tag.guideRating": "See the Legal guides",
  "changelog.entries.resources-guide-rating.title":
    "Rate whether a resource guide helped",
  "changelog.entries.resources-guide-rating.body":
    "Each guide ends with a thumbs up or down, and editors see the results on the new Guide Feedback page.",

  "changelog.entries.homepage-housing-personas-showcase.title":
    "A closer look at housing and personas on the homepage",
  "changelog.entries.homepage-housing-personas-showcase.body":
    "Housing shows two listing cards with room and landlord tabs, and Personas shows a switchable persona deck.",

  // Trust, safety and moderation (section 1 build).
  "changelog.tag.transparency": "Read the transparency report",
  "changelog.tag.constitution": "Read the constitution",
  "changelog.tag.codeOfConduct": "Read the code of conduct",
  // ACQ-01..04, ACQ-08, ACQ-11, ID-11, ID-12, ID-15: the applicant funnel,
  // account security and export depth.
  "changelog.tag.accountSecurity": "Open account security",
  "changelog.tag.dataExport": "Download your data",
  "changelog.tag.contact": "Get in touch",
  // 26 Aug 2026 batch: the claim tracker and the accessibility statement.
  "changelog.tag.listingClaims": "Track your claim",
  "changelog.tag.accessibility": "Read the accessibility statement",
  // Second 26 Aug 2026 batch. `changelog.tag.safety` already points at
  // `routes.report` on an older entry with the label "See our safety
  // approach", which reads as an explainer rather than the form itself.
  "changelog.tag.reportForm": "Open the report form",

  // ── 28 Aug 2026 ───────────────────────────────────────────────────────────
  "changelog.entries.the-nomination-form-becomes-a-form.title":
    "The nomination form becomes a form",
  "changelog.entries.the-nomination-form-becomes-a-form.body":
    "Both fields are labelled, the why box counts to 500 characters, and the nominee is never told.",

  "changelog.entries.signing-a-device-out-now-signs-it-out.title":
    "Signing a device out now signs it out",
  "changelog.entries.signing-a-device-out-now-signs-it-out.body":
    "The list labels the device in your hand, signing out the others keeps you in, and sign-out is immediate.",

  "changelog.entries.names-that-speak-for-queerpulse-are-reserved.title":
    "Names that speak for QueerPulse are reserved",
  "changelog.entries.names-that-speak-for-queerpulse-are-reserved.body":
    "Around thirty names like support, moderator and security are held back; if yours matches, it gets a number.",

  "changelog.entries.badges-for-the-people-who-run-each-part.title":
    "Badges for the people who run each part",
  "changelog.entries.badges-for-the-people-who-run-each-part.body":
    "People trusted with housing, the directory, the library, the magazine and communities carry a badge naming it.",

  "changelog.entries.staying-signed-in-on-shared-wifi.title":
    "Staying signed in on shared wifi",
  "changelog.entries.staying-signed-in-on-shared-wifi.body":
    "Session renewals are counted per session, so everyone on one venue, cafe or home connection stays signed in.",

  "changelog.entries.clearer-keyboard-focus-across-the-platform.title":
    "Clearer keyboard focus across the platform",
  "changelog.entries.clearer-keyboard-focus-across-the-platform.body":
    "The focus ring is two-toned, a dark line with a pale halo, so it reads on any ground; 170 controls share it.",

  "changelog.entries.screen-readers-follow-along-in-more-places.title":
    "Screen readers follow along in more places",
  "changelog.entries.screen-readers-follow-along-in-more-places.body":
    "Five panels take focus in, close on Escape and hand you back; reordering magazine pieces is announced.",

  "changelog.entries.see-your-persona-the-way-a-visitor-does.title":
    "See your persona the way a visitor does",
  "changelog.entries.see-your-persona-the-way-a-visitor-does.body":
    "View as visitor, beside Edit persona, shows your page as a stranger sees it; a foot bar brings you back.",

  "changelog.entries.filters-you-add-ease-in-and-out.title":
    "Filters you add ease in and out",
  "changelog.entries.filters-you-add-ease-in-and-out.body":
    "In Find members, each filter pill grows in as it appears and shrinks as it leaves; Reduce motion stills them.",

  "changelog.entries.every-neighbourhood-says-how-many-people-are-there.title":
    "Every neighbourhood says how many people are there",
  "changelog.entries.every-neighbourhood-says-how-many-people-are-there.body":
    "Where they're based is a tick box per neighbourhood with a count of your results; empty ones grey out.",

  "changelog.entries.a-persona-leads-with-its-name.title":
    "A persona leads with its name",
  "changelog.entries.a-persona-leads-with-its-name.body":
    "The photo sits beside the name, the description opens with the craft, and the uppercase badge is gone.",

  "changelog.entries.pages-open-the-moment-you-click-them.title":
    "Pages open the moment you click them",
  "changelog.entries.pages-open-the-moment-you-click-them.body":
    "A page is fetched as soon as you hover or touch its link, and the frame appears at once with placeholders.",

  "changelog.entries.people-you-might-know-swipes-sideways-on-a-phone.title":
    "People you might know swipes sideways on a phone",
  "changelog.entries.people-you-might-know-swipes-sideways-on-a-phone.body":
    "The suggestions above your feed scroll sideways in one strip, so the feed starts higher; cards are unchanged.",

  "changelog.entries.member-filters-show-how-many-people-are-behind-each-one.title":
    "Member filters show how many people are behind each one",
  "changelog.entries.member-filters-show-how-many-people-are-behind-each-one.body":
    "Each sidebar option carries the number of members behind it, counted against your picks; empty ones grey out.",

  "changelog.entries.an-empty-browse-stops-blaming-your-filters.title":
    "An empty Browse stops blaming your filters",
  "changelog.entries.an-empty-browse-stops-blaming-your-filters.body":
    "With filters on, an empty Browse names the dates, the neighbourhood and the kind of event you could widen.",

  "changelog.entries.one-row-of-tabs-on-events.title":
    "One row of tabs on Events",
  "changelog.entries.one-row-of-tabs-on-events.body":
    "Highlights, Browse and Calendar move up into the header row, so the second sticky bar is gone; links work.",

  "changelog.entries.the-recap-card-leaves-ways-to-gather.title":
    "The recaps card leaves ways to gather",
  "changelog.entries.the-recap-card-leaves-ways-to-gather.body":
    "Relive the last one pointed at a recap page that does not exist yet, so it left the strip; three doors remain.",

  "changelog.entries.a-nomination-can-say-where-to-find-them.title":
    "A nomination can say where to find them",
  "changelog.entries.a-nomination-can-say-where-to-find-them.body":
    "A nomination takes two optional extras: the person's profile here, or a public link like an Instagram.",

  "changelog.entries.the-communities-toolbar-becomes-one-line.title":
    "The communities toolbar becomes one line",
  "changelog.entries.the-communities-toolbar-becomes-one-line.body":
    "Four bands become one row: the My communities and Discover switch, search with Refine, and Start a community.",

  "changelog.entries.three-icons-leave-the-events-header.title":
    "Three icons leave the events header",
  "changelog.entries.three-icons-leave-the-events-header.body":
    "Gear, bell and magnifier leave the page name, the My events and Discover switch, and Host an event.",

  "changelog.entries.browse-events-gets-the-same-refine.title":
    "Browse events gets the same Refine",
  "changelog.entries.browse-events-gets-the-same-refine.body":
    "Discover's browse board gets a search field and a Refine with when, neighbourhood, kind of event and cost.",

  "changelog.entries.your-events-filters-fold-away.title":
    "Your events filters fold away",
  "changelog.entries.your-events-filters-fold-away.body":
    "The bucket pills, filter chips and sort live behind one Refine control, which shows a count while any is on.",

  "changelog.entries.the-communities-filters-fold-away.title":
    "The communities filters fold away",
  "changelog.entries.the-communities-filters-fold-away.body":
    "Category chips, tags, both toggles and sort now live behind one Refine; your search shows as a removable chip.",

  "changelog.entries.your-sort-and-your-location-both-count.title":
    "Your sort and your location both count",
  "changelog.entries.your-sort-and-your-location-both-count.body":
    "By neighbourhood orders by closeness and A to Z stays alphabetical, with a walking time on each card.",

  "changelog.entries.one-line-of-controls-on-the-directory.title":
    "One line of controls on the directory",
  "changelog.entries.one-line-of-controls-on-the-directory.body":
    "Sort moved inside Refine, and everything narrowing the list shows as removable chips under the search row.",

  "changelog.entries.an-empty-partner-roster-says-so.title":
    "An empty partner roster says so",
  "changelog.entries.an-empty-partner-roster-says-so.body":
    "With no approved partners yet, the Partners page says so and offers a button straight to the application.",

  "changelog.entries.the-tag-filter-opens-in-line.title":
    "The tag filter opens in line",
  "changelog.entries.the-tag-filter-opens-in-line.body":
    "Tags on the communities page open under the button, all 53 at once; on phones the tray keeps its own scroll.",

  "changelog.entries.pages-that-get-to-the-point.title":
    "Pages that get to the point",
  "changelog.entries.pages-that-get-to-the-point.body":
    "Eleven pages lost the oversized second title and empty band above it; the first item is on screen at once.",

  "changelog.entries.your-communities-start-at-the-cards.title":
    "Your communities start at the cards",
  "changelog.entries.your-communities-start-at-the-cards.body":
    "One header holds the greeting and the My communities and Discover switch; cards follow straight after.",

  // ── 27 Aug 2026 ───────────────────────────────────────────────────────────
  "changelog.entries.unused-uploads-filter.title":
    "Finding uploads nothing points at",
  "changelog.entries.unused-uploads-filter.body":
    "The uploads console can now filter to files nothing on the platform points at, or to files still in use. Reload before deleting: an empty reference set is unverified.",

  // ── 26 Aug 2026 ───────────────────────────────────────────────────────────
  "changelog.entries.guides-appear-once-an-editor-has-checked-them.title":
    "Guides appear once an editor has checked them",
  "changelog.entries.guides-appear-once-an-editor-has-checked-them.body":
    "A guide reaches the index and search only once an editor has read it; unreviewed pages show the crisis lines.",
  "changelog.entries.the-rules-open-without-leaving-the-queue.title":
    "The moderation rules open without leaving the queue",
  "changelog.entries.the-rules-open-without-leaving-the-queue.body":
    "The hard lines and platform stances open in a dialog over the queue, with a button through to the full page.",
  "changelog.entries.reporting-that-someone-outed-you.title":
    "Reporting that someone outed you",
  "changelog.entries.reporting-that-someone-outed-you.body":
    "Outing and doxxing are report reasons on the main form and listing questions, and go to the emergency queue.",
  "changelog.entries.a-quieter-option-before-you-go.title":
    "A quieter option before you delete your account",
  "changelog.entries.a-quieter-option-before-you-go.body":
    "The strip beside deactivate and delete opens notification settings: pick what reaches you and quiet hours.",
  "changelog.entries.a-refused-moderation-action-says-why.title":
    "Moderators are told why an action was refused",
  "changelog.entries.a-refused-moderation-action-says-why.body":
    "With no person to sanction, unclaimed listing or erased account, you see which case it is and what to do next.",
  "changelog.entries.the-decision-sample-says-who-decided.title":
    "The decision sample says who made each call",
  "changelog.entries.the-decision-sample-says-who-decided.body":
    "Each recent invite decision names its reviewer, your own read as You, and you can narrow it to one person.",
  "changelog.entries.communities-your-connections-already-joined.title":
    "Communities your people are already in",
  "changelog.entries.communities-your-connections-already-joined.body":
    "The communities page lists groups your connections joined without you, ordered by how many are in each.",
  "changelog.entries.follow-your-listing-claim.title":
    "Follow your listing claim from start to finish",
  "changelog.entries.follow-your-listing-claim.body":
    "A page lists your listing claims: where each stands, how long it has waited and when we said we would decide.",
  "changelog.entries.the-accessibility-statement-is-published.title":
    "The accessibility statement is published",
  "changelog.entries.the-accessibility-statement-is-published.body":
    "It covers screen readers, keyboards and reduced motion, says what is unaudited, and is linked from the footer.",
  "changelog.entries.the-privacy-policy-says-what-it-keeps.title":
    "The privacy policy says what it keeps, and for how long",
  "changelog.entries.the-privacy-policy-says-what-it-keeps.body":
    "Retention is a schedule per kind of data, ten providers are named, and each right links to where you use it.",
  "changelog.entries.what-we-said-we-would-delete-gets-deleted.title":
    "What we said we'd delete now gets deleted",
  "changelog.entries.what-we-said-we-would-delete-gets-deleted.body":
    "Access needs, dietary notes and check-ins clear 30 days after an event; RSVPs stay, exports expire in 7.",
  "changelog.entries.reporting-says-why-it-is-slowing-you-down.title":
    "Reporting says why it's slowing you down",
  "changelog.entries.reporting-says-why-it-is-slowing-you-down.body":
    "Filing several reports quickly now tells you it is pausing you for a moment and why; a raw error is fixed too.",
  "changelog.entries.bulk-invite-decisions-ask-before-they-fire.title":
    "Bulk decisions on invite requests ask before they fire",
  "changelog.entries.bulk-invite-decisions-ask-before-they-fire.body":
    "A batch asks first; if part fails, you see which applicant and why, and those stay selected for a retry.",
  "changelog.entries.decision-sampling-sits-with-the-queue.title":
    "Decision sampling sits with the queue it samples",
  "changelog.entries.decision-sampling-sits-with-the-queue.body":
    "The sample of recent invite decisions moved from an admin-only page onto the invite request queue itself.",
  "changelog.entries.every-moderation-queue-reports-its-health.title":
    "Every moderation queue reports its own health",
  "changelog.entries.every-moderation-queue-reports-its-health.body":
    "A panel shows each queue's depth, longest wait and what is past its window; staff are notified at a threshold.",
  "changelog.entries.housekeeping-the-mailer-and-two-dead-ends.title":
    "Housekeeping: the mailer, and two dead ends",
  "changelog.entries.housekeeping-the-mailer-and-two-dead-ends.body":
    "The backend's transactional mailer is gone, as QueerPulse sends no email; the event prototype page went too.",

  "changelog.entries.the-about-page-shows-its-work-in-place.title":
    "The About page shows its work in place",
  "changelog.entries.the-about-page-shows-its-work-in-place.body":
    "Reference links open a dialog with a digest of the clause, guide or record, plus a button to the full page.",
  "changelog.entries.perks-that-grant-something-real.title":
    "Perks that grant something real",
  "changelog.entries.perks-that-grant-something-real.body":
    "Reachable perks are claimable, an invite perk really raises your monthly allowance, and empty perks are gone.",
  "changelog.entries.renew-your-card-before-it-runs-out.title":
    "Renew your card before it runs out",
  "changelog.entries.renew-your-card-before-it-runs-out.body":
    "When your community allows it, renew a card from your account; a notice comes thirty days before it ends.",
  "changelog.entries.volunteering-that-counts.title":
    "Volunteering that counts",
  "changelog.entries.volunteering-that-counts.body":
    "The poster confirms you turned up and records the hours; confirmed sessions earn recognition points.",
  "changelog.entries.support-offers-a-community-receives.title":
    "Support offers a community receives",
  "changelog.entries.support-offers-a-community-receives.body":
    "An offer of help from the team reaches the community; its team is notified and answers in Mod tools.",
  "changelog.entries.see-how-often-your-cards-are-checked.title":
    "See how often your cards are checked",
  "changelog.entries.see-how-often-your-cards-are-checked.body":
    "Mod tools shows how many times each membership card was checked; who checked and where is never recorded.",
  "changelog.entries.check-what-happened-to-your-invite-request.title":
    "You can check what happened to your invite request",
  "changelog.entries.check-what-happened-to-your-invite-request.body":
    "Your request gives you a reference code; enter it any time to see where it stands, with the link on a yes.",
  "changelog.entries.an-invite-you-can-address-to-a-person.title":
    "An invite you can address to one person",
  "changelog.entries.an-invite-you-can-address-to-a-person.body":
    "An invite can carry the email of its recipient, so only someone signing in with that address can use it.",
  "changelog.entries.your-invites-are-where-you-can-find-them.title":
    "Your invites are where you would look for them",
  "changelog.entries.your-invites-are-where-you-can-find-them.body":
    "An Invite someone row in the account menu shows what is left this month; your profile says when it resets.",
  "changelog.entries.account-security-has-a-real-home.title":
    "Account security has a real home",
  "changelog.entries.account-security-has-a-real-home.body":
    "Security opens a page on how you sign in, active sessions and devices, and where to download or delete data.",
  "changelog.entries.your-photos-come-with-your-export.title":
    "Your photos come with your data export",
  "changelog.entries.your-photos-come-with-your-export.body":
    "Every file you uploaded travels in the archive with an index; pick the CSV or Both format to get the files.",
  "changelog.entries.every-page-announces-itself.title":
    "Every page announces itself to a screen reader",
  "changelog.entries.every-page-announces-itself.body":
    "Each page says its name on arrival and drops you at the content; admin and sign-in layouts gained a skip link.",
  "changelog.entries.the-contact-form-reaches-a-person.title":
    "The contact form reaches a person",
  "changelog.entries.the-contact-form-reaches-a-person.body":
    "Contact, partnership, grant, suggestion and Culture submissions land in one console recording who took each.",
  "changelog.entries.an-approved-invite-can-be-found-again.title":
    "An approved invite can be found again",
  "changelog.entries.an-approved-invite-can-be-found-again.body":
    "Decided requests get their own tab, with the invite link, its expiry, and a way to reissue one that ran out.",
  "changelog.entries.no-stock-photo-on-a-real-application.title":
    "No stock photo on a real application",
  "changelog.entries.no-stock-photo-on-a-real-application.body":
    "Admin screens matched people by name to demo sample photos; real people now get their own picture or initials.",

  "changelog.entries.the-transparency-report-is-published.title":
    "The transparency report is published",
  "changelog.entries.the-transparency-report-is-published.body":
    "Each quarter: what was reported and why, how long decisions took, what followed; small counts are withheld.",
  "changelog.entries.a-permanent-ban-needs-two-moderators.title":
    "A permanent ban now needs a second moderator",
  "changelog.entries.a-permanent-ban-needs-two-moderators.body":
    "Content comes down at once; the account decision waits for a second moderator and lapses after 72 hours.",
  "changelog.entries.appeals-have-a-deadline.title":
    "Appeals have a deadline that is measured",
  "changelog.entries.appeals-have-a-deadline.body":
    "You have 14 days to appeal and a decision is due within 7; the queue is sorted by what is due first.",
  "changelog.entries.a-community-ban-can-end.title":
    "A community ban can have an end date",
  "changelog.entries.a-community-ban-can-end.body":
    "Moderators can set an end date, and you are told the reason, the house rule it rests on and the day it lifts.",
  "changelog.entries.a-warning-now-reaches-you.title":
    "A warning now actually reaches you",
  "changelog.entries.a-warning-now-reaches-you.body":
    "Warnings used to close silently; one on your post, reply, message or comment now reaches you with the reason.",
  "changelog.entries.community-mods-can-read-what-was-reported.title":
    "Community moderators can read what was reported",
  "changelog.entries.community-mods-can-read-what-was-reported.body":
    "Reports carry the post, author, urgency and due date; urgent ones on outing or personal details go to staff.",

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

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // PRD-36 — PRD-36 - 'Message this business' on a directory listing: the contact-row affordance, its unavailable reasons, and the private enquiry composer. Sits under the existing marketing:directory.detail.* copy alongside claim/questions. PT follows the catalog's own terminology: a listing is a 'ficha', the business is 'negocio', the venue is 'espaco'.
  // PRD-36b — PRD-36b. Told to the member BEFORE the composer opens, from GET /directory/:slug/contact. A cap is not the business being unreachable, so the copy says the member has already written rather than that the place has gone, and it never states or implies that anything is emailed. {when} is Intl.RelativeTimeFormat output ('in 20 hours' / 'dentro de 20 horas'), rounded up so the sentence never promises a moment earlier than the truth. The clearsIn line is appended only when there is a real future instant to give.
  // PRD-37 — PRD-37. The partner-application success screen and the form's 'what happens next' tip both promised 'we'll be in touch', which QueerPulse cannot keep: the platform sends no email and never will. All three keys ALREADY EXIST in en/marketing.ts and pt/marketing.ts. These are REPLACEMENT VALUES for those existing keys, not new keys, and no key is added or removed. Approving or rejecting a partner application now emits a decision notification, and the applicant can read the outcome on their submissions page, so the copy points at those two places instead of at an inbox.

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // COORD-CHANGELOG — COORD - deep-scan section 13 (the vertical surfaces), the member-facing half.
  // PRD-36 — PRD-36 - 'Message this business' on a directory listing: the contact-row affordance, its unavailable reasons, and the private enquiry composer. Sits under the existing marketing:directory.detail.* copy alongside claim/questions. PT follows the catalog's own terminology: a listing is a 'ficha', the business is 'negocio', the venue is 'espaco'.
  // PRD-36b — PRD-36b. Told to the member BEFORE the composer opens, from GET /directory/:slug/contact. A cap is not the business being unreachable, so the copy says the member has already written rather than that the place has gone, and it never states or implies that anything is emailed. {when} is Intl.RelativeTimeFormat output ('in 20 hours' / 'dentro de 20 horas'), rounded up so the sentence never promises a moment earlier than the truth. The clearsIn line is appended only when there is a real future instant to give.
  // PRD-37 — PRD-37. The partner-application success screen and the form's 'what happens next' tip both promised 'we'll be in touch', which QueerPulse cannot keep: the platform sends no email and never will. All three keys ALREADY EXIST in en/marketing.ts and pt/marketing.ts. These are REPLACEMENT VALUES for those existing keys, not new keys, and no key is added or removed. Approving or rejecting a partner application now emits a decision notification, and the applicant can read the outcome on their submissions page, so the copy points at those two places instead of at an inbox.
  "changelog.entries.take-down-your-flatmate-profile.title":
    "You can take down your flatmate profile",
  "changelog.entries.take-down-your-flatmate-profile.body":
    "A take-down button in the editor removes profile, likes and any match; your conversations stay in Messages.",
  "changelog.entries.message-a-business-without-leaving.title":
    "You can write to a business from its page",
  "changelog.entries.message-a-business-without-leaving.body":
    "Before you type, the business page says whether the owner is reachable and whether you already wrote today.",
  "changelog.entries.remove-a-photo-from-a-gathering-album.title":
    "You can remove a photo from an event album",
  "changelog.entries.remove-a-photo-from-a-gathering-album.body":
    "The poster or the organiser can remove it by keyboard or touch, and the file is deleted from storage too.",
  "changelog.entries.your-own-jobs-and-a-way-to-correct-them.title":
    "The jobs you posted, and a way to correct them",
  "changelog.entries.your-own-jobs-and-a-way-to-correct-them.body":
    "A page lists the jobs you posted, each with its applications, a close button and an edit form.",
  "changelog.entries.your-own-swap-board.title":
    "Your own swap board, and word back on what you proposed",
  "changelog.entries.your-own-swap-board.body":
    "One page holds the swaps you posted, with edit and close, and the proposals you sent with what was decided.",
  "changelog.entries.one-place-for-everything-you-have-sent.title":
    "One place for everything you have sent us",
  "changelog.entries.one-place-for-everything-you-have-sent.body":
    "Your account lists each partnership application, swap proposal and resource suggestion with its outcome.",
  "changelog.entries.employers-and-listers-can-answer-a-review.title":
    "Employers and housing listers can answer a review",
  "changelog.entries.employers-and-listers-can-answer-a-review.body":
    "One public reply, labelled as the review's subject; the page says if the review was edited after the reply.",
  "changelog.entries.register-interest-in-a-commission.title":
    "You can register interest in a commission",
  "changelog.entries.register-interest-in-a-commission.body":
    "Say what you would like commissioned and who you would like to work with; it lands in a queue a person reads.",
  "changelog.entries.the-nav-says-what-is-still-being-built.title":
    "The menu says what is still being built",
  "changelog.entries.the-nav-says-what-is-still-being-built.body":
    "Cinema and Studio stay in the Culture menu with a quiet marker, and the highlight moved to what works today.",
  "changelog.entries.search-stops-offering-what-it-cannot-find.title":
    "Search stops offering what it cannot find",
  "changelog.entries.search-stops-offering-what-it-cannot-find.body":
    "Search shows only the tabs for areas that are open, so the Jobs tab waits until the work area does.",
  "changelog.entries.a-hidden-review-stays-hidden.title":
    "A hidden review stays hidden from the person it is about",
  "changelog.entries.a-hidden-review-stays-hidden.body":
    "A hidden review is withheld from the person it is about, even in their visit history, and takes no reply.",
  "changelog.entries.erasing-your-account-keeps-what-others-rely-on.title":
    "Erasing your account keeps what other people rely on",
  "changelog.entries.erasing-your-account-keeps-what-others-rely-on.body":
    "Erasing takes your name off your contributions and keeps their images, so other people's pages stay whole.",
  "changelog.entries.an-anonymous-owner-stays-anonymous.title":
    "An anonymous business owner stays anonymous",
  "changelog.entries.an-anonymous-owner-stays-anonymous.body":
    "The notification for an owner's public answer names them only if the page does; old ones were scrubbed.",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // COORD-CHANGELOG-2 — COORD - the six decisions taken after the section 13 build, the member-facing half.
  // COORD-CHANGELOG — COORD - deep-scan section 13 (the vertical surfaces), the member-facing half.
  // COORD-FORORGS — COORD - the /about/for-organisations inquiry form. The promise of a personal reply in 5 working days is TRUE: a person answers from hello@queerpulse.com, out of band. What the copy did not say was by WHAT CHANNEL, on a platform that sends no automated email, so somebody could sit waiting on a notification that will never come. It now names the channel, the sending address and the address it goes to. The error state named no address to fall back to, which was a dead end; it names one now.
  // PRD-36 — PRD-36 - 'Message this business' on a directory listing: the contact-row affordance, its unavailable reasons, and the private enquiry composer. Sits under the existing marketing:directory.detail.* copy alongside claim/questions. PT follows the catalog's own terminology: a listing is a 'ficha', the business is 'negocio', the venue is 'espaco'.
  // PRD-36b — PRD-36b. Told to the member BEFORE the composer opens, from GET /directory/:slug/contact. A cap is not the business being unreachable, so the copy says the member has already written rather than that the place has gone, and it never states or implies that anything is emailed. {when} is Intl.RelativeTimeFormat output ('in 20 hours' / 'dentro de 20 horas'), rounded up so the sentence never promises a moment earlier than the truth. The clearsIn line is appended only when there is a real future instant to give.
  // PRD-37 — PRD-37. The partner-application success screen and the form's 'what happens next' tip both promised 'we'll be in touch', which QueerPulse cannot keep: the platform sends no email and never will. All three keys ALREADY EXIST in en/marketing.ts and pt/marketing.ts. These are REPLACEMENT VALUES for those existing keys, not new keys, and no key is added or removed. Approving or rejecting a partner application now emits a decision notification, and the applicant can read the outcome on their submissions page, so the copy points at those two places instead of at an inbox.
  "changelog.entries.the-app-icon-is-now-the-pulse-dot.title":
    "The app icon is now the pulse dot",
  "changelog.entries.the-app-icon-is-now-the-pulse-dot.body":
    "Icon, favicon, launch screens and press kit carry the coral dot; if the old bolt lingers, reinstall the app.",
  "changelog.entries.the-install-tip-now-opens-the-steps-in-place.title":
    "The install tip now opens the steps in place",
  "changelog.entries.the-install-tip-now-opens-the-steps-in-place.body":
    "Tapping the install card on a phone opens your device's steps in a panel; Android can also show Install.",
  "changelog.entries.a-community-page-now-fits-a-phone-screen.title":
    "A community page now fits a phone screen",
  "changelog.entries.a-community-page-now-fits-a-phone-screen.body":
    "The Share field goes full width, attach and Share get their own line, and the six tabs swipe on one strip.",
  "changelog.entries.the-installed-app-opens-in-one-motion.title":
    "The installed app opens in one motion",
  "changelog.entries.the-installed-app-opens-in-one-motion.body":
    "It opens on the picture your phone just showed; the icon shrinks into the pulse as the greeting arrives.",
  "changelog.entries.opening-the-installed-app-no-longer-flashes-the-homepage.title":
    "Opening the installed app no longer flashes the homepage",
  "changelog.entries.opening-the-installed-app-no-longer-flashes-the-homepage.body":
    "The ground stays plum from the icon opening until you land in the app, so the landing page never flashes.",
  "changelog.entries.the-installed-app-now-opens-on-your-feed.title":
    "The installed app now opens on your feed",
  "changelog.entries.the-installed-app-now-opens-on-your-feed.body":
    "Signed in, it opens on your feed; the homepage stays reachable inside, and signed-out visitors land there.",
  "changelog.entries.text-that-vanished-in-dark-mode-is-back.title":
    "Text that vanished in dark mode is back",
  "changelog.entries.text-that-vanished-in-dark-mode-is-back.body":
    "Persona card tags, edited and removed markers and expiry notices follow the theme and read on a dark page.",
  "changelog.entries.the-installed-app-now-opens-on-a-heartbeat.title":
    "The installed app now opens on a heartbeat",
  "changelog.entries.the-installed-app-now-opens-on-a-heartbeat.body":
    "The coral mark beats on deep plum, a hairline tracks the wait, and returning members are greeted by name.",
  "changelog.entries.opening-the-installed-app-no-longer-flashes-a-bare-icon.title":
    "Opening the installed app no longer flashes a bare icon",
  "changelog.entries.opening-the-installed-app-no-longer-flashes-a-bare-icon.body":
    "The pre-launch screen your phone draws opens on deep plum, and the newest iPhones and iPads get launch images.",
  "changelog.entries.what-you-submit-now-reaches-a-person.title":
    "What you submit now reaches a person",
  "changelog.entries.what-you-submit-now-reaches-a-person.body":
    "Join requests, verifications, listing suggestions and pitches reach a real person in the app as they arrive.",
  "changelog.entries.every-filter-now-tells-you-how-many-it-would-leave.title":
    "Every filter now tells you how many it would leave",
  "changelog.entries.every-filter-now-tells-you-how-many-it-would-leave.body":
    "Directory pills carry a count against your other filters and go quiet at zero; a picked pill stays clickable.",
  "changelog.entries.browse-the-professional-directory-by-profession.title":
    "Browse the professional directory by profession",
  "changelog.entries.browse-the-professional-directory-by-profession.body":
    "Filter by several professions at once, each with a persona count, in a Refine drawer beside search.",
  "changelog.entries.personas-named-after-a-craft-now-show-whose-they-are.title":
    "Personas named after a craft now show whose they are",
  "changelog.entries.personas-named-after-a-craft-now-show-whose-they-are.body":
    "A craft-named persona reads owner first to others, as Tiago Costa | Poet; unlinked ones stay anonymous.",
  "changelog.entries.empty-profile-tabs-say-so.title":
    "Empty profile tabs say so instead of showing a blank page",
  "changelog.entries.empty-profile-tabs-say-so.body":
    "On a phone, About and Community say when nothing is there yet, and your own profile offers Edit profile.",
  "changelog.entries.the-professional-directory-is-in-the-main-menu.title":
    "The professional directory is in the main menu",
  "changelog.entries.the-professional-directory-is-in-the-main-menu.body":
    "Its row sits in the Community menu under People, next to the members directory, for showing the work you do.",
  "changelog.entries.tag-filters-show-how-many-communities-are-behind-them.title":
    "Tag filters show how many communities are behind them",
  "changelog.entries.tag-filters-show-how-many-communities-are-behind-them.body":
    "Each of the 53 tags carries a count against your other filters; an empty tag dims and ignores the click.",
  "changelog.entries.housing-filters-fold-away-until-you-need-them.title":
    "Housing filters fold away until you need them",
  "changelog.entries.housing-filters-fold-away-until-you-need-them.body":
    "A Refine button hides them, as on events; applied filters read as chips, and each chip removes its own.",
  "changelog.entries.empty-category-filters-can-no-longer-be-picked.title":
    "Category filters with nothing behind them are now inactive",
  "changelog.entries.empty-category-filters-can-no-longer-be-picked.body":
    "A chip reading 0 dims and ignores the click, its count still readable, and All communities stays available.",
  "changelog.entries.the-app-follows-your-browsers-text-size.title":
    "The app follows your browser's text size",
  "changelog.entries.the-app-follows-your-browsers-text-size.body":
    "Raise your browser's text setting and the whole interface grows, avatars, badges and card titles included.",
  "changelog.entries.faint-outlines-are-visible-again-in-dark-mode.title":
    "Faint outlines are visible again in dark mode",
  "changelog.entries.faint-outlines-are-visible-again-in-dark-mode.body":
    "Sixty borders stayed dark in both themes and hid card edges on a dark page; they turn cream in dark mode now.",
  "changelog.entries.deep-links-no-longer-flash-the-homepage.title":
    "Opening a link no longer flashes the homepage first",
  "changelog.entries.deep-links-no-longer-flash-the-homepage.body":
    "Every page loads in an empty frame and sets its own title and description, so link previews describe it.",
  "changelog.entries.report-one-photo-not-the-whole-gathering.title":
    "You can report one photo, not the whole event",
  "changelog.entries.report-one-photo-not-the-whole-gathering.body":
    "Each album photo has its own report control; outing and doxxing sit first, as they reach the one-hour queue.",
  "changelog.entries.report-one-landlord-warning.title":
    "You can report one landlord warning, and a takedown can be undone",
  "changelog.entries.report-one-landlord-warning.body":
    "Each recommendation on a landlord entry has its own report control, so acting on one leaves the others up.",
  "changelog.entries.your-landlord-warning-outlives-your-account.title":
    "A warning you wrote about a landlord outlives your account",
  "changelog.entries.your-landlord-warning-outlives-your-account.body":
    "Deleting your account keeps your landlord recommendations, with your name off them and the rating unchanged.",
  "changelog.entries.correct-a-review-until-it-goes-public.title":
    "You can correct a viewing review until it goes public",
  "changelog.entries.correct-a-review-until-it-goes-public.body":
    "You can edit your blind-written review until it goes public, and the form shows the deadline as you write.",

  // ── Deep-scan section 2 (Magazine: the reader), built 2026-09-06 ─────────
  "changelog.entries.a-piece-can-no-longer-go-live-with-consent-unresolved.title":
    "A piece can no longer go live with consent unresolved",
  "changelog.entries.a-piece-can-no-longer-go-live-with-consent-unresolved.body":
    "Publishing stops while a subject's consent or the sensitivity read is open and lists what is missing.",
  "changelog.entries.the-desk-can-see-what-is-published-and-take-it-down.title":
    "The desk can see what is published, and take it down",
  "changelog.entries.the-desk-can-see-what-is-published-and-take-it-down.body":
    "A Published stage holds each live piece, its record links to the live page, and taking it down is one click.",
  "changelog.entries.writers-hear-when-they-are-commissioned-and-when-they-are-published.title":
    "Writers hear when they are commissioned, and when they are published",
  "changelog.entries.writers-hear-when-they-are-commissioned-and-when-they-are-published.body":
    "You get notified when a piece is commissioned to you, at each desk move, and when it goes live, with a link.",
  "changelog.entries.an-issue-dated-for-later-now-ships-on-that-morning.title":
    "An issue dated for later now ships on that morning",
  "changelog.entries.an-issue-dated-for-later-now-ships-on-that-morning.body":
    "Its pieces get scheduled for 09:00 on that date, and the button says whether it will ship now or schedule.",
  "changelog.entries.shipping-an-issue-holds-back-what-is-not-ready-and-says-why.title":
    "Shipping an issue holds back what is not ready, and says why",
  "changelog.entries.shipping-an-issue-holds-back-what-is-not-ready-and-says-why.body":
    "Only ready pieces that pass the Publish checks ship; the rest are listed with what each is waiting on.",
  "changelog.entries.an-accepted-story-now-arrives-on-the-desk-as-a-real-piece.title":
    "An accepted story now arrives on the desk as a real piece",
  "changelog.entries.an-accepted-story-now-arrives-on-the-desk-as-a-real-piece.body":
    "Your text becomes the draft, you get the writing credit, and the admin row links to the desk record.",
  "changelog.entries.your-submitted-stories-page-is-open-to-everyone-who-submitted-one.title":
    "Your submitted stories page is open to everyone who submitted one",
  "changelog.entries.your-submitted-stories-page-is-open-to-everyone-who-submitted-one.body":
    "Anyone who sent a story in can open the page, and the counts at the top come from your own submissions.",
  "changelog.entries.you-can-withdraw-a-story-you-submitted.title":
    "You can withdraw a story you submitted",
  "changelog.entries.you-can-withdraw-a-story-you-submitted.body":
    "Pull a story back yourself while the desk is still deciding, and it leaves their queue at once.",
  "changelog.entries.two-editors-can-no-longer-overwrite-each-other-silently.title":
    "Two editors can no longer overwrite each other silently",
  "changelog.entries.two-editors-can-no-longer-overwrite-each-other-silently.body":
    "If the draft moved underneath you, the editor stops, keeps your text on screen and offers to reload.",
  "changelog.entries.writers-can-read-the-edited-draft-and-refiling-no-longer-doubles-it.title":
    "Writers can read the edited draft, and refiling no longer doubles it",
  "changelog.entries.writers-can-read-the-edited-draft-and-refiling-no-longer-doubles-it.body":
    "Read the desk's draft, start from it and file again, adding or replacing; the same text twice does nothing.",
  "changelog.entries.a-published-deck-can-no-longer-vanish-from-under-readers.title":
    "A published deck can no longer vanish from under readers",
  "changelog.entries.a-published-deck-can-no-longer-vanish-from-under-readers.body":
    "A live deck must be taken down before it can be deleted, and one a piece still uses cannot be deleted.",
  "changelog.entries.issue-cover-art-can-be-uploaded-from-the-desk.title":
    "Issue cover art can be uploaded from the desk",
  "changelog.entries.issue-cover-art-can-be-uploaded-from-the-desk.body":
    "Upload the cover with the same cropping and preview as other desk images; no need to host it elsewhere.",
  "changelog.entries.the-writer-workspace-reads-in-plain-language.title":
    "The writer workspace reads in plain language",
  "changelog.entries.the-writer-workspace-reads-in-plain-language.body":
    "Dates, payment states and issue numbers read in words; a filed draft shows its word count beside the target.",
  "changelog.entries.every-story-on-the-magazine-front-now-opens.title":
    "Every story on the magazine front now opens",
  "changelog.entries.every-story-on-the-magazine-front-now-opens.body":
    "Story cards go straight to the piece, and old addresses still carry the story, so last year's links work.",
  "changelog.entries.articles-show-the-kicker-and-standfirst-the-desk-wrote.title":
    "Articles show what the desk actually wrote above the headline",
  "changelog.entries.articles-show-the-kicker-and-standfirst-the-desk-wrote.body":
    "Kicker, section, dek and standfirst reach you as the editor wrote them, on the article and every card to it.",
  "changelog.entries.issue-pages-show-the-cover-the-desk-chose.title":
    "Issue pages show the cover the desk chose",
  "changelog.entries.issue-pages-show-the-cover-the-desk-chose.body":
    "Each issue shows its cover, only the newsstand issue is badged current, and All issues opens the archive.",
  "changelog.entries.interactive-decks-have-their-own-index.title":
    "Interactive decks have their own index",
  "changelog.entries.interactive-decks-have-their-own-index.body":
    "Every deck is listed newest first, from the front page and masthead; a shared link previews its title.",
  "changelog.entries.magazine-lists-no-longer-stop-at-twenty.title":
    "Magazine lists no longer stop at twenty",
  "changelog.entries.magazine-lists-no-longer-stop-at-twenty.body":
    "Search, tag and section browse page through the whole archive; All 25 articles opens the writer's full list.",
  "changelog.entries.the-magazine-now-browses-in-your-language.title":
    "The magazine now browses in your language",
  "changelog.entries.the-magazine-now-browses-in-your-language.body":
    "Front page, search, browse and your feed ask for your language, so a Portuguese piece arrives in Portuguese.",
  "changelog.entries.long-reads-have-contents-progress-and-a-resume-point.title":
    "Long reads have contents, progress and a place to pick up",
  "changelog.entries.long-reads-have-contents-progress-and-a-resume-point.body":
    "Contents from the headings, a progress bar, a way to pick up where you left off, and your phone's share sheet.",
  "changelog.entries.published-pieces-now-reach-your-feed.title":
    "Published pieces now reach your feed",
  "changelog.entries.published-pieces-now-reach-your-feed.body":
    "Articles join posts, threads and events in your feed, in your language; a blocked author's stay out.",
  "changelog.entries.blocks-and-mutes-now-apply-under-magazine-articles.title":
    "Blocks and mutes now apply under magazine articles",
  "changelog.entries.blocks-and-mutes-now-apply-under-magazine-articles.body":
    "Article comments and replies are filtered like the forum and the feed, moderator takedowns included.",
  "changelog.entries.article-comments-page-and-keep-your-paragraphs.title":
    "Article comments page, and keep your paragraphs",
  "changelog.entries.article-comments-page-and-keep-your-paragraphs.body":
    "Article comments load more on demand, the heading counts what it counts, and your paragraphs stay paragraphs.",
  "changelog.entries.the-submit-form-names-the-issue-that-is-actually-open.title":
    "The submit-story form names the issue that is actually open",
  "changelog.entries.the-submit-form-names-the-issue-that-is-actually-open.body":
    "It names the issue taking pitches, shows a deadline only if an editor set one, and says when nothing is open.",
  "changelog.entries.unshipped-headlines-no-longer-appear-on-issue-pages.title":
    "Unshipped headlines no longer appear on issue pages",
  "changelog.entries.unshipped-headlines-no-longer-appear-on-issue-pages.body":
    "An issue's contents show only published pieces, so a headline the desk has yet to run stays out of sight.",
  "changelog.entries.the-authors-directory-only-lists-writers-who-have-published.title":
    "The authors directory only lists writers who have published",
  "changelog.entries.the-authors-directory-only-lists-writers-who-have-published.body":
    "The directory lists people whose work you can read; it used to count every byline created for a draft.",

  // ── Deep-scan section 6 (Gatherings), built 2026-09-06 ────────────────────
  "changelog.entries.your-reminder-and-cancellation-links-now-open-the-gathering.title":
    "Reminder and cancellation links now open the event",
  "changelog.entries.your-reminder-and-cancellation-links-now-open-the-gathering.body":
    "Reminders, cancellations and calendar entries open the event, from your phone or Google or Apple Calendar.",

  "changelog.entries.online-gatherings-now-have-a-join-link.title":
    "Online events now have a join link",
  "changelog.entries.online-gatherings-now-have-a-join-link.body":
    "The wizard asks for the video link and shares it with the people going, like a street address, never publicly.",

  "changelog.entries.a-cancelled-gathering-now-says-so.title":
    "A cancelled event now says so",
  "changelog.entries.a-cancelled-gathering-now-says-so.body":
    "It reads as cancelled wherever you meet it, its RSVP button is gone, and invitation holders are told.",

  "changelog.entries.maybe-add-to-calendar-and-your-details-on-the-gathering-itself.title":
    "Maybe, add to calendar, and your details, on the event itself",
  "changelog.entries.maybe-add-to-calendar-and-your-details-on-the-gathering-itself.body":
    "Mark yourself a maybe, add the date to your calendar, and tell the host about a plus-one or an access need.",

  "changelog.entries.choose-when-your-gathering-reminder-arrives.title":
    "Choose when your event reminder arrives",
  "changelog.entries.choose-when-your-gathering-reminder-arrives.body":
    "Pick an hour before, a day before or a week before; notification settings used to have only an on-off switch.",

  "changelog.entries.hosts-can-run-a-gathering-again-and-take-the-door-list-offline.title":
    "Hosts can run an event again, and take the door list offline",
  "changelog.entries.hosts-can-run-a-gathering-again-and-take-the-door-list-offline.body":
    "Duplicate event prefills the wizard from a past event, and Export on the attendee list downloads a file.",

  // Section 5 of the 2026-09-05 deep scan: forum, feed and saved items.
  "changelog.tag.saved": "Open your collections",
  "changelog.entries.you-can-take-down-a-whole-forum-post.title":
    "You can take down a whole forum post",
  "changelog.entries.you-can-take-down-a-whole-forum-post.body":
    "Deleting removes title, opening message and link and updates counts; replies stay written off the forum.",
  "changelog.entries.a-thread-always-shows-its-real-opening-post.title":
    "A thread always shows its real opening post",
  "changelog.entries.a-thread-always-shows-its-real-opening-post.body":
    "A muted or hidden author leaves the first reply in place, and the card says when the opening is unavailable.",
  "changelog.entries.sorting-replies-reorders-the-whole-conversation.title":
    "Sorting replies reorders the whole conversation",
  "changelog.entries.sorting-replies-reorders-the-whole-conversation.body":
    "Newest and Most helpful sort every reply in the thread, each still nested under the one it answers.",
  "changelog.entries.the-forum-opens-on-active-and-top-means-this-month.title":
    "The forum opens on Active, and Top means this month",
  "changelog.entries.the-forum-opens-on-active-and-top-means-this-month.body":
    "Top ranks by last month's upvotes before falling back to recent activity, so a new question stays visible.",
  "changelog.entries.forum-search-looks-inside-replies.title":
    "Forum search looks inside replies",
  "changelog.entries.forum-search-looks-inside-replies.body":
    "A question answered three replies down now comes back in search results, and the hint under the box says so.",
  "changelog.entries.you-can-move-a-post-to-the-right-category.title":
    "You can move a post to the right category",
  "changelog.entries.you-can-move-a-post-to-the-right-category.body":
    "Move your post in its first 24 hours from the category chip or post menu; moderators can refile any time.",
  "changelog.entries.see-how-many-replies-arrived-since-you-last-looked.title":
    "See how many replies arrived since you last looked",
  "changelog.entries.see-how-many-replies-arrived-since-you-last-looked.body":
    "Rows count replies since you last opened the post; opening it marks it read, and notifications stay separate.",
  "changelog.entries.the-composer-keeps-your-whole-draft.title":
    "The composer keeps your whole draft",
  "changelog.entries.the-composer-keeps-your-whole-draft.body":
    "An unfinished post keeps title, category, community, tags and photo, and the forum shows a way back into it.",
  "changelog.entries.links-in-threads-and-the-feed-open-up.title":
    "Links in threads and the feed open up",
  "changelog.entries.links-in-threads-and-the-feed-open-up.body":
    "A link pasted into a post opens into a card with the page's title, description and image, as in messages.",
  "changelog.entries.votes-on-the-forum-are-honest.title":
    "Votes on the forum are honest",
  "changelog.entries.votes-on-the-forum-are-honest.body":
    "Voting on your own post, on someone who blocked you, or in a private community you are not in is refused.",
  "changelog.entries.threads-show-a-preview-of-what-was-asked.title":
    "Posts show a preview of what was asked",
  "changelog.entries.threads-show-a-preview-of-what-was-asked.body":
    "Forum rows and feed cards show the post's opening lines, and the reply count leaves out deleted replies.",
  "changelog.entries.hidden-members-stay-hidden-in-the-feed.title":
    "Hidden members stay hidden in the feed",
  "changelog.entries.hidden-members-stay-hidden-in-the-feed.body":
    "Hide your profile, for 24 hours or from one person, and the feed stops announcing you as a new member.",
  "changelog.entries.new-this-week-now-means-this-week.title":
    "New this week now means this week",
  "changelog.entries.new-this-week-now-means-this-week.body":
    "The sidebar list shows only people who joined in the last seven days, and says plainly when nobody did.",
  "changelog.entries.saved-items-tell-you-when-something-is-gone.title":
    "Saved items tell you when something is gone",
  "changelog.entries.saved-items-tell-you-when-something-is-gone.body":
    "Saved lists, shared lists and collections mark an item whose page came down as unavailable and keep its title.",

  // Section 5 follow-up: cross-device drafts, link previews, saved lists.
  "changelog.entries.a-post-you-start-on-one-device-reopens-on-another.title":
    "A post you start on one device reopens on another",
  "changelog.entries.a-post-you-start-on-one-device-reopens-on-another.body":
    "The whole draft travels with you, community, tags and photo included, even one saved without a body.",
  "changelog.entries.link-previews-no-longer-run-out-on-shared-wifi.title":
    "Link previews no longer run out on shared wifi",
  "changelog.entries.link-previews-no-longer-run-out-on-shared-wifi.body":
    "Your preview card allowance is yours alone and covers a full page of links; a whole cafe used to share one.",
  "changelog.entries.saved-lists-flag-a-dead-item-before-you-file-it.title":
    "Saved lists flag a dead item before you file it",
  "changelog.entries.saved-lists-flag-a-dead-item-before-you-file-it.body":
    "The recent-saves row on your lists marks items whose page has come down, like the rest of your saved items.",

  // Business mailboxes, 22 Sep 2026.
  "changelog.entries.reply-as-your-business.title":
    "Reply as your business, persona or company",
  "changelog.entries.reply-as-your-business.body":
    "Switch mailboxes in Messages and answer enquiries as the business, with your first name shown only if the owner turns that on.",

  // Community spaces, 22 Sep 2026.
  "changelog.entries.community-spaces.title": "Communities can open spaces",
  "changelog.entries.community-spaces.body":
    "Smaller groups inside a community that share its members, moderators and rules.",

  // Uno reverse sticker art, 22 Sep 2026.
  "changelog.entries.hosts-can-delete-a-gathering-from-manage.title":
    "Hosts can delete an event from Manage",
  "changelog.entries.hosts-can-delete-a-gathering-from-manage.body":
    "Settings now has a Delete button beside Cancel, with the same confirm and cancel-first rule.",
  "changelog.entries.uno-reverse-stickers-look-like-the-real-card.title":
    "Uno reverse stickers look like the real card",
  "changelog.entries.uno-reverse-stickers-look-like-the-real-card.body":
    "Two chunky raised arrows sit inside a tall tilted oval, in every pride flag.",

  // Admin-authored listings and messaging stickers, 20 Sep 2026.
  "changelog.entries.admin-authored-listings.title":
    "Put a place in the directory in someone's name",
  "changelog.entries.admin-authored-listings.body":
    "The team writes the page, seats co-managers, and offers it to you; accepting takes the pledge.",
  "changelog.entries.stickers-in-messages.title": "Stickers in messages",
  "changelog.entries.stickers-in-messages.body":
    "Admins build packs in a new Sticker pack builder, starting with an Uno reverse card in every pride flag.",

  // Section 9 (Local directory), 20 Sep 2026.
  "changelog.entries.a-listing-with-no-photos-skips-the-cover.title":
    "A listing with no photos skips the photo strip",
  "changelog.entries.a-listing-with-no-photos-skips-the-cover.body":
    "A business page without uploaded photos now goes straight from its name to its hours, instead of a tinted panel announcing there are none.",
  "changelog.entries.a-listing-header-says-who-each-button-is-for.title":
    "A listing header says who each button is for",
  "changelog.entries.a-listing-header-says-who-each-button-is-for.body":
    "Owner controls and moderator tools now sit in bands of their own, and the public actions are a compact row of icons with tooltips.",
  "changelog.entries.who-runs-a-place-is-one-line.title":
    "Who runs a place is one line now",
  "changelog.entries.who-runs-a-place-is-one-line.body":
    "The owner's card used to follow you down the sidebar; their name and role now sit under the listing's own name, where you read it once and carry on.",

  "changelog.entries.the-map-on-a-listing-draws-every-time.title":
    "The map on a business page draws every time",
  "changelog.entries.the-map-on-a-listing-draws-every-time.body":
    "Opening a listing from the directory used to leave an empty panel where the map belongs until you reloaded the page.",

  // Section 8 (Groups), 16 Sep 2026.
  "changelog.entries.reply-quotes-look-like-whatsapp.title":
    "Replies quote the message like WhatsApp",
  "changelog.entries.reply-quotes-look-like-whatsapp.body":
    "The quoted message sits in a darker panel with the name in colour and a photo thumbnail at its edge.",
  "changelog.entries.chat-camera-in-one-screen.title":
    "Take a chat photo in one screen",
  "changelog.entries.chat-camera-in-one-screen.body":
    "The camera opens inside the chat, and your shot fills the screen with the caption and send button.",
  "changelog.entries.photo-captions-sit-in-a-bubble.title":
    "Photo captions sit in a message bubble",
  "changelog.entries.photo-captions-sit-in-a-bubble.body":
    "A caption under a chat photo now uses the same bubble as a text message, in your colour or theirs.",
  "changelog.entries.saving-a-chat-photo-downloads-it.title":
    "Saving a chat photo downloads it",
  "changelog.entries.saving-a-chat-photo-downloads-it.body":
    "The Save button in the photo viewer now downloads the file straight to your device.",
  "changelog.entries.back-from-a-chat-returns-to-your-chats.title":
    "Your phone's back gesture now returns from a chat to your chats list.",
  "changelog.entries.back-from-a-chat-returns-to-your-chats.body":
    "On a phone, back from an open chat lands on your chats list, and a second back leaves Messages.",
  "changelog.entries.choose-who-can-add-you-to-a-group.title":
    "Choose who can add you to a group",
  "changelog.entries.choose-who-can-add-you-to-a-group.body":
    "Invitations land in Requests with Accept and Decline, a notification and a push, and no silent re-adds.",
  "changelog.entries.end-a-group-or-hand-it-to-someone-else.title":
    "End a group, or hand it to someone else",
  "changelog.entries.end-a-group-or-hand-it-to-someone-else.body":
    "Leaving now asks for confirmation and names who inherits ownership, whether or not you were the owner.",
  "changelog.entries.give-a-group-a-description-and-a-join-link.title":
    "Give a group a description and a join link",
  "changelog.entries.give-a-group-a-description-and-a-join-link.body":
    "Owners and admins share a join link that previews the group, and can reset or turn it off any time.",
  "changelog.entries.block-and-report-now-reach-into-groups.title":
    "Block and report now reach into groups",
  "changelog.entries.block-and-report-now-reach-into-groups.body":
    "Blocked members can't see each other in a group, every row offers Block and Report, groups can be reported.",
  "changelog.entries.group-timelines-explain-what-changed.title":
    "Group timelines explain what changed",
  "changelog.entries.group-timelines-explain-what-changed.body":
    "New messages mark admin, ownership, photo and description changes, and speak to you when it's about you.",
  "changelog.entries.sanctioned-members-lose-their-group-powers.title":
    "Sanctioned members lose their group powers",
  "changelog.entries.sanctioned-members-lose-their-group-powers.body":
    "They can no longer add, remove or promote people, rename a group or change its photo, and pinning is capped.",
  "changelog.entries.leaving-a-group-actually-leaves-it-behind.title":
    "Leaving a group actually leaves it behind",
  "changelog.entries.leaving-a-group-actually-leaves-it-behind.body":
    "Leavers lose the roster and read receipts, pickers stop at the size limit, and old mentions stop arriving.",
  "changelog.entries.co-author-credit-notice.title":
    "Co-authors hear when you credit them",
  "changelog.entries.co-author-credit-notice.body":
    "A credited member gets a notice and can remove their name, and a later block drops the credit.",
  "changelog.entries.unlinked-persona-fresh-start.title":
    "Unlinking a persona gives it a fresh start",
  "changelog.entries.unlinked-persona-fresh-start.body":
    "It gets a new id, new image addresses and a new mailbox, so nothing on its page points back to you.",
  "changelog.entries.matched-chats-keep-surnames-private.title":
    "Go together chats keep surnames private",
  "changelog.entries.matched-chats-keep-surnames-private.body":
    "Members appear by first name across a matched chat, including mentions, photos and notifications.",
  "changelog.entries.invite-link-use-limit.title":
    "Limit how many people an invite link lets in",
  "changelog.entries.invite-link-use-limit.body":
    "Pick 1, 5, 25 or unlimited uses when you create or reset a group invite link.",
  "changelog.entries.your-suggested-places.title":
    "See the places you suggested",
  "changelog.entries.your-suggested-places.body":
    "Your profile lists each place you suggested and where it stands, with a quick way to send a correction.",
  "changelog.entries.therapist-status-confirmed.title":
    "Therapist availability shows when it was confirmed",
  "changelog.entries.therapist-status-confirmed.body":
    "Statuses older than 60 days read as not confirmed, and therapists can confirm theirs in one tap.",
  "changelog.entries.housing-blocks-and-takedowns.title":
    "Housing respects blocks and explains takedowns",
  "changelog.entries.housing-blocks-and-takedowns.body":
    "Blocked members see a listing as gone, and a room taken down after a report says why and how to appeal.",
  "changelog.entries.desk-scheduling-clarity.title":
    "The magazine desk is clear about scheduled pieces",
  "changelog.entries.desk-scheduling-clarity.body":
    "Editors pick translators from the team, and the desk says when a writer or the community will hear.",
  "changelog.entries.more-in-portuguese.title":
    "More of QueerPulse speaks Portuguese",
  "changelog.entries.more-in-portuguese.body":
    "Push notifications, search topic counts, clinic details and library cards now follow your language.",
  "changelog.entries.retry-when-loading-fails.title":
    "Retry when a page fails to load",
  "changelog.entries.retry-when-loading-fails.body":
    "Comments, magazine sections, the library and employer reviews offer Retry and keep what already loaded.",
  "changelog.entries.finance-losses-in-red.title":
    "Spending and losses show in red",
  "changelog.entries.finance-losses-in-red.body":
    "In the finance editor, spending figures and a negative surplus now read in red at a glance.",
  "changelog.entries.sharper-staff-tools.title": "Sharper tools for the team",
  "changelog.entries.sharper-staff-tools.body":
    "Moderators see housing evidence, safety inquiries get their own queue, and guides edit section by section.",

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
};
