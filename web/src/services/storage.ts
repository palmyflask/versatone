import type { Track } from "../types/music";

const STORAGE_KEY = "versatone.tracks.v1";

export function getTracks(): Track[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(value) ? (value as Track[]) : [];
  } catch {
    return [];
  }
}

export function saveTrack(track: Track): void {
  const tracks = getTracks();
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([track, ...tracks.filter((item) => item.id !== track.id)]),
  );
}

export function deleteTrack(id: string): void {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(getTracks().filter((track) => track.id !== id)),
  );
}
