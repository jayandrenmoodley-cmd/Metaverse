# Metaverse Wellness Flows

Design spec for the metaverse wellness app: login, onboarding, sessions, practitioner choice,
platform adaptations, offline use, responsive UI, visual theme and test plan.

- Input rule: every flow stays within three to five inputs.
- Stack (all open source): React and Three.js for mobile web and desktop; WebXR for the VR fallback;
  Supabase for data, with a local JSON store until it is connected.
- Status: spec v0.1. Consent text is a placeholder pending REC Query 92.

See `docs/` for the flows, the test plan, the visual theme, the architecture and local data, and `CHANGELOG.md` for versions.

Run the tests: `cd web && npm install && npm test` (needs a browser for Playwright).
