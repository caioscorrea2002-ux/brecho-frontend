
import {
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import colors from "../theme/colors";

export default function ScreenContainer({ children, contentStyle }) {
  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          contentContainerStyle={[styles.content, contentStyle]}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background
  },

  flex: {
    flex: 1
  },

  content: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 32
  },

  // flexGrow: 1 faz com que o conteúdo utilize toda a tela,
  // mesmo quando não possui elementos suficientes para preenchê-la.
});
