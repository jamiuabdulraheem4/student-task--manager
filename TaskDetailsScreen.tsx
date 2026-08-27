import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { RootStackParamList } from './src/types/navigation';
// ... rest of your App.tsx
import { useTaskStore } from "../store/taskStore";

type DetailsRoute = RouteProp<RootStackParamList, "TaskDetails">;

export default function TaskDetailsScreen() {
  const route = useRoute<DetailsRoute>();
  const navigation = useNavigation();
  const { taskId } = route.params;

  const task = useTaskStore((s) => s.tasks.find((t) => t.id === taskId));
  const toggleComplete = useTaskStore((s) => s.toggleComplete);
  const deleteTask = useTaskStore((s) => s.deleteTask);

  if (!task) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.error}>Task not found</Text>
      </SafeAreaView>
    );
  }

  const handleDelete = () => {
    deleteTask(task.id);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{task.title}</Text>

        <View style={styles.badgeRow}>
          <View
            style={[
              styles.badge,
              {
                backgroundColor:
                  task.priority === "High"
                    ? "#ef4444"
                    : task.priority === "Medium"
                      ? "#f59e0b"
                      : "#22c55e",
              },
            ]}
          >
            <Text style={styles.badgeText}>{task.priority}</Text>
          </View>
          <View
            style={[
              styles.badge,
              { backgroundColor: task.completed ? "#22c55e" : "#64748b" },
            ]}
          >
            <Text style={styles.badgeText}>
              {task.completed ? "Completed" : "Pending"}
            </Text>
          </View>
        </View>

        <Text style={styles.label}>Description</Text>
        <Text style={styles.description}>
          {task.description || "No description provided."}
        </Text>

        <Text style={styles.label}>Due Date</Text>
        <Text style={styles.value}>
          {new Date(task.dueDate).toLocaleDateString(undefined, {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </Text>

        <Text style={styles.label}>Created</Text>
        <Text style={styles.value}>
          {new Date(task.createdAt).toLocaleString()}
        </Text>

        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: "#3b82f6" }]}
          onPress={() => toggleComplete(task.id)}
        >
          <Text style={styles.actionText}>
            Mark as {task.completed ? "Pending" : "Completed"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: "#ef4444" }]}
          onPress={handleDelete}
        >
          <Text style={styles.actionText}>Delete Task</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a" },
  content: { padding: 20 },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#f8fafc",
    marginBottom: 16,
  },
  badgeRow: { flexDirection: "row", gap: 10, marginBottom: 24 },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: { color: "#fff", fontWeight: "600", fontSize: 13 },
  label: {
    color: "#94a3b8",
    fontSize: 13,
    marginTop: 16,
    marginBottom: 4,
  },
  description: { color: "#e2e8f0", fontSize: 16, lineHeight: 24 },
  value: { color: "#f8fafc", fontSize: 16 },
  actionBtn: {
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
  },
  actionText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  error: { color: "#ef4444", textAlign: "center", marginTop: 40 },
});
