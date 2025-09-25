import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import * as React from "react";
import CreateAccountPage from "./pages/CreateAccountPage";
import { MainPage } from "./pages/MainPage";
import { VerificationPage } from "./pages/VerificationPage";

type RootStackParamList = {
  Home: undefined;
  Create: undefined;
  Verification: { email: string } | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={MainPage} />
        <Stack.Screen name="Create" component={CreateAccountPage} />
        <Stack.Screen name="Verification" component={VerificationPage} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
