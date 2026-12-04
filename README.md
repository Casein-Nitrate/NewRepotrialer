# Murmur

Murmur is a browser extension that opens a live, anonymous, disappearing chat among people on the same page right now. It stays silent unless enough people are actually there.

> The comment section that doesn't ruin your day. Same page, same moment, no trace.

## Repository layout

- `src/` — Vite + React landing experience and shared TypeScript core
- `src/lib/core/` — URL normalization, page-key generation, constants and tests
- `extension/` — Chrome Manifest V3 extension
- `supabase/` — Supabase project configuration
- `docs/` — decisions, architecture, privacy, runbook and manual setup

## Local development

1. Install Node.js 22 and npm.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set the public Supabase URL and anon key.
4. Run `npm run dev` for the web experience.
5. Run `npm run check` for lint, typecheck, tests, web build and extension build.

## Chrome extension

1. Run `npm run build:extension`.
2. Open `chrome://extensions` and enable Developer mode.
3. Choose **Load unpacked** and select `dist-extension/`.
4. Open the extension settings and enter the Supabase project URL and public anon key.
5. Reload the target page. The extension should remain invisible until three or more viewers share the same normalized page.

## Security

- Only the Supabase URL and anon key may be present in browser configuration.
- Never commit service-role keys, access tokens, or production secrets.
- Message text must remain transient; do not persist room chat history or log message content.
- Review `docs/PRIVACY.md` and `docs/MANUAL_STEPS.md` before production use.

## Current implementation status

The landing experience and an initial MV3 extension flow are committed. The extension now attempts anonymous Supabase auth, tracks page presence, invokes `join-room` at the three-person threshold, and sends transient messages through `send-message`. This integration still requires a real Supabase configuration and end-to-end verification with multiple browser profiles. The web landing page is not yet a functional room client. See `docs/IMPLEMENTATION_STATUS.md`.
