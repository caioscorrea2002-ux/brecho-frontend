
import { Text, StyleSheet, Alert } from "react-native";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";

import LabeledInput from "../components/LabeledInput";
import Button from "../components/Button";

import ScreenContainer from "../components/ScreenContainer";
import Logo from "../components/Logo";

import colors from "../theme/colors";
import spacing from "../theme/spacing";

// Formata o CPF enquanto o usuário digita
function formatarCPF(valor) {
    const numeros = valor.replace(/\D/g, "").slice(0, 11);

    return numeros
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

// Valida os dígitos verificadores do CPF
function validarCPF(cpf) {
    const numeros = cpf.replace(/\D/g, "");

    if (numeros.length !== 11) return false;
    if (/^(\d)\1{10}$/.test(numeros)) return false;

    let soma = 0;

    for (let i = 0; i < 9; i++) {
        soma += Number(numeros[i]) * (10 - i);
    }

    let primeiroDigito = (soma * 10) % 11;
    if (primeiroDigito === 10) primeiroDigito = 0;

    if (primeiroDigito !== Number(numeros[9])) return false;

    soma = 0;

    for (let i = 0; i < 10; i++) {
        soma += Number(numeros[i]) * (11 - i);
    }

    let segundoDigito = (soma * 10) % 11;
    if (segundoDigito === 10) segundoDigito = 0;

    return segundoDigito === Number(numeros[10]);
}

export default function RegisterScreen1() {
    // Dados digitados pelo usuário
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [cpf, setCpf] = useState("");
    const [senha, setSenha] = useState("");
    const [confirmaSenha, setConfirmaSenha] = useState("");

    const navigation = useNavigation();

    function avancarCadastro() {
        if (!nome.trim() || !email.trim() || !cpf || !senha || !confirmaSenha) {
            Alert.alert("Atenção", "Preencha todos os campos.");
            return;
        }

        if (!validarCPF(cpf)) {
            Alert.alert("CPF inválido", "Confira o CPF informado.");
            return;
        }

        if (senha !== confirmaSenha) {
            Alert.alert("Atenção", "As senhas não coincidem.");
            return;
        }

        navigation.navigate("registerscreen2", {
            nome,
            email,
            cpf: cpf.replace(/\D/g, ""),
            senha,
        });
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
                label="CPF"
                placeholder="000.000.000-00"
                keyboardType="numeric"
                maxLength={14}
                value={cpf}
                onChangeText={(valor) => setCpf(formatarCPF(valor))}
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
