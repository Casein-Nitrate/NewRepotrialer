# Runbook

## Local development
`npm install`, copy `.env.example` to `.env.local`, fill public Supabase URL/anon key, then `npm run dev`.

## Checks
Run `npm run lint && npm run typecheck && npm test && npm run build && npm run build:extension`.

## Extension
Run `npm run build:extension`, then load `dist-extension/` as an unpacked extension in Chrome.

## Incident response
Use the Supabase app_config kill switch to disable room creation/broadcast. Never inspect or export user message content from logs; message text must not be logged.
