
import { PaperProvider } from "react-native-paper";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

import theme from "./src/theme";
import EmployeeScreen from "./src/screens/EmployeeScreen";

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <SafeAreaView
          style={{ flex: 1, backgroundColor: "#F4F6FA" }}
          edges={["top", "bottom"]}
        >
          <StatusBar style="dark" />
          <EmployeeScreen />
        </SafeAreaView>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
