# Product and engineering decisions

- GitHub is the source of truth; Lovable is not required.
- Monorepo: Vite/React web app at root, MV3 extension under extension/, shared pure TypeScript in src/lib/core/.
- Ignite threshold: 3 concurrent page viewers; fade grace: 60 seconds.
- Messages are transient broadcasts only; never insert message text into persistent tables.
- Anonymous Supabase Auth; no user-facing account flow.
- Public browser config may contain only Supabase URL and anon key. Service-role key stays in Edge Function secrets.
- Page key: SHA-256(normalized URL), truncated to 128 bits, lowercase hex.
- URL normalization strips fragments, credentials, www, default ports and known tracking params; remaining query params are sorted.
- Extension uses a closed Shadow DOM and minimum permissions.
- Web UI and extension integration are phased; UI preview does not imply backend readiness.
