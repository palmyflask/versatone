import { useState } from "react";
import { ArrowRight, MoreHorizontal, Play, Sparkles, Trash2 } from "lucide-react";
import type { Track } from "../types/music";
import SpinDisc from "../components/SpinDisc";

interface Props {
  tracks: Track[];
  onCreate: (genre?: string) => void;
  onPlay: (track: Track) => void;
  onDelete: (track: Track) => void;
  query: string;
}

const genres = [
  ["Dream pop", "#b586ce"], ["Soul", "#c98166"], ["Indie", "#6f8eab"],
  ["House", "#c5a85e"], ["Jazz", "#768d70"], ["Ambient", "#7d7ac0"],
];

export default function HomePage({ tracks, onCreate, onPlay, onDelete, query }: Props) {
  const [menuTrackId, setMenuTrackId] = useState<string | null>(null);
  const visible = tracks.filter((track) => track.title.toLowerCase().includes(query.toLowerCase()));
  return (
    <main className="page home-page">
      <section className="hero-banner">
        <div className="hero-art" aria-hidden="true"><div className="hero-orb" /><div className="hero-ring" /></div>
        <div className="hero-copy">
          <span className="eyebrow"><Sparkles size={13} /> YOUR NEXT SOUND STARTS HERE</span>
          <h1>Find your<br /><em>own frequency.</em></h1>
          <p>Turn the feeling into a song. Make something you’ve never heard before.</p>
          <button className="primary-button hero-button" onClick={() => onCreate()}>
            Try a Spin <ArrowRight size={17} />
          </button>
        </div>
        <span className="hero-tag">VOL. 01 — IDEAS IN MOTION</span>
      </section>
      <section className="section-block">
        <div className="section-heading">
          <div><span className="eyebrow">FIND A FREQUENCY</span><h2>Start a Spin</h2></div>
          <button className="text-button" onClick={() => onCreate()}>Explore all <ArrowRight size={15} /></button>
        </div>
        <div className="disc-row">
          {genres.map(([genre, color]) => <SpinDisc key={genre} genre={genre} color={color} onSelect={onCreate} />)}
        </div>
      </section>
      <section className="section-block">
        <div className="section-heading">
          <div><span className="eyebrow">MADE IN YOUR STUDIO</span><h2>Recent tracks</h2></div>
          <span className="muted">{visible.length} tracks</span>
        </div>
        {visible.length ? <div className="track-list">
          {visible.slice(0, 5).map((track, index) => (
            <article className="track-row" key={track.id}>
              <button className={`cover cover-${index % 4}`} onClick={() => onPlay(track)} aria-label={`Play ${track.title}`}><Play size={18} fill="currentColor" /></button>
              <div className="track-info"><strong>{track.title}</strong><span>{track.style} · {track.model ?? "Versatone"}</span></div>
              <span className="duration-badge">{track.duration ? `${Math.floor(track.duration / 60)}:${String(track.duration % 60).padStart(2, "0")}` : "—:—"}</span>
              <div className="track-menu-wrap"><button className="icon-button subtle" aria-label={`More options for ${track.title}`} aria-expanded={menuTrackId === track.id} onClick={() => setMenuTrackId(menuTrackId === track.id ? null : track.id)}><MoreHorizontal size={19} /></button>{menuTrackId === track.id && <button className="track-menu-item" onClick={() => { onDelete(track); setMenuTrackId(null); }}><Trash2 size={14} /> Remove from library</button>}</div>
            </article>
          ))}
        </div> : <div className="empty-state"><span className="empty-symbol">◌</span><strong>{query ? "No tracks found" : "Your first track is waiting"}</strong><p>{query ? "Try a different search." : "Start with a feeling, a genre, or a few lyrics."}</p>{!query && <button className="text-button" onClick={() => onCreate()}>Open the studio <ArrowRight size={15} /></button>}</div>}
      </section>
    </main>
  );
}
