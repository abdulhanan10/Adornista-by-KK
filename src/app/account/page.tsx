"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  MessageCircle,
  RefreshCw,
  Send,
  ShieldCheck,
} from "lucide-react";
import { useAuth, formatFirebaseAuthError } from "@/components/auth-context";
import { StatusCard } from "@/components/status-card";
import { ThemeToggle } from "@/components/theme-toggle";
import { fetchUserOrders, type FirestoreOrder } from "@/lib/orders";
import { formatPrice } from "@/lib/products";
import { isAdminEmail } from "@/lib/firebase";
import {
  buildOrderConfirmationMessage,
  buildWhatsAppUrl,
  WHATSAPP_DISPLAY,
} from "@/lib/whatsapp";

export default function AccountPage() {
  const { user, loading, configured, refreshUser, resendVerification, signOutUser } =
    useAuth();
  const [orders, setOrders] = useState<FirestoreOrder[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [error, setError] = useState("");
  const [verifyNotice, setVerifyNotice] = useState("");
  const [busyVerify, setBusyVerify] = useState(false);

  useEffect(() => {
    if (!user || !configured) {
      setOrders([]);
      return;
    }
    let active = true;
    setLoadingOrders(true);
    setError("");
    fetchUserOrders(user.uid)
      .then((list) => {
        if (active) setOrders(list);
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Could not load your orders right now."
          );
        }
      })
      .finally(() => {
        if (active) setLoadingOrders(false);
      });
    return () => {
      active = false;
    };
  }, [user, configured]);

  const handleResend = async () => {
    setBusyVerify(true);
    setVerifyNotice("");
    setError("");
    try {
      await resendVerification();
      setVerifyNotice(
        `Please verify your account — a verification email has been sent to ${user?.email}.`
      );
    } catch (err) {
      setError(formatFirebaseAuthError(err));
    } finally {
      setBusyVerify(false);
    }
  };

  const handleRefresh = async () => {
    setBusyVerify(true);
    setVerifyNotice("");
    setError("");
    try {
      const updated = await refreshUser();
      setVerifyNotice(
        updated?.emailVerified
          ? "Your email is verified! You can now place orders."
          : "Still not verified yet. Please click the link in your email inbox and check again."
      );
    } catch (err) {
      setError(formatFirebaseAuthError(err));
    } finally {
      setBusyVerify(false);
    }
  };

  return (
    <div className="account-page">
      <header className="auth-topbar">
        <Link href="/" className="auth-back">
          <ArrowLeft size={16} /> Back to store
        </Link>
        <Link href="/" className="auth-logo-link">
          <Image
            src="/brand/adornista-logo.png"
            alt="Adornista by KK"
            width={100}
            height={78}
            priority
          />
          <span className="brand-wordmark">
            Adornista
            <small>BY KK</small>
          </span>
        </Link>
        <div className="auth-topbar-spacer auth-topbar-tools">
          <ThemeToggle />
        </div>
      </header>

      <main className="account-container">
        <div className="section-head" style={{ textAlign: "left" }}>
          <span className="eyebrow">YOUR ADORNISTA</span>
          <h2>My account &amp; orders</h2>
        </div>

        {loading ? (
          <p className="muted-note">Loading your account...</p>
        ) : !user ? (
          <div className="account-guest-card">
            <StatusCard
              variant="info"
              eyebrow="GUEST VIEW"
              title="Sign in to view your orders"
              message="Guests can browse the entire Adornista by KK collection freely. Sign in or create an account to place orders and track delivery history."
            >
              <Link href="/login?next=/account" className="button button-pill">
                Sign in
              </Link>
              <Link
                href="/signup?next=/account"
                className="button button-outline button-pill"
              >
                Create account
              </Link>
            </StatusCard>
          </div>
        ) : (
          <>
            <div className="account-profile-bar">
              <div>
                <strong className="account-name">
                  {user.displayName || "Adornista Customer"}
                </strong>
                <p className="account-email">{user.email}</p>
                <span
                  className={`verify-pill ${
                    user.emailVerified ? "verified" : "unverified"
                  }`}
                >
                  <ShieldCheck size={13} />
                  {user.emailVerified ? "Verified account" : "Verification pending"}
                </span>
              </div>
              <div className="account-bar-actions">
                {user.emailVerified && isAdminEmail(user.email) && (
                  <Link href="/admin" className="button button-outline button-pill">
                    Admin dashboard
                  </Link>
                )}
                <button
                  type="button"
                  className="button button-pill"
                  onClick={() => void signOutUser()}
                >
                  Sign out
                </button>
              </div>
            </div>

            {!user.emailVerified && (
              <StatusCard
                variant="verify"
                eyebrow="ACTION REQUIRED"
                title="Please verify your email address"
                message={
                  <>
                    A verification email was sent to{" "}
                    <strong>{user.email}</strong>. You must verify your email
                    before placing an order.
                  </>
                }
              >
                <button
                  type="button"
                  className="button button-pill"
                  onClick={handleRefresh}
                  disabled={busyVerify}
                >
                  <RefreshCw size={14} /> I&apos;ve verified my email
                </button>
                <button
                  type="button"
                  className="button button-outline button-pill"
                  onClick={handleResend}
                  disabled={busyVerify}
                >
                  <Send size={14} /> Resend verification email
                </button>
              </StatusCard>
            )}

            {verifyNotice && (
              <StatusCard
                variant="info"
                title="Verification update"
                message={verifyNotice}
              />
            )}

            {error && (
              <StatusCard
                variant="error"
                title="Something went wrong"
                message={error}
              />
            )}

            <h3 className="serif account-orders-heading">Order history</h3>

            {loadingOrders ? (
              <p className="muted-note">Loading your orders from Firestore...</p>
            ) : orders.length === 0 ? (
              <div className="empty-card">
                <p>You have not placed an order yet.</p>
                <Link className="button button-pill" href="/products">
                  Explore the collection
                </Link>
              </div>
            ) : (
              <div className="order-list">
                {orders.map((order) => (
                  <article key={order.id} className="order-card">
                    <div className="order-card-head">
                      <div>
                        <span className="eyebrow">{order.orderNumber}</span>
                        <p className="order-date">
                          {new Date(order.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <div className="order-card-right">
                        <strong className="order-total">
                          {formatPrice(order.totalAmount)}
                        </strong>
                        <span className={`order-status-pill status-${order.status}`}>
                          {order.status}
                        </span>
                      </div>
                    </div>

                    <div className="order-items">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="order-item-row">
                          <Image
                            src={item.imageUrl}
                            width={60}
                            height={72}
                            alt={item.productName}
                            className="order-item-thumb"
                          />
                          <div>
                            <div className="order-item-name">
                              {item.productName}
                            </div>
                            <div className="order-item-meta">
                              Qty {item.quantity} · {formatPrice(item.unitPrice)}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="order-card-foot">
                      <p className="order-delivery">
                        Delivering to <strong>{order.customerName}</strong>,{" "}
                        {order.shippingAddress}, {order.shippingCity}. Phone:{" "}
                        {order.customerPhone}
                        {order.status === "pending" && (
                          <span className="order-pending-hint">
                            {" "}
                            · Pending store confirmation after you message us on
                            WhatsApp.
                          </span>
                        )}
                      </p>
                      <a
                        className="button button-whatsapp button-pill"
                        href={buildWhatsAppUrl(
                          buildOrderConfirmationMessage(order)
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle size={15} /> Confirm on WhatsApp ({WHATSAPP_DISPLAY})
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
