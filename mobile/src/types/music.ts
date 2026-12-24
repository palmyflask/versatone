export type Screen = "Home" | "Create" | "Library" | "Profile" | "Settings";

export interface Track {
  id: string;
  title: string;
  style: string;
  duration?: number;
  audioUrl?: string;
  createdAt: string;
  model?: string;
}

export interface GenerationRequest {
  prompt: string;
  lyrics?: string;
  instrumental: boolean;
  title?: string;
  bpm?: number;
  provider?: "ace-step" | "acestep-cpp" | "audiocraft";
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
