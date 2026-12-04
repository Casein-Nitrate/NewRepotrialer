# Implementation status

## Committed

- Vite + React landing experience with Murmur product positioning.
- Shared URL normalization, domain key, and SHA-256 page key utilities.
- Vitest coverage for URL normalization.
- MV3 extension build pipeline, popup, settings page, and closed Shadow DOM room surface.
- Extension anonymous Supabase auth and private Realtime presence subscription to `pulse:{pageKey}`.
- Threshold gate at three distinct presence keys; panel is not injected before ignition.
- Extension invokes `join-room` when the threshold is reached and sends through `send-message`; incoming room broadcasts are held only in the page's in-memory DOM.
- GitHub Actions workflow for lint, typecheck, tests, web build, extension build and ZIP artifact.

## Not yet verified / incomplete

- No local build or GitHub Actions run has been observed yet; CI status is unverified.
- Supabase Edge Function sources and the deployed foundation migration are not yet mirrored into this repository.
- Extension-to-Supabase integration has not been smoke-tested with multiple independent users.
- Confirm private Realtime authorization, presence semantics, broadcast event payload shape, rate limits, moderation and CORS against the deployed project.
- Report-message and room-heartbeat functions are not implemented in this repository.
- Web landing experience does not yet provide a live room client or the requested /lobby, /live, /join, /install and /privacy routes.
- The extension options page stores the public anon key in chrome.storage.local; do not enter service-role credentials.

Do not call the MVP shipped until the smoke test and privacy checks in `docs/MANUAL_STEPS.md` pass.
