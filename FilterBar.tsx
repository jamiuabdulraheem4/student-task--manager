import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export type FilterType = "All" | "Pending" | "Completed" | "High Priority";

interface Props {
  selected: FilterType;
  onSelect: (filter: FilterType) => void;
}

const FILTERS: FilterType[] = ["All", "Pending", "Completed", "High Priority"];

export default function FilterBar({ selected, onSelect }: Props) {
  return (
    <View style={styles.container}>
      {FILTERS.map((filter) => (
        <TouchableOpacity
          key={filter}
          style={[styles.chip, selected === filter && styles.activeChip]}
          onPress={() => onSelect(filter)}
        >
          <Text style={[styles.text, selected === filter && styles.activeText]}>
            {filter}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#1e293b",
  },
  activeChip: { backgroundColor: "#3b82f6" },
  text: { color: "#94a3b8", fontSize: 13, fontWeight: "500" },
  activeText: { color: "#fff" },
});
