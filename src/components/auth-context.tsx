"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  onAuthStateChanged,
  sendEmailVerification,
  signOut as firebaseSignOut,
  type User,
} from "firebase/auth";
import { getFirebaseAuth, isFirebaseConfigured } from "@/lib/firebase";

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  configured: boolean;
  refreshUser: () => Promise<User | null>;
  resendVerification: () => Promise<void>;
  signOutUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  configured: false,
  refreshUser: async () => null,
  resendVerification: async () => {},
  signOutUser: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const configured = isFirebaseConfigured();

  useEffect(() => {
    if (!configured) {
      setLoading(false);
      return;
    }
    const auth = getFirebaseAuth();
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [configured]);

  const refreshUser = useCallback(async () => {
    if (!configured) return null;
    const auth = getFirebaseAuth();
    if (!auth.currentUser) {
      setUser(null);
      return null;
    }
    await auth.currentUser.reload();
    // Force ID token refresh so email_verified claim updates immediately for Firestore rules
    await auth.currentUser.getIdToken(true);
    const updated = auth.currentUser;
    setUser(updated ? Object.assign(Object.create(Object.getPrototypeOf(updated)), updated) : null);
    return updated;
  }, [configured]);

  const resendVerification = useCallback(async () => {
    if (!configured) {
      throw new Error("Firebase authentication is not configured yet.");
    }
    const auth = getFirebaseAuth();
    if (!auth.currentUser) {
      throw new Error("Please sign in first to resend the verification email.");
    }
    const actionUrl = `${window.location.origin}/login/?verified=1`;
    await sendEmailVerification(auth.currentUser, { url: actionUrl });
  }, [configured]);

  const signOutUser = useCallback(async () => {
    if (!configured) return;
    await firebaseSignOut(getFirebaseAuth());
    setUser(null);
  }, [configured]);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        configured,
        refreshUser,
        resendVerification,
        signOutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export function formatFirebaseAuthError(error: unknown): string {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code: unknown }).code)
      : "";
  switch (code) {
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/user-disabled":
      return "This account has been disabled. Please contact us on WhatsApp.";
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Incorrect email or password. Please check your details and try again.";
    case "auth/email-already-in-use":
      return "An account with this email already exists. Try signing in or resetting your password.";
    case "auth/weak-password":
      return "Please choose a stronger password with at least 6 characters.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a few minutes and try again.";
    case "auth/network-request-failed":
      return "Network error. Please check your internet connection and try again.";
    case "auth/expired-action-code":
      return "This link has expired. Please request a fresh verification or password reset email.";
    case "auth/invalid-action-code":
      return "This link is invalid or has already been used.";
    case "auth/operation-not-allowed":
      return "Email/password sign-in is not enabled in Firebase Console yet.";
    default:
      return error instanceof Error
        ? error.message
        : "Something went wrong. Please try again.";
  }
}
