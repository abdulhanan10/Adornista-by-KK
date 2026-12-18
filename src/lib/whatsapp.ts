export const WHATSAPP_NUMBER = "923046994580";
export const WHATSAPP_DISPLAY = "+92 304 6994580";
export const CONTACT_EMAIL = "adornistabykk@gmail.com";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message: string): void {
  const url = buildWhatsAppUrl(message);
  const popup = window.open(url, "_blank", "noopener,noreferrer");
  if (!popup) window.location.assign(url);
}

export function buildOrderConfirmationMessage(order: {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  shippingAddress: string;
  shippingCity: string;
  totalAmount: number;
  items: { productName: string; quantity: number; unitPrice: number }[];
  notes?: string;
}): string {
  const lines = [
    `Hello Adornista by KK!`,
    `I would like to confirm my order:`,
    ``,
    `Order Number: ${order.orderNumber}`,
    `Name: ${order.customerName}`,
    `Phone: ${order.customerPhone}`,
    `Delivery Address: ${order.shippingAddress}, ${order.shippingCity}`,
    ``,
    `Items:`,
    ...order.items.map(
      (item) =>
        `- ${item.productName} x ${item.quantity} (Rs ${(
          item.unitPrice * item.quantity
        ).toLocaleString("en-PK")})`
    ),
    ``,
    `Total: Rs ${order.totalAmount.toLocaleString("en-PK")}`,
  ];
  if (order.notes?.trim()) {
    lines.push(`Notes: ${order.notes.trim()}`);
  }
  lines.push(``, `Please confirm availability and delivery details. Thank you!`);
  return lines.join("\n");
}

export async function shareOrOpenWhatsApp(
  message: string,
  imagePaths: string[] = []
): Promise<void> {
  const imageUrls = imagePaths.map((path) =>
    new URL(path, window.location.origin).toString()
  );
  const fallback = [
    message,
    ...imageUrls.map((url, index) => `Product photo ${index + 1}: ${url}`),
  ].join("\n");

  const supportsFileSharing = () => {
    try {
      return (
        typeof navigator.share === "function" &&
        typeof navigator.canShare === "function" &&
        navigator.canShare({
          files: [
            new File([""], "adornista-product-photo.jpg", {
              type: "image/jpeg",
            }),
          ],
        })
      );
    } catch {
      return false;
    }
  };

  if (!imageUrls.length || !supportsFileSharing()) {
    openWhatsApp(fallback);
    return;
  }

  try {
    const files = await Promise.all(
      imageUrls.map(async (url, index) => {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Could not load product photo");
        const blob = await response.blob();
        return new File([blob], `adornista-product-photo-${index + 1}.jpg`, {
          type: blob.type || "image/jpeg",
        });
      })
    );
    if (navigator.canShare?.({ files })) {
      await navigator.share({
        title: "Adornista product inquiry",
        text: message,
        files,
      });
      return;
    }
    openWhatsApp(fallback);
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") return;
    openWhatsApp(fallback);
  }
}
