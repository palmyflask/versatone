import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Screen } from "../types/music";

interface Props {
  screen: Screen;
  onNavigate: (screen: Screen) => void;
}

const items: Array<{ name: Screen; symbol: string }> = [
  { name: "Home", symbol: "⌂" },
  { name: "Create", symbol: "+" },
  { name: "Library", symbol: "▤" },
];

export default function BottomPillNav({ screen, onNavigate }: Props) {
  return (
    <View style={styles.bar}>
      {items.map((item) => (
        <Pressable key={item.name} style={styles.item} onPress={() => onNavigate(item.name)}>
          <Text style={[styles.symbol, screen === item.name && styles.selected]}>{item.symbol}</Text>
          <Text style={[styles.label, screen === item.name && styles.selected]}>{item.name}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { position: "absolute", bottom: 18, alignSelf: "center", flexDirection: "row", backgroundColor: "#28262deF", borderColor: "#ffffff22", borderWidth: 1, borderRadius: 40, paddingHorizontal: 9, paddingVertical: 6, gap: 8 },
  item: { minWidth: 82, alignItems: "center", justifyContent: "center", gap: 2, paddingVertical: 4 },
  symbol: { color: "#aaa5b1", fontSize: 20, lineHeight: 23 },
  label: { color: "#aaa5b1", fontSize: 10 },
  selected: { color: "#dfc4f5" },
});
