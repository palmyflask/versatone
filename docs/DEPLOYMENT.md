# Deployment

Deploy web and backend separately or behind the same HTTPS origin. Set
`VITE_MUSIC_API_URL` at web build time and `EXPO_PUBLIC_MUSIC_API_URL` in the
mobile build to the reachable backend origin. Expo devices must not use
`localhost` for a backend running on the developer machine.

Set provider endpoint variables and `PORT` as backend runtime environment
variables. Restrict `WEB_ORIGINS` to the production web origin(s). Terminate
TLS at the hosting platform, add request rate limits and authentication, and
use a persistent database before exposing the service publicly. The included
in-memory track routes are for local integration, not multi-user production.

Avoid publishing model credentials in web/mobile build variables, container
images, logs, or repository files. Verify provider license and hardware
requirements independently before deployment.
