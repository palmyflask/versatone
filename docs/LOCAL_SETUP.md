# Local setup

## Prerequisites

Install Node.js 20+ and npm 10+. For mobile, install Expo Go or a simulator.
Model weights and provider runtime are installed and run separately.

## Install and configure

From the repository root:

```sh
npm install
cp backend/.env.example backend/.env
cp web/.env.example web/.env.local
cp mobile/.env.example mobile/.env
```

Set at least one real provider endpoint in `backend/.env`. The provider's
endpoint needs to accept the JSON request described in [API.md](API.md).
Start the backend and web app:

```sh
npm run dev --workspace backend
npm run dev --workspace web
```

For mobile, use a backend host address the simulator/device can reach; a
device's `localhost` refers to itself. Then run `npm run start --workspace
mobile` and open with Expo Go or a simulator.

## Verification

Run `npm run build`, `npm run typecheck`, or `./scripts/verify.sh` from the
repository root. Generation reports a clear setup/connection error when the
backend URL or provider is unavailable.
