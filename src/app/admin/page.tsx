"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { useAuth } from "@/components/auth-context";
import { SortDropdown } from "@/components/sort-dropdown";
import { StatusCard } from "@/components/status-card";
import { ThemeToggle } from "@/components/theme-toggle";
import { isAdminEmail } from "@/lib/firebase";
import {
  fetchAllOrders,
  ORDER_STATUSES,
  updateOrderStatus,
  type FirestoreOrder,
  type OrderStatus,
} from "@/lib/orders";
import { formatPrice } from "@/lib/products";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function AdminPage() {
  const { user, loading, configured } = useAuth();
  const [orders, setOrders] = useState<FirestoreOrder[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const authorized = Boolean(
    user && user.emailVerified && isAdminEmail(user.email)
  );

  useEffect(() => {
    if (!authorized || !configured) return;
    setLoadingOrders(true);
    setError("");
    fetchAllOrders()
      .then((list) => setOrders(list))
      .catch((err) => {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load orders. Check Firestore admin rules."
        );
      })
      .finally(() => setLoadingOrders(false));
  }, [authorized, configured]);

  const handleStatusChange = async (orderId: string, status: OrderStatus) => {
    setError("");
    setMessage("");
    try {
      await updateOrderStatus(orderId, status);
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status } : o))
      );
      setMessage("Order status updated in Firestore.");
      setTimeout(() => setMessage(""), 2500);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not update order status."
      );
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
          <span className="eyebrow">PRIVATE OPERATIONS</span>
          <h2>Order management</h2>
          <p>
            {user?.email ? `Signed in as ${user.email}` : "Admin sign-in required"}
          </p>
        </div>

        {loading ? (
          <p className="muted-note">Checking permissions...</p>
        ) : !user ? (
          <StatusCard
            variant="warning"
            title="Admin sign-in required"
            message="Please sign in with the verified Adornista admin account to manage orders."
          >
            <Link href="/login?next=/admin" className="button button-pill">
              Sign in
            </Link>
          </StatusCard>
        ) : !authorized ? (
          <StatusCard
            variant="error"
            title="Access restricted"
            message="Your account does not have admin permission to view all orders. Make sure you are signed in with the verified store admin email configured in firestore.rules."
          >
            <Link href="/account" className="button button-pill">
              Go to my account
            </Link>
          </StatusCard>
        ) : (
          <>
            {message && (
              <StatusCard
                variant="success"
                title="Updated"
                message={message}
              />
            )}
            {error && (
              <StatusCard variant="error" title="Error" message={error} />
            )}

            {loadingOrders ? (
              <p className="muted-note">Loading orders from Firestore...</p>
            ) : orders.length === 0 ? (
              <div className="empty-card">
                <p>No customer orders yet.</p>
              </div>
            ) : (
              <div className="order-list">
                {orders.map((order) => {
                  const cleanPhone = order.customerPhone.replace(/\D/g, "");
                  const waPhone = cleanPhone.startsWith("0")
                    ? `92${cleanPhone.slice(1)}`
                    : cleanPhone;
                  return (
                    <article key={order.id} className="order-card">
                      <div className="order-card-head">
                        <div>
                          <span className="eyebrow">{order.orderNumber}</span>
                          <h3 className="serif" style={{ fontSize: 24, margin: "6px 0 2px" }}>
                            {order.customerName}
                          </h3>
                          <p className="order-date">
                            {order.userEmail} · {order.customerPhone}
                          </p>
                          <p className="order-date">
                            {order.shippingAddress}, {order.shippingCity}
                          </p>
                          {order.notes && (
                            <p className="order-date">Note: {order.notes}</p>
                          )}
                        </div>
                        <div className="order-card-right">
                          <strong className="order-total">
                            {formatPrice(order.totalAmount)}
                          </strong>
                          <p className="order-date">
                            {new Date(order.createdAt).toLocaleString()}
                          </p>
                          <div className="admin-status-dropdown-wrap">
                            <SortDropdown
                              value={order.status}
                              ariaLabel={`Order status for ${order.orderNumber}`}
                              options={ORDER_STATUSES.map((s) => ({
                                value: s,
                                label: s.charAt(0).toUpperCase() + s.slice(1),
                              }))}
                              onChange={(nextStatus) =>
                                void handleStatusChange(
                                  order.id,
                                  nextStatus as OrderStatus
                                )
                              }
                            />
                          </div>
                        </div>
                      </div>

                      <div className="order-items">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="order-item-row">
                            <Image
                              src={item.imageUrl}
                              width={52}
                              height={64}
                              alt={item.productName}
                              className="order-item-thumb"
                            />
                            <div>
                              <div className="order-item-name">
                                {item.productName}
                              </div>
                              <div className="order-item-meta">
                                {item.quantity} × {formatPrice(item.unitPrice)} ={" "}
                                {formatPrice(item.unitPrice * item.quantity)}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="order-card-foot">
                        <span className={`order-status-pill status-${order.status}`}>
                          {order.status}
                        </span>
                        {waPhone.length >= 10 && (
                          <a
                            className="button button-whatsapp button-pill"
                            href={buildWhatsAppUrl(
                              `Hello ${order.customerName}! Regarding your Adornista by KK order ${order.orderNumber} (Total ${formatPrice(order.totalAmount)}), status is now: ${order.status}.`
                            ).replace("923046994580", waPhone)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <MessageCircle size={15} /> Message customer
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
