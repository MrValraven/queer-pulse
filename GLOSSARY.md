# QueerPulse Frontend

The web app members and visitors use: it decides which pages each visitor may open, chooses between demo and live data, and shows events, the business directory, notifications and reporting.

## Language

### Events and directory

**Event**:
An occasion hosted by a member, community or business that other members can find and RSVP to.
_Avoid_: gathering

**Directory**:
The business directory: the listing of businesses that members can browse and filter.

### Access

**Access rule**:
A group of paths with the facts they share: whether signed-out visitors are sent to sign-in or let through, the account tier needed, any **Narrowing grant** or **Opening grant**, the launch state, and whether the page is listed in the sitemap.
_Avoid_: gate pattern, route guard

**Members prefix**:
A path pattern closed to signed-out visitors, who are sent to sign-in. A path that no **Access rule** closes is public.

**Narrowing grant**:
A staff grant that a path demands on top of being signed in, such as the magazine editor grant for the magazine editor page.

**Opening grant**:
A staff grant that satisfies a path's account tier on its own, such as the music manager producer grant for the admin leads page.

**Route viewer**:
The account tier plus the staff grants of whoever is looking, as `isRouteOpenToViewer` and `useCanOpenRoute` in `src/app/authGate.ts` read them. The rail badges, the account menu, the role-links check and nav link filtering ask the route gate through it whether a page opens to this viewer.

### Feature access

**Granted area**:
A part of the app a member opens only with a feature access grant (Studio, Cinema). One me read decides granted, denied or pending for every surface of the area; demo grants everyone unless `?<area>Access=off`. Code: `defineGrantedArea`, `useGrantedArea` in `src/shared/grantedArea/`; adapters `studioGrantedArea`, `cinemaGrantedArea`.

**Denial versus read failure**:
How a **Granted area** reads a failed me read. A denial shows the teaser (no grant here); a read failure shows the area's access error with Retry and keeps device memory. Each area's failure classifier decides which answers are denials.

### Staff tools

**Staff capability**:
A named thing a staff screen offers (delete a film, grant early access, see the full console), with the account tier it needs; `useStaffCapabilities()` (`src/features/admin/staffCapabilities/`) answers every one for the current viewer.
_Avoid_: permission, isAdmin flag, role check

**Simulated role**:
The account tier the demo's role switcher acts as (admin, moderator or member); in the demo every **Staff capability** answers for it, while live mode answers for the account's own role.
_Avoid_: demo role, fake role, team role

**Staff workspace**:
One of the admin consoles staff work in day to day: leads, cultural production and the Cinema staff console. Each has its own records, demo store and **Source seam**; the shared pieces live in `src/features/admin/staffWorkspace/`.
_Avoid_: admin tool, back office

**Workspace seam**:
The hook a **Staff workspace**'s reads and writes go through (`useLeadWorkspace`, `useCulturalWorkspace`, `useCinemaAdminWorkspace`), built by `createStaffWorkspaceSeam`. It is the one place the workspace reads the demo flag, and it answers the chosen adapter, the query keys of its scope and the **Store stale time**.
_Avoid_: data provider, API layer

**Store stale time**:
How long a read the workspace store answers stays fresh: 30 seconds when the records are **Server kept**, never stale in demo, where only demo writes change the store.

**Server kept**:
A **Staff workspace** capability (`isServerKept`): the records live on a server, so reads go stale and a write that may have raced another tab reads again. The demo adapters answer false.

**Admin triage queue**:
A staff review list split into **Tabs**, plus the **Decisions** that move its rows between them; one module (`src/features/admin/queue/`) owns its keys, paging, demo rows, cross-tab writes, rollback and live refresh.
_Avoid_: review list cache, moderation table

**Tab**:
One filter value of an **Admin triage queue** (a status such as "waiting", or "all"); a row belongs on a tab when the queue's tab rule admits it.
_Avoid_: bucket, view

**Decision**:
A staff action on one row of an **Admin triage queue** (approve, decline, resolve, revoke) that changes where the row belongs.
_Avoid_: mutation (the code name), action

**Settling a row**:
Removing an already-decided row from the **Tabs** that no longer admit it, at a moment the queue chooses (the invites queue waits until the drawer closes).
_Avoid_: reconcile

### Demo and live data

**Demo mode**:
The state where the app answers from built-in demo data and calls no server.

**Source port**:
The one interface a feature's screens use to read and write its data, whether demo or live. Events, the **Directory**, Cinema and volunteering each have one.

**Source adapter**:
One way of answering a **Source port**. The live adapter calls the server. The demo adapter answers from built-in demo data, with the same shapes and the same filtering and counting as the server.

**Source seam**:
The single place where a feature picks its **Source adapter**, once, for demo or live. Screens never check the mode themselves.

**Source scope**:
Whether data came from demo or live. The two are kept apart so a demo answer never shows in live.

**Source capability**:
A named thing one **Source adapter** can do that the other cannot, such as "the server reconciles writes" or "Cinema shows the showcase pages". Screens and hooks decide what to show and run by reading a capability. Code: `capabilities` on each port (`CinemaSourceCapabilities`, `OpportunitySourceCapabilities`).

**Showcase pages**:
The prototype Cinema pages with their sample films, shown in **Demo mode**. Live Cinema shows its own pages, gated on the member's Cinema grant, and a showcase page with no live twin shows "coming soon". Code: the `hasShowcasePages` **Source capability**.

**Community source**:
The communities feature's data port (`CommunitySource`, `src/features/communities/api/communitySource.ts`). `useCommunitySource()` picks its HTTP or demo adapter once per scope; every community hook and screen reads and writes through it.

**Snapshot pair**:
A read on a source port written as two methods, `read<Thing>(args)` (a promise) and `<thing>Snapshot(args)` (a synchronous answer or undefined). The live snapshot is always undefined, so the query runs; the demo snapshot answers in render from fixtures and session stores, so the demo never fetches. See ADR 0004.

**Key root**:
A scope-free query key prefix (`communityKeyRoots`) used to invalidate, cancel or find every cache entry of a family in both scopes; full keys (`communityKeysFor(scope)`) always carry the scope.

### Realtime

**Authenticated socket**:
The shared frontend module (`src/shared/realtime/`) that owns one member or paired-device connection to one namespace of our socket.io gateway: lazy load, attach, ticket mint and proactive `session:reauth`, the **Refresh outcome policy**, reconnect backoff, ack timeouts, the stale-socket guard, **Endings** and the wake resync. VJ and Pulse Live use it; the chat client (`shared/api/realtime.ts`) does not yet.

**Socket profile**:
What a feature tells the **Authenticated socket** about itself, as data and pure functions: namespace, forwarded frames, attach frame and payload, attach verdicts, **Credential**, exception refusals, **Endings**, **Send gate**, wake check, own refusals and log lines.

**Credential (socket)**:
A member session (tickets minted for `session:reauth`, the session refreshed after some drops) or a paired device ticket (sent in the handshake, no reauth, no refresh).

**Refresh outcome policy**:
After a failed session refresh, a socket refuses only when that refresh settled as rejected with 401; a CSRF 403, a network fault, a 5xx, a 429, an abandoned cross-tab lock or no settlement retries with backoff. One rule for VJ and Pulse Live.

**Clock adapter**:
The port through which a feature keeps its clock in step with the server. VJ samples every ack and runs the `clock:sync` schedule; Pulse Live runs `time:ping` rounds and answers `time:probe`.

**Send gate**:
When a feature's frames may go out: after the attach ack (VJ) or once connected (Pulse Live, which also sends on a socket held open for a rematch).

**Ending (socket)**:
A server frame that ends the session for this client: close now, hold open for a rematch window, or release a held socket.

**Pulse Live transport**:
The port `useQuizshowSession` talks to, with two adapters: the socket transport (wraps `QuizshowSocketClient`) and the demo transport (wraps the in-browser demo engine).

### Post links

**Post link**:
A link in a post, thread, chat message or summary that becomes a card under the words. Kinds today: Studio (track, release, playlist, lyric, milestone) and Cinema (film). Code: `PostLink` in `src/shared/links/postLinkCards/postLink.types.ts`.

**Post link kind**:
One adapter at the **Post link** seam: its grammar (find, split, summary split), its own-URL test and its card label. Code: `PostLinkAdapter`, `studioPostLinkAdapter`, `cinemaPostLinkAdapter`.

**Link precedence**:
The one rule that decides which cards a text gives. Kinds are read in `POST_LINK_KINDS` order (Studio, then Cinema), whatever order the links sit in. Two named options: `onePerKind` (posts: a Studio card and a Cinema card) and `firstKindOnly` (chat: one card, Studio first).

**Own link URL**:
A URL anywhere in a **Post link kind**'s area on this deployment (`/studio`, `/cinema`), card or no card. It never reaches the OpenGraph unfurl. Code: `isOwnPostLinkUrl`.

**Card frame**:
How a **Post link** card sits under the words: `post` (the post card frame with its spacing, `isInteractive`, `shouldLoad`) or `bare` (the share card alone, for a shell whose gap spaces it). Code: `PostLinkCardFrame`.

### Uploads

**Upload transfer**:
Sending one file's bytes to one presigned URL (storage or a Mux direct upload), with progress and cancellation. It is the middle step of an upload, between the presign (or mint) and the confirm; each feature owns those two steps, its retry policy and its error copy. The port is `UploadTransfer` in `src/shared/upload/uploadTransfer.ts`; the live adapter is `transferToPresignedUrl`, the demo adapter `createDemoUploadTransfer`.
_Avoid_: upload (for this step alone), PUT helper

**Transfer failure**:
Why an **Upload transfer** stopped (`UploadTransferError.reason`): `rejected` (storage answered outside 2xx, with its status), `network` (no answer), `timeout` (a stall) or `aborted` (the caller's signal).

**Stall timeout**:
The **Upload transfer**'s timeout. It fails a transfer only when no byte has moved and no answer has come for 60 seconds (`UPLOAD_STALL_TIMEOUT_MS`); every progress event restarts the clock, so a long transfer that keeps moving never trips it.
_Avoid_: request timeout (that caps the whole transfer)

**Demo pace**:
How the demo adapter walks progress (`DemoUploadPace`): a step of percent every so many milliseconds, 20 every 120 ms by default, 10 every 150 ms for a Cinema submission film.

### Notifications

**Notification kind**:
One of the fixed types of notification a member can receive, such as a new message or an event reminder. Each kind has its own delivery rule and, if it is pushed, its own push wording.
_Avoid_: notification type

**Notification category**:
A group of **Notification kinds** that a member can switch off together in their notification settings.

**Push copy catalog**:
The full set of push notification wording in English and Portuguese, with each text written once beside its **Notification kind**. Every place that shows push text reads its wording from the catalog.

**Push copy drift**:
A push text whose wording differs between the server and the installed app's background push handler, kept on purpose until someone decides which wording wins.
_Avoid_: lockstep

### Reports

**Report subject**:
A kind of thing a member can report, such as a member, a post, a venue or a studio release. Each report names one such thing.

**Report subject contract**:
The shared list of **Report subject** types and the reason codes each one offers. The frontend and the backend each check their own lists against it.

### Generated from the backend

**Refusal code**, **Contract emit**, **Live-show rulebook**: defined in the backend `GLOSSARY.md`. The frontend reads refusal codes from `src/shared/refusals/refusalCodes.generated.ts` and the VJ and Pulse Live wire contracts and demo rules from `src/shared/contracts/generated/`; never edit those files by hand, rerun the backend CLI (`refusals:emit-codes`, `contracts:emit`).
