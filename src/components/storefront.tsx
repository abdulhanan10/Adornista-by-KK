"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Images,
  Menu,
  MessageCircle,
  Minus,
  Plus,
  RefreshCw,
  Search,
  Send,
  ShoppingBag,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";
import { memo, useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useAuth, formatFirebaseAuthError } from "@/components/auth-context";
import { CustomBagSection } from "@/components/custom-bag-section";
import { SortDropdown } from "@/components/sort-dropdown";
import { StatusCard } from "@/components/status-card";
import { ThemeToggle } from "@/components/theme-toggle";
import { getConciergeReply } from "@/lib/concierge";
import { createFirestoreOrder, type FirestoreOrder } from "@/lib/orders";
import { formatPrice, getProductImages, type Product } from "@/lib/products";
import archive from "@/lib/archive.json";
import {
  buildOrderConfirmationMessage,
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  shareOrOpenWhatsApp,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from "@/lib/whatsapp";

type CartItem = { product: Product; quantity: number };

const HERO_SLIDES = [
  {
    image: "/archive/069.jpg",
    alt: "Sculptural golden crystal statement clutch on a dark studio backdrop",
    eyebrow: "THE GOLDEN HOUR EDIT",
    lineOne: "Carry pure",
    lineTwo: "radiance into",
    emphasis: "every room.",
    slogan: "Where golden craftsmanship meets unforgettable sparkle.",
    description:
      "A sculptural gold metal clutch crusted with shimmering crystals — crafted to light up weddings, festive soirées, and every grand entrance.",
    accent: "#d6b274",
    frameColor: "#1d1a16",
    productId: "butterfly-metal",
  },
  {
    image: "/archive/015.jpg",
    alt: "Emerald green floral crystal clutch with luminous pearl handle",
    eyebrow: "THE EMERALD EDIT",
    lineOne: "Bold jewel",
    lineTwo: "tones made to",
    emphasis: "mesmerize.",
    slogan: "Timeless emerald brilliance, finished with luminous pearls.",
    description:
      "Hand-set emerald petals and a cascading pearl handle bring royal grace to mehndi nights, formal dinners, and festive celebrations.",
    accent: "#7ec49c",
    frameColor: "#141d18",
    productId: "verdelune",
  },
  {
    image: "/archive/008.jpg",
    alt: "Gold metal clutch adorned with ruby-red crystal floral artwork",
    eyebrow: "THE REGAL EDIT",
    lineOne: "Dressed in",
    lineTwo: "ruby fire &",
    emphasis: "liquid gold.",
    slogan: "Make every celebration feel like a royal affair.",
    description:
      "Rich ruby crystals bloom across a gleaming gold silhouette — designed for bridal trousseaus, baraat evenings, and statements that linger.",
    accent: "#df7f7f",
    frameColor: "#211616",
    productId: "scarlet-majesty",
  },
  {
    image: "/archive/030.jpg",
    alt: "Rosé pink crystal bow clutch with a pearl handle",
    eyebrow: "THE ROMANTIC EDIT",
    lineOne: "Soft sparkle,",
    lineTwo: "bound in a",
    emphasis: "jeweled bow.",
    slogan: "A little romance, a lot of sparkle, endlessly iconic.",
    description:
      "Dazzling blush-pink rhinestones shaped into a playful bow with a classic pearl strap — made for sweet celebrations and picture-perfect nights.",
    accent: "#efb3c9",
    frameColor: "#22181d",
    productId: "rose-pearl-bow",
  },
  {
    image: "/archive/036.jpg",
    alt: "Deep emerald crystal-encrusted rounded clutch reflecting in gold candlelight",
    eyebrow: "THE SIGNATURE EDIT",
    lineOne: "The art of",
    lineTwo: "arriving in",
    emphasis: "your style.",
    slogan: "Small enough to hold. Iconic enough to remember.",
    description:
      "Faceted emerald stones shimmer from every angle against gleaming gold reflections — an instant heirloom piece for the Adornista woman.",
    accent: "#88c9a8",
    frameColor: "#161918",
    productId: "emerald-royale",
  },
];

const SLIDE_INTERVAL_MS = 5800;

const HeroSlider = memo(function HeroSlider({
  onOpenProduct,
}: {
  onOpenProduct: (productId: string) => void;
}) {
  const [heroIndex, setHeroIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const activeHero = HERO_SLIDES[heroIndex];
  const nextHero = HERO_SLIDES[(heroIndex + 1) % HERO_SLIDES.length];

  // Auto-advance only when visible and not paused
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setHeroIndex((i) => (i + 1) % HERO_SLIDES.length);
      }
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  // Preload next slide image so transitions never blink on mobile or web
  useEffect(() => {
    const img = new window.Image();
    img.src = nextHero.image;
  }, [nextHero.image]);

  const goPrev = () =>
    setHeroIndex((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setHeroIndex((i) => (i + 1) % HERO_SLIDES.length);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setPaused(true);
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const startX = touchStartX.current;
    touchStartX.current = null;
    setPaused(false);
    if (startX === null) return;
    const endX = e.changedTouches[0]?.clientX ?? startX;
    const delta = endX - startX;
    if (Math.abs(delta) > 45) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return (
    <section
      className="hero"
      style={{
        background: `radial-gradient(circle at 76% 42%, ${activeHero.accent}24 0%, transparent 48%), linear-gradient(125deg, #171411 0%, ${activeHero.frameColor} 100%)`,
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="wrap hero-grid">
        <div className="hero-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeHero.image}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <span
                className="hero-pill-badge"
                style={{ borderColor: `${activeHero.accent}66` }}
              >
                <Sparkles size={12} /> {activeHero.eyebrow}
              </span>
              <h1 className="display">
                {activeHero.lineOne}
                <br />
                {activeHero.lineTwo}
                <br />
                <i style={{ color: activeHero.accent }}>
                  {activeHero.emphasis}
                </i>
              </h1>
              <p className="hero-slogan">&ldquo;{activeHero.slogan}&rdquo;</p>
              <p className="hero-desc">{activeHero.description}</p>
              <div className="hero-actions">
                <button
                  type="button"
                  className="button light button-pill"
                  onClick={() => onOpenProduct(activeHero.productId)}
                >
                  View Featured Clutch <ArrowRight size={14} />
                </button>
                <a className="button ghost button-pill" href="#collection">
                  Explore All Bags
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

          <div
            className="hero-controls"
            role="group"
            aria-label="Featured bag slides"
          >
            <button
              className="hero-arrow"
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="hero-dots">
              {HERO_SLIDES.map((slide, index) => (
                <button
                  type="button"
                  key={slide.image}
                  className={heroIndex === index ? "active" : ""}
                  aria-label={`Show ${slide.eyebrow}`}
                  aria-pressed={heroIndex === index}
                  onClick={() => setHeroIndex(index)}
                >
                  <span />
                </button>
              ))}
            </div>
            <button
              className="hero-arrow"
              type="button"
              onClick={goNext}
              aria-label="Next slide"
            >
              <ChevronRight size={16} />
            </button>
            <span className="hero-slide-counter">
              0{heroIndex + 1} <i>/</i> 0{HERO_SLIDES.length}
            </span>
          </div>
        </div>

        <div className="hero-visual-wrap">
          <AnimatePresence mode="wait">
            <motion.button
              type="button"
              className="hero-visual-card"
              key={activeHero.image}
              onClick={() => onOpenProduct(activeHero.productId)}
              initial={{ opacity: 0, x: 20, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -16, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              aria-label={`Inspect ${activeHero.eyebrow}`}
            >
              <Image
                src={activeHero.image}
                alt={activeHero.alt}
                fill
                priority={heroIndex === 0}
                decoding="async"
                sizes="(max-width: 900px) 92vw, 42vw"
                style={{ objectFit: "cover" }}
              />
              <span className="hero-card-caption">
                <span>{activeHero.eyebrow}</span>
                <strong>Tap to explore</strong>
              </span>
            </motion.button>
          </AnimatePresence>
        </div>
      </div>
      <div className="hero-progress-track" aria-hidden="true">
        <motion.div
          key={`${heroIndex}-${paused ? "p" : "r"}`}
          className="hero-progress-bar"
          style={{ background: activeHero.accent }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: paused ? 0 : 1 }}
          transition={{
            duration: paused ? 0.15 : SLIDE_INTERVAL_MS / 1000,
            ease: "linear",
          }}
        />
      </div>
    </section>
  );
});

const StudioArchive = memo(function StudioArchive() {
  const [archiveIndex, setArchiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setArchiveIndex((i) => (i + 1) % archive.length);
      }
    }, 4400);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="section archive-section">
      <div className="wrap">
        <div className="archive-head">
          <div>
            <span className="eyebrow">A CLOSER LOOK</span>
            <h2 className="serif">From the studio</h2>
            <p>
              More sparkling creations from Adornista by KK. Tap any photo to
              ask about details and availability on WhatsApp.
            </p>
          </div>
          <div className="archive-controls">
            <button
              className="icon-button"
              aria-label="Previous studio pieces"
              onClick={() =>
                setArchiveIndex((i) => (i - 1 + archive.length) % archive.length)
              }
            >
              <ChevronLeft size={18} />
            </button>
            <button
              className="icon-button"
              aria-label="Next studio pieces"
              onClick={() => setArchiveIndex((i) => (i + 1) % archive.length)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="archive-grid">
          {Array.from({ length: 4 }, (_, n) => {
            const item = archive[(archiveIndex + n) % archive.length];
            return (
              <a
                className="archive-card"
                key={item.src}
                onClick={(event) => {
                  event.preventDefault();
                  void shareOrOpenWhatsApp(
                    "Hello Adornista by KK! I am interested in the clutch shown in this photo. Please share details and availability.",
                    [item.src]
                  );
                }}
                href={buildWhatsAppUrl(
                  "Hello Adornista by KK! I am interested in a clutch from your studio gallery. Please share details and availability."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="archive-photo">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={640}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 700px) 48vw, 24vw"
                  />
                  <span>
                    Ask on WhatsApp <ArrowRight size={13} />
                  </span>
                </div>
                <div className="archive-caption">
                  STUDIO SELECTION · ADORNISTA BY KK
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
});

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
  { value: "name", label: "Name" },
];

function getHeaderDisplayName(user: {
  displayName?: string | null;
  email?: string | null;
}): string {
  const raw = user.displayName?.trim();
  if (raw) return raw;
  if (user.email) return user.email.split("@")[0];
  return "Account";
}

function ProductGalleryModal({
  product,
  discountPct,
  onClose,
  onAdd,
}: {
  product: Product;
  discountPct: number;
  onClose: () => void;
  onAdd: (p: Product) => void;
}) {
  const images = getProductImages(product);
  const [slideIndex, setSlideIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setSlideIndex(0);
  }, [product.id]);

  const hasMultiple = images.length > 1;
  const currentImg = images[slideIndex] || product.image;

  const prev = () =>
    setSlideIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setSlideIndex((i) => (i + 1) % images.length);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!hasMultiple || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta < 0) next();
      else prev();
    }
  };

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal product-modal"
        initial={{ y: 12, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={19} />
        </button>

        <div
          className="product-modal-gallery"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="product-modal-stage">
            <Image
              key={currentImg}
              className="product-modal-image"
              src={currentImg}
              alt={`${product.name} — view ${slideIndex + 1} of ${images.length}`}
              width={900}
              height={1200}
              priority
            />
            {hasMultiple && (
              <>
                <button
                  type="button"
                  className="modal-nav-btn prev"
                  onClick={prev}
                  aria-label="Previous angle"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="modal-nav-btn next"
                  onClick={next}
                  aria-label="Next angle"
                >
                  <ChevronRight size={18} />
                </button>
                <span className="modal-slide-count">
                  {slideIndex + 1} / {images.length}
                </span>
              </>
            )}
          </div>

          {hasMultiple && (
            <div className="modal-thumbs" role="tablist" aria-label="Product angles">
              {images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  role="tab"
                  aria-selected={idx === slideIndex}
                  aria-label={`Show angle ${idx + 1}`}
                  className={`modal-thumb ${idx === slideIndex ? "active" : ""}`}
                  onClick={() => setSlideIndex(idx)}
                >
                  <Image src={img} alt="" width={72} height={88} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="product-modal-copy">
          <span className="eyebrow">{product.category}</span>
          <h2>{product.name}</h2>
          <div className="price modal-price">
            <strong>{formatPrice(product.price)}</strong>{" "}
            <del>{formatPrice(product.compareAt)}</del>
            {discountPct > 0 && (
              <span className="product-discount inline-discount">
                Save {discountPct}%
              </span>
            )}
          </div>
          <p>{product.description}</p>
          {hasMultiple && (
            <span className="modal-angle-hint">
              <Images size={13} /> {images.length} angles available — swipe or
              tap thumbnails
            </span>
          )}
          <button
            className="button button-pill"
            onClick={() => {
              onAdd(product);
              onClose();
            }}
          >
            Add to bag <Plus size={14} />
          </button>
          <button
            type="button"
            className="button button-whatsapp button-pill"
            onClick={() =>
              void shareOrOpenWhatsApp(
                `Hello Adornista by KK! I am interested in ${product.name} (${formatPrice(product.price)}). Please share details and availability.`,
                [currentImg]
              )
            }
          >
            <MessageCircle size={15} /> Ask on WhatsApp
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Storefront({
  products,
  catalogPage = false,
}: {
  products: Product[];
  catalogPage?: boolean;
}) {
  const { user, configured, refreshUser, resendVerification, signOutUser } =
    useAuth();

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Welcome to Adornista by KK! Tell me about your occasion, outfit color, or budget and I will help you pick the perfect clutch.",
    },
  ]);

  // Checkout state
  const [checking, setChecking] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [placedOrder, setPlacedOrder] = useState<FirestoreOrder | null>(null);
  const [verifyBusy, setVerifyBusy] = useState(false);
  const [verifyFeedback, setVerifyFeedback] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("adornista-cart");
      if (saved) setCart(JSON.parse(saved));
    } catch {
      // Ignore storage issues
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("adornista-cart", JSON.stringify(cart));
    } catch {
      // Ignore storage issues
    }
  }, [cart]);

  // Lock background scroll while a drawer, modal, or mobile menu is open
  useEffect(() => {
    const locked = cartOpen || Boolean(selected) || mobileOpen;
    if (!locked) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [cartOpen, selected, mobileOpen]);

  // Close overlays cleanly with Escape on desktop keyboards
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (selected) setSelected(null);
      else if (cartOpen) setCartOpen(false);
      else if (chatOpen) setChatOpen(false);
      else if (mobileOpen) setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected, cartOpen, chatOpen, mobileOpen]);

  const toastTimerRef = useRef<number | null>(null);
  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(""), 2800);
  };

  const categories = ["All", "Crystal Clutches", "Mini Bags"];

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    let list = products.filter(
      (p) =>
        (category === "All" ||
          p.category === category ||
          (category === "Mini Bags" && p.name.toLowerCase().includes("mini"))) &&
        (!q || `${p.name} ${p.description}`.toLowerCase().includes(q))
    );
    if (sort === "price-low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "name")
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, category, deferredQuery, sort]);

  const visibleProducts = catalogPage ? filtered : filtered.slice(0, 12);
  const count = cart.reduce((s, i) => s + i.quantity, 0);
  const total = cart.reduce((s, i) => s + i.product.price * i.quantity, 0);

  const add = (product: Product) => {
    setPlacedOrder(null);
    setCart((prev) => {
      const found = prev.find((i) => i.product.id === product.id);
      return found
        ? prev.map((i) =>
            i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
          )
        : [...prev, { product, quantity: 1 }];
    });
    showToast(`${product.name} added to your bag`);
  };

  const updateQty = (id: string, delta: number) =>
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === id ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );

  const handleCheckout = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCheckoutError("");
    if (!user || !user.emailVerified || !configured) return;

    setChecking(true);
    const fd = new FormData(e.currentTarget);
    try {
      const order = await createFirestoreOrder({
        userId: user.uid,
        userEmail: user.email || "",
        items: cart.map((i) => ({
          productId: i.product.id,
          quantity: i.quantity,
        })),
        customer: {
          fullName: String(fd.get("fullName") || ""),
          phone: String(fd.get("phone") || ""),
          address: String(fd.get("address") || ""),
          city: String(fd.get("city") || ""),
          notes: String(fd.get("notes") || "") || undefined,
        },
      });
      setPlacedOrder(order);
      setCart([]);
      showToast(`Order ${order.orderNumber} placed!`);
    } catch (err) {
      setCheckoutError(
        err instanceof Error
          ? err.message
          : "Could not place your order. Please try again."
      );
    } finally {
      setChecking(false);
    }
  };

  const handleResendVerify = async () => {
    setVerifyBusy(true);
    setVerifyFeedback("");
    try {
      await resendVerification();
      setVerifyFeedback(
        `Verification email sent to ${user?.email}. Check your inbox and spam folder.`
      );
    } catch (err) {
      setVerifyFeedback(formatFirebaseAuthError(err));
    } finally {
      setVerifyBusy(false);
    }
  };

  const handleRefreshVerify = async () => {
    setVerifyBusy(true);
    setVerifyFeedback("");
    try {
      const updated = await refreshUser();
      setVerifyFeedback(
        updated?.emailVerified
          ? "Account verified! You can now place your order."
          : "Not verified yet. Open the verification email and click the link first."
      );
    } catch (err) {
      setVerifyFeedback(formatFirebaseAuthError(err));
    } finally {
      setVerifyBusy(false);
    }
  };

  const sendChat = (e: React.FormEvent) => {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text) return;
    setMessages((m) => [
      ...m,
      { role: "user", text },
      { role: "assistant", text: getConciergeReply(text) },
    ]);
    setChatInput("");
  };

  const handleLogout = async () => {
    await signOutUser();
    showToast("You have been signed out.");
  };

  const openHeroProduct = useCallback(
    (productId: string) => {
      const match = products.find((p) => p.id === productId);
      if (match) setSelected(match);
      else
        document
          .getElementById("collection")
          ?.scrollIntoView({ behavior: "smooth" });
    },
    [products]
  );

  const getDiscountPct = (p: Product) =>
    p.compareAt > p.price
      ? Math.round(((p.compareAt - p.price) / p.compareAt) * 100)
      : 0;

  return (
    <>
      <div className="topline">
        COMPLIMENTARY DELIVERY ABOVE PKR 10,000 &nbsp; · &nbsp; CONFIRM ORDERS ON
        WHATSAPP {WHATSAPP_DISPLAY}
      </div>

      <header className="site-header">
        <div className="wrap nav">
          <button
            className="icon-button mobile-menu"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Open navigation"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <nav className="navlinks">
            <Link href="/products" className={catalogPage ? "active" : ""}>
              All Bags
            </Link>
            <a href={catalogPage ? "/#collection" : "#collection"}>Shop</a>
            <a href={catalogPage ? "/#custom-order" : "#custom-order"}>
              Custom Bag
            </a>
            <a href={catalogPage ? "/#story" : "#story"}>Our Story</a>
            <a href="#contact">Contact</a>
          </nav>

          <Link href="/" className="brand brand-image" aria-label="Adornista by KK">
            <Image
              src="/brand/adornista-logo.png"
              alt="Adornista by KK logo"
              width={118}
              height={92}
              priority
            />
            <span className="brand-wordmark">
              Adornista
              <small>BAGS &amp; JEWELRY</small>
            </span>
          </Link>

          <div className="navtools">
            <ThemeToggle />

            {user ? (
              <Link
                className="nav-account-pill"
                href="/account"
                aria-label={`Account for ${getHeaderDisplayName(user)}`}
                title={getHeaderDisplayName(user)}
              >
                <UserRound size={16} />
                <span className="account-label account-username">
                  {getHeaderDisplayName(user)}
                </span>
              </Link>
            ) : (
              <Link
                className="nav-account-pill"
                href="/login"
                aria-label="Sign in"
              >
                <UserRound size={16} />
                <span className="account-label">Sign in</span>
              </Link>
            )}

            <button
              className="icon-button"
              onClick={() =>
                document
                  .getElementById("collection")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              aria-label="Search products"
            >
              <Search size={19} />
            </button>

            <button
              className="icon-button bag-trigger"
              onClick={() => {
                setCartOpen(true);
                setCheckoutError("");
              }}
              aria-label="Open shopping bag"
            >
              <ShoppingBag size={19} />
              {count > 0 && <span className="counter">{count}</span>}
            </button>
          </div>

          {mobileOpen && (
            <nav className="mobile-nav">
              <Link href="/products" onClick={() => setMobileOpen(false)}>
                All Bags ({products.length})
              </Link>
              <a
                href={catalogPage ? "/#collection" : "#collection"}
                onClick={() => setMobileOpen(false)}
              >
                Shop Collection
              </a>
              <a
                href={catalogPage ? "/#custom-order" : "#custom-order"}
                onClick={() => setMobileOpen(false)}
              >
                Design Custom Bag
              </a>
              <a
                href={catalogPage ? "/#story" : "#story"}
                onClick={() => setMobileOpen(false)}
              >
                Our Story
              </a>
              <a href="#contact" onClick={() => setMobileOpen(false)}>
                Contact
              </a>
              {user ? (
                <>
                  <Link href="/account" onClick={() => setMobileOpen(false)}>
                    My Account &amp; Orders
                  </Link>
                  <button
                    type="button"
                    className="mobile-nav-btn"
                    onClick={() => {
                      void handleLogout();
                      setMobileOpen(false);
                    }}
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={() => setMobileOpen(false)}>
                    Sign In
                  </Link>
                  <Link href="/signup" onClick={() => setMobileOpen(false)}>
                    Create Account
                  </Link>
                </>
              )}
            </nav>
          )}
        </div>
      </header>

      <main id="top">
        {!catalogPage && (
          /* FRONT HERO SLIDER WITH UNIQUE SLOGANS (ISOLATED FOR ZERO GRID RE-RENDERS) */
          <HeroSlider onOpenProduct={openHeroProduct} />
        )}

        {/* PRODUCT COLLECTION GRID WITH ROUNDED CARDS */}
        <section id="collection" className="section">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">
                {catalogPage ? "THE COMPLETE COLLECTION" : "THE ADORNISTA EDIT"}
              </span>
              <h2>
                {catalogPage ? "Shop every piece" : "Find your finishing touch"}
              </h2>
              <p>
                {catalogPage
                  ? `Explore all ${products.length} handcrafted occasion clutches & mini bags.`
                  : "Catchy, crystal-embellished silhouettes designed to make every entrance unforgettable."}
              </p>
            </div>

            <div className="toolbar">
              <div className="filters">
                {categories.map((c) => (
                  <button
                    key={c}
                    className={`filter ${category === c ? "active" : ""}`}
                    onClick={() => setCategory(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <div className="sort-search">
                <label className="searchbox">
                  <Search size={15} />
                  <input
                    placeholder="Search clutches..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    aria-label="Search products"
                  />
                </label>
                <SortDropdown
                  value={sort}
                  options={SORT_OPTIONS}
                  onChange={setSort}
                />
              </div>
            </div>

            <div className="product-grid">
              {visibleProducts.map((p, i) => {
                const discount = getDiscountPct(p);
                const angleCount = getProductImages(p).length;
                return (
                  <article key={p.id} className="product-card">
                    <div className="product-image" onClick={() => setSelected(p)}>
                      <Image
                        src={p.image}
                        alt={p.name}
                        width={640}
                        height={800}
                        loading={i < 4 ? "eager" : "lazy"}
                        decoding="async"
                        priority={i < 4}
                        sizes="(max-width: 700px) 48vw, (max-width: 1000px) 30vw, 24vw"
                      />

                      <div className="product-badges">
                        {p.tag && <span className="product-tag">{p.tag}</span>}
                        {discount > 0 && (
                          <span className="product-discount">-{discount}%</span>
                        )}
                      </div>

                      {angleCount > 1 && (
                        <span
                          className="product-angle-pill"
                          aria-label={`${angleCount} photos available`}
                        >
                          <Images size={11} /> {angleCount}
                        </span>
                      )}

                      <button
                        className="product-wish-btn"
                        aria-label={`View details for ${p.name}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelected(p);
                        }}
                      >
                        <Heart size={15} />
                      </button>

                      <div className="quick-add">
                        <button
                          className="button button-pill"
                          onClick={(e) => {
                            e.stopPropagation();
                            add(p);
                          }}
                        >
                          Add to bag <Plus size={13} />
                        </button>
                      </div>
                    </div>

                    <div className="product-info">
                      <div className="product-info-top">
                        <div>
                          <div className="product-name">{p.name}</div>
                          <div className="product-category">{p.category}</div>
                        </div>
                        <div className="price">
                          <strong>{formatPrice(p.price)}</strong>
                          <del>{formatPrice(p.compareAt)}</del>
                        </div>
                      </div>
                      <button
                        className="quickmobile"
                        onClick={() => add(p)}
                      >
                        Add to bag <Plus size={12} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {filtered.length === 0 && (
              <div className="empty">No pieces found. Try another search.</div>
            )}

            {!catalogPage && (
              <div className="collection-more">
                <span>
                  Discover all {products.length} crystal clutches &amp; evening bags.
                </span>
                <Link href="/products" className="button button-pill">
                  View all {products.length} products <ArrowRight size={14} />
                </Link>
              </div>
            )}
          </div>
        </section>

        {!catalogPage && (
          <>
            <section className="wrap">
              <div className="collection-banner" id="story">
                <div className="collection-image-wrap">
                  <Image
                    src="/archive/065.jpg"
                    alt="Carnival Royale crystal clutch on black satin by Adornista by KK"
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 860px) 100vw, 50vw"
                    className="collection-story-img"
                  />
                </div>
                <div className="collection-copy">
                  <span className="eyebrow">THE ART OF ARRIVING</span>
                  <h2>
                    Not just an accessory.
                    <br />
                    <i>A feeling.</i>
                  </h2>
                  <p>
                    Each Adornista piece brings its own kind of magic — rich
                    colour, intricate crystal detail, and a touch of sparkle for
                    the celebrations you want to cherish forever.
                  </p>
                  <Link href="/products" className="button button-pill">
                    Explore the collection <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </section>

            <CustomBagSection />

            <StudioArchive />

            <section className="testimonial">
              <div className="wrap">
                <div className="stars">✳ &nbsp; ✳ &nbsp; ✳</div>
                <blockquote>
                  &ldquo;The kind of piece that turns getting ready into the best
                  part of the evening.&rdquo;
                </blockquote>
                <cite>The Adornista feeling</cite>
              </div>
            </section>

            <section className="newsletter">
              <span className="eyebrow">A NOTE FROM ADORNISTA</span>
              <h3>Find the piece for your moment.</h3>
              <p>
                Ask us about colours, availability, or custom styling for your
                occasion.
              </p>
              <div
                className="hero-actions"
                style={{ justifyContent: "center", flexWrap: "wrap" }}
              >
                <a
                  className="button button-whatsapp button-pill"
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={15} /> Chat on WhatsApp ({WHATSAPP_DISPLAY})
                </a>
                <a
                  className="button button-outline button-pill"
                  href={`mailto:${CONTACT_EMAIL}`}
                >
                  Email Adornista
                </a>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="footer" id="contact">
        <div className="wrap">
          <div className="footer-top">
            <div>
              <span className="footer-brand-lockup">
                <Image
                  src="/brand/adornista-logo.png"
                  alt="Adornista by KK"
                  width={126}
                  height={98}
                  className="footer-brand-logo"
                />
                <span>
                  Adornista<small>BY KK</small>
                </span>
              </span>
              <p>
                Statement crystal clutches &amp; bags, chosen with care. For your
                most beautiful celebrations and every moment worth remembering.
              </p>
            </div>
            <div>
              <h4>Discover</h4>
              <Link href="/products">All products</Link>
              <a href={catalogPage ? "/#collection" : "#collection"}>Shop all</a>
              <a href={catalogPage ? "/#story" : "#story"}>Our story</a>
            </div>
            <div>
              <h4>Account</h4>
              <Link href="/login">Sign in</Link>
              <Link href="/signup">Create account</Link>
              <Link href="/forgot-password">Forgot password</Link>
              <Link href="/account">My orders</Link>
            </div>
            <div>
              <h4>Customer care</h4>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp: {WHATSAPP_DISPLAY}
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Adornista by KK. All rights reserved.
            </span>
            <span>Made for your moment · Pakistan</span>
          </div>
        </div>
      </footer>

      {/* STYLE CONCIERGE WIDGET */}
      <button
        className="chat-launch"
        onClick={() => setChatOpen(!chatOpen)}
        aria-expanded={chatOpen}
        aria-controls="style-chat"
      >
        <span className="chat-launch-mark">
          <Image
            src="/brand/adornista-logo.png"
            alt="Adornista"
            width={28}
            height={22}
          />
        </span>
        <span>Ask Adornista</span>
      </button>

      <AnimatePresence>
        {chatOpen && (
          <motion.aside
            id="style-chat"
            className="chat-panel"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
          >
            <div className="chat-head">
              <div className="chat-brand-lockup">
                <span className="chat-brand-mark">
                  <Image
                    src="/brand/adornista-logo.png"
                    alt="Adornista"
                    width={32}
                    height={26}
                  />
                </span>
                <div>
                  <h3>Your style concierge</h3>
                  <small>Instant clutch recommendations</small>
                </div>
              </div>
              <button
                className="close"
                onClick={() => setChatOpen(false)}
                aria-label="Close chat"
                style={{ color: "white" }}
              >
                <X size={17} />
              </button>
            </div>
            <div className="chat-body">
              {messages.map((m, i) => (
                <div className={`chat-msg ${m.role}`} key={i}>
                  {m.text}
                </div>
              ))}
            </div>
            <form className="chat-form" onSubmit={sendChat}>
              <input
                placeholder="Try: emerald wedding under 4500"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
              />
              <button aria-label="Send message">
                <Send size={15} />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>

      {toast && (
        <div role="status" className="toast-pill">
          {toast}
        </div>
      )}

      {/* SHOPPING BAG DRAWER */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            className="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
          >
            <motion.aside
              className="drawer"
              initial={{ x: 40 }}
              animate={{ x: 0 }}
              exit={{ x: 40 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="drawer-head">
                <h2>{placedOrder ? "Order placed!" : `Your bag (${count})`}</h2>
                <button
                  className="close"
                  onClick={() => setCartOpen(false)}
                  aria-label="Close bag"
                >
                  <X />
                </button>
              </div>

              {placedOrder ? (
                <div className="order-success-panel">
                  <StatusCard
                    variant="success"
                    eyebrow="SAVED TO FIRESTORE"
                    title={`Order ${placedOrder.orderNumber} confirmed!`}
                    message={
                      <>
                        Thank you, <strong>{placedOrder.customerName}</strong>!
                        Your order totaling{" "}
                        <strong>{formatPrice(placedOrder.totalAmount)}</strong>{" "}
                        has been recorded. Please tap the button below to{" "}
                        <strong>confirm your order on WhatsApp</strong> so our
                        team can finalize availability and delivery with you.
                      </>
                    }
                  >
                    <a
                      className="button button-whatsapp button-pill"
                      style={{ width: "100%", justifyContent: "center" }}
                      href={buildWhatsAppUrl(
                        buildOrderConfirmationMessage(placedOrder)
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle size={16} /> Confirm Order on WhatsApp (
                      {WHATSAPP_DISPLAY})
                    </a>
                    <Link
                      href="/account"
                      className="button button-outline button-pill"
                      style={{ width: "100%", justifyContent: "center" }}
                      onClick={() => setCartOpen(false)}
                    >
                      View in My Account
                    </Link>
                  </StatusCard>

                  <div className="order-summary-mini">
                    <h4>Order summary</h4>
                    {placedOrder.items.map((item, idx) => (
                      <div key={idx} className="order-summary-row">
                        <span>
                          {item.productName} × {item.quantity}
                        </span>
                        <strong>
                          {formatPrice(item.unitPrice * item.quantity)}
                        </strong>
                      </div>
                    ))}
                    <div className="order-summary-row order-summary-total">
                      <span>Total</span>
                      <strong>{formatPrice(placedOrder.totalAmount)}</strong>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="button button-pill"
                    style={{ width: "100%", marginTop: 14 }}
                    onClick={() => {
                      setPlacedOrder(null);
                      setCartOpen(false);
                    }}
                  >
                    Continue shopping
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="empty">
                  Your bag is waiting for something lovely.
                  <br />
                  <button
                    className="button button-pill"
                    style={{ marginTop: 20 }}
                    onClick={() => setCartOpen(false)}
                  >
                    Discover the collection
                  </button>
                </div>
              ) : (
                <>
                  <div className="cart-list">
                    {cart.map(({ product: p, quantity: q }) => (
                      <div className="cart-row" key={p.id}>
                        <Image
                          src={p.image}
                          alt={p.name}
                          width={100}
                          height={120}
                          className="cart-row-img"
                        />
                        <div>
                          <h3>{p.name}</h3>
                          <small>{formatPrice(p.price)}</small>
                          <div className="qty">
                            <button
                              onClick={() => updateQty(p.id, -1)}
                              aria-label="Decrease quantity"
                            >
                              <Minus size={12} />
                            </button>
                            <span>{q}</span>
                            <button
                              onClick={() => updateQty(p.id, 1)}
                              aria-label="Increase quantity"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>
                        <strong className="cart-line-total">
                          {formatPrice(p.price * q)}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div className="cart-total">
                    <span>Subtotal</span>
                    <strong>{formatPrice(total)}</strong>
                  </div>
                  <p className="drawer-note">
                    {total >= 10000
                      ? "You qualify for complimentary delivery!"
                      : "Shipping charges will be confirmed on WhatsApp when you confirm your order."}
                  </p>

                  {!user ? (
                    <div className="checkout-auth-gate">
                      <StatusCard
                        variant="info"
                        eyebrow="ACCOUNT REQUIRED"
                        title="Create an account to order"
                        message="You are browsing as a guest. Please create an account or sign in to place your order and save your order history."
                      >
                        <Link
                          href="/signup?next=/"
                          className="button button-pill"
                          onClick={() => setCartOpen(false)}
                        >
                          Create account
                        </Link>
                        <Link
                          href="/login?next=/"
                          className="button button-outline button-pill"
                          onClick={() => setCartOpen(false)}
                        >
                          Sign in
                        </Link>
                      </StatusCard>
                    </div>
                  ) : !user.emailVerified ? (
                    <div className="checkout-auth-gate">
                      <StatusCard
                        variant="verify"
                        eyebrow="VERIFY EMAIL"
                        title="Please verify your account"
                        message={
                          <>
                            Before placing your order, please click the
                            verification link we sent to{" "}
                            <strong>{user.email}</strong>.
                          </>
                        }
                      >
                        <button
                          type="button"
                          className="button button-pill"
                          onClick={handleRefreshVerify}
                          disabled={verifyBusy}
                        >
                          <RefreshCw size={14} /> I&apos;ve verified my email
                        </button>
                        <button
                          type="button"
                          className="button button-outline button-pill"
                          onClick={handleResendVerify}
                          disabled={verifyBusy}
                        >
                          <Send size={14} /> Resend email
                        </button>
                      </StatusCard>
                      {verifyFeedback && (
                        <p className="drawer-note" style={{ marginTop: 8 }}>
                          {verifyFeedback}
                        </p>
                      )}
                    </div>
                  ) : (
                    <form onSubmit={handleCheckout} className="checkout-form">
                      <div className="eyebrow" style={{ margin: "20px 0 10px" }}>
                        DELIVERY DETAILS
                      </div>
                      <div className="field">
                        <label htmlFor="co-name">Full name</label>
                        <input
                          id="co-name"
                          name="fullName"
                          required
                          defaultValue={user.displayName || ""}
                          autoComplete="name"
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="co-phone">Phone / WhatsApp</label>
                        <input
                          id="co-phone"
                          name="phone"
                          required
                          autoComplete="tel"
                          placeholder="03xx xxxxxxx"
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="co-address">Delivery address</label>
                        <textarea
                          id="co-address"
                          name="address"
                          required
                          rows={2}
                          placeholder="House, street, area"
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="co-city">City</label>
                        <input
                          id="co-city"
                          name="city"
                          required
                          placeholder="Lahore, Karachi, Islamabad..."
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="co-notes">
                          Order note (optional)
                        </label>
                        <input
                          id="co-notes"
                          name="notes"
                          placeholder="Event date or gift request"
                        />
                      </div>

                      {checkoutError && (
                        <StatusCard
                          variant="error"
                          title="Order could not be placed"
                          message={checkoutError}
                        />
                      )}

                      <button
                        className="button button-pill"
                        type="submit"
                        disabled={checking}
                        style={{ width: "100%", marginTop: 6 }}
                      >
                        {checking ? "Placing order..." : "Place order"}
                      </button>
                      <p className="drawer-note" style={{ textAlign: "center", marginTop: 10 }}>
                        After placing your order, you&apos;ll get a button to
                        confirm it on WhatsApp ({WHATSAPP_DISPLAY}).
                      </p>
                    </form>
                  )}
                </>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PRODUCT QUICK-VIEW MODAL WITH MULTI-ANGLE SLIDER */}
      <AnimatePresence>
        {selected && (
          <ProductGalleryModal
            product={selected}
            discountPct={getDiscountPct(selected)}
            onClose={() => setSelected(null)}
            onAdd={add}
          />
        )}
      </AnimatePresence>
    </>
  );
}
