
import { View, Text, TextInput, StyleSheet } from "react-native";
import colors from "../theme/colors";

export default function LabeledInput({
    label,
    value,
    onChangeText,
    placeholder,
    secureTextEntry = false,
    keyboardType = "default",
    ...props
}) {
    return (
        <View style={styles.wrapper}>
            <Text style={styles.label}>
                {label}
            </Text>

            <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={colors.placeholder}
                secureTextEntry={secureTextEntry}
                keyboardType={keyboardType}
                {...props}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        width: "100%",
        marginBottom: 14,
    },
    label: {
        marginBottom: 6,
        color: colors.textPrimary,
        fontSize: 14,
        fontWeight: "600",
    },
    input: {
        backgroundColor: colors.inputBackground,
        borderRadius: 10,
        borderColor: colors.inputBorder,
        borderWidth: 1,

        shadowColor: "#000",
        shadowOffset: { width: 1, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,

        fontSize: 14,
        color: colors.textPrimary,

        paddingHorizontal: 14,
        paddingVertical: 12,
    },
});
