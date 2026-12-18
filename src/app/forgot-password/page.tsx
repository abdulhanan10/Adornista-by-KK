"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Send } from "lucide-react";
import { sendPasswordResetEmail } from "firebase/auth";
import { AuthShell } from "@/components/auth-shell";
import { StatusCard } from "@/components/status-card";
import {
  formatFirebaseAuthError,
  useAuth,
} from "@/components/auth-context";
import { getFirebaseAuth } from "@/lib/firebase";

export default function ForgotPasswordPage() {
  const { configured } = useAuth();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sentEmail, setSentEmail] = useState("");
  const [error, setError] = useState("");

  const sendReset = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setError("");
    if (!configured) {
      setError(
        "Firebase authentication is not configured yet. Please add your Firebase web config to .env.local."
      );
      return;
    }
    const targetEmail = (email || sentEmail).trim();
    if (!targetEmail) {
      setError("Please enter your account email address.");
      return;
    }

    setSubmitting(true);
    try {
      const auth = getFirebaseAuth();
      await sendPasswordResetEmail(auth, targetEmail, {
        url: `${window.location.origin}/login/`,
      });
      setSentEmail(targetEmail);
    } catch (err) {
      setError(formatFirebaseAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      eyebrow="PASSWORD RECOVERY"
      title={sentEmail ? "Check your inbox" : "Forgot your password?"}
      subtitle={
        sentEmail
          ? "We have sent password reset instructions to your email."
          : "Enter your account email and we will send you a secure password reset link."
      }
    >
      {sentEmail ? (
        <div className="auth-verify-flow">
          <StatusCard
            variant="verify"
            eyebrow="RESET EMAIL SENT"
            title="Password reset email has been sent"
            message={
              <>
                Please check your email at <strong>{sentEmail}</strong> (and
                your spam or junk folder) and follow the secure link to reset
                your password. Once updated, come back and sign in with your new
                password.
              </>
            }
          >
            <Link href="/login" className="button button-pill">
              <ArrowLeft size={14} /> Back to Sign In
            </Link>
            <button
              type="button"
              className="button button-outline button-pill"
              onClick={() => void sendReset()}
              disabled={submitting}
            >
              <Send size={14} /> {submitting ? "Sending..." : "Resend link"}
            </button>
          </StatusCard>

          {error && (
            <StatusCard
              variant="error"
              title="Could not resend email"
              message={error}
            />
          )}

          <button
            type="button"
            className="auth-link-btn"
            onClick={() => {
              setSentEmail("");
              setError("");
            }}
          >
            Use a different email address
          </button>
        </div>
      ) : (
        <form onSubmit={sendReset} className="auth-form">
          <div className="field">
            <label htmlFor="reset-email">Email address</label>
            <input
              id="reset-email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {error && (
            <StatusCard
              variant="error"
              title="Could not send reset email"
              message={error}
            />
          )}

          <button
            className="button button-pill auth-submit"
            type="submit"
            disabled={submitting}
          >
            {submitting ? "Sending reset link..." : "Send password reset email"}
          </button>

          <p className="auth-footer-text">
            Remembered your password? <Link href="/login">Back to Sign In</Link>
          </p>
        </form>
      )}
    </AuthShell>
  );
}
