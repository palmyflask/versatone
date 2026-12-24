import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import type { GenerationRequest } from "../types/music";

interface Props {
  initialStyle: string;
  busy: boolean;
  error: string;
  onGenerate: (request: GenerationRequest) => Promise<void>;
}

const stylesList = ["Dream pop", "Soul", "Indie rock", "House", "Jazz", "Ambient"];
const sections = ["[Intro]", "[Verse]", "[Chorus]", "[Bridge]", "[Outro]"];

export default function CreateScreen({ initialStyle, busy, error, onGenerate }: Props) {
  const [style, setStyle] = useState(initialStyle);
  const [lyrics, setLyrics] = useState("");
  const [title, setTitle] = useState("");
  const [bpm, setBpm] = useState("");
  const [instrumental, setInstrumental] = useState(false);
  const [provider, setProvider] = useState<GenerationRequest["provider"]>("ace-step");
  const [referenceAudio, setReferenceAudio] = useState("");
  const [referenceVoice, setReferenceVoice] = useState("");
  const [showAudioReference, setShowAudioReference] = useState(false);
  const [showVoiceReference, setShowVoiceReference] = useState(false);
  return (
    <ScrollView contentContainerStyle={sheet.content} keyboardShouldPersistTaps="handled">
      <Text style={sheet.eyebrow}>YOUR SOUND, YOUR RULES</Text><Text style={sheet.title}>Create a track</Text><Text style={sheet.subtitle}>Give the idea a little shape. The rest is yours to discover.</Text>
      <Text style={sheet.label}>Model</Text>
      <View style={sheet.modelRow}>{(["ace-step", "acestep-cpp", "audiocraft"] as const).map((item) => <Pressable key={item} onPress={() => setProvider(item)} style={[sheet.model, provider === item && sheet.modelSelected]}><Text style={[sheet.modelText, provider === item && sheet.modelTextSelected]}>{item === "ace-step" ? "ACE-Step" : item === "acestep-cpp" ? "C++" : "MusicGen"}</Text></Pressable>)}</View>
      <View style={sheet.referenceRow}><Pressable style={sheet.tool} onPress={() => setShowAudioReference((value) => !value)}><Text style={sheet.toolText}>＋ Audio</Text></Pressable><Pressable style={sheet.tool} onPress={() => setShowVoiceReference((value) => !value)}><Text style={sheet.toolText}>＋ Voice</Text></Pressable><Text style={sheet.hint}>Use a provider-accessible audio URL</Text></View>
      {showAudioReference && <TextInput style={sheet.singleInput} value={referenceAudio} onChangeText={setReferenceAudio} autoCapitalize="none" keyboardType="url" placeholder="Reference audio URL" placeholderTextColor="#77737d" />}
      {showVoiceReference && <TextInput style={sheet.singleInput} value={referenceVoice} onChangeText={setReferenceVoice} autoCapitalize="none" keyboardType="url" placeholder="Voice reference URL" placeholderTextColor="#77737d" />}
      <View style={sheet.card}><Text style={sheet.cardTitle}>Lyrics</Text><Text style={sheet.cardCaption}>Write your own or let the model find the words</Text><TextInput style={sheet.input} multiline value={lyrics} onChangeText={setLyrics} editable={!instrumental} placeholder={instrumental ? "Lyrics are disabled" : "Start with a line, a feeling, or a story…"} placeholderTextColor="#77737d" /><View style={sheet.switchRow}><Text style={sheet.label}>Instrumental</Text><Switch value={instrumental} onValueChange={setInstrumental} trackColor={{ false: "#4b4850", true: "#9671af" }} /></View></View>
      <View style={sheet.card}><Text style={sheet.cardTitle}>Styles</Text><Text style={sheet.cardCaption}>Describe the mood, sound, and energy</Text><TextInput style={sheet.input} multiline value={style} onChangeText={setStyle} placeholder="Warm analog synths, late-night city glow…" placeholderTextColor="#77737d" /><View style={sheet.pills}>{stylesList.map((item) => <Pressable key={item} style={[sheet.pill, style.toLowerCase().includes(item.toLowerCase()) && sheet.pillSelected]} onPress={() => setStyle((value) => value.includes(item) ? value : `${value}${value ? ", " : ""}${item}`)}><Text style={sheet.pillText}>{item}</Text></Pressable>)}</View></View>
      <View style={sheet.card}><Text style={sheet.cardTitle}>More options</Text><TextInput style={sheet.singleInput} value={title} onChangeText={setTitle} placeholder="Track title" placeholderTextColor="#77737d" /><TextInput style={sheet.singleInput} value={bpm} onChangeText={setBpm} keyboardType="number-pad" placeholder="BPM · automatic" placeholderTextColor="#77737d" />{sections.map((section) => <Pressable key={section} style={sheet.sectionButton} onPress={() => setLyrics((value) => `${value}${value ? "\n" : ""}${section}\n`)}><Text style={sheet.pillText}>{section}</Text></Pressable>)}</View>
      {!!error && <Text accessibilityRole="alert" style={sheet.error}>{error}</Text>}
      <Pressable style={[sheet.cta, (busy || !style.trim()) && sheet.disabled]} disabled={busy || !style.trim()} onPress={() => void onGenerate({ prompt: style, lyrics: instrumental ? undefined : lyrics, instrumental, title: title || undefined, bpm: bpm ? Number(bpm) : undefined, provider, referenceAudio: referenceAudio || undefined, referenceVoice: referenceVoice || undefined })}><Text style={sheet.ctaText}>{busy ? "Creating your sound…" : "✧  Create track"}</Text></Pressable>
    </ScrollView>
  );
}

const sheet = StyleSheet.create({
  content: { padding: 18, paddingBottom: 130 },
  eyebrow: { color: "#b9a2c9", fontSize: 9, letterSpacing: 1.4, fontWeight: "700" },
  title: { color: "#f4eff6", fontSize: 27, fontWeight: "700", marginTop: 8 },
  subtitle: { color: "#92909a", fontSize: 12, marginTop: 6, lineHeight: 18 },
  label: { color: "#aaa4ae", fontSize: 11, marginTop: 20, marginBottom: 8 },
  modelRow: { flexDirection: "row", gap: 8 },
  model: { backgroundColor: "#202025", borderColor: "#ffffff18", borderWidth: 1, paddingHorizontal: 13, paddingVertical: 9, borderRadius: 20 },
  modelSelected: { backgroundColor: "#493957", borderColor: "#a782c0" },
  modelText: { color: "#a7a0ad", fontSize: 10 },
  modelTextSelected: { color: "#ecd8fb" },
  referenceRow: { flexDirection: "row", alignItems: "center", gap: 7, marginVertical: 15 },
  tool: { backgroundColor: "#1d1d22", borderColor: "#ffffff20", borderWidth: 1, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8 },
  toolText: { color: "#ddd5e2", fontSize: 10 },
  hint: { flex: 1, color: "#77737d", fontSize: 9 },
  card: { backgroundColor: "#191a1e", borderColor: "#ffffff12", borderWidth: 1, borderRadius: 14, padding: 15, marginBottom: 12 },
  cardTitle: { color: "#f1ebf3", fontSize: 13, fontWeight: "700" },
  cardCaption: { color: "#92909a", fontSize: 10, marginTop: 4, marginBottom: 12 },
  input: { minHeight: 85, backgroundColor: "#141518", borderColor: "#ffffff14", borderWidth: 1, borderRadius: 9, color: "#eee9f2", padding: 11, fontSize: 12, textAlignVertical: "top" },
  switchRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  pills: { flexDirection: "row", flexWrap: "wrap", gap: 7, marginTop: 10 },
  pill: { backgroundColor: "#202025", borderColor: "#ffffff18", borderWidth: 1, paddingHorizontal: 10, paddingVertical: 7, borderRadius: 18 },
  pillSelected: { backgroundColor: "#493957", borderColor: "#a782c0" },
  pillText: { color: "#c6becb", fontSize: 10 },
  singleInput: { backgroundColor: "#141518", borderColor: "#ffffff14", borderWidth: 1, borderRadius: 9, color: "#eee9f2", padding: 11, fontSize: 12, marginTop: 9 },
  sectionButton: { alignSelf: "flex-start", marginTop: 8, padding: 7, backgroundColor: "#202025", borderRadius: 16 },
  error: { borderWidth: 1, borderColor: "#b85858", backgroundColor: "#412326", borderRadius: 9, color: "#ffd9d9", padding: 12, fontSize: 11, lineHeight: 16 },
  cta: { backgroundColor: "#d7b6f3", borderRadius: 25, paddingVertical: 14, alignItems: "center", marginTop: 7 },
  disabled: { opacity: 0.5 },
  ctaText: { color: "#281b31", fontWeight: "700", fontSize: 12 },
});
