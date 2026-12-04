# Architecture

```mermaid
flowchart TD
  A[Browser tab] --> B[MV3 content script]
  B --> C[Shared URL normalization and page key]
  C --> D[Supabase anonymous auth]
  D --> E[Edge Functions]
  E --> F[(Room presence and config)]
  E --> G[Private Realtime broadcast]
  G --> H[In-memory RoomPanel]
  I[Vite React web app] --> D
```

Presence determines room population. The server decides whether the room is ignited. Chat messages are broadcast transiently and never stored as room history.
