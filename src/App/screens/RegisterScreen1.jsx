
import { Text, StyleSheet, Alert } from "react-native";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";

import LabeledInput from "../components/LabeledInput";
import Button from "../components/Button";

import ScreenContainer from "../components/ScreenContainer";
import Logo from "../components/Logo";

import colors from "../theme/colors";
import spacing from "../theme/spacing";

export default function RegisterScreen1() {
    // Armazena os dados digitados pelo usuário
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [confirmaSenha, setConfirmaSenha] = useState("");

    // Permite navegar entre as telas
    const navigation = useNavigation();

    // Valida os campos antes de avançar
    function avancarCadastro() {
        if (!nome || !email || !senha || !confirmaSenha) {
            Alert.alert("Atenção", "Preencha todos os campos.");
            return;
        }

        if (senha !== confirmaSenha) {
            Alert.alert("Atenção", "As senhas não coincidem.");
            return;
        }

        navigation.navigate("registerscreen2");
    }

    return (
        <ScreenContainer>
            <Logo />

            <Text style={styles.title}>
                Insira alguns dados básicos:
            </Text>

            <LabeledInput
                label="Nome"
                placeholder="Digite seu nome completo"
                value={nome}
                onChangeText={setNome}
            />

            <LabeledInput
                label="Email"
                placeholder="Insira seu endereço de email"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
            />

            <LabeledInput
                label="Crie uma senha"
                placeholder="Insira sua senha"
                secureTextEntry={true}
                value={senha}
                onChangeText={setSenha}
            />

            <LabeledInput
                label="Repita a senha"
                placeholder="Insira sua senha novamente"
                secureTextEntry={true}
                value={confirmaSenha}
                onChangeText={setConfirmaSenha}
            />

            <Button
                textButton="Avançar"
                onPress={avancarCadastro}
            />
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    title: {
        textAlign: "center",
        fontSize: 22,
        color: colors.textSecondary,
        marginBottom: spacing.xl,
    },
});
