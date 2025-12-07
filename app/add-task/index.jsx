import { View, StyleSheet, TextInput } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { FokusButton } from "../../src/components/FokusButton";
import { useState } from "react";
import TaskItem from "../../src/components/TaskItem";
import { Footer } from "../../src/components/Footer";

export default function AddTask() {
    const [task, setTask] = useState("");
    const [taskList, setTaskList] = useState([]); // cria o estado da lista de tarefas

    // metodo
    const addTask = () => {
    if (!task.trim()) return;
    setTaskList([...taskList, { id: Date.now(), title: task }]);
    setTask("");
  };

    const deleteTask = (id) => {
    setTaskList(taskList.filter(task => task.id !== id)); // O react obriga a recriar a lista, ele não altera o estado original
  };

    return(
        <View style={styles.container}>
            <View style={styles.actions}>
                <TextInput style={styles.taskInput}
                    placeholder="Digite a nova tarefa"
                    value={task}
                    onChangeText={setTask}
                />
            <FokusButton title="Adicionar Tarefa" onPress={() => {
                // Add task to the list
                addTask();
            }} />
            </View>
                            <Footer />
            <FlatList style={styles.taskList}
                    data={taskList}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                    <TaskItem 
                        text={item.title}
                        completed={item.completed}
                        onComplete={() => toggleComplete(item.id)}
                        onEdit={() => editTask(item.id, "Novo título")} // nada desenvolvido
                        onDelete={() => deleteTask(item.id)}
                    />
                    )}
                />

        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: '#021123',
    gap: 40
  },
  actions: {
    paddingVertical: 24,
    paddingHorizontal: 24,
    backgroundColor: '#14448080',
    width: '90%',
    borderRadius: 32,
    borderWidth: 2,
    borderColor: '#144480',
    gap: 18,
    alignItems: 'center',
    marginTop: 20,
  },
    
  taskInput: {
    borderColor: 'white',
    borderWidth: 1,
    borderRadius: 8,
    height: 56,
    marginTop: 10,
    paddingLeft: 10,
    width: '95%',
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
    backgroundColor: '#3871b680'
    
},
taskList: {
    width: '90%',
    borderWidth: 8,
    borderColor: '#144480',
    borderRadius: 8,
    backgroundColor: '#14448080',
},
});