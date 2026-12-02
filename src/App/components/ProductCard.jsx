
import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import colors from "../theme/colors";
import spacing from "../theme/spacing";
import { getLocalImage } from "../utils/imageResolver";

export default function ProductCard({
  product,
  onPress,
  horizontal = false,
}) {
  const imageSource = getLocalImage(product.imagem);

  return (
    <TouchableOpacity
      style={[
        styles.container,
        horizontal && styles.horizontalContainer,
      ]}
      activeOpacity={0.85}
      onPress={onPress}
    >
      <View style={styles.imageContainer}>
        {imageSource ? (
          <Image
            source={imageSource}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text style={styles.placeholderText}>
              Foto do produto
            </Text>
          </View>
        )}
      </View>

      <Text style={styles.name} numberOfLines={2}>
        {product.descricao}
      </Text>

      <Text style={styles.condition}>
        {product.genero}
      </Text>

      <Text style={styles.price}>
        R$ {Number(product.preco).toFixed(2).replace(".", ",")}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "48%",
    marginBottom: spacing.lg,
  },
  horizontalContainer: {
    width: 170,
    marginRight: spacing.md,
    marginBottom: 0,
  },
  imageContainer: {
    width: "100%",
    height: 190,
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: spacing.sm,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  imagePlaceholder: {
    flex: 1,
    backgroundColor: colors.inputBorder,
    alignItems: "center",
    justifyContent: "center",
  },
  placeholderText: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  name: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: "600",
  },
  condition: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 4,
  },
  price: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: "700",
    marginTop: spacing.xs,
  },
});
