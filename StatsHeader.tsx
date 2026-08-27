import { StyleSheet, Text, View } from "react-native";
import { useTaskStore } from "../store/taskStore";

export default function StatsHeader() {
  const total = useTaskStore((s) => s.totalTasks());
  const completed = useTaskStore((s) => s.completedTasks());
  const pending = useTaskStore((s) => s.pendingTasks());

  return (
    <View style={styles.container}>
      <View style={styles.stat}>
        <Text style={styles.number}>{total}</Text>
        <Text style={styles.label}>Total</Text>
      </View>
      <View style={styles.stat}>
        <Text style={[styles.number, { color: "#22c55e" }]}>{completed}</Text>
        <Text style={styles.label}>Completed</Text>
      </View>
      <View style={styles.stat}>
        <Text style={[styles.number, { color: "#f59e0b" }]}>{pending}</Text>
        <Text style={styles.label}>Pending</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#1e293b",
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  stat: { alignItems: "center" },
  number: { fontSize: 22, fontWeight: "700", color: "#f8fafc" },
  label: { fontSize: 12, color: "#94a3b8", marginTop: 4 },
});
