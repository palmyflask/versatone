import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { Track } from "../types/music";

interface Props {
  tracks: Track[];
  onCreate: (genre?: string) => void;
  onPlay: (track: Track) => void;
}

const genres = [
  ["Dream pop", "#9d719d"], ["Soul", "#bc775d"], ["Indie", "#66889c"],
  ["House", "#b2a25f"], ["Jazz", "#75856e"],
];

export default function HomeScreen({ tracks, onCreate, onPlay }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>YOUR NEXT SOUND STARTS HERE</Text>
        <Text style={styles.heading}>Find your{"\n"}<Text style={styles.italic}>own frequency.</Text></Text>
        <Text style={styles.description}>Turn the feeling into a song. Make something you’ve never heard before.</Text>
        <Pressable style={styles.cta} onPress={() => onCreate()}><Text style={styles.ctaText}>Try a Spin  →</Text></Pressable>
        <View style={styles.orb} />
      </View>
      <View style={styles.sectionHeader}><View><Text style={styles.eyebrow}>FIND A FREQUENCY</Text><Text style={styles.sectionTitle}>Start a Spin</Text></View></View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.discs}>
        {genres.map(([genre, color]) => <Pressable key={genre} style={styles.discButton} onPress={() => onCreate(genre)}><View style={[styles.disc, { borderColor: color }]}><View style={[styles.label, { backgroundColor: color }]}><Text style={styles.initial}>{genre[0]}</Text></View></View><Text style={styles.discText}>{genre}</Text></Pressable>)}
      </ScrollView>
      <View style={styles.sectionHeader}><View><Text style={styles.eyebrow}>MADE IN YOUR STUDIO</Text><Text style={styles.sectionTitle}>Recent tracks</Text></View><Text style={styles.count}>{tracks.length} tracks</Text></View>
      {tracks.slice(0, 5).map((track, index) => <Pressable style={styles.trackRow} key={track.id} onPress={() => onPlay(track)}><View style={[styles.cover, { backgroundColor: ["#8b698b", "#9b6b50", "#56808a", "#725a94"][index % 4] }]}><Text style={styles.coverIcon}>▶</Text></View><View style={styles.trackMeta}><Text style={styles.trackTitle}>{track.title}</Text><Text style={styles.trackStyle}>{track.style}</Text></View><Text style={styles.more}>···</Text></Pressable>)}
      {!tracks.length && <Text style={styles.empty}>Your first track is waiting. Start with a feeling or a genre.</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 18, paddingBottom: 130 },
  hero: { padding: 25, minHeight: 275, borderRadius: 20, backgroundColor: "#302837", overflow: "hidden", justifyContent: "center" },
  eyebrow: { color: "#b9a2c9", fontSize: 9, letterSpacing: 1.4, fontWeight: "700" },
  heading: { color: "#f6f1f8", fontSize: 32, fontWeight: "700", lineHeight: 37, marginTop: 16 },
  italic: { color: "#e3c2f5" },
  description: { color: "#c5bdc9", fontSize: 12, lineHeight: 18, maxWidth: 230, marginTop: 8 },
  cta: { marginTop: 17, backgroundColor: "#d7b6f3", borderRadius: 22, paddingVertical: 11, paddingHorizontal: 15, alignSelf: "flex-start" },
  ctaText: { color: "#281b31", fontWeight: "700", fontSize: 12 },
  orb: { position: "absolute", width: 150, height: 150, borderRadius: 100, backgroundColor: "#946d8c", opacity: 0.45, right: -40, top: 60 },
  sectionHeader: { marginTop: 30, marginBottom: 15, flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between" },
  sectionTitle: { color: "#f3eef5", fontSize: 20, fontWeight: "700", marginTop: 4 },
  discs: { gap: 13 },
  discButton: { width: 76, alignItems: "center", gap: 8 },
  disc: { width: 68, height: 68, borderRadius: 40, borderWidth: 6, backgroundColor: "#161619", alignItems: "center", justifyContent: "center" },
  label: { width: 24, height: 24, borderRadius: 15, alignItems: "center", justifyContent: "center" },
  initial: { color: "#fff", fontSize: 11, fontWeight: "700" },
  discText: { color: "#ccc6d0", fontSize: 10 },
  count: { color: "#92909a", fontSize: 10 },
  trackRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 10, borderTopColor: "#ffffff12", borderTopWidth: 1 },
  cover: { width: 46, height: 46, borderRadius: 9, alignItems: "center", justifyContent: "center" },
  coverIcon: { color: "#fff", fontSize: 15 },
  trackMeta: { flex: 1, gap: 4 },
  trackTitle: { color: "#f0ebf2", fontSize: 12, fontWeight: "600" },
  trackStyle: { color: "#94909b", fontSize: 10 },
  more: { color: "#a7a0ad", fontSize: 20 },
  empty: { color: "#96909b", fontSize: 12, textAlign: "center", paddingVertical: 22, lineHeight: 18 },
});
