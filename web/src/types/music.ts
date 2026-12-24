export type Page = "Home" | "Create" | "Library" | "Profile" | "Settings";

export interface Track {
  id: string;
  title: string;
  style: string;
  duration?: number;
  audioUrl?: string;
  coverUrl?: string;
  createdAt: string;
  model?: string;
}

export interface GenerationRequest {
  prompt: string;
  lyrics?: string;
  instrumental: boolean;
  bpm?: number;
  title?: string;
  provider?: "ace-step" | "acestep-cpp" | "audiocraft";
  sections?: string[];
  referenceAudio?: string;
  referenceVoice?: string;
}

export interface GenerationResponse {
  audio_url: string;
  title?: string;
  duration?: number;
  id?: string;
  model?: string;
}
