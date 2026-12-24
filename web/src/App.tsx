import { useEffect, useState } from "react";
import { ArrowLeft, Settings as SettingsIcon } from "lucide-react";
import BottomPillNav from "./components/BottomPillNav";
import TopBar from "./components/TopBar";
import WaveformPlayer from "./components/WaveformPlayer";
import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";
import LibraryPage from "./pages/LibraryPage";
import ProfilePage from "./pages/ProfilePage";
import { deleteTrack, getTracks, saveTrack } from "./services/storage";
import { generateMusic } from "./services/musicApi";
import type { GenerationRequest, Page, Track } from "./types/music";

export default function App() {
  const [page, setPage] = useState<Page>("Home");
  const [tracks, setTracks] = useState<Track[]>(getTracks);
  const [playing, setPlaying] = useState<Track | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [initialStyle, setInitialStyle] = useState("");
  const [displayName, setDisplayName] = useState(() => localStorage.getItem("versatone.profile.name") ?? "Jayden Imel");
  const [handle, setHandle] = useState(() => localStorage.getItem("versatone.profile.handle") ?? "jaydenimel");

  useEffect(() => {
    const handleStorage = () => setTracks(getTracks());
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const navigate = (next: Page) => {
    setPage(next);
    setError("");
    if (next !== "Create") setInitialStyle("");
  };
  const beginCreate = (genre?: string) => {
    setInitialStyle(genre ?? "");
    setError("");
    setPage("Create");
  };
  const createTrack = async (request: GenerationRequest) => {
    setBusy(true);
    setError("");
    try {
      const result = await generateMusic(request);
      const track: Track = {
        id: result.id ?? crypto.randomUUID(),
        title: result.title ?? request.title ?? "Untitled track",
        style: request.prompt,
        audioUrl: result.audio_url,
        duration: result.duration,
        model: result.model ?? request.provider,
        createdAt: new Date().toISOString(),
      };
      saveTrack(track);
      setTracks(getTracks());
      setPlaying(track);
      setPage("Library");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Music generation failed.");
    } finally {
      setBusy(false);
    }
  };
  const removeTrack = (track: Track) => {
    deleteTrack(track.id);
    setTracks(getTracks());
    if (playing?.id === track.id) setPlaying(null);
  };

  return <div className="app-shell">
    <TopBar page={page} onNavigate={navigate} onSearch={setQuery} />
    {page === "Home" && <HomePage tracks={tracks} onCreate={beginCreate} onPlay={setPlaying} onDelete={removeTrack} query={query} />}
    {page === "Create" && <CreatePage key={initialStyle} initialStyle={initialStyle} busy={busy} error={error} onGenerate={createTrack} />}
    {page === "Library" && <LibraryPage tracks={tracks} onCreate={() => beginCreate()} onPlay={setPlaying} />}
    {page === "Profile" && <ProfilePage tracks={tracks} displayName={displayName} handle={handle} onNavigate={navigate} onPlay={setPlaying} />}
    {page === "Settings" && <main className="page settings-page"><button className="back-button" onClick={() => navigate("Profile")}><ArrowLeft size={17} /> Profile</button><span className="eyebrow">YOUR SPACE</span><h1>Settings</h1><p>Profile details are saved in this browser. Supabase account settings can be connected when the existing auth screens are available in this repository.</p><label className="profile-field">Display name<input value={displayName} maxLength={60} onChange={(event) => setDisplayName(event.target.value)} /></label><label className="profile-field">Handle<input value={handle} maxLength={30} onChange={(event) => setHandle(event.target.value.replace(/[^a-zA-Z0-9_]/g, ""))} /></label><button className="primary-button save-profile" disabled={!displayName.trim() || !handle.trim()} onClick={() => { localStorage.setItem("versatone.profile.name", displayName.trim()); localStorage.setItem("versatone.profile.handle", handle.trim()); navigate("Profile"); }}>Save profile</button><div className="settings-item"><SettingsIcon size={18} /><span><strong>Music service</strong><small>Configure VITE_MUSIC_API_URL in web/.env.local</small></span></div><div className="settings-item"><SettingsIcon size={18} /><span><strong>Privacy</strong><small>Your tracks are stored in this browser.</small></span></div></main>}
    {playing?.audioUrl && <aside className="sticky-player"><WaveformPlayer track={playing} compact /><button className="close-player" onClick={() => setPlaying(null)} aria-label="Close player">×</button></aside>}
    <BottomPillNav page={page} onNavigate={navigate} />
  </div>;
}
