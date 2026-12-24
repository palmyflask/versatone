# Versatone

**Make a sound that feels like yours.** Versatone is an original, dark-theme AI
music studio from Palmy Flask Studio for shaping ideas into tracks across web
and mobile.

[![CI](https://github.com/palmyflask/versatone/actions/workflows/ci.yml/badge.svg)](https://github.com/palmyflask/versatone/actions/workflows/ci.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## Product

Versatone combines a React + Vite web studio, an Expo React Native companion,
and a small provider proxy. Discover tracks, compose a generation request with
lyrics and style controls, and keep track metadata in a personal library. The
studio never simulates a generation: without a configured, reachable model
service it reports setup or connection errors directly.

## Architecture

```text
Web (Vite/React) ──┐
                   ├── REST proxy (Express) ── ACE-Step / acestep.cpp / MusicGen
Mobile (Expo) ─────┘
      └── local device/browser library storage
```

The client uses `VITE_MUSIC_API_URL` or `EXPO_PUBLIC_MUSIC_API_URL` as the
backend origin. Provider URLs and credentials are configured only by the
backend. See [architecture](docs/ARCHITECTURE.md), [API](docs/API.md), and
[provider setup](docs/PROVIDERS.md).

## Open-source projects

These are implementation and integration references; Versatone's product
interface and components are independently authored.

- [ACE-Step 1.5](https://github.com/ACE-Music/ACE-Step-1.5) — music generation
  with vocals and lyrics.
- [acestep.cpp](https://github.com/ServeurpersoCom/acestep.cpp) — local C++17
  inference/server option.
- [ace-step-ui](https://github.com/fspecii/ace-step-ui) — API interaction
  patterns.
- [AudioCraft](https://github.com/facebookresearch/audiocraft) — MusicGen and
  EnCodec models.
- [wavesurfer.js](https://github.com/katspaugh/wavesurfer.js) — interactive
  audio visualization.
- [wavesurfer-react](https://github.com/katspaugh/wavesurfer-react) — React
  integration for wavesurfer.js.

## Repository

```text
.
├── .env.example
├── .github/workflows/ci.yml
├── .gitignore
├── backend/
│   ├── .env.example
│   ├── README.md
│   ├── package.json
│   ├── src/server.ts
│   └── tsconfig.json
├── CONTRIBUTING.md
├── docs/
│   ├── API.md
│   ├── ARCHITECTURE.md
│   ├── DEPLOYMENT.md
│   ├── LOCAL_SETUP.md
│   └── PROVIDERS.md
├── LICENSE
├── mobile/
│   ├── .env.example
│   ├── App.tsx
│   ├── app.json
│   ├── package.json
│   ├── src/
│   │   ├── components/BottomPillNav.tsx
│   │   ├── screens/HomeScreen.tsx
│   │   ├── screens/CreateScreen.tsx
│   │   ├── screens/LibraryScreen.tsx
│   │   ├── screens/ProfileScreen.tsx
│   │   ├── services/musicApi.ts
│   │   └── types/music.ts
│   └── tsconfig.json
├── package.json
├── package-lock.json
├── scripts/verify.sh
├── SECURITY.md
└── web/
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── public/favicon.svg
    ├── src/
    │   ├── App.tsx
    │   ├── components/BottomPillNav.tsx
    │   ├── components/SpinDisc.tsx
    │   ├── components/TopBar.tsx
    │   ├── components/WaveformPlayer.tsx
    │   ├── main.tsx
    │   ├── pages/CreatePage.tsx
    │   ├── pages/HomePage.tsx
    │   ├── pages/LibraryPage.tsx
    │   ├── pages/ProfilePage.tsx
    │   ├── services/musicApi.ts
    │   ├── services/storage.ts
    │   ├── styles/theme.css
    │   ├── types/music.ts
    │   └── vite-env.d.ts
    ├── tsconfig.json
    └── vite.config.ts
```

## Requirements and quick start

- Node.js 20+ and npm 10+
- A running music backend and one supported provider for live generation
- Expo Go or an iOS/Android simulator for the mobile app

```sh
npm install
cp backend/.env.example backend/.env
cp web/.env.example web/.env.local
cp mobile/.env.example mobile/.env
```

Configure at least one provider URL in `backend/.env`, then start each app in a
separate terminal:

```sh
npm run dev --workspace backend
npm run dev --workspace web
npm run start --workspace mobile
```

See [local setup](docs/LOCAL_SETUP.md) for all options. Provider-specific model
weights and runtimes are installed separately; Versatone does not download
third-party model weights.

## Environment

| Variable | App | Purpose |
| --- | --- | --- |
| `VITE_MUSIC_API_URL` | Web | Backend base URL, e.g. `http://localhost:8787` |
| `EXPO_PUBLIC_MUSIC_API_URL` | Mobile | Backend base URL reachable by the device |
| `PORT` | Backend | HTTP listen port (default `8787`) |
| `ACE_STEP_API_URL` | Backend | ACE-Step API base URL |
| `ACESTEP_CPP_URL` | Backend | acestep.cpp generation endpoint base URL |
| `AUDIOCRAFT_API_URL` | Backend | MusicGen-compatible endpoint base URL |
| `WEB_ORIGINS` | Backend | Optional comma-separated browser origins |

Never put provider secrets in `VITE_*` or `EXPO_PUBLIC_*` variables: client
environment values are public.

## API

- `GET /api/health` — backend status and configured providers.
- `GET /api/tracks` — list process-local track metadata.
- `POST /api/tracks` — add track metadata.
- `GET /api/tracks/:id` — retrieve track metadata.
- `PATCH /api/tracks/:id` — update track metadata.
- `DELETE /api/tracks/:id` — delete track metadata.
- `POST /api/generate` — proxy a JSON generation request to a configured
  provider. Unconfigured providers return HTTP 501; unavailable providers
  return HTTP 503.

Full request details are in [docs/API.md](docs/API.md).

## Build and verification

```sh
npm run build
npm run typecheck
./scripts/verify.sh
```

## Security

Read [SECURITY.md](SECURITY.md). Provider credentials must stay on the backend.
The metadata endpoint is intentionally process-local for development and must
be backed by an authenticated persistent store before public deployment.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Please discuss larger changes before
opening a pull request.

## Roadmap

- Persistent, authenticated track collections
- Generation job polling and provider-specific adapters
- Shareable playlists and creator profiles
- Accessible keyboard-first waveform editing

## License and contact

MIT licensed; provider models and services remain under their own licenses.
Maintained by **Jayden Imel · Palmy Flask LLC / Palmy Flask Studio**.
Contact: [palmyflask@outlook.com](mailto:palmyflask@outlook.com).
