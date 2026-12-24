import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { Screen, Track } from "../types/music";

interface Props {
  tracks: Track[];
  displayName: string;
  handle: string;
  onNavigate: (screen: Screen) => void;
  onPlay: (track: Track) => void;
}

export default function ProfileScreen({ tracks, displayName, handle, onNavigate, onPlay }: Props) {
  const featured = tracks[0];
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.banner}><View style={styles.orb} /><Text style={styles.bannerText}>CREATOR SPOTLIGHT · 001</Text></View>
      <View style={styles.profileRow}><View style={styles.avatar}><Text style={styles.avatarText}>{displayName.slice(0, 1).toUpperCase()}</Text></View><View style={styles.profileInfo}><Text style={styles.name}>{displayName}</Text><Text style={styles.handle}>@{handle} · Palmy Flask Studio</Text></View><Pressable style={styles.edit} onPress={() => onNavigate("Settings")}><Text style={styles.editText}>Edit</Text></Pressable></View>
      <View style={styles.section}><Text style={styles.eyebrow}>GOOD COMPANY</Text><Text style={styles.sectionTitle}>Creators to follow</Text><View style={styles.creators}>{[["M", "Mira Sol"], ["A", "Ari North"], ["K", "Koda Bloom"]].map(([initial, name]) => <View key={name} style={styles.creator}><View style={styles.creatorAvatar}><Text style={styles.avatarTextSmall}>{initial}</Text></View><Text style={styles.creatorName}>{name}</Text><Text style={styles.handle}>electronic · soul</Text><Pressable style={styles.follow}><Text style={styles.followText}>Follow</Text></Pressable></View>)}</View></View>
      <View style={styles.section}><Text style={styles.eyebrow}>ON REPEAT</Text><Text style={styles.sectionTitle}>Featured track</Text>{featured ? <View style={styles.featured}><Pressable style={styles.featuredArt} onPress={() => onPlay(featured)}><Text style={styles.featuredSymbol}>♫</Text></Pressable><View style={styles.featuredInfo}><Text style={styles.trackTitle}>{featured.title}</Text><Text style={styles.handle}>{featured.style}</Text></View><Pressable style={styles.edit} onPress={() => onNavigate("Create")}><Text style={styles.editText}>Remix</Text></Pressable></View> : <Text style={styles.empty}>Create a song to start your creator profile.</Text>}</View>
      <Pressable style={styles.settings} onPress={() => onNavigate("Settings")}><Text style={styles.settingsText}>⚙  Profile settings</Text><Text style={styles.settingsArrow}>→</Text></Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 18, paddingBottom: 130 },
  banner: { height: 170, borderRadius: 17, backgroundColor: "#433342", overflow: "hidden", justifyContent: "flex-end", padding: 14 },
  orb: { position: "absolute", width: 180, height: 180, borderRadius: 90, backgroundColor: "#946678", right: 15, top: -35, opacity: 0.7 },
  bannerText: { color: "#e6c8dd", fontSize: 8, letterSpacing: 1.3 },
  profileRow: { flexDirection: "row", alignItems: "flex-end", marginTop: -32, marginHorizontal: 5, gap: 10 },
  avatar: { width: 68, height: 68, borderRadius: 38, borderWidth: 4, borderColor: "#111214", backgroundColor: "#bc8c87", alignItems: "center", justifyContent: "center" },
  avatarText: { color: "#2c1f24", fontSize: 24, fontWeight: "700" },
  profileInfo: { flex: 1, paddingBottom: 4 },
  name: { color: "#f4eff6", fontSize: 18, fontWeight: "700" },
  handle: { color: "#92909a", fontSize: 9, marginTop: 4 },
  edit: { borderWidth: 1, borderColor: "#ffffff30", borderRadius: 18, paddingVertical: 7, paddingHorizontal: 11, marginBottom: 4 },
  editText: { color: "#e3dce8", fontSize: 10 },
  section: { marginTop: 29 },
  eyebrow: { color: "#b9a2c9", fontSize: 9, letterSpacing: 1.3, fontWeight: "700" },
  sectionTitle: { color: "#f3eef5", fontWeight: "700", fontSize: 18, marginTop: 4, marginBottom: 12 },
  creators: { flexDirection: "row", gap: 8 },
  creator: { flex: 1, minWidth: 95, backgroundColor: "#191a1e", borderColor: "#ffffff12", borderWidth: 1, borderRadius: 12, padding: 10 },
  creatorAvatar: { width: 35, height: 35, borderRadius: 20, backgroundColor: "#77618b", alignItems: "center", justifyContent: "center", marginBottom: 8 },
  avatarTextSmall: { color: "#f4eff6", fontSize: 13, fontWeight: "700" },
  creatorName: { color: "#eee9f2", fontSize: 10, fontWeight: "600" },
  follow: { backgroundColor: "#302836", borderRadius: 15, paddingVertical: 6, alignItems: "center", marginTop: 8 },
  followText: { color: "#d9b7ef", fontSize: 9 },
  featured: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: "#191a1e", borderColor: "#ffffff12", borderWidth: 1, borderRadius: 13, padding: 10 },
  featuredArt: { width: 52, height: 52, borderRadius: 9, backgroundColor: "#755d86", alignItems: "center", justifyContent: "center" },
  featuredSymbol: { color: "#efd9ff", fontSize: 24 },
  featuredInfo: { flex: 1 },
  trackTitle: { color: "#eee9f2", fontSize: 11, fontWeight: "600" },
  empty: { color: "#96909b", textAlign: "center", fontSize: 11, paddingVertical: 16 },
  settings: { flexDirection: "row", alignItems: "center", padding: 15, borderRadius: 12, borderWidth: 1, borderColor: "#ffffff12", backgroundColor: "#191a1e", marginTop: 24 },
  settingsText: { color: "#cbc4d1", fontSize: 11, flex: 1 },
  settingsArrow: { color: "#bda1d0" },
});
