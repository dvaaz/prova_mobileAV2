import { View, Text } from 'react-native';
import { styles } from './styles';

export const  Footer = () => { // Inicial do component como PascalCase
return (
    <View style={styles.footer}>
            <Text style={styles.footerText}>
            Projeto fictício e sem fins comerciais.
            </Text>
            <Text style={styles.footerText}>
            Desenvolvido por Aluno do Tio Will. 
            </Text>
        </View>
)}