import type { GenerationRequest, GenerationResponse } from "../types/music";

const apiOrigin = import.meta.env.VITE_MUSIC_API_URL?.replace(/\/+$/, "");

export class MusicApiError extends Error {
  constructor(message: string, readonly status?: number) {
    super(message);
    this.name = "MusicApiError";
  }
}

export async function generateMusic(
  request: GenerationRequest,
): Promise<GenerationResponse> {
  if (!apiOrigin) {
    throw new MusicApiError(
      "Music generation is not configured. Set VITE_MUSIC_API_URL and start a backend with a model provider.",
    );
  }
  let response: Response;
  try {
    response = await fetch(`${apiOrigin}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
    });
  } catch {
    throw new MusicApiError(
      `Cannot reach the music backend at ${apiOrigin}. Start it and check your network connection.`,
    );
  }
  const body: unknown = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message =
      typeof body === "object" &&
      body !== null &&
      "error" in body &&
      typeof body.error === "string"
        ? body.error
        : `Music backend returned HTTP ${response.status}.`;
    throw new MusicApiError(message, response.status);
  }
  if (
    typeof body !== "object" ||
    body === null ||
    !("audio_url" in body) ||
    typeof body.audio_url !== "string"
  ) {
    throw new MusicApiError(
      "The configured provider did not return an audio_url. Check its API adapter.",
    );
  }
  return body as GenerationResponse;
}
