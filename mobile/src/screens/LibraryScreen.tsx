import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { Track } from "../types/music";

interface Props {
  tracks: Track[];
  onCreate: () => void;
  onPlay: (track: Track) => void;
}

const filters = ["All", "Playlists", "Spins", "Albums", "Visuals"];

export default function LibraryScreen({ tracks, onCreate, onPlay }: Props) {
  const [filter, setFilter] = useState("All");
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>YOUR COLLECTION</Text><Text style={styles.title}>Library</Text><Text style={styles.subtitle}>Every idea you’ve brought to life, in one place.</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>{filters.map((item) => <Pressable key={item} style={[styles.filter, filter === item && styles.filterSelected]} onPress={() => setFilter(item)}><Text style={[styles.filterText, filter === item && styles.filterTextSelected]}>{item}</Text></Pressable>)}</ScrollView>
      <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>Recents</Text></View>
      <View style={styles.recents}><Pressable style={styles.recentCard} onPress={onCreate}><View style={[styles.recentArt, { backgroundColor: "#3d3049" }]}><Text style={styles.recentIcon}>＋</Text></View><Text style={styles.trackTitle}>Create New</Text><Text style={styles.trackStyle}>Start a track</Text></Pressable><View style={styles.recentCard}><View style={[styles.recentArt, { backgroundColor: "#754d65" }]}><Text style={styles.recentIcon}>♥</Text></View><Text style={styles.trackTitle}>Liked Songs</Text><Text style={styles.trackStyle}>Your favorites</Text></View><View style={styles.recentCard}><View style={[styles.recentArt, { backgroundColor: "#87694a" }]}><Text style={styles.recentIcon}>◉</Text></View><Text style={styles.trackTitle}>Country</Text><Text style={styles.trackStyle}>Playlist</Text></View></View>
      <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>My songs</Text><Text style={styles.count}>{tracks.length} tracks</Text></View>
      {filter !== "All" && filter !== "Spins" ? <Text style={styles.empty}>No {filter.toLowerCase()} yet.</Text> : tracks.length ? tracks.map((track, index) => <Pressable key={track.id} style={styles.track} onPress={() => onPlay(track)}><View style={[styles.cover, { backgroundColor: ["#8b698b", "#9b6b50", "#56808a", "#725a94"][index % 4] }]}><Text style={styles.play}>▶</Text></View><View style={styles.trackInfo}><Text style={styles.trackTitle}>{track.title}</Text><Text style={styles.trackStyle}>{track.style}</Text><Text style={styles.trackStyle}>{track.model ?? "Versatone"}</Text></View></Pressable>) : <Text style={styles.empty}>Nothing here yet. Make a track and it’ll appear when ready.</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 18, paddingBottom: 130 },
  eyebrow: { color: "#b9a2c9", fontSize: 9, letterSpacing: 1.4, fontWeight: "700" },
  title: { color: "#f4eff6", fontSize: 27, fontWeight: "700", marginTop: 8 },
  subtitle: { color: "#92909a", fontSize: 12, marginTop: 6 },
  filters: { gap: 7, marginTop: 20, marginBottom: 4 },
  filter: { backgroundColor: "#202025", borderColor: "#ffffff18", borderWidth: 1, borderRadius: 20, paddingVertical: 8, paddingHorizontal: 13 },
  filterSelected: { backgroundColor: "#493957", borderColor: "#a782c0" },
  filterText: { color: "#aaa4ae", fontSize: 10 },
  filterTextSelected: { color: "#ecd8fb" },
  sectionHeader: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", marginTop: 26, marginBottom: 13 },
  sectionTitle: { color: "#f3eef5", fontWeight: "700", fontSize: 18 },
  recents: { flexDirection: "row", gap: 10 },
  recentCard: { flex: 1, minWidth: 90, backgroundColor: "#191a1e", borderColor: "#ffffff12", borderWidth: 1, borderRadius: 12, padding: 8 },
  recentArt: { height: 72, borderRadius: 8, alignItems: "center", justifyContent: "center", marginBottom: 8 },
  recentIcon: { color: "#e4c4fa", fontSize: 22 },
  trackTitle: { color: "#eee9f2", fontSize: 11, fontWeight: "600" },
  trackStyle: { color: "#92909a", fontSize: 9, marginTop: 4 },
  count: { color: "#92909a", fontSize: 10 },
  track: { flexDirection: "row", alignItems: "center", gap: 11, paddingVertical: 10, borderTopColor: "#ffffff12", borderTopWidth: 1 },
  cover: { width: 52, height: 52, borderRadius: 9, alignItems: "center", justifyContent: "center" },
  play: { color: "#fff", fontSize: 16 },
  trackInfo: { flex: 1 },
  empty: { color: "#96909b", textAlign: "center", fontSize: 12, paddingVertical: 23, lineHeight: 18 },
});
