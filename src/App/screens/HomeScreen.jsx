
import React, { useCallback, useEffect, useRef, useState } from "react";

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";

import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import BottomTabBar from "../components/BottomTabBar";

import { getProducts } from "../services/productService";
import { ROUTES } from "../routes/routes";

import colors from "../theme/colors";
import spacing from "../theme/spacing";

const PRODUCTS_PER_PAGE = 10;

const categories = [
  {
    id: "feminino",
    title: "Feminino",
    description: "Roupas e peças femininas",
    generos: ["feminino"],
    faixasEtarias: [5, 6],
  },
  {
    id: "masculino",
    title: "Masculino",
    description: "Moda masculina",
    generos: ["masculino"],
    faixasEtarias: [5, 6],
  },
  {
    id: "infantil",
    title: "Infantil",
    description: "Moda para crianças",
    generos: null,
    faixasEtarias: [1, 2, 3, 4],
  },
];

function shuffleProducts(products) {
  const shuffled = [...products];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function matchesCategory(product, category) {
  const age = Number(product.faixaEtaria);
  const gender = String(product.genero).toLowerCase();

  const matchesAge = category.faixasEtarias.includes(age);

  const matchesGender =
    category.generos === null ||
    category.generos.includes(gender);

  return matchesAge && matchesGender;
}

export default function HomeScreen({ navigation, route }) {
  const categoryId = route?.params?.categoryId;

  const selectedCategory = categories.find(
    (category) => category.id === categoryId
  );

  const scrollRef = useRef(null);

  const [categoryProducts, setCategoryProducts] = useState([]);
  const [categorySections, setCategorySections] = useState({
    feminino: [],
    masculino: [],
    infantil: [],
  });
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setCurrentPage(1);
  }, [categoryId]);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      async function loadProducts() {
        setLoading(true);

        try {
          const data = await getProducts();

          if (!isActive) return;

          const availableProducts = data.filter(
            (product) => Number(product.status) === 1
          );

          if (selectedCategory) {
            const filteredProducts = availableProducts.filter(
              (product) => matchesCategory(product, selectedCategory)
            );

            setCategoryProducts(filteredProducts);
          } else {
            const sections = {};

            categories.forEach((category) => {
              const filteredProducts = availableProducts.filter(
                (product) => matchesCategory(product, category)
              );

              sections[category.id] = shuffleProducts(
                filteredProducts
              ).slice(0, 4);
            });

            setCategorySections(sections);

            setFeaturedProducts(
              shuffleProducts(availableProducts).slice(0, 8)
            );
          }
        } catch (error) {
          console.error("Erro ao carregar produtos:", error);
        } finally {
          if (isActive) {
            setLoading(false);
          }
        }
      }

      loadProducts();

      return () => {
        isActive = false;
      };
    }, [categoryId])
  );

  const totalPages = Math.ceil(
    categoryProducts.length / PRODUCTS_PER_PAGE
  );

  const paginatedProducts = categoryProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  function changePage(page) {
    setCurrentPage(page);
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  }

  function openCategory(categoryId) {
    navigation.push("home", { categoryId });
  }

  function renderCategorySection(category) {
    const products = categorySections[category.id] || [];

    return (
      <View key={category.id} style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {category.title}
          </Text>

          <TouchableOpacity
            onPress={() => openCategory(category.id)}
          >
            <Text style={styles.seeAll}>
              Ver todos ›
            </Text>
          </TouchableOpacity>
        </View>

        {products.length > 0 ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          >
            {products.map((product) => (
              <ProductCard
                key={product.produtoId}
                product={product}
                horizontal
                onPress={() => {
                  navigation.navigate(ROUTES.PRODUCT_DETAILS, {
                    product,
                  });
                }}
              />
            ))}
          </ScrollView>
        ) : (
          <Text style={styles.emptyMessage}>
            Nenhuma peça disponível nesta categoria.
          </Text>
        )}
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.screen}>
        <Header />

        <ScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {selectedCategory ? (
            <>
              <TouchableOpacity
                onPress={() => navigation.goBack()}
                style={styles.backButton}
              >
                <Text style={styles.backText}>
                  ← Voltar
                </Text>
              </TouchableOpacity>

              <View style={styles.intro}>
                <Text style={styles.title}>
                  {selectedCategory.title}
                </Text>

                <Text style={styles.description}>
                  {selectedCategory.description}
                </Text>
              </View>

              {loading ? (
                <ActivityIndicator
                  size="large"
                  color={colors.primary}
                  style={styles.loader}
                />
              ) : categoryProducts.length > 0 ? (
                <>
                  <View style={styles.productsGrid}>
                    {paginatedProducts.map((product) => (
                      <ProductCard
                        key={product.produtoId}
                        product={product}
                        onPress={() => {
                          navigation.navigate(ROUTES.PRODUCT_DETAILS, {
                            product,
                          });
                        }}
                      />
                    ))}
                  </View>

                  {totalPages > 1 && (
                    <View style={styles.pagination}>
                      {currentPage > 1 ? (
                        <TouchableOpacity
                          onPress={() => changePage(currentPage - 1)}
                        >
                          <Text style={styles.pageLink}>
                            ‹ Página anterior
                          </Text>
                        </TouchableOpacity>
                      ) : (
                        <View />
                      )}

                      <Text style={styles.pageIndicator}>
                        Página {currentPage} de {totalPages}
                      </Text>

                      {currentPage < totalPages ? (
                        <TouchableOpacity
                          onPress={() => changePage(currentPage + 1)}
                        >
                          <Text style={styles.pageLink}>
                            Próxima página ›
                          </Text>
                        </TouchableOpacity>
                      ) : (
                        <View />
                      )}
                    </View>
                  )}
                </>
              ) : (
                <Text style={styles.emptyMessage}>
                  Nenhuma peça disponível nesta categoria.
                </Text>
              )}
            </>
          ) : (
            <>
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

              {loading ? (
                <ActivityIndicator
                  size="large"
                  color={colors.primary}
                  style={styles.loader}
                />
              ) : (
                <>
                  {/* Categorias */}
                  {categories.map((category) =>
                    renderCategorySection(category)
                  )}

                  {/* Produtos em destaque */}
                  <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                      <Text style={styles.sectionTitle}>
                        Peças em destaque
                      </Text>
                    </View>

                    {featuredProducts.length > 0 ? (
                      <View style={styles.productsGrid}>
                        {featuredProducts.map((product) => (
                          <ProductCard
                            key={product.produtoId}
                            product={product}
                            onPress={() => {
                              navigation.navigate(
                                ROUTES.PRODUCT_DETAILS,
                                { product }
                              );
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
                </>
              )}
            </>
          )}
        </ScrollView>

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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.md,
  },

  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 19,
    fontWeight: "700",
  },

  seeAll: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "600",
  },

  horizontalList: {
    paddingRight: spacing.md,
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

  backButton: {
    marginBottom: spacing.md,
  },

  backText: {
    color: colors.primary,
    fontSize: 16,
  },

  pagination: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: spacing.lg,
    paddingVertical: spacing.md,
  },

  pageLink: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "700",
  },

  pageIndicator: {
    color: colors.textSecondary,
    fontSize: 13,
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
