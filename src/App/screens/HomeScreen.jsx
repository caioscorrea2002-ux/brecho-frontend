
import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import Header from "../components/Header";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import BottomTabBar from "../components/BottomTabBar";

import { getProducts } from "../services/productService";
import { ROUTES } from "../routes/routes";

import colors from "../theme/colors";
import spacing from "../theme/spacing";

const categories = [
  {
    id: "feminino",
    title: "Feminino",
    image: null,
  },
  {
    id: "masculino",
    title: "Masculino",
    image: null,
  },
  {
    id: "infantil",
    title: "Infantil",
    image: null,
  },
];

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      try {
        const data = await getProducts();

        if (isMounted) {
          setProducts(data);
        }
      } catch (error) {
        console.error("Erro ao carregar produtos:", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.screen}>
        {/* Cabeçalho */}
        <Header />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Apresentação */}
          <View style={styles.intro}>
            <Text style={styles.eyebrow}>
              MODA CONSCIENTE
            </Text>

            <Text style={styles.title}>
              Encontre peças únicas
              {"\n"}
              com história.
            </Text>

            <Text style={styles.description}>
              Descubra novas possibilidades para roupas
              especiais e dê uma segunda chance à moda.
            </Text>
          </View>

          {/* Categorias */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                Explore nossas categorias
              </Text>
            </View>

            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                title={category.title}
                image={category.image}
                onPress={() => {
                  console.log("Categoria:", category.id);
                }}
              />
            ))}
          </View>

          {/* Produtos em destaque */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                Peças em destaque
              </Text>
            </View>

            {loading ? (
              <ActivityIndicator
                size="large"
                color={colors.primary}
                style={styles.loader}
              />
            ) : products.filter((product) => product.status === 1).length > 0 ? (
              <View style={styles.productsGrid}>
                {products
                  .filter((product) => product.status === 1)
                  .map((product) => (
                    <ProductCard
                      key={product.produtoId}
                      product={product}
                      onPress={() => {
                        navigation.navigate(ROUTES.PRODUCT_DETAILS, {
                          product: product,
                        });
                      }}
                    />
                  ))}
              </View>
            ) : (
              <Text style={styles.emptyMessage}>
                Nenhuma peça disponível no momento.
              </Text>
            )}
          </View>

          {/* Banner institucional */}
          <View style={styles.aboutBanner}>
            <Text style={styles.aboutLabel}>
              SEGUNDA CHANCE
            </Text>

            <Text style={styles.aboutTitle}>
              Mais que roupas,
              novas histórias.
            </Text>

            <Text style={styles.aboutDescription}>
              Acreditamos em uma moda mais consciente,
              sustentável e cheia de personalidade.
            </Text>
          </View>
        </ScrollView>

        {/* Navegação inferior */}
        <BottomTabBar activeTab="Home" />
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
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
  },

  intro: {
    marginBottom: spacing.xl,
  },

  eyebrow: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: spacing.sm,
  },

  title: {
    color: colors.primary,
    fontSize: 29,
    fontWeight: "700",
    lineHeight: 37,
    marginBottom: spacing.md,
  },

  description: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 22,
  },

  section: {
    marginBottom: spacing.xl,
  },

  sectionHeader: {
    marginBottom: spacing.md,
  },

  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 19,
    fontWeight: "700",
  },

  productsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  loader: {
    marginVertical: spacing.xl,
  },

  emptyMessage: {
    color: colors.textSecondary,
    textAlign: "center",
    marginVertical: spacing.lg,
  },

  aboutBanner: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },

  aboutLabel: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: spacing.md,
  },

  aboutTitle: {
    color: colors.white,
    fontSize: 23,
    fontWeight: "700",
    lineHeight: 30,
    marginBottom: spacing.sm,
  },

  aboutDescription: {
    color: colors.white,
    fontSize: 13,
    lineHeight: 21,
  },
});
