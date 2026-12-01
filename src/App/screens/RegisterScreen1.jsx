
import { Text, StyleSheet, Alert, View, TouchableOpacity } from "react-native";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";

import LabeledInput from "../components/LabeledInput";
import Button from "../components/Button";

import ScreenContainer from "../components/ScreenContainer";
import Logo from "../components/Logo";

import colors from "../theme/colors";
import spacing from "../theme/spacing";

// Formata CPF
function formatarCPF(valor) {
    const numeros = valor.replace(/\D/g, "").slice(0, 11);

    return numeros
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

// Valida CPF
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

// Valida e-mail
function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

// Valida chave Pix
function validarChavePix(tipo, chave) {
    switch (tipo) {
        case "cpf":
            return validarCPF(chave);

        case "email":
            return validarEmail(chave);

        case "celular": {
            const numeros = chave.replace(/\D/g, "");
            return numeros.length >= 10 && numeros.length <= 13;
        }

        case "aleatoria":
            return chave.trim().length > 0;

        default:
            return false;
    }
}

// Tipos de chave Pix
const tiposPix = [
    { id: "cpf", label: "CPF" },
    { id: "email", label: "E-mail" },
    { id: "celular", label: "Celular" },
    { id: "aleatoria", label: "Aleatória" },
];

export default function RegisterScreen1() {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [cpf, setCpf] = useState("");
    const [senha, setSenha] = useState("");
    const [confirmaSenha, setConfirmaSenha] = useState("");

    // Dados da chave Pix
    const [tipoPix, setTipoPix] = useState("cpf");
    const [chavePix, setChavePix] = useState("");

    const navigation = useNavigation();

    function avancarCadastro() {
        if (
            !nome.trim() ||
            !email.trim() ||
            !cpf ||
            !senha ||
            !confirmaSenha
        ) {
            Alert.alert("Atenção", "Preencha todos os campos obrigatórios.");
            return;
        }

        if (!validarEmail(email)) {
            Alert.alert("E-mail inválido", "Digite um e-mail válido.");
            return;
        }

        if (!validarCPF(cpf)) {
            Alert.alert("CPF inválido", "Confira o CPF informado.");
            return;
        }

        if (senha.length < 6) {
            Alert.alert(
                "Senha inválida",
                "A senha deve ter pelo menos 6 caracteres."
            );
            return;
        }

        if (senha !== confirmaSenha) {
            Alert.alert("Atenção", "As senhas não coincidem.");
            return;
        }

        // A chave Pix é opcional
        if (chavePix.trim() && !validarChavePix(tipoPix, chavePix)) {
            Alert.alert(
                "Chave Pix inválida",
                "Confira o formato da chave Pix informada."
            );
            return;
        }

        navigation.navigate("registerscreen2", {
            nome: nome.trim(),
            email: email.trim().toLowerCase(),
            cpf: cpf.replace(/\D/g, ""),
            senha,

            // Dados Pix
            pixKeyType: chavePix.trim() ? tipoPix : null,
            pixKey: chavePix.trim()
                ? chavePix.trim()
                : null,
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
                label="E-mail"
                placeholder="Insira seu endereço de e-mail"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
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
                secureTextEntry
                value={senha}
                onChangeText={setSenha}
            />

            <LabeledInput
                label="Repita a senha"
                placeholder="Insira sua senha novamente"
                secureTextEntry
                value={confirmaSenha}
                onChangeText={setConfirmaSenha}
            />

            {/* Chave Pix */}
            <View style={styles.pixContainer}>
                <Text style={styles.pixTitle}>
                    Dados para recebimento
                </Text>

                <Text style={styles.pixDescription}>
                    Informe sua chave Pix para receber pagamentos.
                    Esse campo é opcional.
                </Text>

                <Text style={styles.pixLabel}>
                    Tipo de chave Pix
                </Text>

                <View style={styles.pixOptions}>
                    {tiposPix.map((tipo) => {
                        const selecionado = tipoPix === tipo.id;

                        return (
                            <TouchableOpacity
                                key={tipo.id}
                                style={[
                                    styles.pixOption,
                                    selecionado && styles.pixOptionSelected,
                                ]}
                                onPress={() => {
                                    setTipoPix(tipo.id);
                                    setChavePix("");
                                }}
                            >
                                <Text
                                    style={[
                                        styles.pixOptionText,
                                        selecionado && styles.pixOptionTextSelected,
                                    ]}
                                >
                                    {tipo.label}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                <LabeledInput
                    label="Chave Pix"
                    placeholder={
                        tipoPix === "cpf"
                            ? "Digite seu CPF"
                            : tipoPix === "email"
                            ? "Digite seu e-mail"
                            : tipoPix === "celular"
                            ? "DDD + número do celular"
                            : "Digite sua chave aleatória"
                    }
                    value={chavePix}
                    onChangeText={setChavePix}
                    keyboardType={
                        tipoPix === "cpf" || tipoPix === "celular"
                            ? "numeric"
                            : "default"
                    }
                    autoCapitalize="none"
                    autoCorrect={false}
                />
            </View>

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

    pixContainer: {
        width: "100%",
        marginTop: spacing.md,
        marginBottom: spacing.lg,
    },

    pixTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: colors.primary,
        marginBottom: spacing.sm,
    },

    pixDescription: {
        fontSize: 13,
        color: colors.textSecondary,
        lineHeight: 20,
        marginBottom: spacing.md,
    },

    pixLabel: {
        fontSize: 14,
        fontWeight: "600",
        color: colors.textPrimary,
        marginBottom: spacing.sm,
    },

    pixOptions: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
        marginBottom: spacing.md,
    },

    pixOption: {
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.inputBorder,
        backgroundColor: colors.white,
    },

    pixOptionSelected: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },

    pixOptionText: {
        color: colors.textSecondary,
        fontSize: 13,
        fontWeight: "600",
    },

    pixOptionTextSelected: {
        color: colors.white,
    },
});
