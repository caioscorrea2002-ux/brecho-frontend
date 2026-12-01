
import { useState } from "react";
import {
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";

import Button from "../components/Button";
import LabeledInput from "../components/LabeledInput";
import ScreenContainer from "../components/ScreenContainer";
import Logo from "../components/Logo";

import { getDemoClient } from "../services/userService";
import { useSession } from "../context/SessionContext";
import { ROUTES } from "../routes/routes";

import colors from "../theme/colors";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const { client, setClient } = useSession();

  async function handleLogin() {
    // Se já existe uma sessão, vai direto para a Home.
    if (client) {
      navigation.replace(ROUTES.HOME);
      return;
    }

    if (!email.trim() || !senha) {
      Alert.alert("Atenção", "Preencha o e-mail e a senha.");
      return;
    }

    // Senha fictícia utilizada somente na demonstração.
    if (senha !== "123456") {
      Alert.alert("Atenção", "E-mail ou senha incorretos.");
      return;
    }

    try {
      const demoClient = await getDemoClient();

      if (email.trim().toLowerCase() !== demoClient.email.toLowerCase()) {
        Alert.alert("Atenção", "E-mail ou senha incorretos.");
        return;
      }

      setClient(demoClient);
      navigation.replace(ROUTES.HOME);

    } catch (error) {
      console.error("Erro no login:", error);
      Alert.alert("Erro", "Não foi possível realizar o login.");
    }
  }

  return (
    <ScreenContainer>
      <Logo />

      <Text style={styles.title}>
        Faça login na sua conta
      </Text>

      <LabeledInput
        label="Email:"
        placeholder="Insira seu endereço de email:"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <LabeledInput
        label="Senha:"
        placeholder="Insira sua senha:"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      <Button
        textButton="Entrar"
        onPress={handleLogin}
      />

      <TouchableOpacity
        onPress={() => navigation.navigate(ROUTES.REGISTER_1)}
      >
        <Text style={styles.registerText}>
          Não tem conta? <Text style={styles.registerLink}>Registre-se</Text>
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
