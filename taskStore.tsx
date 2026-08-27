import { create } from "zustand";
import { Task } from "../types/navigation";

interface TaskState {
  tasks: Task[];
  addTask: (task: Omit<Task, "id" | "completed" | "createdAt">) => void;
  toggleComplete: (id: string) => void;
  deleteTask: (id: string) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;

  // Derived statistics
  totalTasks: () => number;
  completedTasks: () => number;
  pendingTasks: () => number;
  highPriorityTasks: () => number;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],

  addTask: (taskData) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString() + Math.random().toString(36).slice(2),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    set((state) => ({ tasks: [newTask, ...state.tasks] }));
  },

  toggleComplete: (id) => {
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    }));
  },

  deleteTask: (id) => {
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    }));
  },

  updateTask: (id, updates) => {
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, ...updates } : task,
      ),
    }));
  },

  totalTasks: () => get().tasks.length,
  completedTasks: () => get().tasks.filter((t) => t.completed).length,
  pendingTasks: () => get().tasks.filter((t) => !t.completed).length,
  highPriorityTasks: () =>
    get().tasks.filter((t) => t.priority === "High" && !t.completed).length,
}));
