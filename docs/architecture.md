# Architecture

## Stack (open source)
- Web client: React and Three.js, as a PWA for mobile web and desktop.
- VR client: WebXR with Three.js, in the browser on headsets. Unity is not used.
- Data: Supabase (PostgreSQL) once connected. Until then, a local JSON store (see `docs/local-data.md`).
- Every dependency must be open source, with its licence recorded before use.

## Layers
1. Interface: web screens (mobile, desktop) and WebXR screens.
2. Code and 3D assets: feature modules, avatar rigs, environments, tree.
3. APIs and services: auth, consent, points and garden. Live AI is optional and online only.
4. Data: shared data layer and on-device storage. Offline copies stay on the device.

## Rules
- Scripted practitioner replies are stored with the app and labelled Scripted, not live AI.
- Consent and safety paths are never skipped to save clicks.
- Personal data, session transcripts and credentials never go in the repo.
