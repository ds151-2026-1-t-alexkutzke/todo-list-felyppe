import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const [TempName, setTempName] = useState("");
  const [tasks, setTasks] = useState<Array<{ name: string; complete: number }>>(
    [],
  );

  const addTask = (text?: string) => {
    const value = (typeof text === "string" ? text : TempName).trim();
    if (!value) return;
    const newTask = { name: value, complete: 0 };
    setTasks((prev) => [newTask, ...prev]);
    setTempName("");
  };

  const toggleComplete = (index: number) => {
    setTasks((prev) =>
      prev.map((t, i) =>
        i === index ? { ...t, complete: t.complete === 0 ? 1 : 0 } : t,
      ),
    );
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.label}>Insira uma nova tarefa</Text>

        <TextInput
          style={styles.input}
          value={TempName}
          onChangeText={setTempName}
          placeholder="Tarefa [...]"
          maxLength={50}
          accessibilityLabel="campo nome da tarefa"
          returnKeyType="done"
          onSubmitEditing={({ nativeEvent }) => addTask(nativeEvent.text)}
          blurOnSubmit={true}
        />

        <TouchableOpacity style={styles.addButton} onPress={() => addTask()}>
          <Text style={styles.addButtonText}>ADICIONAR</Text>
        </TouchableOpacity>

        <ScrollView
          style={styles.listaTarefas}
          keyboardShouldPersistTaps="handled"
        >
          {tasks.map((tarefa, index) => (
            <View
              key={index}
              style={
                tarefa.complete === 0
                  ? styles.tarefaItem
                  : [styles.tarefaItem, styles.completeTaskBG]
              }
            >
              <TouchableOpacity
                style={
                  tarefa.complete === 0
                    ? styles.CheckBox
                    : [styles.CheckBox, styles.CheckBoxComplete]
                }
                onPress={() => toggleComplete(index)}
              >
                <Text style={styles.CheckBoxText}>
                  {tarefa.complete === 0 ? " " : "✓"}
                </Text>
              </TouchableOpacity>
              <Text
                style={
                  tarefa.complete === 0
                    ? styles.tarefaNome
                    : [styles.tarefaNome, styles.CheckBoxTextComplete]
                }
              >
                {tarefa.name}
              </Text>
            </View>
          ))}
        </ScrollView>

        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  completeTaskBG: {
    backgroundColor: "rgba(0, 255, 55, 0.52)",
  },
  CheckBoxText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
  },
  CheckBoxTextComplete: {
    textDecorationLine: "line-through",
  },
  CheckBox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.6)",
    borderRadius: 4,
    marginRight: 12,
  },
  CheckBoxComplete: {
    width: 20,
    height: 20,
    backgroundColor: "rgba(0, 255, 55, 0.93)",
    borderWidth: 1,
    borderRadius: 4,
    marginRight: 12,
    borderColor: "rgb(255, 255, 255)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  container: {
    flex: 1,
    backgroundColor: "rgba(120,120,120, 1)",
    alignItems: "center",
    justifyContent: "flex-start",
    padding: 15,
    paddingBottom: 25,
    paddingTop: 25,
  },
  label: {
    color: "#fff",
    alignSelf: "flex-start",
    textAlign: "left",
    width: "100%",
    marginBottom: 8,
    paddingLeft: 6,
    fontFamily: "Arial",
    fontSize: 20,
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    height: 48,
    backgroundColor: "#fff",
    borderRadius: 10,
    borderColor: "rgba(0,0,0,0.6)",
    borderWidth: 2,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  addButton: {
    backgroundColor: "rgba(175, 226, 255, 0.9)",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8,
    width: "100%",
    alignSelf: "center",
    marginBottom: 12,
  },
  addButtonText: {
    color: "#242424",
    fontWeight: "600",
    fontSize: 18,
    textAlign: "center",
  },
  listaTarefas: {
    width: "100%",
    marginTop: 8,
    borderRadius: 8,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    padding: 10,
  },
  tarefaItem: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginVertical: 6,
    backgroundColor: "rgba(214, 240, 255, 0.9)",
    borderWidth: 1,
    borderRadius: 8,
    borderColor: "rgba(0,0,0,0.12)",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  tarefaNome: {
    fontSize: 16,
    flex: 1,
  },
  tarefaStatus: {
    fontSize: 13,
    color: "gray",
    marginLeft: 8,
  },
});
