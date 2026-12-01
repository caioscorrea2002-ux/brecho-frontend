
import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import colors from "../theme/colors";

export default function CategoryCard({
  title,
  image,
  onPress,
}) {
  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.85}
      onPress={onPress}
    >
      {image ? (
        <Image
          source={image}
          style={styles.image}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={styles.placeholderText}>
            {title}
          </Text>
        </View>
      )}

      <View style={styles.overlay}>
        <Text style={styles.title}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 190,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: colors.accent,
    marginBottom: 16,
  },

  image: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },

  imagePlaceholder: {
    flex: 1,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },

  placeholderText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
  },

  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 16,
    backgroundColor: "rgba(0,0,0,0.20)",
  },

  title: {
    color: colors.white,
    fontSize: 22,
    fontWeight: "700",
  },
});
