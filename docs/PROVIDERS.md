# Music providers

Versatone keeps provider configuration on the backend. Set a complete JSON
generation endpoint in one or more variables in `backend/.env`:

| Provider | Variable | Typical endpoint |
| --- | --- | --- |
| ACE-Step 1.5 | `ACE_STEP_API_URL` | ACE-Step REST generation endpoint (often port 8001) |
| acestep.cpp | `ACESTEP_CPP_URL` | Its configured local server generation endpoint |
| AudioCraft/MusicGen | `AUDIOCRAFT_API_URL` | A MusicGen-compatible server endpoint |

The proxy forwards the selected request and relays the provider response. It
does not guess provider paths or turn asynchronous job IDs into fabricated
audio URLs. Clients require a response containing `audio_url` to save and play
a track. If a provider uses a queued-task API, deploy a provider adapter that
waits/polls until the real audio URL is available, then points the corresponding
environment variable at that adapter. The browser may attach `referenceAudio`
and `referenceVoice` data URIs; provider adapters must explicitly map these
fields to supported conditioning inputs.

Reference projects and their separate licenses:

- [ACE-Step 1.5](https://github.com/ACE-Music/ACE-Step-1.5)
- [acestep.cpp](https://github.com/ServeurpersoCom/acestep.cpp)
- [ACE-Step UI patterns](https://github.com/fspecii/ace-step-ui)
- [AudioCraft](https://github.com/facebookresearch/audiocraft)
