import { formatPrice, products } from "./products";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY } from "./whatsapp";

/**
 * Free, zero-backend style concierge that matches user queries directly
 * against the Adornista by KK catalog (runs 100% on Firebase Spark plan).
 */
export function getConciergeReply(rawInput: string): string {
  const text = rawInput.trim().toLowerCase();
  if (!text) {
    return "Tell me about your occasion, outfit color, or budget and I will suggest a clutch for you.";
  }

  if (/(deliver|shipping|cod|cash on delivery|time|days|city|pakistan)/.test(text)) {
    return `We deliver nationwide across Pakistan with complimentary delivery on orders above Rs 10,000. Place your order on the website after signing in, then tap Confirm on WhatsApp (${WHATSAPP_DISPLAY}) and we will share delivery timing right away.`;
  }

  if (/(order|buy|checkout|how to|whatsapp|contact|email)/.test(text)) {
    return `Add your favorite clutches to your bag, create or verify your account, and complete checkout to record your order. Right after checkout, you can confirm directly on WhatsApp at ${WHATSAPP_DISPLAY} or reach us at ${CONTACT_EMAIL}.`;
  }

  if (/(price|budget|under|cheap|affordable|below|max)/.test(text)) {
    const budgetMatch = text.match(/(\d{4,5})/);
    const maxPrice = budgetMatch ? Number(budgetMatch[1]) : 4000;
    const picks = products.filter((p) => p.price <= maxPrice).slice(0, 3);
    if (picks.length) {
      return `Within Rs ${maxPrice.toLocaleString("en-PK")}, you might love: ${picks
        .map((p) => `${p.name} (${formatPrice(p.price)})`)
        .join(", ")}. Tap any card to view details or add it to your bag.`;
    }
  }

  const keywords = text
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length >= 3);

  const scored = products
    .map((p) => {
      const haystack = `${p.name} ${p.description} ${p.category} ${p.tag || ""}`.toLowerCase();
      let score = 0;
      for (const word of keywords) {
        if (haystack.includes(word)) score += 2;
      }
      if (/wedding|bridal|nikah|mehndi|walima|barat|festive|party|evening/.test(text)) {
        if (p.tag === "Bestseller") score += 1;
      }
      return { product: p, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (scored.length > 0) {
    const summary = scored
      .map((s) => `${s.product.name} (${formatPrice(s.product.price)})`)
      .join(", ");
    return `Based on what you shared, I recommend: ${summary}. Want photos or custom styling help? Message us anytime on WhatsApp at ${WHATSAPP_DISPLAY}.`;
  }

  const bestsellers = products.filter((p) => p.tag === "Bestseller").slice(0, 3);
  return `Our most-loved pieces right now are ${bestsellers
    .map((p) => `${p.name} (${formatPrice(p.price)})`)
    .join(", ")}. Tell me a color like emerald, gold, pink, ruby, or silver and I can narrow it down.`;
}
