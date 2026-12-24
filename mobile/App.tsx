import { useState } from "react";
import { Pressable, SafeAreaView, StatusBar, StyleSheet, Text, TextInput, View } from "react-native";
import BottomPillNav from "./src/components/BottomPillNav";
import HomeScreen from "./src/screens/HomeScreen";
import CreateScreen from "./src/screens/CreateScreen";
import LibraryScreen from "./src/screens/LibraryScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import { generateMusic } from "./src/services/musicApi";
import type { GenerationRequest, Screen, Track } from "./src/types/music";

export default function App() {
  const [screen, setScreen] = useState<Screen>("Home");
  const [tracks, setTracks] = useState<Track[]>([]);
  const [playing, setPlaying] = useState<Track | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [initialStyle, setInitialStyle] = useState("");
  const [displayName, setDisplayName] = useState("Jayden Imel");
  const [handle, setHandle] = useState("jaydenimel");
  const [nameDraft, setNameDraft] = useState(displayName);
  const [handleDraft, setHandleDraft] = useState(handle);
  const navigate = (next: Screen) => { setScreen(next); setError(""); };
  const startCreate = (genre?: string) => { setInitialStyle(genre ?? ""); setError(""); setScreen("Create"); };
  const createTrack = async (request: GenerationRequest) => {
    setBusy(true);
    setError("");
    try {
      const result = await generateMusic(request);
      const track: Track = {
        id: result.id ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        title: result.title ?? request.title ?? "Untitled track",
        style: request.prompt,
        audioUrl: result.audio_url,
        duration: result.duration,
        createdAt: new Date().toISOString(),
        model: result.model ?? request.provider,
      };
      setTracks((current) => [track, ...current]);
      setPlaying(track);
      setScreen("Library");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Music generation failed.");
    } finally {
      setBusy(false);
    }
  };
  return <SafeAreaView style={styles.safe}>
    <StatusBar barStyle="light-content" />
    <View style={styles.topbar}><Pressable onPress={() => navigate("Home")}><Text style={styles.wordmark}><Text style={styles.brand}>v</Text> versatone</Text></Pressable><Pressable style={styles.avatarButton} onPress={() => navigate("Profile")}><Text style={styles.avatar}>J</Text><Text style={styles.avatarLabel}>Jayden</Text><Text style={styles.chevron}>⌄</Text></Pressable></View>
    {screen === "Home" && <HomeScreen tracks={tracks} onCreate={startCreate} onPlay={setPlaying} />}
    {screen === "Create" && <CreateScreen key={initialStyle} initialStyle={initialStyle} busy={busy} error={error} onGenerate={createTrack} />}
    {screen === "Library" && <LibraryScreen tracks={tracks} onCreate={() => startCreate()} onPlay={setPlaying} />}
    {screen === "Profile" && <ProfileScreen tracks={tracks} displayName={displayName} handle={handle} onNavigate={navigate} onPlay={setPlaying} />}
    {screen === "Settings" && <View style={styles.settings}><Pressable onPress={() => navigate("Profile")}><Text style={styles.back}>← Profile</Text></Pressable><Text style={styles.settingsTitle}>Settings</Text><Text style={styles.settingsCopy}>Profile details stay in this app session. Configure the music backend below. Supabase account screens can be connected when supplied in this repository.</Text><Text style={styles.fieldLabel}>Display name</Text><TextInput style={styles.field} value={nameDraft} maxLength={60} onChangeText={setNameDraft} /><Text style={styles.fieldLabel}>Handle</Text><TextInput style={styles.field} value={handleDraft} maxLength={30} autoCapitalize="none" onChangeText={(value) => setHandleDraft(value.replace(/[^a-zA-Z0-9_]/g, ""))} /><Pressable style={styles.saveProfile} onPress={() => { if (nameDraft.trim() && handleDraft.trim()) { setDisplayName(nameDraft.trim()); setHandle(handleDraft.trim()); navigate("Profile"); } }}><Text style={styles.saveProfileText}>Save profile</Text></Pressable><Text style={styles.settingRow}>Music service · Configure EXPO_PUBLIC_MUSIC_API_URL</Text><Text style={styles.settingRow}>Privacy · Tracks remain on this device during this session</Text></View>}
    {!!playing?.audioUrl && <View style={styles.player}><Pressable onPress={() => setPlaying(null)}><Text style={styles.playerIcon}>▶</Text></Pressable><View style={styles.playerInfo}><Text numberOfLines={1} style={styles.playerTitle}>{playing.title}</Text><Text numberOfLines={1} style={styles.playerStyle}>{playing.style}</Text></View><Pressable onPress={() => setPlaying(null)}><Text style={styles.playerClose}>×</Text></Pressable></View>}
    <BottomPillNav screen={screen} onNavigate={navigate} />
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#111214" },
  topbar: { height: 55, borderBottomWidth: 1, borderBottomColor: "#ffffff12", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 18 },
  wordmark: { color: "#f4eff6", fontSize: 18, fontWeight: "800" },
  brand: { color: "#d7b6f3" },
  avatarButton: { flexDirection: "row", alignItems: "center", gap: 7, backgroundColor: "#1e1e23", padding: 4, paddingRight: 10, borderRadius: 20 },
  avatar: { width: 28, height: 28, borderRadius: 15, textAlign: "center", textAlignVertical: "center", overflow: "hidden", backgroundColor: "#bc8c87", color: "#2c1f24", fontWeight: "700" },
  avatarLabel: { color: "#e3dce8", fontSize: 10 },
  chevron: { color: "#928b99", fontSize: 13 },
  settings: { flex: 1, padding: 20 },
  back: { color: "#bca2cc", fontSize: 12, marginBottom: 28 },
  settingsTitle: { color: "#f4eff6", fontSize: 27, fontWeight: "700" },
  settingsCopy: { color: "#92909a", fontSize: 12, lineHeight: 19, marginVertical: 12 },
  fieldLabel: { color: "#aaa4ae", fontSize: 11, marginTop: 10, marginBottom: 6 },
  field: { backgroundColor: "#191a1e", borderColor: "#ffffff18", borderWidth: 1, borderRadius: 9, color: "#eee9f2", padding: 11, fontSize: 12 },
  saveProfile: { alignSelf: "flex-start", backgroundColor: "#d7b6f3", borderRadius: 20, paddingHorizontal: 15, paddingVertical: 10, marginTop: 14 },
  saveProfileText: { color: "#281b31", fontSize: 11, fontWeight: "700" },
  settingRow: { color: "#cbc4d1", fontSize: 11, padding: 14, backgroundColor: "#191a1e", borderColor: "#ffffff12", borderWidth: 1, borderRadius: 12, marginTop: 8 },
  player: { position: "absolute", bottom: 89, left: 16, right: 16, height: 57, flexDirection: "row", alignItems: "center", gap: 11, backgroundColor: "#28262df0", borderColor: "#ffffff20", borderWidth: 1, borderRadius: 13, paddingHorizontal: 12 },
  playerIcon: { color: "#d7b6f3", fontSize: 16 },
  playerInfo: { flex: 1 },
  playerTitle: { color: "#f0ebf2", fontSize: 11, fontWeight: "600" },
  playerStyle: { color: "#92909a", fontSize: 9, marginTop: 3 },
  playerClose: { color: "#aaa4ae", fontSize: 20 },
});
