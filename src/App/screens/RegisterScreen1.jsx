
import { useState } from "react";
import { Text, StyleSheet, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import LabeledInput from "../components/LabeledInput";
import Button from "../components/Button";
import ScreenContainer from "../components/ScreenContainer";
import Logo from "../components/Logo";

import { registerClient } from "../services/userService";
import { ROUTES } from "../routes/routes";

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

// Formata telefone
function formatarTelefone(valor) {
  const numeros = valor.replace(/\D/g, "").slice(0, 11);

  if (numeros.length === 0) return "";

  if (numeros.length <= 2) {
    return `(${numeros}`;
  }

  const ddd = numeros.slice(0, 2);
  const numero = numeros.slice(2);

  if (numero.length <= 5) {
    return `(${ddd}) ${numero}`;
  }

  return `(${ddd}) ${numero.slice(0, 5)}-${numero.slice(5)}`;
}

// Valida CPF
function validarCPF(cpf) {
  const numeros = cpf.replace(/\D/g, "");

  return numeros.length === 11;
}

// Valida e-mail
function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export default function RegisterScreen1() {
  const navigation = useNavigation();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmaSenha, setConfirmaSenha] = useState("");
  const [chavePix, setChavePix] = useState("");

  const [saving, setSaving] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [feedback, setFeedback] = useState(null);

  function showError(message) {
    setFeedback({
      type: "error",
      text: message,
    });
  }

  async function cadastrarCliente() {
    if (saving) return;

    if (
      !nome.trim() ||
      !email.trim() ||
      !cpf ||
      !telefone.trim() ||
      !senha ||
      !confirmaSenha
    ) {
      showError("Preencha todos os campos obrigatórios.");
      return;
    }

    if (nome.trim().length > 200) {
      showError("O nome deve ter no máximo 200 caracteres.");
      return;
    }

    if (!validarEmail(email) || email.trim().length > 150) {
      showError("Digite um endereço de e-mail válido.");
      return;
    }

    if (!validarCPF(cpf)) {
      showError("Confira o CPF informado.");
      return;
    }

    if (telefone.trim().length > 20) {
      showError("O telefone deve ter no máximo 20 caracteres.");
      return;
    }

    if (chavePix.trim().length > 40) {
      showError("A chave Pix deve ter no máximo 40 caracteres.");
      return;
    }

    if (senha.length < 6 || senha.length > 255) {
      showError("A senha deve ter entre 6 e 255 caracteres.");
      return;
    }

    if (senha !== confirmaSenha) {
      showError("As senhas não coincidem.");
      return;
    }

    try {
      setSaving(true);
      setFeedback(null);

      await registerClient({
        nome: nome.trim(),
        cpf: cpf.replace(/\D/g, ""),
        telefone: telefone.replace(/\D/g, ""),
        email: email.trim().toLowerCase(),
        chavePix: chavePix.trim() || null,
        senha,
      });

      setRegistered(true);
    } catch (error) {
      console.error("Erro ao cadastrar cliente:", error);

      showError(
        "Não foi possível realizar o cadastro. Verifique se o CPF ou e-mail já estão cadastrados."
      );
    } finally {
      setSaving(false);
    }
  }

  if (registered) {
    return (
      <ScreenContainer>
        <Logo />

        <View style={styles.successCard}>
          <Text style={styles.successTitle}>
            Cadastro realizado!
          </Text>

          <Text style={styles.successMessage}>
            Sua conta foi criada com sucesso. Agora você já pode entrar no Segunda Chance.
          </Text>
        </View>

        <Button
          textButton="Ir para login"
          onPress={() => navigation.replace(ROUTES.LOGIN)}
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <Logo />

      <Text style={styles.title}>
        Crie sua conta:
      </Text>

      {feedback && (
        <View style={styles.feedback}>
          <Text style={styles.feedbackText}>
            {feedback.text}
          </Text>
        </View>
      )}

      <LabeledInput
        label="Nome"
        placeholder="Digite seu nome completo"
        value={nome}
        onChangeText={setNome}
        maxLength={200}
      />

      <LabeledInput
        label="E-mail"
        placeholder="Insira seu endereço de e-mail"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        value={email}
        onChangeText={setEmail}
        maxLength={150}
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
        label="Telefone"
        placeholder="(21) 99999-9999"
        keyboardType="numeric"
        maxLength={15}
        value={telefone}
        onChangeText={(valor) =>
          setTelefone(formatarTelefone(valor))
        }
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
          Informe sua chave Pix para receber pagamentos. Esse campo é opcional.
        </Text>

        <Text style={styles.pixInstruction}>
          Se sua chave for o CPF, e-mail ou telefone já informado acima, escreva apenas CPF, EMAIL ou TELEFONE. Caso seja outra chave, informe o dado correspondente.
        </Text>

        <LabeledInput
          label="Chave Pix"
          placeholder="Ex.: CPF, EMAIL, TELEFONE ou outra chave"
          value={chavePix}
          onChangeText={setChavePix}
          maxLength={40}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      <Button
        textButton={saving ? "Cadastrando..." : "Criar conta"}
        onPress={cadastrarCliente}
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

  feedback: {
    backgroundColor: "#FDECEC",
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.md,
  },

  feedbackText: {
    color: colors.error,
    fontSize: 13,
    fontWeight: "600",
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

  pixInstruction: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: spacing.md,
  },

  successCard: {
    backgroundColor: "#EAF5EC",
    borderRadius: 12,
    padding: spacing.lg,
    marginVertical: spacing.xl,
  },

  successTitle: {
    color: "#287D3C",
    fontSize: 21,
    fontWeight: "700",
    marginBottom: spacing.sm,
  },

  successMessage: {
    color: "#287D3C",
    fontSize: 14,
    lineHeight: 21,
  },
});
