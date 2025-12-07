import { View, Text } from "react-native";
import TaskItem from "../../src/components/TaskItem";
import { FlatList } from "react-native-gesture-handler";

export default function Tasks() {
    return(
        <View>
            <Text> Página para listar tarefas</Text>
<FlatList>
    <TaskItem text="Tarefa 1"/>
</FlatList>
        </View>
    )
}