"use client";

import Image from "next/image";
import { MessageCircle, Sparkles } from "lucide-react";
import { useState } from "react";
import { buildWhatsAppUrl, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const BAG_STYLES = [
  "Crystal Box Clutch",
  "Heart Pearl Clutch",
  "Bow Embellished Clutch",
  "Beaded Top-Handle Bag",
  "Mini Evening Bag",
  "Something Unique (My Idea)",
];

const FINISH_OPTIONS = [
  "Antique Gold",
  "Champagne Gold",
  "Silver / Chrome",
  "Rose Gold",
  "Pearl White",
  "Custom Match to Outfit",
];

const BUDGET_RANGES = [
  "Rs 4,000 – 6,000",
  "Rs 6,000 – 8,500",
  "Rs 8,500 – 12,000",
  "Flexible / Premium Custom",
];

export function CustomBagSection() {
  const [style, setStyle] = useState(BAG_STYLES[0]);
  const [color, setColor] = useState("");
  const [finish, setFinish] = useState(FINISH_OPTIONS[0]);
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [eventDate, setEventDate] = useState("");
  const [details, setDetails] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      "Hello Adornista by KK! ✨",
      "I would like to create a CUSTOM BAG order:",
      "",
      `• Style: ${style}`,
      `• Color / Outfit Match: ${color.trim() || "To discuss"}`,
      `• Hardware / Handle Finish: ${finish}`,
      `• Estimated Budget: ${budget}`,
      ...(eventDate ? [`• Event Date: ${eventDate}`] : []),
      "",
      `My Custom Bag Idea:`,
      details.trim() || "I would love to share reference photos on WhatsApp.",
      "",
      "Please share possibilities, pricing, and timeline. Thank you!",
    ].join("\n");

    const url = buildWhatsAppUrl(message);
    const popup = window.open(url, "_blank", "noopener,noreferrer");
    if (!popup) window.location.assign(url);
  };

  return (
    <section className="section custom-bag-section" id="custom-order">
      <div className="wrap">
        <div className="custom-bag-card">
          <div className="custom-bag-visual">
            <Image
              src="/archive/094.jpg"
              alt="Adornista by KK custom crystal clutch craftsmanship"
              fill
              loading="lazy"
              decoding="async"
              sizes="(max-width: 900px) 100vw, 44vw"
              style={{ objectFit: "cover" }}
            />
            <div className="custom-bag-visual-overlay">
              <span className="hero-pill-badge">
                <Sparkles size={12} /> BESPOKE ATELIER
              </span>
              <h2>Dream it. We&apos;ll craft your sparkle.</h2>
              <p>
                Planning a nikah, mehndi, barat, or walima? Share your outfit
                shade, preferred silhouette, and ideas — our team will bring a
                one-of-a-kind clutch to life with you on WhatsApp.
              </p>
            </div>
          </div>

          <form className="custom-bag-form" onSubmit={handleSubmit}>
            <span className="eyebrow" style={{ color: "var(--gold)" }}>
              CUSTOM BAG CREATION
            </span>
            <h3 className="serif">Design your custom piece</h3>
            <p className="custom-bag-sub">
              Fill in a few details about your vision and continue directly on
              WhatsApp ({WHATSAPP_DISPLAY}) to finalize stones, pearls, and
              photos.
            </p>

            <div className="custom-bag-grid">
              <div className="field">
                <label htmlFor="custom-style">Bag style</label>
                <select
                  id="custom-style"
                  className="themed-native-select"
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                >
                  {BAG_STYLES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="custom-finish">Hardware / pearl finish</label>
                <select
                  id="custom-finish"
                  className="themed-native-select"
                  value={finish}
                  onChange={(e) => setFinish(e.target.value)}
                >
                  {FINISH_OPTIONS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="custom-color">Color or outfit shade</label>
                <input
                  id="custom-color"
                  type="text"
                  placeholder="e.g. Emerald green, ivory & gold, blush"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="custom-budget">Preferred budget</label>
                <select
                  id="custom-budget"
                  className="themed-native-select"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                >
                  {BUDGET_RANGES.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="custom-date">Event date (optional)</label>
              <input
                id="custom-date"
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="custom-idea">Describe your custom bag idea</label>
              <textarea
                id="custom-idea"
                rows={3}
                placeholder="Tell us about initials, flower motifs, pearl handle, tassel style, or attach your outfit inspiration photo right after opening WhatsApp..."
                value={details}
                onChange={(e) => setDetails(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="button button-whatsapp button-pill"
              style={{ width: "100%", marginTop: 8, padding: "14px 22px" }}
            >
              <MessageCircle size={16} /> Discuss Custom Bag on WhatsApp (
              {WHATSAPP_DISPLAY})
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
