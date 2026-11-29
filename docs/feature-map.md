# Feature map: whiteboard blocks to code

Each whiteboard column maps to a planned module. Paths are proposed, not yet created.
Stack: web client (React, Three.js) for mobile web and desktop; WebXR for VR; Supabase data layer, with a local JSON store until it is connected.

| Column | Board block | Code feature | Proposed module |
|---|---|---|---|
| A | First-time entry | Entry, sign-in, verification | `web/src/features/auth/` |
| B | Consent, comfort, profile | Consent panel, comfort settings, data-use, profile, goal, avatar menu | `web/src/features/onboarding/`, `shared/consent/`, `shared/profile/` |
| C | Returning user | Auto-resume, settings menu | `web/src/features/resume/`, `web/src/features/settings/` |
| D | Starting a session | Session home, setup (format, mood, length, topic, environment), breathing start | `web/src/features/session/`, `web/src/features/breathing/` |
| E | Choosing a practitioner | Practitioner list, detail, confirm | `web/src/features/practitioner/` |
| G | Platform adaptations | Input mapping per platform (touch, mouse and keyboard, controller and gaze) | `web/src/input/`, `web/src/xr/` |
| H | Offline and low-network | Offline cache, scripted mode, low-data mode, sync, local data API | `web/src/offline/`, `shared/sync/`, `web/vite.config.js` |
| I | Test plan | Input-count and safety tests T1 to T4 | `web/tests/`, `web/tests/` |
| J | Responsive UI | Breakpoints, layout components | `web/src/ui/layout/` |
| K | CSIR visual theme | Design tokens | `web/src/theme/tokens.ts` |
| L | Git versioning | Branch, commit, release process | `docs/versioning.md` |
| M | System architecture | Client and data-layer boundaries | `docs/architecture.md` |
| N | Asset inventory | Asset loading and register | `web/public/assets/`, `docs/asset-register.md` |
| O | Emotion graphics | Mood selector, environment and avatar mood response | `web/src/features/mood/`, `web/src/features/mood/` |
| P | Character design | Avatar rigs and presets | `web/src/avatars/`, `web/src/avatars/` |
| Q | Breathwork and tree | Exercise selection, tree growth, offline ring storage | `web/src/features/breathing/tree/` |
| R | Points and private garden | Points, garden, invite link | `shared/points/`, `web/src/features/garden/` |

## Rules
- A module is created in the PR that first needs it, not before.
- Each feature PR names the column it implements and updates this table.
- Board links to the repo are added once the repository is attached and pushed.
