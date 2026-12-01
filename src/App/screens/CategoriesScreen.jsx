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

const categories = [
  { id: "feminino", title: "Feminino", description: "Roupas e peças femininas" },
  { id: "masculino", title: "Masculino", description: "Moda masculina" },
  { id: "infantil", title: "Infantil", description: "Moda para crianças" },
  { id: "calcados", title: "Calçados", description: "Tênis, sapatos e sandálias" },
  { id: "bolsas", title: "Bolsas", description: "Bolsas e mochilas" },
  { id: "acessorios", title: "Acessórios", description: "Detalhes que fazem a diferença" },
];

export default function CategoriesScreen({ navigation }) {
  function handleCategoryPress(category) {
    navigation.navigate("home", { categoryId: category.id });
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
                <Text style={styles.categoryTitle}>{category.title}</Text>
                <Text style={styles.categoryDescription}>
                  {category.description}
                </Text>
              </View>

              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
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