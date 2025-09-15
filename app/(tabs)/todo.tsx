import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

export default function TodoScreen() {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [input, setInput] = useState<string>("");

  const addTodo = async () => {
    if (input.trim() === "") return;
    const newTodo = { text: input, completed: false };
    const { data } = await axios.post("http://localhost:3000/todos", newTodo);
    setTodos([...todos, data]);
    setInput("");
  };

  const getTodos = async () => {
    const { data } = await axios.get("http://localhost:3000/todos");
    setTodos(data);
  };

  const toggleCompleted = async (id: string) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;
    const updatedTodo = { ...todo, completed: !todo.completed };
    const { data } = await axios.put(
      `http://localhost:3000/todos/${id}`,
      updatedTodo
    );
    setTodos(todos.map((t) => (t.id === id ? data : t)));
  };

  const deleteTodo = async (id: string) => {
    await axios.delete(`http://localhost:3000/todos/${id}`);
    setTodos(todos.filter((t) => t.id !== id));
  };

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo List</Text>
      <TextInput
        style={styles.input}
        placeholder="Add a new todo"
        value={input}
        onChangeText={setInput}
      />
      <Button title="Add Todo" onPress={addTodo} />
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.todoRow}>
            <TouchableOpacity
              style={styles.todoTextContainer}
              onPress={() => toggleCompleted(item.id)}
            >
              <Text
                style={[
                  styles.todoText,
                  item.completed && styles.todoTextCompleted,
                ]}
              >
                {item.text}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => deleteTodo(item.id)}
              style={styles.deleteButton}
            >
              <Text style={styles.deleteIcon}>🗑️</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  todoRow: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    paddingVertical: 12,
    paddingHorizontal: 5,
    justifyContent: "space-between",
  },
  todoTextContainer: {
    flex: 1,
  },
  todoText: {
    fontSize: 18,
    color: "#333",
  },
  todoTextCompleted: {
    textDecorationLine: "line-through",
    color: "#999",
  },
  deleteButton: {
    marginLeft: 10,
    padding: 6,
    borderRadius: 6,
    backgroundColor: "#f44",
    justifyContent: "center",
    alignItems: "center",
  },
  deleteIcon: {
    fontSize: 16,
    color: "white",
  },
});
