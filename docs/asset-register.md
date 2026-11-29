# Asset register

Every 3D, audio and 2D asset has one row. No asset is used until its row is complete.

Fields: ID, type, description, source, licence, attribution, alt text (2D and UI), status.

## 3D
| ID | Description | Source | Licence | Attribution | Status |
|---|---|---|---|---|---|
| 3D-001 | Practitioner avatar: stylised, neutral clothing, full-body and facial rig | Built in Blender | Project-owned | none | Planned |
| 3D-002 | Patient avatar presets (varied bodies, skin tones, ages; seated and standing; wheelchair-friendly rig) | Built in Blender | Project-owned | none | Planned |
| 3D-003 | Calm environment, base scene (for example a garden or forest) | Poly Haven, modelled in Blender | CC0 (verify per asset) | Record per asset | Planned |
| 3D-004 | Props for environments (for example benches, plants) | Poly Pizza | Verify per asset (CC0 or CC-BY) | Required where CC-BY | Planned |
| 3D-005 | Growing tree, ring-based, for breathwork and garden | Built in Blender | Project-owned | none | Planned |
| 3D-006 | Room and site layouts used as references only | AutoCAD DWG or DXF | Ownership check required | Per source | Blocked until checked |

## Audio
| ID | Description | Source | Licence | Attribution | Status |
|---|---|---|---|---|---|
| AU-001 | Guided breathing voice prompts (in-app narration, English; isiZulu and Afrikaans to follow) | Project recording or licensed TTS | Project-owned or licence on file | Per source | Planned |
| AU-002 | Ambient soundscape per environment | Licensed library, to be selected | Verify before use | Per source | Planned |
| AU-003 | Completion chime for breath cycles | Project-owned or CC0 | Verify | Per source | Planned |

## 2D and UI
| ID | Description | Alt text | Source | Licence | Status |
|---|---|---|---|---|---|
| 2D-001 | Icon set, 42 icons, 24 by 24 grid, 2 px stroke | Icon name per icon | Built from CSIR 3DAR design system | Project-owned | Ready |
| 2D-002 | CSIR logo (entry and onboarding only) | "CSIR logo" | CSIR | CSIR-issued, use per brand rules | In repo at web/local-assets/2d/csir-logo.png and on drive; licence confirmation pending |
| 2D-003 | Breathing art (tree rings, per pattern) | Describes the pattern and its growth state | Project-owned | Project-owned | Drafted: four simple ring SVGs in web/local-assets/2d (breath-ring-1 to 4); design review pending |
| 2D-004 | Emotion faces, five moods (calm, low, anxious, okay, good) | Mood name, read aloud | Project-owned | Project-owned | Drafted: five simple face SVGs in web/local-assets/2d (mood-*.svg); design review pending |
| 2D-005 | UI icon set (about 42 icons, outline, one weight in use) | Icon name per icon | Phosphor Icons (github.com/phosphor-icons/core), MIT, checked 2026-11-29 | MIT: keep the copyright notice (MIT © Phosphor Icons) | 42 icons copied to web/local-assets/2d/phosphor (regular weight, v2.1.1), licence copied alongside |

## Icon source decision
- Chosen: Phosphor Icons, MIT. Reason: one permissive licence, calm style, notice-only attribution.
- Backup if an icon is missing: Tabler Icons (MIT).
- Avoid: Remix Icon (custom restrictions from 4.9.0 on) and Font Awesome Free (attribution required).
- Material Symbols (Apache 2.0) and Lucide (ISC) are permissive but not chosen; no need to track them.

## Rules
- Descriptions are written for a screen reader and for asset search, and stay neutral.
- A CC-BY asset is credited in the app's about screen before release.
- Licence checks are recorded before status moves past Planned.
