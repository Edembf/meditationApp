import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  getAuth,
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";
import { firebaseApp } from "./firebaseApp";

function createAuth() {
  if (!firebaseApp) return null;

  try {
    return initializeAuth(firebaseApp, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    // Fast refresh can evaluate this module again after Auth is initialized.
    return getAuth(firebaseApp);
  }
}

export const auth = createAuth();
