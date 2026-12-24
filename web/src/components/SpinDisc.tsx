import type { CSSProperties } from "react";

interface Props {
  genre: string;
  color: string;
  onSelect: (genre: string) => void;
}

export default function SpinDisc({ genre, color, onSelect }: Props) {
  return (
    <button className="spin-disc" onClick={() => onSelect(genre)} aria-label={`Create a ${genre} spin`}>
      <span className="vinyl" style={{ "--disc-color": color } as CSSProperties}>
        <span className="vinyl-label">{genre.slice(0, 1)}</span>
      </span>
      <span className="disc-caption">{genre}</span>
    </button>
  );
}
