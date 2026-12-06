import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Stack, useRouter } from "expo-router";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { COLORS, icons, SHADOWS } from "../constants";
import { auth } from "../lib/firebaseAuth";
import { isFirebaseConfigured } from "../lib/firebaseApp";
import { getAuthErrorMessage } from "../lib/authErrors";

const SignUp = () => {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleRegister = async () => {
    const trimmedUser = userName.trim();
    const trimmedEmail = email.trim();
    if (!trimmedUser || !trimmedEmail || !password) {
      Alert.alert("Validation Error", "Please fill in all fields.");
      return;
    }
    if (!auth) {
      Alert.alert("Firebase setup required", "Configure the Firebase values in your local .env file. See README.md.");
      return;
    }

    setIsSubmitting(true);
    try {
      const credential = await createUserWithEmailAndPassword(auth, trimmedEmail, password);
      try {
        await updateProfile(credential.user, { displayName: trimmedUser });
      } catch {
        Alert.alert(
          "Account created",
          "Your account is ready, but your display name could not be saved. Your email will be shown instead."
        );
      }
      router.replace("/home");
    } catch (error) {
      Alert.alert("Sign up failed", getAuthErrorMessage(error, "create your account"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.content} testID="signupContainer">
        <View style={styles.iconWrapper} testID="imageIcon">
          <Image source={icons.menu} style={styles.logo} />
        </View>
        <View style={styles.form} testID="formData">
          {!isFirebaseConfigured && (
            <Text style={styles.setupMessage}>
              Firebase is not configured. Add the EXPO_PUBLIC_FIREBASE values from README.md to .env.
            </Text>
          )}
          <TextInput
            style={styles.input}
            value={userName}
            onChangeText={setUserName}
            placeholder="Username"
            autoCapitalize="words"
            autoComplete="name"
          />
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            textContentType="emailAddress"
          />
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholder="Password"
            autoComplete="new-password"
            textContentType="newPassword"
          />
          <TouchableOpacity
            style={[styles.button, isSubmitting && styles.buttonDisabled]}
            onPress={handleRegister}
            disabled={isSubmitting}
            activeOpacity={0.7}
            testID="handleRegister"
          >
            {isSubmitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Sign Up</Text>}
          </TouchableOpacity>
          <View style={styles.footer} testID="textData">
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push("/login")}>
              <Text style={styles.linkText}>Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.lightWhite },
  content: { padding: 20 },
  iconWrapper: {
    padding: 20,
    marginHorizontal: "auto",
    backgroundColor: "#f0f0f0",
    borderRadius: 50,
    height: 90,
    width: 90,
    justifyContent: "center",
    alignItems: "center",
    ...SHADOWS.medium,
  },
  logo: { width: 50, height: 50 },
  form: { marginTop: 30 },
  setupMessage: { color: "#a33", marginBottom: 15 },
  input: {
    borderColor: "#ccc",
    borderWidth: 1,
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    backgroundColor: COLORS.white,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
    minHeight: 52,
  },
  buttonDisabled: { opacity: 0.65 },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  footer: { flexDirection: "row", justifyContent: "center", marginTop: 20 },
  footerText: { color: "#666" },
  linkText: { color: "blue", fontWeight: "bold" },
});

export default SignUp;
