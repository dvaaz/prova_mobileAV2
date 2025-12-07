import { Pressable, StyleSheet } from "react-native";
import { View, Text } from "react-native";
import { IconCheck, IconPencil, IconTrash} from "../Icons"
import { useState } from "react";

// Componente que recebe status de conclusão e texto da tarefa
export default function TaskItem( {text, onDelete}) {
      const [checked, setChecked] = useState(false); // trazendo a funcionalidade para armazenar o estado de cor da tarega
    return (
        <View style={styles.container}>
            <Pressable onPress={() => setChecked(!checked)}> 
                <IconCheck checked={checked} /> {/* Icone para ação de completar */} 
            </Pressable>

            <Text style={styles.text}>
                {text}
            </Text>

            <Pressable>
                <IconPencil />  {/* Icone para ação de editar */}                 
            </Pressable>

            <Pressable onPress={onDelete}>
                <IconTrash />   {/* Icone para ação de excluir */}
            </Pressable>
        </View>
    )   
}

// Declaração dos estilos usados no card
const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: "#98A0A8",
        paddingHorizontal: 8,
        paddingVertical: 18,
        justifyContent: 'space-between',
        borderRadius: 8,  
    },
    text: {
        color: "#021123",
        fontSize: 18,
    }
})
