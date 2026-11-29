# Local data

Until Supabase is connected, the app reads and serves JSON collections from one folder.

- Setting: `LOCAL_DATA_DIR`. On the project machine, set it to `D:\metaverse_\database`.
- Default for tests: `web/local-data/`, which holds dummy data only.
- Collections: `consent_records`, `sessions`, `scripted_dialogue`. Each file is a JSON list.
- The dev server serves them at `/api/local/<collection>`. Any other name returns 404.
- Scripted replies: `{ "pattern": "stress|anxious", "reply": "..." }`. The app uses the built-in script when no record matches or the folder can't be reached.

Personal or session data never goes in this folder during development. Use dummy records.
