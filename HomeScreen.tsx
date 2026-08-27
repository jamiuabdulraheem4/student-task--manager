import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useMemo, useState } from "react";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { RootStackParamList } from '../types/navigation';
import FilterBar, { FilterType } from "../components/FilterBar";
import SearchBar from "../components/SearchBar";
import StatsHeader from "../components/StatsHeader";
import TaskItem from "../components/TaskItem";
import { useAuthStore } from "../store/authStore";
import { useTaskStore } from "../store/taskStore";

type NavProp = NativeStackNavigationProp<RootStackParamList, "Home">;

export default function HomeScreen() {
  const navigation = useNavigation<NavProp>();
  const tasks = useTaskStore((s) => s.tasks);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  // Local UI state
  const [searchText, setSearchText] = useState("");
  const [filter, setFilter] = useState<FilterType>("All");

  const filteredTasks = useMemo(() => {
    let result = tasks;

    if (searchText.trim()) {
      const q = searchText.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q),
      );
    }

    switch (filter) {
      case "Pending":
        result = result.filter((t) => !t.completed);
        break;
      case "Completed":
        result = result.filter((t) => t.completed);
        break;
      case "High Priority":
        result = result.filter((t) => t.priority === "High");
        break;
    }

    return result;
  }, [tasks, searchText, filter]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>
            Hello, {user?.name?.split(" ")[0]} 👋
          </Text>
          <Text style={styles.heading}>Your Tasks</Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => navigation.navigate("AddTask")}
          >
            <Text style={styles.addBtnText}>+ Add</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>

      <StatsHeader />
      <SearchBar value={searchText} onChangeText={setSearchText} />
      <FilterBar selected={filter} onSelect={setFilter} />

      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onPress={() =>
              navigation.navigate("TaskDetails", { taskId: item.id })
            }
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No tasks found. Add one!</Text>
        }
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", paddingHorizontal: 16 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginVertical: 16,
  },
  greeting: { color: "#94a3b8", fontSize: 14 },
  heading: { fontSize: 26, fontWeight: "700", color: "#f8fafc" },
  headerActions: { alignItems: "flex-end", gap: 8 },
  addBtn: {
    backgroundColor: "#3b82f6",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  addBtnText: { color: "#fff", fontWeight: "600" },
  logoutBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  logoutText: { color: "#ef4444", fontSize: 13, fontWeight: "600" },
  empty: { textAlign: "center", color: "#64748b", marginTop: 40, fontSize: 16 },
});
