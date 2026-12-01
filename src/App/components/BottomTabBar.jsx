
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { useNavigation } from "@react-navigation/native";

import { ROUTES } from "../routes/routes";
import colors from "../theme/colors";

const tabs = [
  {
    label: "Home",
    icon: "⌂",
    route: ROUTES.HOME,
  },
  {
    label: "Categorias",
    icon: "▦",
    route: ROUTES.CATEGORIES,
  },
  {
    label: "Perfil",
    icon: "♙",
    route: ROUTES.PROFILE,
  },
];

export default function BottomTabBar({ activeTab }) {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.label;

        return (
          <TouchableOpacity
            key={tab.label}
            style={styles.tab}
            activeOpacity={0.7}
            onPress={() => {
              if (!isActive) {
                navigation.navigate(tab.route);
              }
            }}
          >
            <Text
              style={[
                styles.icon,
                isActive && styles.activeIcon,
              ]}
            >
              {tab.icon}
            </Text>

            <Text
              style={[
                styles.label,
                isActive && styles.activeLabel,
              ]}
            >
              {tab.label}
            </Text>

            {isActive && <View style={styles.activeIndicator} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.inputBorder,
    paddingTop: 9,
    paddingBottom: 8,
    justifyContent: "space-around",
  },

  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },

  icon: {
    fontSize: 25,
    color: colors.textSecondary,
  },

  activeIcon: {
    color: colors.primary,
  },

  label: {
    fontSize: 11,
    color: colors.textSecondary,
  },

  activeLabel: {
    color: colors.primary,
    fontWeight: "700",
  },

  activeIndicator: {
    width: 18,
    height: 3,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginTop: 3,
  },
});
