# Privacy model

Murmur is designed for transient conversation, not a durable comment archive.

- No public profiles or account names; users receive ephemeral pseudonyms.
- Message text is broadcast in memory and must not be persisted in database tables, analytics, logs, or crash reports.
- Reports may retain a reported-message snapshot for up to 7 days for moderation, then must be purged.
- Page identity derives from normalized URL; do not collect browsing history.
- The extension operates only on HTTP(S) pages and must not read form fields, credentials, or page content.
- Users can mute rooms locally; moderation and rate limits are enforced server-side.
- Do not claim full anonymity until threat-model review, telemetry review and network inspection are complete.
