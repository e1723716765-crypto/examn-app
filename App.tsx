import React, { useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import { initDatabase } from "./src/database/database";
import StackNavigator from "./src/navigation/StackNavigator";

export default function App() {
  useEffect(() => {
    const setupDatabase = async () => {
      try {
        await initDatabase();
      } catch (error) {
        console.error("Database init failed:", error);
      }
    };

    setupDatabase();
  }, []);

  return (
    <>
      <StatusBar style="light" />
      <StackNavigator />
    </>
  );
}