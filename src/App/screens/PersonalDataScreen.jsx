
import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import BottomTabBar from "../components/BottomTabBar";

import { useSession } from "../context/SessionContext";
import { ROUTES } from "../routes/routes";

import colors from "../theme/colors";
import spacing from "../theme/spacing";

function formatCPF(cpf) {
  const numbers = String(cpf || "").replace(/\D/g, "");

  if (numbers.length !== 11) return cpf || "Não informado";

  return numbers.replace(
    /(\d{3})(\d{3})(\d{3})(\d{2})/,
    "$1.$2.$3-$4"
  );
}

function DataField({ label, value }) {
  return (
    <View style={styles.dataField}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>
        {value || "Não informado"}
      </Text>
    </View>
  );
}

export default function PersonalDataScreen({ navigation }) {
  const { client } = useSession();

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

          <Text style={styles.title}>Dados pessoais</Text>

          <Text style={styles.subtitle}>
            Consulte as informações cadastradas na sua conta.
          </Text>

          <View style={styles.dataCard}>
            <DataField
              label="Nome completo"
              value={client?.nome}
            />

            <DataField
              label="CPF"
              value={formatCPF(client?.cpf)}
            />

            <DataField
              label="Telefone"
              value={client?.telefone}
            />

            <DataField
              label="E-mail"
              value={client?.email}
            />

            <DataField
              label="Chave Pix"
              value={client?.chavePix}
            />
          </View>

          <TouchableOpacity
            style={styles.editButton}
            onPress={() =>
              navigation.navigate(ROUTES.EDIT_PERSONAL_DATA)
            }
          >
            <Text style={styles.editButtonText}>
              Editar dados
            </Text>
          </TouchableOpacity>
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

  dataCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: spacing.lg,
  },

  dataField: {
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.inputBorder,
  },

  label: {
    color: colors.textSecondary,
    fontSize: 12,
    marginBottom: spacing.xs,
  },

  value: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: "600",
  },

  editButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    padding: spacing.md,
    alignItems: "center",
    marginTop: spacing.lg,
  },

  editButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "700",
  },
});
