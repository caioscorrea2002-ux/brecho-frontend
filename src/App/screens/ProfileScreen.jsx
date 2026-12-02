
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

import { useSession } from "../context/SessionContext";
import { ROUTES } from "../routes/routes";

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
    id: "reservations",
    icon: "🛍️",
    title: "Minhas reservas",
    subtitle: "Acompanhe suas peças reservadas",
  },
];

export default function ProfileScreen({ navigation }) {
  const { client, logout } = useSession();

  const user = {
    name: client?.nome || client?.clienteNome || "Cliente",
    email: client?.email || client?.clienteEmail || "",
  };

  function handleOptionPress(option) {
    if (option.id === "reservations") {
      navigation.navigate(ROUTES.RESERVATIONS);
      return;
    }

    if (option.id === "personal") {
      navigation.navigate(ROUTES.PERSONAL_DATA);
    }
  }

  function handleLogout() {
    logout();

    navigation.reset({
      index: 0,
      routes: [{ name: ROUTES.LOGIN }],
    });
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screen}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Text style={styles.headerTitle}>Meu perfil</Text>

          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>👤</Text>
            </View>

            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
          </View>

          <Text style={styles.sectionTitle}>Minha conta</Text>

          <View style={styles.optionsContainer}>
            {profileOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={styles.option}
                onPress={() => handleOptionPress(option)}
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

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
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
