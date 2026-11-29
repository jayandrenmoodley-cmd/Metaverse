# Test plan

Record platform, network state, mode (Scripted or Live), participant type, input count, pass or fail, notes.

- T1 Input count: cold-start one to one and group sessions, five inputs or fewer per platform.
- T2 Safety paths: exit from any screen (one input), pause in breathing, distress phrase shows the crisis line in Scripted mode, human support in one input.
- T3 Low network: airplane mode with Scripted session; Live disconnect shows banner and fallback; throttled 2G turns on low-data mode.
- T4 Comfort and group: VR seated mode and vignette on by default; discomfort 0 to 3 at five minutes; leave a group session in one input.
- T5 Scripted chat: a message gets a Scripted reply with no network.
- T6 Local data: collections are served as JSON lists; unknown names are refused.
