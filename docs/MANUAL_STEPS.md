# Manual steps before production

1. Enable Anonymous sign-ins in Supabase Authentication.
2. Set Edge Function secrets: SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY. Never put service-role key in this repository or browser build.
3. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in the web deployment environment.
4. Configure CORS for production web origin and the Chrome extension ID.
5. Verify private Realtime topic policies and test with at least five independent browser profiles.
6. Verify deployed Edge Functions and frontend payload contracts.
7. Load unpacked extension from dist-extension/ in chrome://extensions.
8. Complete authenticated pulse/join/heartbeat integration before public launch.
