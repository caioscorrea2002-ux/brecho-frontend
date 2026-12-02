
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import {
  View,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

import { useSession } from "../context/SessionContext";

import LoginScreen from "../screens/LoginScreen";
import RegisterScreen1 from "../screens/RegisterScreen1";

import HomeScreen from "../screens/HomeScreen";
import CategoriesScreen from "../screens/CategoriesScreen";
import ProfileScreen from "../screens/ProfileScreen";
import ProductDetailsScreen from "../screens/ProductDetailsScreen";
import ReservationsScreen from "../screens/ReservationsScreen";
import PersonalDataScreen from "../screens/PersonalDataScreen";
import EditPersonalDataScreen from "../screens/EditPersonalDataScreen";

import { ROUTES } from "./routes";
import colors from "../theme/colors";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { client, isLoading } = useSession();

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          size="large"
          color={colors.primary}
        />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={
          client ? ROUTES.HOME : ROUTES.LOGIN
        }
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name={ROUTES.LOGIN} component={LoginScreen} />
        <Stack.Screen name={ROUTES.REGISTER_1} component={RegisterScreen1} />

        <Stack.Screen name={ROUTES.HOME} component={HomeScreen} />
        <Stack.Screen name={ROUTES.CATEGORIES} component={CategoriesScreen} />
        <Stack.Screen name={ROUTES.PROFILE} component={ProfileScreen} />

        <Stack.Screen
          name={ROUTES.PERSONAL_DATA}
          component={PersonalDataScreen}
        />

        <Stack.Screen
          name={ROUTES.EDIT_PERSONAL_DATA}
          component={EditPersonalDataScreen}
        />

        <Stack.Screen
          name={ROUTES.RESERVATIONS}
          component={ReservationsScreen}
        />

        <Stack.Screen
          name={ROUTES.PRODUCT_DETAILS}
          component={ProductDetailsScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
  },
});
