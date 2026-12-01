
import { useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import ScreenContainer from "../components/ScreenContainer";
import colors from "../theme/colors";
import spacing from "../theme/spacing";

const categoryNames = {
  feminino: "Feminino",
  masculino: "Masculino",
  infantil: "Infantil",
  calcados: "Calçados",
  bolsas: "Bolsas",
  acessorios: "Acessórios",
};

export default function ProductDetailsScreen({ route, navigation }) {
  const product = route?.params?.product;
  const [favorite, setFavorite] = useState(false);

  if (!product) {
    return (
      <ScreenContainer>
        <Text>Produto não encontrado.</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text>Voltar</Text>
        </TouchableOpacity>
      </ScreenContainer>
    );
  }

  const imageUrl = product.images?.[0];

  const formatPrice = (price) =>
    `R$ ${Number(price).toFixed(2).replace(".", ",")}`;

  return (
    <ScreenContainer contentStyle={styles.container}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.backButton}
      >
        <Text style={styles.backText}>← Voltar</Text>
      </TouchableOpacity>

      <View style={styles.imageContainer}>
        {imageUrl ? (
          <Image
            source={{ uri: imageUrl }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>
              Foto do produto
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => setFavorite(!favorite)}
        >
          <Text style={styles.favoriteIcon}>
            {favorite ? "♥" : "♡"}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.information}>
        <Text style={styles.condition}>
          {product.condition}
        </Text>

        <Text style={styles.name}>
          {product.name}
        </Text>

        <Text style={styles.price}>
          {formatPrice(product.price)}
        </Text>

        {product.originalPrice > product.price && (
          <Text style={styles.originalPrice}>
            {formatPrice(product.originalPrice)}
          </Text>
        )}

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>
          Sobre a peça
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        <Text style={styles.sectionTitle}>
          Informações do produto
        </Text>

        <Text style={styles.detail}>
          Categoria: {categoryNames[product.categoryId] || product.categoryId}
        </Text>

        <Text style={styles.detail}>
          Tamanho: {product.size || "Não se aplica"}
        </Text>

        <Text style={styles.detail}>
          Conservação: {product.condition}
        </Text>

       <TouchableOpacity
        style={styles.buyButton}
        onPress={() => {
            console.log(
            "Usuário demonstrou interesse no produto:",
            product.id
            );
        }}
        >
        <Text style={styles.buyButtonText}>
            Tenho interesse
        </Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
  },
  backButton: {
    marginBottom: spacing.md,
  },
  backText: {
    color: colors.primary,
    fontSize: 16,
  },
  imageContainer: {
    height: 330,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: colors.inputBorder,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  placeholder: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    color: colors.textSecondary,
  },
  favoriteButton: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.white,
    justifyContent: "center",
    alignItems: "center",
  },
  favoriteIcon: {
    color: colors.primary,
    fontSize: 25,
  },
  information: {
    paddingTop: spacing.lg,
  },
  condition: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: "700",
  },
  name: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: "700",
    marginTop: spacing.sm,
  },
  price: {
    color: colors.primary,
    fontSize: 23,
    fontWeight: "700",
    marginTop: spacing.sm,
  },
  originalPrice: {
    color: colors.textSecondary,
    fontSize: 14,
    textDecorationLine: "line-through",
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: colors.inputBorder,
    marginVertical: spacing.lg,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 17,
    fontWeight: "700",
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  description: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 22,
  },
  detail: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: spacing.sm,
  },
  buyButton: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    padding: spacing.md,
    alignItems: "center",
    marginTop: spacing.xl,
    marginBottom: spacing.lg,
  },
  buyButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
});
