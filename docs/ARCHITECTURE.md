# Architecture

Versatone has three independently runnable TypeScript applications:

- `web/` is a responsive React/Vite studio. It stores generated track metadata
  in browser local storage and uses wavesurfer.js for audio playback.
- `mobile/` is an Expo React Native companion. It stores the current library in
  app state and uses the same generation contract.
- `backend/` is an Express proxy with process-local metadata CRUD and a
  provider endpoint selector. Provider endpoints are never exposed to clients.

The clients send JSON to `/api/generate`. The proxy forwards the request to the
selected configured provider and relays its response. A provider adapter must
return an `audio_url` for clients to add the generated audio to their library.
Missing configuration is HTTP 501; network failures/timeouts are HTTP 503.

No Supabase auth screens were present in this newly-created repository. The
profile/settings navigation is independent; the pre-existing login/signup
screens must be brought in by the repository owner before auth navigation is
connected. No `src/auth/` folder is created or modified here.
