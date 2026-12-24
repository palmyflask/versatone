# API reference

Backend origin is configured in `VITE_MUSIC_API_URL` and
`EXPO_PUBLIC_MUSIC_API_URL`.

## Health and track metadata

- `GET /api/health` returns `{ "status": "ok", "providers": { ... } }`.
- `GET /api/tracks` returns an array of process-local track metadata.
- `POST /api/tracks` accepts `title`, `style`, and optional `audioUrl`,
  `duration`, and `model`; returns the created record with an ID.
- `GET /api/tracks/:id` retrieves a record.
- `PATCH /api/tracks/:id` updates supported metadata fields.
- `DELETE /api/tracks/:id` deletes a record and returns 204.

## Generate

`POST /api/generate` accepts a JSON request such as:

```json
{
  "prompt": "Dream pop, hazy guitars, warm analog synths",
  "lyrics": "A line of original lyrics",
  "instrumental": false,
  "provider": "ace-step",
  "bpm": 92,
  "title": "After Hours"
}
```

Provider is `ace-step`, `acestep-cpp`, or `audiocraft`. The request is sent as
JSON to the corresponding configured endpoint. The response is relayed
unchanged. For client library playback it must include a usable `audio_url`
string (and may include `title`, `duration`, `id`, and `model`).
Optional `referenceAudio` and `referenceVoice` fields accept browser audio data
URIs (each selected file is limited to 10 MB) or device-accessible audio URLs.
The proxy forwards these fields unchanged. A provider adapter must map them to
the provider's own conditioning format or report that reference input is
unsupported.

Errors: 400 for invalid client payload, 501 for missing provider configuration,
503 for unavailable provider or timeout, and the upstream error status for
provider-rejected requests. A missing `audio_url` is shown as a provider
response-format error by clients; no audio is fabricated.
