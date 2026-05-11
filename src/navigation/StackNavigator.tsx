import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import { RootStackParamList } from "./typesNavigation";

import ListScreen from "../screens/ListScreen";
import DetailScreen from "../screens/DetailScreen";
import FormScreen from "../screens/FormScreen";

const Stack = createStackNavigator<RootStackParamList>();

export default function StackNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="List"
        screenOptions={{
          headerStyle: {
            backgroundColor: "#5490f8",
          },
          headerTintColor: "#0e0d0d",
          headerTitleStyle: {
            fontWeight: "700",
          },
          cardStyle: {
            backgroundColor: "#081120",
          },
        }}
      >
        <Stack.Screen
          name="List"
          component={ListScreen}
          options={{
            title: "App Gadgets",
          }}
        />

        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{
            title: "Gadget Detalles",
          }}
        />

        <Stack.Screen
          name="Form"
          component={FormScreen}
          options={{
            title: "Gestionar Gadget",
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}