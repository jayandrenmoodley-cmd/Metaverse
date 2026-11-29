# Group sessions: design and risks

Status: mock screen built (`/group`), tested for layout, leave-in-one-input and safety paths. Live sync is not built. Decisions below must be agreed before sync is added.

## What a group member sees
- Anonymous labels only by default (Member A, Member B). No names, photos or locations.
- A member may opt in to show their profile name. It is off by default and can be turned off at any time.
- Nobody sees another member's check-in answers, scores, mood or notes. Check-ins stay private to the person who gave them.
- Group size is capped at 6 members. A full group refuses new joins with a plain message. Larger groups need a separate design.

## Voice (decided)
- Group sessions use voice. Text chat is not part of the first version.
- Voice is live and is not recorded. No audio is stored, transcribed or sent to analytics. The group screen says so.
- Voice cannot be reviewed the way text can, so these controls are always on the group screen, one input each: mute, report a member, leave group session, pause or exit.
- Human support is reachable from the group screen while voice is on.
- Captions and mute are available for hearing and comfort needs. Captions must not be stored.
- Background noise and private conversations: members are told that anyone in the same room can hear the voice.
- Reports go to a human reviewer. The reporter's identity is not shown to the reported member.

## Safeguards for all users
- Age gate and consent before any group session. Group voice does not start until the member has agreed to the group terms.
- Members can block another member for the session. A blocked member is not shown or connected to them again.
- Rate limits on joins and on report submissions, to stop abuse of the report button.
- Groups can be closed by the app when a safety report is upheld.
- Members who leave are not shown the group again, and their voice connection ends at once.

## State syncing
- Shared state is limited to membership and session phase (waiting, breathing, closed). Nothing else is shared.
- Preferred path: one realtime channel per group session, owned by the server (Supabase Realtime once connected). Until then, no sync.
- Each device keeps its own copy of personal state (comfort settings, check-ins). Shared state is never written from a device without a server confirmation.
- Conflicts: the server decides. If two devices disagree, the most recent server confirmation wins, and the device re-reads the group state.
- Offline: a member who loses connection sees "Reconnecting", and is removed from the group after a set time. Their own breathing continues locally.

## Seen in the same place on different devices
- Two devices with one account: only one may be in a group session at a time. The second device shows "You are already in this session on another device" and must leave before joining.
- Two people in one physical room on separate accounts: they can each join a group, but the app does not detect proximity. No location, Bluetooth, Wi-Fi or nearby-device matching. Nearby people are never matched automatically.
- Joining is by invite code shared by a member. The code expires after a short time. The join screen (`/group/join`) refuses an invalid or expired code with a plain message. Mock code: DEMO01.
- If two people in one room join the same group, the app shows them as two members. That is expected; the app does not try to identify anyone.

## Privacy and POPIA
- Group membership is personal data. It is kept only for the length of the session, then deleted or reduced to counts.
- No group data goes into analytics. Mood and health data never leave the personal store.
- Information officer and REC review are needed before group sessions go live (see `docs/versioning.md`).

## Safety in a group
- Pause or exit reachable on the group screen in one input (T2).
- Leaving the group takes one input and does not show the group again (T4).
- A member who expresses distress in group chat (when chat exists) gets the same crisis reply as one-to-one. Other members are not shown the message.
- A group can be closed by the host or by the app if a safety report is made. Reporting is designed separately and needs a human reviewer.

## Technical risks and how they are handled
| Risk | Handling |
|---|---|
| Stale membership after a crash | Membership expires after a timeout with no heartbeat. |
| Duplicate joins from one account | One active group session per account, enforced on the server. |
| Clock drift between devices | Breathing phases are timed on each device from the server's start time, not each device's clock. |
| Large or abusive groups | Size cap of 6 and rate limits on joins. |
| Offline during a session | Local breathing continues. Group state is re-read on reconnect. |
| Real-time test coverage | Playwright tests use mocked state until sync exists; real multi-device tests are added with sync. |

## Host role (decided: a host exists)
- Each group has one host. The host is the member who starts the group.
- Host powers (decided): end the session for everyone, mute or remove a member, and close the group. Each use of a power is logged for the safety reviewer.
- Host controls are shown only to the host. The mock screen decides the role from `?role=member`; live roles come with sync.
- A host cannot see check-in answers, scores, mood or notes of any member, and cannot see member names unless the member has opted in.
- If the host leaves, the host role passes to another member (decided).

## Who may join (decided: approved companies only)
- Groups are limited to people from approved companies. Open invites to any user are not offered.
- Approval of a company, and the check that a member belongs to it, are still to design.

## Not yet decided (needs your call)
- None for the host role.
