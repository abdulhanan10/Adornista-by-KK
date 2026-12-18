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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.className}`}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
