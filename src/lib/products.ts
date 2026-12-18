import archive from "./archive.json";

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  compareAt: number;
  description: string;
  image: string;
  /** All angles/photos for this exact product (first item matches `image`). */
  images?: string[];
  tag?: string;
};

/**
 * Helper to return every photo URL for a product without duplicates.
 */
export function getProductImages(product: Product): string[] {
  const list = product.images?.length ? product.images : [product.image];
  return Array.from(new Set(list));
}

/**
 * Deduplicated Adornista by KK catalog.
 * - Prices reflect the verified green handwritten price sheet updates.
 * - Multiple photos/angles of the same bag are merged into `images[]` so
 *   every product card is unique and clicking it opens a multi-angle slider.
 */
const curatedProducts: Product[] = [
  {
    id: "fuchsia-etoile",
    name: "Fuchsia Étoile Clutch",
    category: "Crystal Clutches",
    price: 2000,
    compareAt: 3500,
    description:
      "A heart-shaped beauty adorned with sparkling pink crystals and a pearl handle, designed to add a touch of romance and luxury to your look.",
    image: "/archive/018.jpg",
    images: ["/archive/018.jpg"],
    tag: "Bestseller",
  },
  {
    id: "verdelune",
    name: "Verdelune",
    category: "Crystal Clutches",
    price: 4500,
    compareAt: 6000,
    description:
      "Drenched in dazzling emerald-green crystals with exquisite gold-toned accents and a luminous pearl handle. Perfect for weddings and festive evenings.",
    image: "/archive/015.jpg",
    images: ["/archive/015.jpg", "/archive/016.jpg"],
  },
  {
    id: "aqua-pearl-symphony",
    name: "Aqua Pearl Symphony",
    category: "Crystal Clutches",
    price: 4500,
    compareAt: 6000,
    description:
      "A statement of timeless elegance featuring shimmering sapphire-blue butterfly crystals, lustrous pearl handle, and a luxurious rose-gold metal finish.",
    image: "/archive/004.jpg",
    images: ["/archive/004.jpg", "/archive/003.jpg", "/archive/005.jpg"],
    tag: "Bestseller",
  },
  {
    id: "zar-e-noor",
    name: "Zar-é-Noor Clutch",
    category: "Crystal Clutches",
    price: 7000,
    compareAt: 8500,
    description:
      "A statement of refined taste, crafted with intricate emerald and gold floral crystal detailing. Designed for the woman who appreciates exclusivity and opulence.",
    image: "/archive/051.jpg",
    images: ["/archive/051.jpg", "/archive/119.jpg"],
  },
  {
    id: "emerald-royale-cage",
    name: "Emerald Royale Cage Clutch",
    category: "Crystal Clutches",
    price: 5000,
    compareAt: 6500,
    description:
      "Inspired by the beauty of a peacock, this exquisite metal-body clutch features dazzling emerald-green stones, shimmering crystals, and elegant gold accents.",
    image: "/archive/095.jpg",
    images: ["/archive/095.jpg", "/archive/096.jpg", "/archive/114.jpg"],
    tag: "Bestseller",
  },
  {
    id: "golden-bloom",
    name: "Golden Bloom Clutch",
    category: "Crystal Clutches",
    price: 4500,
    compareAt: 6000,
    description:
      "A breathtaking sculpted metal clutch adorned with golden embellishments, luminous pearls, and dazzling stones for wedding and festive glamour.",
    image: "/archive/088.jpg",
    images: ["/archive/088.jpg", "/archive/027.jpg"],
  },
  {
    id: "scarlet-majesty",
    name: "Scarlet Majesty",
    category: "Crystal Clutches",
    price: 4000,
    compareAt: 5500,
    description:
      "A luxurious gold-tone metal-body clutch featuring a striking ruby-red floral design, emerald-green accents, pearl handle, and golden chain details.",
    image: "/archive/008.jpg",
    images: ["/archive/008.jpg", "/archive/009.jpg", "/archive/010.jpg"],
  },
  {
    id: "carnival-royale",
    name: "Carnival Royale Clutch",
    category: "Crystal Clutches",
    price: 5000,
    compareAt: 6500,
    description:
      "A statement-making masterpiece adorned with intricate multicolored crystal artwork, featuring a bold floral centerpiece for unforgettable wedding looks.",
    image: "/archive/065.jpg",
    images: ["/archive/065.jpg"],
    tag: "New",
  },
  {
    id: "crystal-royale",
    name: "Crystal Royale Clutch",
    category: "Crystal Clutches",
    price: 6500,
    compareAt: 8000,
    description:
      "A dazzling gold and silver crystal-encrusted envelope bag with a gold chain strap — glamorous, radiant, and effortlessly luxurious.",
    image: "/archive/082.jpg",
    images: ["/archive/082.jpg", "/archive/083.jpg"],
  },
  {
    id: "rose-pearl-bow",
    name: "Rosé Pearl Bow Clutch",
    category: "Crystal Clutches",
    price: 5000,
    compareAt: 6500,
    description:
      "A little sparkle, a lot of elegance. Glamorous pink crystal bow design finished with a classic pearl handle for every special occasion.",
    image: "/archive/030.jpg",
    images: ["/archive/030.jpg"],
    tag: "New",
  },
  {
    id: "blooming-crystal-silver",
    name: "Blooming Crystal Clutch Silver",
    category: "Crystal Clutches",
    price: 4500,
    compareAt: 6000,
    description:
      "A beautifully embellished silver floral crystal clutch with a luminous pearl handle — elegant, feminine, and effortlessly luxurious.",
    image: "/archive/020.jpg",
    images: ["/archive/020.jpg"],
  },
  {
    id: "rose-garden",
    name: "Rosé Garden Clutch",
    category: "Crystal Clutches",
    price: 4500,
    compareAt: 6000,
    description:
      "A dreamy burst of fuchsia sparkle, delicate pearls, and crystal florals finished with a chic pearl handle for weddings and mehndi glam.",
    image: "/archive/022.jpg",
    images: ["/archive/022.jpg"],
  },
  {
    id: "aurora-jewel",
    name: "Aurora Jewel Clutch",
    category: "Crystal Clutches",
    price: 7000,
    compareAt: 8500,
    description:
      "A dazzling crystal-encrusted clutch bursting with pink, blue, and rainbow-toned sparkle, accented with opulent gold detailing.",
    image: "/archive/094.jpg",
    images: [
      "/archive/094.jpg",
      "/archive/071.jpg",
      "/archive/072.jpg",
      "/archive/092.jpg",
      "/archive/093.jpg",
    ],
    tag: "Bestseller",
  },
  {
    id: "ruby-kiss",
    name: "Ruby Kiss Clutch",
    category: "Crystal Clutches",
    price: 3500,
    compareAt: 5500,
    description:
      "A dazzling ruby-red crystal clutch with a pearl handle — bold, romantic, and irresistibly glamorous for evening affairs.",
    image: "/archive/024.jpg",
    images: ["/archive/024.jpg"],
  },
  {
    id: "pearl-bow-luxe",
    name: "Pearl Bow Luxe",
    category: "Crystal Clutches",
    price: 4500,
    compareAt: 6000,
    description:
      "A dazzling statement clutch adorned with luminous pearls, crystal embellishments, and a sculpted bow for timeless romance.",
    image: "/archive/064.jpg",
    images: ["/archive/064.jpg"],
  },
  {
    id: "crystal-noir",
    name: "Crystal Noir Mini Bag",
    category: "Mini Bags",
    price: 3500,
    compareAt: 5500,
    description:
      "A dazzling crystal mini bag with a sleek silver chain, made to sparkle from every angle at weddings and soirées.",
    image: "/archive/066.jpg",
    images: ["/archive/066.jpg"],
  },
  {
    id: "celestial-bow",
    name: "Celestial Bow",
    category: "Crystal Clutches",
    price: 4500,
    compareAt: 6000,
    description:
      "A dazzling bow-inspired clutch adorned with vibrant multicolor gemstones, crystal sparkle, and a classic pearl handle.",
    image: "/archive/014.jpg",
    images: ["/archive/014.jpg", "/archive/013.jpg"],
  },
  {
    id: "golden-belle",
    name: "Golden Belle Clutch",
    category: "Crystal Clutches",
    price: 5000,
    compareAt: 6500,
    description:
      "A radiant golden wave crystal clutch radiating warmth, opulence, and effortless bridal glamour.",
    image: "/archive/037.jpg",
    images: ["/archive/037.jpg"],
  },
  {
    id: "butterfly-metal",
    name: "Butterfly Metal Clutch",
    category: "Crystal Clutches",
    price: 4500,
    compareAt: 6000,
    description:
      "A sculptural gold and silver crystal-encrusted metal clutch designed to elevate every wedding and festive look.",
    image: "/archive/069.jpg",
    images: ["/archive/069.jpg"],
  },
  {
    id: "midnight-bow",
    name: "Midnight Bow Clutch",
    category: "Crystal Clutches",
    price: 5500,
    compareAt: 7000,
    description:
      "A striking blend of deep purple crystals and dazzling silver sparkle, finished with an opulent jeweled bow clasp.",
    image: "/archive/086.jpg",
    images: ["/archive/086.jpg", "/archive/087.jpg", "/archive/054.jpg"],
  },
  {
    id: "emerald-royale",
    name: "Emerald Royale Clutch",
    category: "Crystal Clutches",
    price: 5850,
    compareAt: 7000,
    description:
      "A statement of pure opulence, intricately embellished with sparkling rich emerald-green stones for royal glamour.",
    image: "/archive/036.jpg",
    images: ["/archive/036.jpg"],
  },
  // === Verified & Deduplicated Studio Collection ===
  {
    id: "rose-oval-pearl",
    name: "Rosé Oval Pearl Clutch",
    category: "Crystal Clutches",
    price: 5000,
    compareAt: 6500,
    description:
      "A sculpted blush-pink rhinestone clutch suspended from a luminous pearl handle — delicate, feminine, and photo-ready.",
    image: "/archive/001.jpg",
    images: ["/archive/001.jpg", "/archive/002.jpg"],
    tag: "New",
  },
  {
    id: "emerald-heart-pavet",
    name: "Silver Heart Emerald Clutch",
    category: "Crystal Clutches",
    price: 4500,
    compareAt: 6000,
    description:
      "A shimmering silver heart-shaped metal clutch crowned with a vivid emerald centerpiece stone.",
    image: "/archive/006.jpg",
    images: ["/archive/006.jpg", "/archive/007.jpg"],
  },
  {
    id: "silver-bow-heart",
    name: "Silver Bow Heart Clutch",
    category: "Crystal Clutches",
    price: 4500,
    compareAt: 6000,
    description:
      "An architectural silver heart clutch laced with a crystal-studded bow and a graceful pearl handle.",
    image: "/archive/011.jpg",
    images: ["/archive/011.jpg", "/archive/012.jpg"],
  },
  {
    id: "starlight-daisy-mini",
    name: "Starlight Daisy Mini Bag",
    category: "Mini Bags",
    price: 4500,
    compareAt: 6000,
    description:
      "A compact silver crystal box clutch accented with golden floral motifs and a polished chain strap.",
    image: "/archive/025.jpg",
    images: ["/archive/025.jpg", "/archive/026.jpg"],
  },
  {
    id: "prism-crystal-purse",
    name: "Prism Crystal Purse",
    category: "Crystal Clutches",
    price: 4500,
    compareAt: 6000,
    description:
      "A playful multicolor rhinestone purse clasp clutch that catches the light with every move.",
    image: "/archive/028.jpg",
    images: ["/archive/028.jpg", "/archive/029.jpg", "/archive/111.jpg"],
  },
  {
    id: "luminous-wave-silver",
    name: "Luminous Wave Clutch",
    category: "Crystal Clutches",
    price: 5500,
    compareAt: 7000,
    description:
      "Flowing waves of silver and champagne crystals over a sleek curved silhouette with a jeweled clasp.",
    image: "/archive/031.jpg",
    images: ["/archive/031.jpg"],
  },
  {
    id: "champagne-heart-pearl",
    name: "Champagne Heart Pearl Clutch",
    category: "Crystal Clutches",
    price: 5000,
    compareAt: 6500,
    description:
      "A champagne-gold heart clutch encrusted with crystals and crowned with a signature pearl clasp.",
    image: "/archive/032.jpg",
    images: ["/archive/032.jpg"],
  },
  {
    id: "mosaic-jewel-clutch",
    name: "Mosaic Jewel Clutch",
    category: "Crystal Clutches",
    price: 5500,
    compareAt: 7000,
    description:
      "An artistic medley of ruby, emerald, sapphire, and pearl embellishments on a gilded metal frame.",
    image: "/archive/033.jpg",
    images: ["/archive/033.jpg"],
  },
  {
    id: "imperial-emerald-heart",
    name: "Imperial Emerald Heart Clutch",
    category: "Crystal Clutches",
    price: 7000,
    compareAt: 8500,
    description:
      "An heirloom-inspired gold heart clutch inlaid with clear rhinestones and rich emerald cabochon accents.",
    image: "/archive/034.jpg",
    images: ["/archive/034.jpg"],
  },
  {
    id: "obsidian-bow-beaded",
    name: "Obsidian Bow Beaded Bag",
    category: "Crystal Clutches",
    price: 5500,
    compareAt: 7000,
    description:
      "A hand-beaded jet-black top-handle bag accented with a delicate sparkling silver ribbon bow.",
    image: "/archive/043.jpg",
    images: ["/archive/043.jpg", "/archive/044.jpg"],
  },
  {
    id: "emerald-beaded-tote",
    name: "Emerald Beaded Top-Handle",
    category: "Crystal Clutches",
    price: 5500,
    compareAt: 7000,
    description:
      "A vibrant emerald-green woven crystal bead bag with a structured handle and optional gold chain.",
    image: "/archive/047.jpg",
    images: ["/archive/047.jpg", "/archive/045.jpg", "/archive/046.jpg"],
  },
  {
    id: "ivory-pearl-envelope",
    name: "Ivory Pearl Envelope Bag",
    category: "Crystal Clutches",
    price: 5000,
    compareAt: 6500,
    description:
      "Hand-woven lustrous ivory pearls crafted into a timeless bridal envelope bag with a gold chain.",
    image: "/archive/048.jpg",
    images: ["/archive/048.jpg", "/archive/049.jpg", "/archive/050.jpg"],
  },
  {
    id: "noir-pleated-bow-heart",
    name: "Noir Pleated Bow Heart Clutch",
    category: "Crystal Clutches",
    price: 4850,
    compareAt: 6350,
    description:
      "A sleek black-and-silver pleated heart clutch accented with a pavé bow and silver chain strap.",
    image: "/archive/080.jpg",
    images: ["/archive/080.jpg", "/archive/070.jpg", "/archive/073.jpg"],
  },
  {
    id: "peach-pearl-beaded",
    name: "Blush Pearl Beaded Bag",
    category: "Mini Bags",
    price: 5500,
    compareAt: 7000,
    description:
      "A soft peach-blush hand-beaded mini bag designed to complement daytime nikahs and pastel formals.",
    image: "/archive/078.jpg",
    images: ["/archive/078.jpg"],
  },
  {
    id: "ivory-emerald-butterfly",
    name: "Ivory Emerald Butterfly Clutch",
    category: "Crystal Clutches",
    price: 5000,
    compareAt: 6500,
    description:
      "An ethereal pearl-and-crystal butterfly bow clutch anchored by a striking emerald-cut center stone.",
    image: "/archive/079.jpg",
    images: ["/archive/079.jpg", "/archive/081.jpg"],
  },
  {
    id: "gilded-crescent-beaded",
    name: "Gilded Crescent Beaded Bag",
    category: "Crystal Clutches",
    price: 5500,
    compareAt: 7000,
    description:
      "A radiant amber-and-gold crystal beaded crescent clutch with a sculpted top handle.",
    image: "/archive/084.jpg",
    images: ["/archive/084.jpg", "/archive/085.jpg"],
  },
  {
    id: "diamond-mesh-envelope",
    name: "Diamond Mesh Envelope Clutch",
    category: "Crystal Clutches",
    price: 6500,
    compareAt: 8000,
    description:
      "An ultra-glamorous silver crystal-beaded envelope clutch that dazzles effortlessly under evening lights.",
    image: "/archive/089.jpg",
    images: ["/archive/089.jpg", "/archive/090.jpg", "/archive/091.jpg"],
  },
  {
    id: "opal-leaf-crescent",
    name: "Opal Leaf Crescent Bag",
    category: "Crystal Clutches",
    price: 6000,
    compareAt: 7500,
    description:
      "Iridescent AB crystals paired with sculpted champagne-gold leaves and a polished curved silver handle.",
    image: "/archive/097.jpg",
    images: ["/archive/097.jpg", "/archive/098.jpg"],
  },
  {
    id: "silver-stardust-hobo",
    name: "Silver Stardust Crescent Bag",
    category: "Crystal Clutches",
    price: 6000,
    compareAt: 7500,
    description:
      "All-over sparkling clear crystals wrapped around a chic crescent silhouette for modern bridal looks.",
    image: "/archive/099.jpg",
    images: ["/archive/099.jpg"],
  },
  {
    id: "striped-wave-crystal",
    name: "Art Deco Wave Clutch",
    category: "Crystal Clutches",
    price: 5500,
    compareAt: 7000,
    description:
      "Graphic waves of champagne, silver, and obsidian crystals crowned with a faceted black clasp.",
    image: "/archive/100.jpg",
    images: ["/archive/100.jpg", "/archive/101.jpg", "/archive/102.jpg"],
  },
  {
    id: "rose-glitter-bar",
    name: "Rose Glitter Ring Clutch",
    category: "Crystal Clutches",
    price: 4500,
    compareAt: 6000,
    description:
      "A sleek dusty-rose shimmer clutch topped with an elegant crystal-studded finger ring clasp.",
    image: "/archive/107.jpg",
    images: ["/archive/107.jpg"],
  },
  {
    id: "blush-rosette-octagon",
    name: "Blush Rosette Octagon Clutch",
    category: "Crystal Clutches",
    price: 6000,
    compareAt: 7500,
    description:
      "A dimensional blush-pink beaded rosette framed in an antique-gold octagonal silhouette.",
    image: "/archive/108.jpg",
    images: ["/archive/108.jpg"],
  },
  {
    id: "silver-rosette-octagon",
    name: "Silver Rosette Octagon Clutch",
    category: "Crystal Clutches",
    price: 6000,
    compareAt: 7500,
    description:
      "A sculptural silver-and-charcoal crystal floral octagon clutch with a coordinating chain strap.",
    image: "/archive/109.jpg",
    images: ["/archive/109.jpg", "/archive/110.jpg"],
  },
  {
    id: "golden-lotus-pearl",
    name: "Golden Lotus Pearl Clutch",
    category: "Crystal Clutches",
    price: 5000,
    compareAt: 6500,
    description:
      "A sculpted gold floral clutch carried by a delicate double-strand pearl strap with a crystal center.",
    image: "/archive/112.jpg",
    images: ["/archive/112.jpg", "/archive/113.jpg"],
  },
  {
    id: "azure-shell-clutch",
    name: "Azure Shell Crystal Clutch",
    category: "Crystal Clutches",
    price: 5000,
    compareAt: 6500,
    description:
      "A sea-shell silhouette encrusted with striped sapphire, sky-blue, ivory, and onyx crystals.",
    image: "/archive/121.jpg",
    images: ["/archive/121.jpg", "/archive/120.jpg"],
  },
  {
    id: "emerald-rose-pearl",
    name: "Emerald Rose Pearl Clutch",
    category: "Crystal Clutches",
    price: 4500,
    compareAt: 6000,
    description:
      "Lush layers of deep emerald crystals sculpted into a blooming rose with a classic pearl handle.",
    image: "/archive/122.jpg",
    images: ["/archive/122.jpg", "/archive/123.jpg", "/archive/124.jpg"],
  },
  {
    id: "pink-petal-heart",
    name: "Pink Petal Heart Clutch",
    category: "Crystal Clutches",
    price: 4850,
    compareAt: 6350,
    description:
      "A romantic heart clutch blooming with pink, blush, and clear crystals paired with a pearl handle.",
    image: "/archive/125.jpg",
    images: ["/archive/125.jpg", "/archive/126.jpg"],
  },
  {
    id: "rose-butterfly-tassel",
    name: "Rosé Butterfly Tassel Clutch",
    category: "Crystal Clutches",
    price: 5000,
    compareAt: 6500,
    description:
      "A whimsical pink-and-blue jeweled butterfly clutch finished with delicate dancing crystal tassels.",
    image: "/archive/127.jpg",
    images: ["/archive/127.jpg"],
  },
  {
    id: "crimson-rose-tassel",
    name: "Crimson Rose Tassel Clutch",
    category: "Crystal Clutches",
    price: 4500,
    compareAt: 6000,
    description:
      "A gold scalloped clutch accented with a ruby-red rose, emerald leaves, pearl handle, and chain tassels.",
    image: "/archive/128.jpg",
    images: ["/archive/128.jpg", "/archive/129.jpg"],
  },
];

// Collect every image already assigned to a curated/grouped product so zero duplicates ever appear.
const usedImages = new Set<string>();
for (const product of curatedProducts) {
  for (const img of getProductImages(product)) {
    usedImages.add(img);
  }
}

const styleNames = [
  "Moonlit",
  "Gilded",
  "Celestial",
  "Rose",
  "Sapphire",
  "Emerald",
  "Noir",
  "Pearl",
  "Radiant",
  "Starlight",
  "Ivory",
  "Regal",
  "Dahlia",
  "Aurora",
  "Champagne",
];

const designNames = [
  "Amulet",
  "Empress",
  "Allure",
  "Etoile",
  "Dusk",
  "Muse",
  "Charm",
  "Sculpture",
  "Poise",
  "Whisper",
];

const studioDescriptions = [
  "A distinctive occasion clutch with an expressive silhouette and considered detail for weddings, celebrations, and evening plans.",
  "An elegant statement piece designed to bring texture and presence to special occasions and festive formals.",
  "A thoughtfully curated clutch for celebrations and nights worth remembering — compact, luminous, and photo-ready.",
];

const defaultPrices = [4200, 4500, 4850, 5000, 5500];

const remainingGalleryAssets = archive.filter(
  (item) =>
    (item.reference.startsWith("galler_v2-") ||
      item.reference.startsWith("gallery_v3-") ||
      item.reference.startsWith("gallery_v4-")) &&
    !usedImages.has(item.src)
);

const remainingProducts: Product[] = remainingGalleryAssets.map((item, index) => {
  const style = styleNames[index % styleNames.length];
  const design =
    designNames[Math.floor(index / styleNames.length) % designNames.length];
  const price = defaultPrices[index % defaultPrices.length];
  const filename = item.src.split("/").pop()!.replace(/\.jpg$/i, "");

  return {
    id: `studio-${filename}`,
    name: `${style} ${design} Clutch`,
    category: "Crystal Clutches",
    price,
    compareAt: price + 1500,
    description: studioDescriptions[index % studioDescriptions.length],
    image: item.src,
    images: [item.src],
    ...(index % 11 === 0 ? { tag: "New" } : {}),
  };
});

export const products: Product[] = [...curatedProducts, ...remainingProducts];

export const formatPrice = (price: number): string =>
  `Rs ${price.toLocaleString("en-PK")}`;
