
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import colors from "../theme/colors";

const tabs = [
  { label: "Início", icon: "⌂", route: "Home" },
  { label: "Categorias", icon: "▦", route: "Categories" },
  { label: "Favoritos", icon: "♡", route: "Favorites" },
  { label: "Perfil", icon: "♙", route: "Profile" },
];

export default function BottomTabBar({
  activeTab = "Home",
  onNavigate,
}) {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const active = activeTab === tab.route;

        return (
          <TouchableOpacity
            key={tab.route}
            style={styles.tab}
            onPress={() => onNavigate?.(tab.route)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.icon,
                active && styles.activeIcon,
              ]}
            >
              {tab.icon}
            </Text>

            <Text
              style={[
                styles.label,
                active && styles.activeLabel,
              ]}
            >
              {tab.label}
            </Text>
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
    paddingVertical: 10,
    paddingBottom: 12,
    justifyContent: "space-around",
  },

  tab: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },

  icon: {
    fontSize: 23,
    color: colors.textSecondary,
  },

  activeIcon: {
    color: colors.primary,
  },

  label: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 4,
  },

  activeLabel: {
    color: colors.primary,
    fontWeight: "700",
  },
});
