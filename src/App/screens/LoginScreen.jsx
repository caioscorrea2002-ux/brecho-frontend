
import { useState } from "react";
import {
  Text,
  StyleSheet,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from "react-native";

import Button from "../components/Button";
import LabeledInput from "../components/LabeledInput";
import ScreenContainer from "../components/ScreenContainer";
import Logo from "../components/Logo";

import { loginClient } from "../services/userService";
import { useSession } from "../context/SessionContext";
import { ROUTES } from "../routes/routes";

import colors from "../theme/colors";
import spacing from "../theme/spacing";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const { client, setClient } = useSession();

  async function handleLogin() {
    if (loading) return;

    if (client) {
      navigation.replace(ROUTES.HOME);
      return;
    }

    if (!email.trim() || !senha) {
      setFeedback({
        type: "error",
        text: "Preencha o e-mail e a senha.",
      });
      return;
    }

    try {
      setLoading(true);
      setFeedback(null);

      const authenticatedClient = await loginClient(
        email.trim().toLowerCase(),
        senha
      );

      setClient(authenticatedClient);

      navigation.replace(ROUTES.HOME);

    } catch (error) {
      console.error("Erro no login:", error);

      setFeedback({
        type: "error",
        text: error.message === "E-mail ou senha incorretos."
          ? error.message
          : "Não foi possível realizar o login. Verifique sua conexão com a API.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScreenContainer>
      <Logo />

      <Text style={styles.title}>
        Faça login na sua conta
      </Text>

      {feedback && (
        <View style={styles.feedback}>
          <Text style={styles.feedbackText}>
            {feedback.text}
          </Text>
        </View>
      )}

      <LabeledInput
        label="Email:"
        placeholder="Insira seu endereço de email:"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />

      <LabeledInput
        label="Senha:"
        placeholder="Insira sua senha:"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      <Button
        textButton={loading ? "Entrando..." : "Entrar"}
        onPress={handleLogin}
      />

      {loading && (
        <ActivityIndicator
          color={colors.primary}
          style={styles.loader}
        />
      )}

      <TouchableOpacity
        onPress={() => navigation.navigate(ROUTES.REGISTER_1)}
      >
        <Text style={styles.registerText}>
          Não tem conta?{" "}
          <Text style={styles.registerLink}>
            Registre-se
          </Text>
        </Text>
      </TouchableOpacity>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    color: "#6B6E71",
    marginBottom: 26,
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

  loader: {
    marginTop: spacing.sm,
  },

  registerText: {
    textAlign: "center",
    color: colors.textSecondary,
    fontSize: 14,
    marginTop: 16,
  },

  registerLink: {
    color: colors.primary,
    fontWeight: "700",
  },
});
