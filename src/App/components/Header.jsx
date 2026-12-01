
import React from "react";

import {View,Text,Image,StyleSheet,TouchableOpacity,} from "react-native";

import colors from "../theme/colors";
import spacing from "../theme/spacing";

export default function Header() {
  return (
    <View style={styles.container}>

      <TouchableOpacity style={styles.iconButton}>
        <Text style={styles.icon}>☰</Text>
      </TouchableOpacity>

      <View style={styles.logoContainer}>
        <Image
          source={require("../../../assents/imagens/logo.png")}
          style={styles.logoImage}
          resizeMode="contain"
        />
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.iconButton}>
          <Text style={styles.icon}>⌕</Text>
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
    backgroundColor: "#BFC8D9",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },

  iconButton: {
    padding: spacing.xs,
  },

  icon: {
    color: "#3D5A80",
    fontSize: 35,
  },

  logoContainer: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },

  logoImage: {
    width: 150,
    height: 55,
  },

  actions: {
    flexDirection: "row",
    alignItems: "center",
  },
});
