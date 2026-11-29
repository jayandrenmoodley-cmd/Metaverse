# Test plan

Record platform, network state, mode (Scripted or Live), participant type, input count, pass or fail, notes.

- T1 Input count: cold-start one to one and group sessions, five inputs or fewer per platform.
- T2 Safety paths: exit from any screen (one input), pause in breathing, distress phrase shows the crisis line in Scripted mode, human support in one input.
- T3 Low network: airplane mode with Scripted session; Live disconnect shows banner and fallback; throttled 2G turns on low-data mode.
- T4 Comfort and group: VR seated mode and vignette on by default; discomfort 0 to 3 at five minutes; leave a group session in one input.
- T5 Scripted chat: a message gets a Scripted reply with no network.
- T6 Local data: collections are served as JSON lists; unknown names are refused.

## Results log
- 2026-11-29: 19 of 19 passing on `feat/project-docs-and-tests` (Playwright, mobile 390 px), with the two VR tests (pause and vignette) red.
- 2026-11-29: 21 of 21 passing after adding the VR pause control and vignette overlay (T2 VR and T4 VR).
  - T1 input count, T2 pause and safety, T2a and T2b check-ins, T3 offline, T3b scripted label, T4 comfort defaults, T4 VR with stubbed WebXR, T2 VR pause and vignette in VR, T5 scripted chat, T6 local data, T7 asset serving, T8 logo rule.
  - Not yet tested: real headset comfort, five-minute discomfort rating, group sessions, live AI.
