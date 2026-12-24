# Versatone backend

Express REST API for track metadata and a provider-configurable music
generation proxy. Provider endpoint URLs are server-only. Configure
`ACE_STEP_API_URL`, `ACESTEP_CPP_URL`, and/or `AUDIOCRAFT_API_URL` in
`backend/.env`; each must be the provider's JSON generation endpoint. The
proxy forwards the JSON request and response without simulating model output.

Run with `npm run dev --workspace backend` from the repository root. Health is
available at `GET /api/health`. Without the selected provider configured,
`POST /api/generate` responds with HTTP 501; a connection or timeout failure
returns HTTP 503. Track metadata is kept in process memory and is cleared when
the server restarts; use persistent authenticated storage before deployment.
