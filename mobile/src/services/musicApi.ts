import type { GenerationRequest, GenerationResponse } from "../types/music";

const apiOrigin = process.env.EXPO_PUBLIC_MUSIC_API_URL?.replace(/\/+$/, "");

export async function generateMusic(
  request: GenerationRequest,
): Promise<GenerationResponse> {
  if (!apiOrigin) {
    throw new Error(
      "Music generation is not configured. Set EXPO_PUBLIC_MUSIC_API_URL and start a backend with a model provider.",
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
    throw new Error(
      `Cannot reach the music backend at ${apiOrigin}. Start it and check the device network connection.`,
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
    throw new Error(message);
  }
  if (
    typeof body !== "object" ||
    body === null ||
    !("audio_url" in body) ||
    typeof body.audio_url !== "string"
  ) {
    throw new Error("The configured provider did not return an audio_url.");
  }
  return body as GenerationResponse;
}
