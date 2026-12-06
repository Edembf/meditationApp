import React, { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { Redirect, Stack, useRouter, useSegments } from "expo-router";
import { useFonts } from "expo-font";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { AuthProvider, useAuth } from "../context/AuthContext";
import { ThemeProvider } from "../context/ThemeProvider";

export const unstable_settings = {
  initialRouteName: "index",
};

function AppNavigator() {
  const { user, isAuthReady } = useAuth();
  const segments = useSegments();
  const router = useRouter();
  const [fontsLoaded] = useFonts({
    DMBold: require("../assets/fonts/DMSans-Bold.ttf"),
    DMMedium: require("../assets/fonts/DMSans-Medium.ttf"),
    DMRegular: require("../assets/fonts/DMSans-Regular.ttf"),
  });

  useEffect(() => {
    // Remove credentials stored by the old local-only demo. They cannot be
    // migrated safely because they were never registered with Firebase.
    AsyncStorage.removeItem("userDetails").catch(() => {});
  }, []);

  useEffect(() => {
    if (!isAuthReady || !fontsLoaded) return;

    const isPublicRoute = ["login", "signup"].includes(segments[0]);
    if (!user && !isPublicRoute) router.replace("/login");
    if (user && isPublicRoute) router.replace("/home");
  }, [fontsLoaded, isAuthReady, router, segments, user]);

  if (!isAuthReady || !fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <ThemeProvider>
      <Stack
        screenOptions={{ headerShown: false, animation: "fade" }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="signup" />
        <Stack.Screen name="home" />
        <Stack.Screen name="settings" />
      </Stack>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}
