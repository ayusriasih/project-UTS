import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./HomeScreen.tsx";
import NotificationScreen from "./NotificationScreen.tsx";
import CartScreen from "./CartScreen.tsx";
import AnimalsSreen from "./AnimalsScreen.tsx";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Notification" component={NotificationScreen} />
        <Stack.Screen name="Cart" component={CartScreen} />
        <Stack.Screen name="Animals" component={AnimalsSreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
