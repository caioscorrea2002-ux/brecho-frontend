
 // Componente reutilizável do botão principal
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import colors from "../theme/colors";

export default function Button({ textButton, onPress }) {
    return (
        <TouchableOpacity
            style={styles.button}
            onPress={onPress}
        >
            <Text style={styles.title}>
                {textButton ? textButton : "Enviar"}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.primary,
        borderRadius: 10,
        marginHorizontal: 20,
        marginVertical: 10,
    },
    title: {
        color: colors.white,
        textAlign: "center",
        marginVertical: 2,
        paddingVertical: 7,
    }
});
