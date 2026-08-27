import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useTaskStore } from "../store/taskStore";
import { Task } from "../types/navigation";

interface Props {
  task: Task;
  onPress: () => void;
}

export default function TaskItem({ task, onPress }: Props) {
  const toggleComplete = useTaskStore((s) => s.toggleComplete);
  const deleteTask = useTaskStore((s) => s.deleteTask);

  const priorityColor =
    task.priority === "High"
      ? "#ef4444"
      : task.priority === "Medium"
        ? "#f59e0b"
        : "#22c55e";

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.checkbox, task.completed && styles.checked]}
          onPress={() => toggleComplete(task.id)}
        >
          {task.completed && <Text style={styles.check}>✓</Text>}
        </TouchableOpacity>

        <View style={styles.content}>
          <Text
            style={[styles.title, task.completed && styles.completedTitle]}
            numberOfLines={1}
          >
            {task.title}
          </Text>
          <Text style={styles.meta}>
            Due: {new Date(task.dueDate).toLocaleDateString()} •{" "}
            <Text style={{ color: priorityColor }}>{task.priority}</Text>
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => deleteTask(task.id)}
          style={styles.deleteBtn}
        >
          <Text style={styles.deleteText}>🗑</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1e293b",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  row: { flexDirection: "row", alignItems: "center" },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#64748b",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  checked: { backgroundColor: "#22c55e", borderColor: "#22c55e" },
  check: { color: "#fff", fontWeight: "700" },
  content: { flex: 1 },
  title: { fontSize: 16, fontWeight: "600", color: "#f8fafc" },
  completedTitle: { textDecorationLine: "line-through", color: "#94a3b8" },
  meta: { fontSize: 12, color: "#94a3b8", marginTop: 4 },
  deleteBtn: { padding: 8 },
  deleteText: { fontSize: 18 },
});
