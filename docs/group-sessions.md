# Group sessions: design and risks

Status: mock screen built (`/group`), tested for layout, leave-in-one-input and safety paths. Live sync is not built. Decisions below must be agreed before sync is added.

## What a group member sees
- Anonymous labels only (Member A, Member B). No names, photos or locations.
- Nobody sees another member's check-in answers, scores, mood or notes. Check-ins stay private to the person who gave them.
- Group size is capped (proposed: 6). Larger groups need a separate design.

## State syncing
- Shared state is limited to membership and session phase (waiting, breathing, closed). Nothing else is shared.
- Preferred path: one realtime channel per group session, owned by the server (Supabase Realtime once connected). Until then, no sync.
- Each device keeps its own copy of personal state (comfort settings, check-ins). Shared state is never written from a device without a server confirmation.
- Conflicts: the server decides. If two devices disagree, the most recent server confirmation wins, and the device re-reads the group state.
- Offline: a member who loses connection sees "Reconnecting", and is removed from the group after a set time. Their own breathing continues locally.

## Seen in the same place on different devices
- Two devices with one account: only one may be in a group session at a time. The second device shows "You are already in this session on another device" and must leave before joining.
- Two people in one physical room on separate accounts: they can each join a group, but the app does not detect proximity. No location, Bluetooth, Wi-Fi or nearby-device matching. Nearby people are never matched automatically.
- Joining is by invite code shared by a person, or by a group the person chooses. The code expires after a short time.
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
| Large or abusive groups | Size cap and rate limits on joins. |
| Offline during a session | Local breathing continues. Group state is re-read on reconnect. |
| Real-time test coverage | Playwright tests use mocked state until sync exists; real multi-device tests are added with sync. |

## Not yet decided (needs your call)
- Whether groups are open (any invite) or only for approved companies.
- Whether a host role exists, and what a host can do.
- Whether group sessions use voice or text.
