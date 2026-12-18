import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { AuthProvider } from "@/components/auth-context";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Adornista by KK | Luxury Clutches & Bags",
  description:
    "Statement crystal clutches and occasion bags, thoughtfully curated for every celebration across Pakistan. Discover Adornista by KK.",
  icons: {
    icon: "/brand/adornista-favicon.png",
    apple: "/brand/adornista-favicon.png",
  },
};

/**
 * Tiny inline script executed before paint to apply saved dark/light theme
 * with zero white flash on page reload.
 */
const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem("adornista-theme");
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = saved === "dark" || saved === "light" ? saved : (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className={`${display.variable} ${body.className}`}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
