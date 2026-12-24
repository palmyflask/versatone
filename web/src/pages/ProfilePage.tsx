import { useState } from "react";
import { ArrowRight, Music2, Settings, UserRound } from "lucide-react";
import type { Page, Track } from "../types/music";

interface Props {
  tracks: Track[];
  displayName: string;
  handle: string;
  onNavigate: (page: Page) => void;
  onPlay: (track: Track) => void;
}

export default function ProfilePage({ tracks, displayName, handle, onNavigate, onPlay }: Props) {
  const featured = tracks[0];
  const [following, setFollowing] = useState<string[]>([]);
  return (
    <main className="page profile-page">
      <div className="profile-cover"><div className="profile-cover-orb" /><span>CREATOR SPOTLIGHT · 001</span></div>
      <div className="profile-summary"><div className="profile-avatar">{displayName.slice(0, 1).toUpperCase()}</div><div className="profile-name"><h1>{displayName}</h1><span>@{handle} · Palmy Flask Studio</span></div><button className="secondary-button" onClick={() => onNavigate("Settings")}>Edit profile</button></div>
      <section className="section-block creator-section"><div className="section-heading"><div><span className="eyebrow">GOOD COMPANY</span><h2>Creators to follow</h2></div><button className="text-button">See all <ArrowRight size={15} /></button></div>
        <div className="creator-row">{[["M", "Mira Sol", "electronic / soul"], ["A", "Ari North", "indie / folk"], ["K", "Koda Bloom", "ambient / jazz"]].map(([initial, name, genre]) => <div className="creator-card" key={name}><span className="creator-avatar">{initial}</span><strong>{name}</strong><small>{genre}</small><button className="follow-button" aria-pressed={following.includes(name)} onClick={() => setFollowing((current) => current.includes(name) ? current.filter((entry) => entry !== name) : [...current, name])}>{following.includes(name) ? "Following" : "Follow"}</button></div>)}</div>
      </section>
      <section className="section-block"><div className="section-heading"><div><span className="eyebrow">ON REPEAT</span><h2>Featured track</h2></div></div>
        {featured ? <article className="featured-track"><button className="featured-art" onClick={() => onPlay(featured)}><Music2 size={30} /></button><div><span className="eyebrow">LATEST RELEASE</span><h3>{featured.title}</h3><p>{featured.style}</p></div><button className="secondary-button" onClick={() => onNavigate("Create")}>Remix <ArrowRight size={14} /></button></article> : <div className="empty-state compact-empty"><span className="empty-symbol"><UserRound /></span><strong>Your featured track goes here</strong><p>Create a song to start your creator profile.</p></div>}
      </section>
      <button className="settings-link" onClick={() => onNavigate("Settings")}><Settings size={17} /> Profile settings <ArrowRight size={15} /></button>
    </main>
  );
}
