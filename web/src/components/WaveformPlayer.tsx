import { useRef } from "react";
import { useWavesurfer } from "@wavesurfer/react";
import { Pause, Play, Volume2 } from "lucide-react";
import type { Track } from "../types/music";

interface Props {
  track: Track;
  compact?: boolean;
}

export default function WaveformPlayer({ track, compact = false }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { wavesurfer, isPlaying, currentTime } = useWavesurfer({
    container: containerRef,
    url: track.audioUrl,
    height: compact ? 28 : 42,
    waveColor: "#514b5d",
    progressColor: "#d1a7ff",
    cursorColor: "#f7e9ff",
    barWidth: 2,
    barGap: 2,
    barRadius: 4,
    normalize: true,
  });
  const time = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    return `${mins}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
  };
  const duration = wavesurfer?.getDuration() ?? 0;
  return (
    <div className={`wave-player${compact ? " compact" : ""}`}>
      <button className="play-button" onClick={() => void wavesurfer?.playPause()} aria-label={isPlaying ? "Pause" : "Play"}>
        {isPlaying ? <Pause size={15} /> : <Play size={15} fill="currentColor" />}
      </button>
      <div className="wave-content">
        {!compact && <div className="wave-meta"><strong>{track.title}</strong><span>{track.style}</span></div>}
        <div ref={containerRef} className="wave-canvas" />
        {!compact && <div className="wave-time"><span>{time(currentTime)}</span><span>{time(duration || track.duration || 0)}</span></div>}
      </div>
      <Volume2 className="wave-volume" size={16} />
    </div>
  );
}
