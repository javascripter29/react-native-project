import React, { useState, useEffect, createContext } from "react";
import { StyleSheet, LogBox } from "react-native";
import {
  Provider as PaperProvider,
  MD3DarkTheme,
  MD3LightTheme,
} from "react-native-paper";
import * as SplashScreen from "expo-splash-screen";
import * as Font from "expo-font";
import MainStack from "./navigate";

export const ThemeContext = createContext();

LogBox.ignoreLogs([
  "InteractionManager has been deprecated and will be removed in a future release. Please refactor long tasks into smaller ones, and  use 'requestIdleCallback' instead",
]);

const fonts = () =>
  Font.loadAsync({
    "mt-bold": require("./assets/fonts/Montserrat-Bold.ttf"),
    "mt-light": require("./assets/fonts/Montserrat-Light.ttf"),
  });

export default function App() {
  const [font, setFont] = useState(false);
  const [isDark, setIsDark] = useState(true);

  const theme = isDark ? MD3DarkTheme : MD3LightTheme;
  const toggleTheme = () => setIsDark(!isDark);

  useEffect(() => {
    async function prepare() {
      try {
        await SplashScreen.preventAutoHideAsync();
        await fonts();
      } catch (e) {
        console.warn(e);
      } finally {
        setFont(true);
        await SplashScreen.hideAsync();
      }
    }

    prepare();
  }, []);

  if (!font) {
    return null;
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark }}>
      <PaperProvider theme={theme}>
        <MainStack />
      </PaperProvider>
    </ThemeContext.Provider>
  );
}

const styles = StyleSheet.create({});
