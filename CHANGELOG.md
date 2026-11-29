# Changelog

All notable changes follow Keep a Changelog and Semantic Versioning.

## [Unreleased]
### Added
- Web app shell (Vite, React) for flows A, B, D and E; optional PHQ-9 and GAD-7 check-ins with safety paths.
- Offline app shell (service worker) and offline scripted practitioner chat, labelled Scripted.
- Comfort options on the consent screen.
- Local data API: collections read from `LOCAL_DATA_DIR`, served at `/api/local/`.
- Architecture and local data docs.
### Changed
- Stack is open source: WebXR replaces Unity for VR; Supabase is the target data layer.
- Test plan T1 to T6 in Playwright, written test first.

## [0.1.0] - 2026-11-28
### Added
- Flows A to E: entry, consent and profile, returning user, session start, practitioner choice.
- Avatar selection menu and environment selection menu.
- Breathing exercise before sessions; session format (one to one or group).
- Platform adaptations (mobile, desktop, VR fallback), offline and low-network mode, responsive breakpoints.
- Test plan T1 to T4 and visual theme (CSIR tokens).
### Changed
- Settle countdown replaced by guided breathing exercise.
### Open
- Consent text: placeholder until REC Query 92 wording is supplied.
- CSIR logo files: not yet placed.
