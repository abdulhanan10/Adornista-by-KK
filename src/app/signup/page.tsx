"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Eye, EyeOff, RefreshCw, Send } from "lucide-react";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import { AuthShell } from "@/components/auth-shell";
import { StatusCard } from "@/components/status-card";
import {
  formatFirebaseAuthError,
  useAuth,
} from "@/components/auth-context";
import { getFirebaseAuth } from "@/lib/firebase";
import { saveUserProfile } from "@/lib/orders";

function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/";
  const { configured, refreshUser } = useAuth();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");
  const [createdEmail, setCreatedEmail] = useState("");
  const [resendMessage, setResendMessage] = useState("");

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setResendMessage("");

    if (!configured) {
      setError(
        "Firebase authentication is not configured yet. Please add your Firebase web config to .env.local."
      );
      return;
    }
    if (fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      const auth = getFirebaseAuth();
      const credential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
      await updateProfile(credential.user, { displayName: fullName.trim() });

      // Save customer profile to Firestore
      try {
        await saveUserProfile({
          uid: credential.user.uid,
          email: credential.user.email || email.trim(),
          fullName: fullName.trim(),
          phone: phone.trim(),
        });
      } catch {
        // Non-blocking if profile write races with auth state
      }

      // Send verification email through Firebase Auth
      await sendEmailVerification(credential.user, {
        url: `${window.location.origin}/login/?verified=1`,
      });

      setCreatedEmail(credential.user.email || email.trim());
    } catch (err) {
      setError(formatFirebaseAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setResendMessage("");
    setResending(true);
    try {
      const auth = getFirebaseAuth();
      if (!auth.currentUser) {
        setError("Please sign in again to resend the verification email.");
        return;
      }
      await sendEmailVerification(auth.currentUser, {
        url: `${window.location.origin}/login/?verified=1`,
      });
      setResendMessage(
        "A fresh verification email has been sent. Please check your inbox and spam folder."
      );
    } catch (err) {
      setError(formatFirebaseAuthError(err));
    } finally {
      setResending(false);
    }
  };

  const handleCheckVerified = async () => {
    setError("");
    setResendMessage("");
    setChecking(true);
    try {
      const updated = await refreshUser();
      if (updated?.emailVerified) {
        const safeNext =
          nextPath.startsWith("/") && !nextPath.startsWith("//")
            ? nextPath
            : "/";
        router.push(safeNext);
      } else {
        setResendMessage(
          "Your email is not verified yet. Please click the verification link in your email first, then tap this button again."
        );
      }
    } catch (err) {
      setError(formatFirebaseAuthError(err));
    } finally {
      setChecking(false);
    }
  };

  return (
    <AuthShell
      eyebrow="JOIN ADORNISTA"
      title={createdEmail ? "Verify your account" : "Create your account"}
      subtitle={
        createdEmail
          ? "One quick step before you place your first order."
          : "Guests can browse freely — create an account to place orders and track deliveries."
      }
    >
      {createdEmail ? (
        <div className="auth-verify-flow">
          <StatusCard
            variant="verify"
            eyebrow="EMAIL SENT"
            title="Please verify your account"
            message={
              <>
                A verification email has been sent to{" "}
                <strong>{createdEmail}</strong>. Please open your inbox (and
                check your spam or junk folder), click the verification link,
                and then continue to place your order.
              </>
            }
          >
            <button
              type="button"
              className="button button-pill"
              onClick={handleCheckVerified}
              disabled={checking}
            >
              <RefreshCw size={14} />{" "}
              {checking ? "Checking..." : "I've verified — continue"}
            </button>
            <button
              type="button"
              className="button button-outline button-pill"
              onClick={handleResend}
              disabled={resending}
            >
              <Send size={14} />{" "}
              {resending ? "Sending..." : "Resend verification email"}
            </button>
          </StatusCard>

          {resendMessage && (
            <StatusCard
              variant="info"
              title="Status update"
              message={resendMessage}
            />
          )}

          {error && (
            <StatusCard variant="error" title="Error" message={error} />
          )}

          <p className="auth-footer-text">
            Already clicked the link?{" "}
            <Link href="/login">Go to Sign In</Link>
          </p>
        </div>
      ) : (
        <form onSubmit={handleSignup} className="auth-form">
          <div className="field">
            <label htmlFor="signup-name">Full name</label>
            <input
              id="signup-name"
              type="text"
              required
              autoComplete="name"
              placeholder="Ayesha Khan"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="signup-phone">Phone / WhatsApp number</label>
            <input
              id="signup-phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="03xx xxxxxxx"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="signup-email">Email address</label>
            <input
              id="signup-email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="signup-password">Password</label>
            <div className="password-input-wrap">
              <input
                id="signup-password"
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                autoComplete="new-password"
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="field">
            <label htmlFor="signup-confirm">Confirm password</label>
            <div className="password-input-wrap">
              <input
                id="signup-confirm"
                type={showConfirmPassword ? "text" : "password"}
                required
                minLength={6}
                autoComplete="new-password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword((v) => !v)}
                aria-label={
                  showConfirmPassword ? "Hide confirm password" : "Show confirm password"
                }
              >
                {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <StatusCard
              variant="error"
              title="Could not create account"
              message={error}
            />
          )}

          <button
            className="button button-pill auth-submit"
            type="submit"
            disabled={submitting}
          >
            {submitting ? "Creating account..." : "Create account"}
          </button>

          <p className="auth-footer-text">
            Already have an account?{" "}
            <Link
              href={
                nextPath !== "/"
                  ? `/login?next=${encodeURIComponent(nextPath)}`
                  : "/login"
              }
            >
              Sign in
            </Link>
          </p>
        </form>
      )}
    </AuthShell>
  );
}

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <AuthShell
          eyebrow="JOIN ADORNISTA"
          title="Create your account"
          subtitle="Loading registration form..."
        >
          <p className="muted-note">Please wait...</p>
        </AuthShell>
      }
    >
      <SignupForm />
    </Suspense>
  );
}
