
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import colors from "../theme/colors";
import spacing from "../theme/spacing";

export default function Header() {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.iconButton}>
        <Text style={styles.icon}>☰</Text>
      </TouchableOpacity>

      <View style={styles.logoContainer}>
        <Text style={styles.logo}>Segunda Chance</Text>
        <Text style={styles.subtitle}>
          MODA COM NOVOS PROPÓSITOS
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.iconButton}>
          <Text style={styles.icon}>⌕</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconButton}>
          <Text style={styles.icon}>♧</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },

  iconButton: {
    padding: spacing.xs,
  },

  icon: {
    color: colors.white,
    fontSize: 25,
  },

  logoContainer: {
    alignItems: "center",
    flex: 1,
  },

  logo: {
    color: colors.white,
    fontSize: 20,
    fontWeight: "bold",
  },

  subtitle: {
    color: colors.white,
    fontSize: 9,
    letterSpacing: 1.5,
    marginTop: 3,
  },

  actions: {
    flexDirection: "row",
    alignItems: "center",
  },
});
