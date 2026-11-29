# Versioning and Git practice

## Branches
- `main` is always releasable. Nothing is committed to it directly.
- Work on short-lived branches named `type/short-topic`, for example `feat/avatar-menu` or `docs/consent-text`.
- Types: `feat`, `fix`, `docs`, `chore`, `test`.

## Commits
- Conventional Commits: `type(scope): summary`, imperative, under 72 characters.
- Small commits, one change each. Body explains why, not what.
- Every commit ends with the attribution lines the session gives.

## Pull requests
- One PR per branch, into `main`.
- Description: what changed, which flow or test it touches, open questions.
- Squash merge, so `main` keeps one commit per change.
- Required before merge: the affected flow still passes the input-count check (five or fewer), and any consent or safety wording change is flagged for REC review.

## Versions
- Semantic Versioning for the spec: MAJOR when a flow or input rule changes meaning, MINOR for new flows or menus, PATCH for wording and layout fixes.
- Tag each release `vX.Y.Z` with an annotated tag.
- Every release updates `CHANGELOG.md` (Keep a Changelog format) in the same PR.
- Current: v0.1.0.

## Protected content
- Consent wording and REC-related text change only through a PR that names the REC query.
- No personal data, session transcripts or credentials in the repo. Check before committing.
