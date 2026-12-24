import { useState } from "react";
import { ChevronDown, ChevronUp, Music2, Plus, Shuffle, Sparkles, WandSparkles } from "lucide-react";
import type { GenerationRequest } from "../types/music";

interface Props {
  initialStyle?: string;
  busy: boolean;
  error: string;
  onGenerate: (request: GenerationRequest) => Promise<void>;
}

const genres = ["Dream pop", "Soul", "Indie rock", "House", "Jazz", "Ambient"];
const sections = ["[Intro]", "[Verse]", "[Chorus]", "[Bridge]", "[Outro]"];

export default function CreatePage({ initialStyle = "", busy, error, onGenerate }: Props) {
  const [style, setStyle] = useState(initialStyle);
  const [lyrics, setLyrics] = useState("");
  const [title, setTitle] = useState("");
  const [bpm, setBpm] = useState("");
  const [instrumental, setInstrumental] = useState(false);
  const [model, setModel] = useState("ACE-Step 1.5");
  const [referenceAudio, setReferenceAudio] = useState("");
  const [referenceVoice, setReferenceVoice] = useState("");
  const [referenceNames, setReferenceNames] = useState<string[]>([]);
  const [open, setOpen] = useState({ lyrics: true, styles: true, options: false });
  const [sectionText, setSectionText] = useState("");
  const addSection = (section: string) => setSectionText((current) => `${current}${current ? "\n" : ""}${section}\n`);
  const toggle = (key: keyof typeof open) => setOpen((state) => ({ ...state, [key]: !state[key] }));
  const readReference = (file: File, kind: "audio" | "voice") => {
    if (file.size > 10 * 1024 * 1024) {
      if (kind === "audio") setReferenceAudio("");
      else setReferenceVoice("");
      setReferenceNames((current) => [...current.filter((name) => !name.startsWith(`${kind}:`)), `${kind}: ${file.name} is over the 10 MB limit`]);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      if (kind === "audio") setReferenceAudio(reader.result);
      else setReferenceVoice(reader.result);
      setReferenceNames((current) => [...current.filter((name) => !name.startsWith(`${kind}:`)), `${kind}: ${file.name}`]);
    };
    reader.onerror = () => setReferenceNames((current) => [...current.filter((name) => !name.startsWith(`${kind}:`)), `${kind}: could not read file`]);
    reader.readAsDataURL(file);
  };

  return (
    <main className="page create-page">
      <div className="page-title"><span className="eyebrow">YOUR SOUND, YOUR RULES</span><h1>Create a track</h1><p>Give the idea a little shape. The rest is yours to discover.</p></div>
      <div className="model-row"><label htmlFor="model-choice">Model</label><select id="model-choice" value={model} onChange={(event) => setModel(event.target.value)}><option>ACE-Step 1.5</option><option>acestep.cpp</option><option>AudioCraft MusicGen</option></select><span className="model-live"><span /> Provider-backed</span></div>
      <div className="pill-toolbar"><button className="tool-pill" onClick={() => document.getElementById("audio-upload")?.click()}><Plus size={16} /> Audio</button><input id="audio-upload" type="file" accept="audio/*" hidden onChange={(event) => { const file = event.target.files?.[0]; if (file) readReference(file, "audio"); event.target.value = ""; }} /><button className="tool-pill" onClick={() => document.getElementById("voice-upload")?.click()}><Plus size={16} /> Voice</button><input id="voice-upload" type="file" accept="audio/*" hidden onChange={(event) => { const file = event.target.files?.[0]; if (file) readReference(file, "voice"); event.target.value = ""; }} /><span className="toolbar-note">{referenceNames.length ? referenceNames.join(" · ") : "Add audio references (10 MB max each)"}</span></div>
      <section className="editor-card">
        <button className="card-toggle" onClick={() => toggle("lyrics")}><span className="card-icon"><Music2 size={17} /></span><span><strong>Lyrics</strong><small>Write your own or let the model find the words</small></span>{open.lyrics ? <ChevronUp size={18} /> : <ChevronDown size={18} />}</button>
        {open.lyrics && <div className="card-body">
          <textarea value={lyrics} onChange={(event) => setLyrics(event.target.value)} disabled={instrumental} placeholder={instrumental ? "Lyrics are disabled for instrumental tracks" : "Start with a line, a feeling, or a story…"} rows={5} />
          <div className="editor-actions"><button className="tool-pill" onClick={() => { setLyrics((value) => value ? `${value}\n[Verse]\n\n[Chorus]\n` : "[Verse]\n\n[Chorus]\n"); setOpen((state) => ({ ...state, options: true })); }} disabled={instrumental}><WandSparkles size={15} /> Add lyric structure</button><button className={`switch-label ${instrumental ? "on" : ""}`} role="switch" aria-checked={instrumental} onClick={() => setInstrumental(!instrumental)}><span className="switch" /> Instrumental</button></div>
        </div>}
      </section>
      <section className="editor-card">
        <button className="card-toggle" onClick={() => toggle("styles")}><span className="card-icon coral"><Sparkles size={17} /></span><span><strong>Styles</strong><small>Describe the mood, sound, and energy</small></span>{open.styles ? <ChevronUp size={18} /> : <ChevronDown size={18} />}</button>
        {open.styles && <div className="card-body">
          <div className="textarea-wrap"><textarea value={style} onChange={(event) => setStyle(event.target.value)} placeholder="Warm analog synths, late-night city glow, intimate vocals…" rows={3} /><button className="icon-button shuffle" onClick={() => setStyle(genres[Math.floor(Math.random() * genres.length)] + ", unexpected textures")} aria-label="Shuffle style"><Shuffle size={16} /></button></div>
          <div className="genre-pills">{genres.map((genre) => <button key={genre} className={`genre-pill${style.toLowerCase().includes(genre.toLowerCase()) ? " selected" : ""}`} onClick={() => setStyle((value) => value.includes(genre) ? value : `${value}${value ? ", " : ""}${genre}`)}>{genre}</button>)}</div>
        </div>}
      </section>
      <section className="editor-card options-card">
        <button className="card-toggle" onClick={() => toggle("options")}><span className="card-icon muted-icon">···</span><span><strong>More options</strong><small>Fine-tune the details</small></span>{open.options ? <ChevronUp size={18} /> : <ChevronDown size={18} />}</button>
        {open.options && <div className="card-body">
          <div className="option-fields"><label>Title<input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="A name for this track" /></label><label>BPM<input type="number" min="40" max="240" value={bpm} onChange={(event) => setBpm(event.target.value)} placeholder="Auto" /></label></div>
          <div className="genre-pills section-pills">{sections.map((section) => <button key={section} className="genre-pill" onClick={() => { addSection(section); setLyrics((value) => `${value}${value ? "\n" : ""}${section}\n`); setOpen((state) => ({ ...state, lyrics: true })); }}>{section}</button>)}</div>
          <input value={sectionText} onChange={(event) => setSectionText(event.target.value)} aria-label="Song structure" className="visually-hidden" />
        </div>}
      </section>
      {error && <div className="error-banner" role="alert">{error}</div>}
      <button className="primary-button generate-button" disabled={busy || !style.trim()} onClick={() => void onGenerate({ prompt: style, lyrics: instrumental ? undefined : lyrics, instrumental, bpm: bpm ? Number(bpm) : undefined, title: title || undefined, provider: model === "ACE-Step 1.5" ? "ace-step" : model === "acestep.cpp" ? "acestep-cpp" : "audiocraft", sections: sectionText ? sectionText.split("\n").filter(Boolean) : undefined, referenceAudio: referenceAudio || undefined, referenceVoice: referenceVoice || undefined })}>
        {busy ? <><span className="spinner" /> Creating your sound…</> : <><Sparkles size={18} /> Create track</>}
      </button>
    </main>
  );
}
