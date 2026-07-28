import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import {
  FlatList,
  Keyboard,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const dueDateRegex = /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/(20\d{2})$/;

export default function App() {
  const [courseCode, setCourseCode] = useState("");
  const [courseName, setCourseName] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [taskTitle, setTaskTitle] = useState("");
  const [errorText, setErrorText] = useState("");
  const [tasks, setTasks] = useState([]);

  const completedCount = useMemo(
    () => tasks.filter((task) => task.done).length,
    [tasks],
  );

  const addTask = () => {
    const trimmedCourse = courseCode.trim();
    const trimmedName = courseName.trim();
    const trimmedDate = dueDate.trim();
    const trimmedTitle = taskTitle.trim();

    if (!trimmedCourse || !trimmedName || !trimmedDate || !trimmedTitle) {
      setErrorText("Please fill in all fields before adding a task.");
      return;
    }

    if (!dueDateRegex.test(trimmedDate)) {
      setErrorText("Due date must use MM/DD/YYYY format, e.g. 07/20/2026.");
      return;
    }

    setTasks((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        courseCode: trimmedCourse,
        courseName: trimmedName,
        dueDate: trimmedDate,
        title: trimmedTitle,
        done: false,
      },
    ]);

    setCourseCode("");
    setCourseName("");
    setDueDate("");
    setTaskTitle("");
    setErrorText("");
    Keyboard.dismiss();
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  };

  const removeTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const renderTask = ({ item }) => (
    <View style={[styles.taskCard, item.done && styles.taskDoneCard]}>
      <View style={styles.taskDetails}>
        <View style={styles.taskHeader}>
          <Text style={styles.courseCode}>{item.courseCode}</Text>
          <Text style={styles.dueDate}>{item.dueDate}</Text>
        </View>
        <Text style={[styles.taskTitle, item.done && styles.taskDoneText]}>
          {item.title}
        </Text>
        <Text style={styles.courseName}>{item.courseName}</Text>
      </View>
      <View style={styles.taskActions}>
        <TouchableOpacity
          style={[styles.statusButton, item.done && styles.statusButtonDone]}
          onPress={() => toggleTask(item.id)}
        >
          <Text style={styles.statusText}>{item.done ? "Done" : "Mark"}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => removeTask(item.id)}
        >
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Course Task Manager</Text>
        <Text style={styles.subtitle}>
          Enter course number, course name, due date, and task title.
        </Text>
      </View>

      <View style={styles.formGroup}>
        <TextInput
          style={styles.input}
          placeholder="Course number e.g. WDD130"
          placeholderTextColor="#7f8c8d"
          value={courseCode}
          onChangeText={(value) => {
            setCourseCode(value);
            setErrorText("");
          }}
          returnKeyType="next"
        />
        <TextInput
          style={styles.input}
          placeholder="Course name e.g. Web Development"
          placeholderTextColor="#7f8c8d"
          value={courseName}
          onChangeText={(value) => {
            setCourseName(value);
            setErrorText("");
          }}
          returnKeyType="next"
        />
        <TextInput
          style={styles.input}
          placeholder="Due date e.g. 07/20/2026"
          placeholderTextColor="#7f8c8d"
          value={dueDate}
          onChangeText={(value) => {
            setDueDate(value);
            setErrorText("");
          }}
          returnKeyType="next"
        />
        <TextInput
          style={styles.input}
          placeholder="Task title e.g. Finish lab assignment"
          placeholderTextColor="#7f8c8d"
          value={taskTitle}
          onChangeText={(value) => {
            setTaskTitle(value);
            setErrorText("");
          }}
          onSubmitEditing={addTask}
          returnKeyType="done"
        />
        {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>Add Task</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.summaryRow}>
        <Text style={styles.summaryText}>Tasks: {tasks.length}</Text>
        <Text style={styles.summaryText}>Done: {completedCount}</Text>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderTask}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No course tasks yet. Add one above.
          </Text>
        }
      />

      <StatusBar style={Platform.OS === "ios" ? "dark" : "auto"} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f9fc",
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "android" ? 28 : 0,
  },
  header: {
    marginBottom: 18,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    color: "#475569",
    lineHeight: 22,
  },
  formGroup: {
    gap: 12,
    marginBottom: 16,
  },
  input: {
    height: 48,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#d1d5db",
    color: "#111827",
  },
  errorText: {
    color: "#b91c1c",
    marginBottom: 8,
    fontSize: 14,
  },
  addButton: {
    height: 48,
    borderRadius: 12,
    backgroundColor: "#1d4ed8",
    justifyContent: "center",
    alignItems: "center",
  },
  addButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  summaryText: {
    color: "#475569",
    fontSize: 15,
  },
  list: {
    paddingBottom: 32,
  },
  emptyText: {
    color: "#64748b",
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
  },
  taskCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  taskDoneCard: {
    backgroundColor: "#eef2ff",
    borderColor: "#c7d2fe",
  },
  taskDetails: {
    marginBottom: 12,
  },
  taskHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  courseCode: {
    fontWeight: "700",
    color: "#1d4ed8",
    fontSize: 15,
  },
  dueDate: {
    fontSize: 13,
    color: "#475569",
  },
  taskTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: "#0f172a",
    marginBottom: 4,
  },
  courseName: {
    fontSize: 14,
    color: "#475569",
  },
  taskActions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statusButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "#22c55e",
  },
  statusButtonDone: {
    backgroundColor: "#0f766e",
  },
  statusText: {
    color: "#ffffff",
    fontWeight: "700",
  },
  deleteButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "#ef4444",
  },
  deleteText: {
    color: "#ffffff",
    fontWeight: "700",
  },
});
