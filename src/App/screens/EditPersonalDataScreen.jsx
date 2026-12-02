
import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import BottomTabBar from "../components/BottomTabBar";

import { useSession } from "../context/SessionContext";
import { updateClient } from "../services/userService";

import colors from "../theme/colors";
import spacing from "../theme/spacing";

export default function EditPersonalDataScreen({ navigation }) {
  const { client, setClient } = useSession();

  const [formData, setFormData] = useState({
    nome: client?.nome || "",
    telefone: client?.telefone || "",
    email: client?.email || "",
    chavePix: client?.chavePix || "",
  });

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [feedback, setFeedback] = useState(null);

  function handleChange(field, value) {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));

    setFeedback(null);
    setSaved(false);
  }

  async function handleSave() {
    if (saving) return;

    if (
      !formData.nome.trim() ||
      !formData.telefone.trim() ||
      !formData.email.trim()
    ) {
      setFeedback({
        type: "error",
        text: "Preencha nome, telefone e e-mail.",
      });
      return;
    }

    if (!client?.clienteId) {
      setFeedback({
        type: "error",
        text: "Não foi possível identificar o cliente.",
      });
      return;
    }

    try {
      setSaving(true);
      setFeedback(null);

      const dados = {
        nome: formData.nome.trim(),
        telefone: formData.telefone.trim(),
        email: formData.email.trim(),
        chavePix: formData.chavePix.trim(),
      };

      await updateClient(client.clienteId, dados);

      setClient({
        ...client,
        ...dados,
      });

      setSaved(true);

      setFeedback({
        type: "success",
        text: "Seus dados foram atualizados com sucesso.",
      });
    } catch (error) {
      console.error("Erro ao atualizar cliente:", error);

      setFeedback({
        type: "error",
        text: "Não foi possível atualizar seus dados. Tente novamente.",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screen}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backText}>← Voltar</Text>
          </TouchableOpacity>

          <Text style={styles.title}>
            Editar dados pessoais
          </Text>

          <Text style={styles.subtitle}>
            Atualize as informações da sua conta.
          </Text>

          {feedback && (
            <View
              style={[
                styles.feedback,
                feedback.type === "success"
                  ? styles.successFeedback
                  : styles.errorFeedback,
              ]}
            >
              <Text
                style={[
                  styles.feedbackText,
                  feedback.type === "success"
                    ? styles.successText
                    : styles.errorText,
                ]}
              >
                {feedback.text}
              </Text>
            </View>
          )}

          <View style={styles.formCard}>
            <Text style={styles.inputLabel}>Nome completo</Text>
            <TextInput
              style={styles.input}
              value={formData.nome}
              onChangeText={(value) =>
                handleChange("nome", value)
              }
              placeholder="Nome completo"
              maxLength={200}
            />

            <Text style={styles.inputLabel}>Telefone</Text>
            <TextInput
              style={styles.input}
              value={formData.telefone}
              onChangeText={(value) =>
                handleChange("telefone", value)
              }
              keyboardType="phone-pad"
              placeholder="Telefone"
              maxLength={20}
            />

            <Text style={styles.inputLabel}>E-mail</Text>
            <TextInput
              style={styles.input}
              value={formData.email}
              onChangeText={(value) =>
                handleChange("email", value)
              }
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              placeholder="E-mail"
              maxLength={150}
            />

            <Text style={styles.inputLabel}>Chave Pix</Text>
            <TextInput
              style={styles.input}
              value={formData.chavePix}
              onChangeText={(value) =>
                handleChange("chavePix", value)
              }
              placeholder="Chave Pix (opcional)"
              maxLength={40}
            />

            <TouchableOpacity
              style={styles.saveButton}
              onPress={handleSave}
              disabled={saving}
            >
              {saving ? (
                <ActivityIndicator color={colors.white} />
              ) : (
                <Text style={styles.saveButtonText}>
                  Salvar alterações
                </Text>
              )}
            </TouchableOpacity>

            {saved && (
              <TouchableOpacity
                style={styles.finishButton}
                onPress={() => navigation.goBack()}
              >
                <Text style={styles.finishButtonText}>
                  Voltar aos dados pessoais
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>

        <BottomTabBar activeTab="Perfil" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.primary,
  },

  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },

  backButton: {
    marginBottom: spacing.md,
  },

  backText: {
    color: colors.primary,
    fontSize: 16,
  },

  title: {
    color: colors.primary,
    fontSize: 25,
    fontWeight: "700",
    marginBottom: spacing.xs,
  },

  subtitle: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: spacing.lg,
  },

  feedback: {
    padding: spacing.md,
    borderRadius: 8,
    marginBottom: spacing.md,
  },

  successFeedback: {
    backgroundColor: "#EAF5EC",
  },

  errorFeedback: {
    backgroundColor: "#FDECEC",
  },

  feedbackText: {
    fontSize: 13,
    fontWeight: "600",
  },

  successText: {
    color: "#287D3C",
  },

  errorText: {
    color: colors.error,
  },

  formCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: spacing.lg,
  },

  inputLabel: {
    color: colors.textPrimary,
    fontSize: 13,
    fontWeight: "600",
    marginBottom: spacing.xs,
  },

  input: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: 8,
    padding: spacing.md,
    fontSize: 14,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },

  saveButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    padding: spacing.md,
    alignItems: "center",
    marginTop: spacing.sm,
  },

  saveButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "700",
  },

  finishButton: {
    padding: spacing.md,
    alignItems: "center",
    marginTop: spacing.sm,
  },

  finishButtonText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: "700",
  },
});
