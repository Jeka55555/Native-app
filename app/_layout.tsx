import { Tabs } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Главная",
          }}
        />
        <Tabs.Screen
          name="CreateAccount"
          options={{
            title: "Аккаунт",
          }}
        />
      </Tabs>
    </SafeAreaProvider>
  );
}
