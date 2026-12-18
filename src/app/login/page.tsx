"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { Eye, EyeOff, RefreshCw, Send } from "lucide-react";
import {
  sendEmailVerification,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { AuthShell } from "@/components/auth-shell";
import { StatusCard } from "@/components/status-card";
import {
  formatFirebaseAuthError,
  useAuth,
} from "@/components/auth-context";
import { getFirebaseAuth } from "@/lib/firebase";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/";
  const verifiedBanner = searchParams.get("verified") === "1";

  const { user, configured, refreshUser, signOutUser } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);
  const [checkingVerify, setCheckingVerify] = useState(false);
  const [error, setError] = useState("");
  const [infoCard, setInfoCard] = useState<{
    variant: "verify" | "success" | "warning";
    title: string;
    message: string;
  } | null>(
    verifiedBanner
      ? {
          variant: "success",
          title: "Email verified",
          message:
            "Your email address has been verified. You can now sign in and place your order.",
        }
      : null
  );

  useEffect(() => {
    if (user?.emailVerified && !submitting) {
      setInfoCard(null);
    }
  }, [user, submitting]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfoCard(null);
    if (!configured) {
      setError(
        "Firebase authentication is not configured yet. Please add your Firebase web config to .env.local."
      );
      return;
    }

    setSubmitting(true);
    try {
      const auth = getFirebaseAuth();
      const credential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
      await credential.user.reload();
      if (!credential.user.emailVerified) {
        setInfoCard({
          variant: "verify",
          title: "Please verify your account",
          message: `Your email (${credential.user.email}) is not verified yet. Please check your inbox and spam folder for the verification link we sent, then refresh your status below.`,
        });
        return;
      }
      await credential.user.getIdToken(true);
      const safeNext =
        nextPath.startsWith("/") && !nextPath.startsWith("//") ? nextPath : "/";
      router.push(safeNext);
    } catch (err) {
      setError(formatFirebaseAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setResending(true);
    try {
      const auth = getFirebaseAuth();
      if (!auth.currentUser) {
        setError("Enter your email and password and sign in first to resend.");
        return;
      }
      await sendEmailVerification(auth.currentUser, {
        url: `${window.location.origin}/login/?verified=1`,
      });
      setInfoCard({
        variant: "verify",
        title: "Verification email sent",
        message: `Please verify your account — a fresh verification email has been sent to ${auth.currentUser.email}. Check your inbox (and spam/junk folder).`,
      });
    } catch (err) {
      setError(formatFirebaseAuthError(err));
    } finally {
      setResending(false);
    }
  };

  const handleCheckVerification = async () => {
    setError("");
    setCheckingVerify(true);
    try {
      const updated = await refreshUser();
      if (updated?.emailVerified) {
        setInfoCard({
          variant: "success",
          title: "Account verified!",
          message: "Thank you for verifying your email. Taking you back now...",
        });
        const safeNext =
          nextPath.startsWith("/") && !nextPath.startsWith("//")
            ? nextPath
            : "/";
        setTimeout(() => router.push(safeNext), 900);
      } else {
        setInfoCard({
          variant: "warning",
          title: "Not verified yet",
          message:
            "We still haven't detected your verification click. Open the email from Adornista by KK, click the link inside, and try checking again.",
        });
      }
    } catch (err) {
      setError(formatFirebaseAuthError(err));
    } finally {
      setCheckingVerify(false);
    }
  };

  return (
    <AuthShell
      eyebrow="WELCOME BACK"
      title="Sign in to Adornista"
      subtitle="Access your bag, track orders, and confirm seamlessly on WhatsApp."
    >
      {infoCard && (
        <StatusCard
          variant={infoCard.variant}
          eyebrow="ACCOUNT VERIFICATION"
          title={infoCard.title}
          message={infoCard.message}
        >
          {infoCard.variant !== "success" && user && !user.emailVerified && (
            <>
              <button
                type="button"
                className="button button-pill"
                onClick={handleCheckVerification}
                disabled={checkingVerify}
              >
                <RefreshCw size={14} />{" "}
                {checkingVerify ? "Checking..." : "I've verified my email"}
              </button>
              <button
                type="button"
                className="button button-outline button-pill"
                onClick={handleResend}
                disabled={resending}
              >
                <Send size={14} /> {resending ? "Sending..." : "Resend email"}
              </button>
            </>
          )}
        </StatusCard>
      )}

      {user && user.emailVerified ? (
        <StatusCard
          variant="success"
          eyebrow="SIGNED IN"
          title="You are already signed in"
          message={
            <>
              Signed in as <strong>{user.email}</strong>. You are ready to place
              orders and view your account.
            </>
          }
        >
          <Link href="/account" className="button button-pill">
            My account &amp; orders
          </Link>
          <Link href="/" className="button button-outline button-pill">
            Continue shopping
          </Link>
          <button
            type="button"
            className="auth-link-btn"
            onClick={() => void signOutUser()}
          >
            Sign out
          </button>
        </StatusCard>
      ) : (
        <form onSubmit={handleSignIn} className="auth-form">
          <div className="field">
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="field">
            <div className="field-label-row">
              <label htmlFor="login-password">Password</label>
              <Link href="/forgot-password" className="auth-inline-link">
                Forgot password?
              </Link>
            </div>
            <div className="password-input-wrap">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                autoComplete="current-password"
                placeholder="Enter your password"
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

          {error && (
            <StatusCard
              variant="error"
              title="Could not sign in"
              message={error}
            />
          )}

          <button
            className="button button-pill auth-submit"
            type="submit"
            disabled={submitting}
          >
            {submitting ? "Signing in..." : "Sign in"}
          </button>

          <p className="auth-footer-text">
            New to Adornista by KK?{" "}
            <Link
              href={
                nextPath !== "/"
                  ? `/signup?next=${encodeURIComponent(nextPath)}`
                  : "/signup"
              }
            >
              Create an account
            </Link>
          </p>
        </form>
      )}
    </AuthShell>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <AuthShell
          eyebrow="WELCOME BACK"
          title="Sign in to Adornista"
          subtitle="Loading sign in form..."
        >
          <p className="muted-note">Please wait...</p>
        </AuthShell>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
