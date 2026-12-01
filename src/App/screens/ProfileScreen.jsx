
import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import BottomTabBar from "../components/BottomTabBar";

import colors from "../theme/colors";
import spacing from "../theme/spacing";

const profileOptions = [
  {
    id: "personal",
    icon: "👤",
    title: "Dados pessoais",
    subtitle: "Nome, e-mail e telefone",
  },
  {
    id: "address",
    icon: "📍",
    title: "Meus endereços",
    subtitle: "Gerencie seus endereços",
  },
  {
    id: "orders",
    icon: "🛍️",
    title: "Minhas compras",
    subtitle: "Acompanhe seus pedidos",
  },
  {
    id: "settings",
    icon: "⚙️",
    title: "Configurações",
    subtitle: "Preferências da conta",
  },
];

export default function ProfileScreen({ navigation }) {
  // Dados temporários até a integração com o backend
  const user = {
    name: "Nome do usuário",
    email: "usuario@email.com",
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screen}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Text style={styles.headerTitle}>Meu perfil</Text>

          {/* Informações do usuário */}
          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>👤</Text>
            </View>

            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>

            <TouchableOpacity
              style={styles.editButton}
              onPress={() => console.log("Editar perfil")}
            >
              <Text style={styles.editButtonText}>
                Editar perfil
              </Text>
            </TouchableOpacity>
          </View>

          {/* Opções */}
          <Text style={styles.sectionTitle}>Minha conta</Text>

          <View style={styles.optionsContainer}>
            {profileOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={styles.option}
                onPress={() =>
                  console.log("Opção selecionada:", option.id)
                }
              >
                <View style={styles.optionIcon}>
                  <Text style={styles.iconText}>
                    {option.icon}
                  </Text>
                </View>

                <View style={styles.optionInfo}>
                  <Text style={styles.optionTitle}>
                    {option.title}
                  </Text>

                  <Text style={styles.optionSubtitle}>
                    {option.subtitle}
                  </Text>
                </View>

                <Text style={styles.arrow}>›</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Sair */}
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={() => console.log("Sair da conta")}
          >
            <Text style={styles.logoutText}>Sair da conta</Text>
          </TouchableOpacity>

          <Text style={styles.version}>
            Segunda Chance • Versão 1.0.0
          </Text>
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

  scrollContent: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },

  headerTitle: {
    fontSize: 25,
    fontWeight: "700",
    color: colors.primary,
    marginBottom: spacing.lg,
  },

  profileCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: spacing.lg,
    alignItems: "center",
    marginBottom: spacing.xl,
  },

  avatar: {
    width: 85,
    height: 85,
    borderRadius: 45,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },

  avatarText: {
    fontSize: 38,
  },

  userName: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: "700",
  },

  userEmail: {
    color: colors.textSecondary,
    fontSize: 13,
    marginTop: 5,
  },

  editButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 25,
    marginTop: spacing.md,
  },

  editButtonText: {
    color: colors.white,
    fontWeight: "600",
    fontSize: 13,
  },

  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 19,
    fontWeight: "700",
    marginBottom: spacing.md,
  },

  optionsContainer: {
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
  },

  option: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.inputBorder,
  },

  optionIcon: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },

  iconText: {
    fontSize: 19,
  },

  optionInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },

  optionTitle: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: "600",
  },

  optionSubtitle: {
    color: colors.textSecondary,
    fontSize: 11,
    marginTop: 4,
  },

  arrow: {
    fontSize: 25,
    color: colors.accent,
  },

  logoutButton: {
    padding: spacing.md,
    alignItems: "center",
    marginTop: spacing.lg,
  },

  logoutText: {
    color: colors.error,
    fontSize: 14,
    fontWeight: "700",
  },

  version: {
    textAlign: "center",
    color: colors.textSecondary,
    fontSize: 11,
    marginTop: spacing.md,
  },
});
