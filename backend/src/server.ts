import "dotenv/config";
import { randomUUID } from "node:crypto";
import cors from "cors";
import express, { type Request, type Response } from "express";

interface Track {
  id: string;
  title: string;
  style: string;
  audioUrl?: string;
  duration?: number;
  model?: string;
  createdAt: string;
}

type Provider = "ace-step" | "acestep-cpp" | "audiocraft";

const providerEndpoints: Record<Provider, string | undefined> = {
  "ace-step": process.env.ACE_STEP_API_URL,
  "acestep-cpp": process.env.ACESTEP_CPP_URL,
  audiocraft: process.env.AUDIOCRAFT_API_URL,
};
const tracks = new Map<string, Track>();
const app = express();
const origins = process.env.WEB_ORIGINS?.split(",").map((origin) => origin.trim()).filter(Boolean);

app.use(cors({ origin: origins?.length ? origins : true }));
app.use(express.json({ limit: "30mb" }));

function respondError(response: Response, status: number, error: string): void {
  response.status(status).json({ error });
}

function asObject(value: unknown): Record<string, unknown> | undefined {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return undefined;
  return value as Record<string, unknown>;
}

app.get("/api/health", (_request, response) => {
  response.json({
    status: "ok",
    providers: Object.fromEntries(
      Object.entries(providerEndpoints).map(([name, endpoint]) => [name, Boolean(endpoint)]),
    ),
  });
});

app.get("/api/tracks", (_request, response) => {
  response.json([...tracks.values()]);
});

app.post("/api/tracks", (request: Request, response: Response) => {
  const body = asObject(request.body);
  if (!body || typeof body.title !== "string" || typeof body.style !== "string") {
    respondError(response, 400, "Track metadata requires string title and style fields.");
    return;
  }
  if (!body.title.trim() || !body.style.trim()) {
    respondError(response, 400, "Track title and style must not be empty.");
    return;
  }
  const track: Track = {
    id: randomUUID(),
    title: body.title.trim(),
    style: body.style.trim(),
    audioUrl: typeof body.audioUrl === "string" ? body.audioUrl : undefined,
    duration: typeof body.duration === "number" ? body.duration : undefined,
    model: typeof body.model === "string" ? body.model : undefined,
    createdAt: new Date().toISOString(),
  };
  tracks.set(track.id, track);
  response.status(201).json(track);
});

app.get("/api/tracks/:id", (request, response) => {
  const track = tracks.get(request.params.id);
  if (!track) {
    respondError(response, 404, "Track not found.");
    return;
  }
  response.json(track);
});

app.patch("/api/tracks/:id", (request, response) => {
  const existing = tracks.get(request.params.id);
  const body = asObject(request.body);
  if (!existing) {
    respondError(response, 404, "Track not found.");
    return;
  }
  if (!body) {
    respondError(response, 400, "Track update must be a JSON object.");
    return;
  }
  const patch: Partial<Track> = {};
  for (const field of ["title", "style", "audioUrl", "model"] as const) {
    if (field in body) {
      if (typeof body[field] !== "string") {
        respondError(response, 400, `${field} must be a string.`);
        return;
      }
      patch[field] = body[field];
    }
  }
  if ("duration" in body) {
    if (typeof body.duration !== "number" || !Number.isFinite(body.duration) || body.duration < 0) {
      respondError(response, 400, "duration must be a non-negative number.");
      return;
    }
    patch.duration = body.duration;
  }
  const updated = { ...existing, ...patch };
  tracks.set(updated.id, updated);
  response.json(updated);
});

app.delete("/api/tracks/:id", (request, response) => {
  if (!tracks.delete(request.params.id)) {
    respondError(response, 404, "Track not found.");
    return;
  }
  response.status(204).end();
});

app.post("/api/generate", async (request, response) => {
  const body = asObject(request.body);
  if (!body || typeof body.prompt !== "string" || !body.prompt.trim()) {
    respondError(response, 400, "Generation requires a non-empty prompt.");
    return;
  }
  const requested = body.provider;
  if (
    requested !== undefined &&
    requested !== "ace-step" &&
    requested !== "acestep-cpp" &&
    requested !== "audiocraft"
  ) {
    respondError(response, 400, "provider must be ace-step, acestep-cpp, or audiocraft.");
    return;
  }
  const provider: Provider =
    requested === "acestep-cpp" || requested === "audiocraft" ? requested : "ace-step";
  const endpoint = providerEndpoints[provider];
  if (!endpoint) {
    respondError(
      response,
      501,
      `No ${provider} endpoint is configured. Set ${provider === "ace-step" ? "ACE_STEP_API_URL" : provider === "acestep-cpp" ? "ACESTEP_CPP_URL" : "AUDIOCRAFT_API_URL"} in backend/.env.`,
    );
    return;
  }

  let upstream: globalThis.Response;
  try {
    upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(120_000),
    });
  } catch (error) {
    const reason = error instanceof Error ? error.message : "connection failed";
    respondError(response, 503, `The ${provider} provider is unavailable: ${reason}`);
    return;
  }
  const raw = await upstream.text();
  let payload: unknown;
  try {
    payload = raw ? JSON.parse(raw) : {};
  } catch {
    payload = { provider_response: raw };
  }
  if (!upstream.ok) {
    response.status(upstream.status).json({
      error: `The ${provider} provider returned HTTP ${upstream.status}.`,
      details: payload,
    });
    return;
  }
  response.status(200).json(payload);
});

const port = Number(process.env.PORT ?? 8787);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer from 1 to 65535.");
}
app.listen(port, "0.0.0.0", () => {
  console.log(`Versatone API listening on port ${port}`);
});
