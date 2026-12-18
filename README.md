# Adornista by KK

A luxury storefront for **Adornista by KK** crystal clutches and occasion bags, built with **Next.js (static export)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Firebase Authentication**, **Cloud Firestore**, and **Firebase Hosting** — designed to run **100% on the Firebase Spark (free) plan** with zero plan upgrades required.

## Live & Project Links

- **Firebase Project**: `adornista-by-kk`
- **Firebase Hosting URL**: `https://adornista-by-kk.web.app`
- **WhatsApp Order Confirmation**: [+92 304 6994580](https://wa.me/923046994580)
- **Email**: [adornistabykk@gmail.com](mailto:adornistabykk@gmail.com)

## Key Features

- **Guest Browsing + Account-Gated Checkout**: Guests can browse all products, filter, search, view details, and add clutches to their shopping bag. To place an order, customers must create an account and verify their email.
- **Firebase Authentication**:
  - Dedicated `/login`, `/signup`, `/forgot-password`, and `/auth-action` pages.
  - Email verification flow with themed confirmation cards (**"Please verify your account — a verification email has been sent"**) and resend/refresh controls.
  - Password reset flow with themed confirmation cards.
- **Cloud Firestore Orders**:
  - Every placed order is saved to the `orders` collection in Firestore with item snapshots, prices verified from the catalog, delivery details, customer UID, and `pending` status.
  - User profiles are saved to `users/{uid}`.
  - Secured via `firestore.rules` (only verified users can create their own pending orders; owners read their own orders; verified admin email manages order statuses at `/admin`).
- **WhatsApp Confirmation Handoff**: After an order is placed and stored in Firestore, a confirmation card displays a prominent **Confirm Order on WhatsApp (+92 304 6994580)** button pre-filled with the order number, items, total, and delivery address.
- **Luxury Redesign**:
  - Refined, crisp transparent `AK · Adornista By KK` brand logo (`public/brand/adornista-logo.png`).
  - Front **Hero Slider** showcasing featured clutches with unique slogans for each slide.
  - Catchy **rounded product cards** with discount badges, hover zoom, and quick-add buttons.
  - Client-side **Style Concierge** chat widget that runs free on the Spark plan.

## Local Setup

1. Install dependencies (Node.js 20.9+):
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and paste your Firebase Web App config from **Firebase Console → Project Settings → General → Your apps**.
3. Run locally:
   ```bash
   npm run dev
   ```
4. Build static export (`out/`):
   ```bash
   npm run build
   ```
5. Deploy to Firebase Hosting & Firestore rules:
   ```bash
   firebase login
   firebase deploy
   ```

## Security Rules & Admin Access

- Edit `firestore.rules` to change or add admin emails (defaults to `adornistabykk@gmail.com`).
- Match the same email(s) in `NEXT_PUBLIC_ADMIN_EMAILS`.
- Ensure **Email/Password** sign-in is enabled in Firebase Console → Authentication → Sign-in method, and that `adornista-by-kk.web.app` is listed under **Authorized domains**.
