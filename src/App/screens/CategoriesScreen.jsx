
import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import colors from "../theme/colors";
import spacing from "../theme/spacing";
import BottomTabBar from "../components/BottomTabBar";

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

export default function CategoriesScreen({ navigation }) {
  function handleCategoryPress(category) {
    navigation.navigate("home", {
      categoryId: category.id,
      generos: category.generos,
      faixasEtarias: category.faixasEtarias,
    });
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Categorias</Text>
        <Text style={styles.subtitle}>
          Encontre peças que combinam com você.
        </Text>

        <View style={styles.list}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={styles.categoryCard}
              activeOpacity={0.8}
              onPress={() => handleCategoryPress(category)}
            >
              <View style={styles.categoryText}>
                <Text style={styles.categoryTitle}>
                  {category.title}
                </Text>
                <Text style={styles.categoryDescription}>
                  {category.description}
                </Text>
              </View>

              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <BottomTabBar activeTab="Categorias" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  list: {
    gap: spacing.md,
  },
  categoryCard: {
    minHeight: 90,
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  categoryText: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.primary,
    marginBottom: 5,
  },
  categoryDescription: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  arrow: {
    fontSize: 28,
    color: colors.accent,
    marginLeft: spacing.md,
  },
});
