
import { SafeAreaProvider } from "react-native-safe-area-context";

import AppNavigator from "./App/routes/AppNavigator";
import { SessionProvider } from "./App/context/SessionContext";

export default function App() {
  return (
    <SafeAreaProvider>
      <SessionProvider>
        <AppNavigator />
      </SessionProvider>
    </SafeAreaProvider>
  );
}
