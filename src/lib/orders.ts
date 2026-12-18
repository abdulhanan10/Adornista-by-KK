import {
  addDoc,
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from "firebase/firestore";
import { z } from "zod";
import { getFirebaseDb } from "./firebase";
import { products } from "./products";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export const ORDER_STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

export type OrderItemSnapshot = {
  productId: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  imageUrl: string;
};

export type FirestoreOrder = {
  id: string;
  orderNumber: string;
  userId: string;
  userEmail: string;
  status: OrderStatus;
  totalAmount: number;
  currency: "PKR";
  customerName: string;
  customerPhone: string;
  shippingAddress: string;
  shippingCity: string;
  notes?: string;
  items: OrderItemSnapshot[];
  createdAt: string;
  updatedAt?: string;
};

const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().min(1).max(100),
        quantity: z.number().int().min(1).max(10),
      })
    )
    .min(1)
    .max(20),
  customer: z.object({
    fullName: z.string().trim().min(2, "Enter your full name.").max(120),
    phone: z.string().trim().min(7, "Enter a valid phone number.").max(30),
    address: z.string().trim().min(5, "Enter your delivery address.").max(500),
    city: z.string().trim().min(2, "Enter your city.").max(100),
    notes: z.string().trim().max(400).optional(),
  }),
});

function formatTimestamp(ts: unknown): string {
  if (!ts) return new Date().toISOString();
  if (typeof ts === "string") return ts;
  if (typeof ts === "object" && ts !== null && "toDate" in ts) {
    return (ts as Timestamp).toDate().toISOString();
  }
  return new Date().toISOString();
}

export async function saveUserProfile(data: {
  uid: string;
  email: string;
  fullName: string;
  phone?: string;
}): Promise<void> {
  const db = getFirebaseDb();
  await setDoc(
    doc(db, "users", data.uid),
    {
      uid: data.uid,
      email: data.email.trim().toLowerCase(),
      fullName: data.fullName.trim(),
      phone: (data.phone || "").trim(),
      updatedAt: serverTimestamp(),
      createdAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export async function createFirestoreOrder(input: {
  userId: string;
  userEmail: string;
  items: { productId: string; quantity: number }[];
  customer: {
    fullName: string;
    phone: string;
    address: string;
    city: string;
    notes?: string;
  };
}): Promise<FirestoreOrder> {
  const parsed = checkoutSchema.parse({
    items: input.items,
    customer: input.customer,
  });

  // Always resolve authoritative prices and product snapshots from catalog
  const lineItems: OrderItemSnapshot[] = parsed.items.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) {
      throw new Error("An item in your bag is no longer available.");
    }
    return {
      productId: product.id,
      productName: product.name,
      unitPrice: product.price,
      quantity: item.quantity,
      imageUrl: product.image,
    };
  });

  const totalAmount = lineItems.reduce(
    (sum, line) => sum + line.unitPrice * line.quantity,
    0
  );

  if (totalAmount <= 0 || totalAmount > 10000000) {
    throw new Error("Your order total is outside the allowed limit.");
  }

  const randomPart =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID().slice(0, 5).toUpperCase()
      : Math.random().toString(36).slice(2, 7).toUpperCase();
  const orderNumber = `AD-${Date.now().toString(36).toUpperCase()}-${randomPart}`;

  const db = getFirebaseDb();
  const docPayload = {
    orderNumber,
    userId: input.userId,
    userEmail: input.userEmail,
    status: "pending" as OrderStatus,
    totalAmount,
    currency: "PKR" as const,
    customerName: parsed.customer.fullName,
    customerPhone: parsed.customer.phone,
    shippingAddress: parsed.customer.address,
    shippingCity: parsed.customer.city,
    ...(parsed.customer.notes ? { notes: parsed.customer.notes } : {}),
    items: lineItems,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, "orders"), docPayload);

  // Best-effort profile update so delivery details stay handy
  try {
    await setDoc(
      doc(db, "users", input.userId),
      {
        uid: input.userId,
        email: input.userEmail,
        fullName: parsed.customer.fullName,
        phone: parsed.customer.phone,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch {
    // Non-blocking
  }

  return {
    id: docRef.id,
    orderNumber,
    userId: input.userId,
    userEmail: input.userEmail,
    status: "pending",
    totalAmount,
    currency: "PKR",
    customerName: parsed.customer.fullName,
    customerPhone: parsed.customer.phone,
    shippingAddress: parsed.customer.address,
    shippingCity: parsed.customer.city,
    ...(parsed.customer.notes ? { notes: parsed.customer.notes } : {}),
    items: lineItems,
    createdAt: new Date().toISOString(),
  };
}

export async function fetchUserOrders(userId: string): Promise<FirestoreOrder[]> {
  const db = getFirebaseDb();
  const q = query(
    collection(db, "orders"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc"),
    limit(100)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      orderNumber: String(data.orderNumber || ""),
      userId: String(data.userId || ""),
      userEmail: String(data.userEmail || ""),
      status: (data.status || "pending") as OrderStatus,
      totalAmount: Number(data.totalAmount || 0),
      currency: "PKR",
      customerName: String(data.customerName || ""),
      customerPhone: String(data.customerPhone || ""),
      shippingAddress: String(data.shippingAddress || ""),
      shippingCity: String(data.shippingCity || ""),
      notes: data.notes ? String(data.notes) : undefined,
      items: Array.isArray(data.items) ? data.items : [],
      createdAt: formatTimestamp(data.createdAt),
      updatedAt: data.updatedAt ? formatTimestamp(data.updatedAt) : undefined,
    };
  });
}

export async function fetchAllOrders(): Promise<FirestoreOrder[]> {
  const db = getFirebaseDb();
  const q = query(
    collection(db, "orders"),
    orderBy("createdAt", "desc"),
    limit(200)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      orderNumber: String(data.orderNumber || ""),
      userId: String(data.userId || ""),
      userEmail: String(data.userEmail || ""),
      status: (data.status || "pending") as OrderStatus,
      totalAmount: Number(data.totalAmount || 0),
      currency: "PKR",
      customerName: String(data.customerName || ""),
      customerPhone: String(data.customerPhone || ""),
      shippingAddress: String(data.shippingAddress || ""),
      shippingCity: String(data.shippingCity || ""),
      notes: data.notes ? String(data.notes) : undefined,
      items: Array.isArray(data.items) ? data.items : [],
      createdAt: formatTimestamp(data.createdAt),
      updatedAt: data.updatedAt ? formatTimestamp(data.updatedAt) : undefined,
    };
  });
}

export async function updateOrderStatus(
  orderId: string,
  status: OrderStatus
): Promise<void> {
  const db = getFirebaseDb();
  await updateDoc(doc(db, "orders", orderId), {
    status,
    updatedAt: serverTimestamp(),
  });
}
