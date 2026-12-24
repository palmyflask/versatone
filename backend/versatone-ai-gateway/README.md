# Versatone Backend Gateway & Real AI Sidecar Worker

Open-source TypeScript / Fastify API gateway + Python / FastAPI AI sidecar worker for **Versatone** (Palmy Flask LLC / Palmy Flask Studio — owner Jayden Imel, `palmyflask@outlook.com`).

## Core Guarantee: Zero Fake AI
This backend **never** returns mock or placeholder audio and uses **zero** closed Suno/Udio APIs. If a requested open-source AI engine server or model package is not configured or unreachable, both the Node gateway and the Python worker respond honestly with HTTP `503 ENGINE_OFFLINE` explaining which `.env` variable or package to configure.

## Verified Real AI Backend Repositories (Hardware & Licenses)
| Capability | Repository | `.env` Variable | Hardware / VRAM | License |
| --- | --- | --- | --- | --- |
| Full-song generation | [ACE-Music/ACE-Step-1.5](https://github.com/ACE-Music/ACE-Step-1.5) | `ACE_STEP_API_URL` (`8001`) | 2B: ~8-12 GB; XL 4B: >=12 GB w/ offload (>=20 GB rec.). CUDA/MPS/ROCm/XPU/CPU | Open Source |
| Portable C++ / GGML | [ServeurpersoCom/acestep.cpp](https://github.com/ServeurpersoCom/acestep.cpp) | `ACESTEP_CPP_URL` (`8085`) | CPU, CUDA, ROCm, Metal, or Vulkan (zero GPU at startup) | MIT |
| Full-song symbolic + covers | [multimodal-art-projection/YuE](https://github.com/multimodal-art-projection/YuE) | `YUE_API_URL` (`8010`) | Linux + NVIDIA GPU: ~24 GB VRAM (YuE2-3B BF16) / ~16 GB (YuE-v1 7B fp16) | CC BY-NC 4.0 (YuE2) / Apache-2.0 (v1) |
| Instrumental / melody gen | [facebookresearch/audiocraft](https://github.com/facebookresearch/audiocraft) | `AUDIOCRAFT_API_URL` (`8010`) | GPU ~12 GB VRAM (`musicgen-stereo-large` fp16); smaller models run on CPU | MIT code / CC-BY-NC 4.0 weights |
| Vocals / zero-shot TTS | [SWivid/F5-TTS](https://github.com/SWivid/F5-TTS) | `F5TTS_API_URL` (`8010`) | ~2 GB VRAM minimum; CUDA/ROCm/XPU/MPS | MIT code / CC-BY-NC weights |
| Stem separation (4-6 stems) | [facebookresearch/demucs](https://github.com/facebookresearch/demucs) | `DEMUCS_API_URL` (`8010`) | CPU works (~1.5x track duration); GPU recommended | MIT |
| Lyrics / audio transcription | [SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper) | `WHISPER_API_URL` (`8010`) | CPU-friendly (`int8` quantization); up to 4x faster on CUDA | MIT |

## Verified Real API Flows Wired
- **ACE-Step 1.5 (`src/engines/aceStep.ts`)**: Implements the official `docs/en/API.md` async flow — `POST /release_task` → polls `POST /query_result` (`0`=running, `1`=succeeded, `2`=failed) → returns `GET /v1/audio?path=...`.
- **acestep.cpp (`src/engines/aceStepCpp.ts`)**: Calls `GET /health`, `POST /lm` (lyrics & audio codes), then `POST /synth` (48kHz stereo MP3/WAV).
- **AudioCraft, YuE2, F5-TTS, Demucs, faster-whisper**: Wired directly to the runnable FastAPI sidecar in `worker/main.py` (`GET /health`, `/api/audiocraft/generate`, `/api/yue/generate`, `/api/tts`, `/api/demucs/separate`, `/api/transcribe`).

## Quick Start (Local)
```bash
# 1. Configure environment (never commit .env)
cp .env.example .env

# 2. Run the Node/TypeScript Gateway
npm install
npm run typecheck
npm run dev   # http://localhost:4000

# 3. Run the Python/FastAPI AI Worker (in another terminal)
cd worker
pip install -r requirements.txt
# Uncomment & install the AI model packages you have hardware for, e.g.:
# pip install faster-whisper demucs
uvicorn main:app --host 0.0.0.0 --port 8010
```

## Docker Compose Profiles
```bash
docker compose up -d --build                        # Node/TS gateway only
docker compose --profile worker up -d --build       # Gateway + Python AI worker
docker compose --profile gpu up -d f5-tts           # Add official ghcr.io/swivid/f5-tts:main GPU container
```

## Connecting Web & Mobile Clients
Without editing `/web/src/auth/` or `/mobile/src/auth/`:
- **Web (Vite):** `VITE_MUSIC_API_URL=http://localhost:4000`
- **Mobile (Expo):** `EXPO_PUBLIC_MUSIC_API_URL=http://<YOUR_LAN_IP>:4000`
