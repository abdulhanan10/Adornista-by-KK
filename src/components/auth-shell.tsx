"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export function AuthShell({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="auth-page">
      <header className="auth-topbar">
        <Link href="/" className="auth-back">
          <ArrowLeft size={16} /> Back to store
        </Link>
        <Link href="/" className="auth-logo-link" aria-label="Adornista by KK home">
          <Image
            src="/brand/adornista-logo.png"
            alt="Adornista by KK"
            width={110}
            height={86}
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

      <main className="auth-grid">
        <section className="auth-showcase">
          <div className="auth-showcase-image">
            <Image
              src="/archive/069.jpg"
              alt="Adornista by KK sculpted golden crystal clutch"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 48vw"
              style={{ objectFit: "cover" }}
            />
            <div className="auth-showcase-overlay">
              <span className="eyebrow">ADORNISTA BY KK</span>
              <h2>Luxury crafted for your unforgettable moments.</h2>
              <p>
                Create your account to place orders, track every celebration
                piece, and confirm effortlessly on WhatsApp.
              </p>
              <ul className="auth-perks">
                <li>
                  <Sparkles size={15} /> Handpicked crystal &amp; pearl clutches
                </li>
                <li>
                  <ShieldCheck size={15} /> Verified, secure account ordering
                </li>
                <li>
                  <Truck size={15} /> Nationwide delivery across Pakistan
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="auth-card-wrap">
          <div className="auth-card">
            <span className="eyebrow auth-card-eyebrow">{eyebrow}</span>
            <h1 className="auth-card-title">{title}</h1>
            <p className="auth-card-subtitle">{subtitle}</p>
            {children}
          </div>
        </section>
      </main>
    </div>
  );
}
