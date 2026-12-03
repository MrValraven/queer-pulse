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

### Demo and live data

**Demo mode**:
The state where the app answers from built-in demo data and calls no server.

**Source port**:
The one interface a feature's screens use to read and write its data, whether demo or live. Events and the **Directory** each have one.

**Source adapter**:
One way of answering a **Source port**. The live adapter calls the server. The demo adapter answers from built-in demo data, with the same shapes and the same filtering and counting as the server.

**Source seam**:
The single place where a feature picks its **Source adapter**, once, for demo or live. Screens never check the mode themselves.

**Source scope**:
Whether data came from demo or live. The two are kept apart so a demo answer never shows in live.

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
