"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import {
  applyActionCode,
  confirmPasswordReset,
  verifyPasswordResetCode,
} from "firebase/auth";
import { AuthShell } from "@/components/auth-shell";
import { StatusCard } from "@/components/status-card";
import { formatFirebaseAuthError, useAuth } from "@/components/auth-context";
import { getFirebaseAuth } from "@/lib/firebase";

function AuthActionContent() {
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode");
  const oobCode = searchParams.get("oobCode");
  const { configured } = useAuth();

  const [status, setStatus] = useState<"loading" | "ready" | "success" | "error">("loading");
  const [message, setMessage] = useState("");
  const [resetEmail, setResetEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!configured) {
      setStatus("error");
      setMessage("Firebase is not configured yet.");
      return;
    }
    if (!mode || !oobCode) {
      setStatus("error");
      setMessage("This link is incomplete or expired. Please request a fresh email.");
      return;
    }

    const auth = getFirebaseAuth();
    if (mode === "verifyEmail") {
      applyActionCode(auth, oobCode)
        .then(() => {
          setStatus("success");
          setMessage("Your email has been verified! You can now sign in and place orders.");
        })
        .catch((err) => {
          setStatus("error");
          setMessage(formatFirebaseAuthError(err));
        });
    } else if (mode === "resetPassword") {
      verifyPasswordResetCode(auth, oobCode)
        .then((email) => {
          setResetEmail(email);
          setStatus("ready");
        })
        .catch((err) => {
          setStatus("error");
          setMessage(formatFirebaseAuthError(err));
        });
    } else {
      setStatus("error");
      setMessage("Unsupported action link. Please return to sign in.");
    }
  }, [configured, mode, oobCode]);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!oobCode) return;
    if (password.length < 6) {
      setMessage("Use at least 6 characters for your new password.");
      return;
    }
    if (password !== confirm) {
      setMessage("The passwords do not match.");
      return;
    }
    setSaving(true);
    setMessage("");
    try {
      await confirmPasswordReset(getFirebaseAuth(), oobCode, password);
      setStatus("success");
      setMessage("Your password has been updated. You can now sign in with your new password.");
    } catch (err) {
      setMessage(formatFirebaseAuthError(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <AuthShell
      eyebrow="ADORNISTA ACCOUNT"
      title={
        mode === "resetPassword"
          ? "Set a new password"
          : "Email verification"
      }
      subtitle={
        resetEmail
          ? `Updating password for ${resetEmail}`
          : "Confirming your account request."
      }
    >
      {status === "loading" && (
        <StatusCard
          variant="info"
          title="Verifying your link..."
          message="Please wait a moment while we confirm this link with Firebase."
        />
      )}

      {status === "error" && (
        <StatusCard
          variant="error"
          title="Link could not be verified"
          message={message}
        >
          <Link href="/login" className="button button-pill">
            Go to Sign In
          </Link>
        </StatusCard>
      )}

      {status === "success" && (
        <StatusCard
          variant="success"
          title="All set!"
          message={message}
        >
          <Link href="/login" className="button button-pill">
            Sign in now
          </Link>
          <Link href="/" className="button button-outline button-pill">
            Explore collection
          </Link>
        </StatusCard>
      )}

      {status === "ready" && mode === "resetPassword" && (
        <form onSubmit={handleReset} className="auth-form">
          <div className="field">
            <label htmlFor="new-pw">New password</label>
            <div className="password-input-wrap">
              <input
                id="new-pw"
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
            <label htmlFor="confirm-pw">Confirm new password</label>
            <div className="password-input-wrap">
              <input
                id="confirm-pw"
                type={showConfirm ? "text" : "password"}
                required
                minLength={6}
                autoComplete="new-password"
                placeholder="Re-enter your new password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirm((v) => !v)}
                aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
              >
                {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          {message && (
            <StatusCard variant="error" title="Check password" message={message} />
          )}
          <button
            className="button button-pill auth-submit"
            type="submit"
            disabled={saving}
          >
            {saving ? "Saving..." : "Update password"}
          </button>
        </form>
      )}
    </AuthShell>
  );
}

export default function AuthActionPage() {
  return (
    <Suspense
      fallback={
        <AuthShell
          eyebrow="ADORNISTA ACCOUNT"
          title="Confirming link"
          subtitle="Please wait..."
        >
          <p className="muted-note">Loading...</p>
        </AuthShell>
      }
    >
      <AuthActionContent />
    </Suspense>
  );
}
