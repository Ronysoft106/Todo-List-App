import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Keyboard,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([
    { id: "1", text: "Create a new portfolio site", completed: false },
    { id: "2", text: "This is sample todo", completed: false },
    { id: "3", text: "Redesign website", completed: false },
  ]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks((prev) => [
      ...prev,
      { id: Date.now().toString(), text: task.trim(), completed: false },
    ]);
    setTask("");
    Keyboard.dismiss();
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((item) => item.id !== id));
  };

  const clearAll = () => setTasks([]);

  const toggleTaskCompleted = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Todo App</Text>

        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Add your new todo"
            placeholderTextColor="#888"
            value={task}
            onChangeText={setTask}
            style={styles.input}
          />
          <TouchableOpacity style={styles.addButton} onPress={addTask}>
            <Ionicons name="add" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          style={styles.list}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              style={styles.todoItem}
              onPress={() => toggleTaskCompleted(item.id)}
            >
              <Text
                style={[
                  styles.todoText,
                  {
                    textDecorationLine: item.completed ? "line-through" : "none",
                    color: item.completed ? "#888" : "#222",
                  },
                ]}
              >
                {index + 1}. {item.text}
              </Text>
              <TouchableOpacity
                onPress={() => deleteTask(item.id)}
                style={styles.deleteButton}
              >
                <Ionicons name="trash" size={20} color="#fff" />
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />

        <View style={styles.footer}>
          <Text style={styles.pendingText}>
            You have {tasks.length} pending {tasks.length === 1 ? "task" : "tasks"}
          </Text>
          <TouchableOpacity style={styles.clearButton} onPress={clearAll}>
            <Text style={styles.clearText}>Clear All</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1cb98f",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "130%",
    maxWidth: 390,
    backgroundColor: "rgba(255,255,255,0.85)",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 15,
    textAlign: "center",
    color: "#222",
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 15,
  },
  input: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: "#222",
  },
  addButton: {
    backgroundColor: "#6b4cbf",
    marginLeft: 10,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 14,
  },
  list: {
    maxHeight: 200,
    marginBottom: 15,
  },
  todoItem: {
    backgroundColor: "#eee",
    padding: 12,
    borderRadius: 6,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  todoText: {
    fontSize: 16,
    flex: 1,
  },
  deleteButton: {
    backgroundColor: "#d43f3f",
    padding: 8,
    borderRadius: 6,
    marginLeft: 10,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  pendingText: {
    color: "#333",
    fontSize: 14,
  },
  clearButton: {
    backgroundColor: "#6b4cbf",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  clearText: {
    color: "#fff",
    fontWeight: "700",
  },
});