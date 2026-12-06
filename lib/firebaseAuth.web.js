import {
  browserLocalPersistence,
  getAuth,
  initializeAuth,
} from "firebase/auth";
import { firebaseApp } from "./firebaseApp";

function createAuth() {
  if (!firebaseApp) return null;

  try {
    return initializeAuth(firebaseApp, {
      persistence: browserLocalPersistence,
    });
  } catch {
    // Fast refresh can evaluate this module again after Auth is initialized.
    return getAuth(firebaseApp);
  }
}

export const auth = createAuth();
