import { useState } from "react";
import { Heart, ListMusic, Play, Plus, Radio, Video } from "lucide-react";
import type { Track } from "../types/music";
import WaveformPlayer from "../components/WaveformPlayer";

interface Props {
  tracks: Track[];
  onCreate: () => void;
  onPlay: (track: Track) => void;
}

const filters = ["All", "Playlists", "Spins", "Albums", "Visuals"];

export default function LibraryPage({ tracks, onCreate, onPlay }: Props) {
  const [filter, setFilter] = useState("All");
  const recents = [
    { title: "Create New", subtitle: "Start a track", className: "recent-create", icon: <Plus size={21} />, action: onCreate },
    { title: "Liked Songs", subtitle: "Your favorites", className: "recent-liked", icon: <Heart size={20} />, action: undefined },
    { title: "Country", subtitle: "Playlist · 12 tracks", className: "recent-country", icon: <Radio size={20} />, action: undefined },
  ];
  return (
    <main className="page library-page">
      <div className="page-title"><span className="eyebrow">YOUR COLLECTION</span><h1>Library</h1><p>Every idea you’ve brought to life, in one place.</p></div>
      <div className="filter-row">{filters.map((item) => <button key={item} className={`filter-pill${filter === item ? " selected" : ""}`} onClick={() => setFilter(item)}>{item}</button>)}</div>
      <section className="section-block">
        <div className="section-heading"><div><span className="eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2>Recents</h2></div></div>
        <div className="recent-row">{recents.map((item) => <button key={item.title} className="recent-card" onClick={item.action}><span className={`recent-art ${item.className}`}>{item.icon}</span><strong>{item.title}</strong><small>{item.subtitle}</small></button>)}</div>
      </section>
      <section className="section-block">
        <div className="section-heading"><div><span className="eyebrow">YOUR WORK</span><h2>My songs</h2></div><span className="muted">{tracks.length} tracks</span></div>
        {filter !== "All" && filter !== "Spins" ? <div className="empty-state compact-empty"><span className="empty-symbol">{filter === "Visuals" ? <Video /> : <ListMusic />}</span><strong>No {filter.toLowerCase()} yet</strong><p>Your {filter.toLowerCase()} will appear here.</p></div> : tracks.length ? <div className="library-grid">{tracks.map((track, index) => <article className="library-card" key={track.id}>
          <button className={`library-cover cover-${index % 4}`} onClick={() => onPlay(track)} aria-label={`Play ${track.title}`}><Play size={22} fill="currentColor" /></button>
          <div className="library-track-content"><div className="library-track-meta"><strong>{track.title}</strong><span>{track.style}</span><small>{track.model ?? "Versatone"} · {track.duration ? `${Math.floor(track.duration / 60)}:${String(track.duration % 60).padStart(2, "0")}` : "Track"}</small></div>{track.audioUrl && <WaveformPlayer track={track} compact />}</div>
        </article>)}</div> : <div className="empty-state compact-empty"><span className="empty-symbol"><ListMusic /></span><strong>Nothing in your library yet</strong><p>Make a track and it’ll be here when it’s ready.</p><button className="text-button" onClick={onCreate}>Create your first track <Plus size={15} /></button></div>}
      </section>
    </main>
  );
}
