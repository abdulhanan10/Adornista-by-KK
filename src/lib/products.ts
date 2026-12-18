import archive from "./archive.json";

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  compareAt: number;
  description: string;
  image: string;
  tag?: string;
};

/**
 * Hand-curated signature clutches with custom names, descriptions, and PKR pricing.
 * Adding or editing a product here automatically updates both the storefront and
 * Firestore order price validation in `src/lib/orders.ts`.
 */
const curatedProducts: Product[] = [
  {
    id: "fuchsia-etoile",
    name: "Fuchsia Étoile Clutch",
    category: "Crystal Clutches",
    price: 3850,
    compareAt: 5700,
    description:
      "A heart-shaped beauty adorned with sparkling pink crystals and a metal body, designed to add a touch of romance and luxury to your look. Perfect for weddings, festive celebrations, and glamorous evenings.",
    image: "/archive/018.jpg",
    tag: "Bestseller",
  },
  {
    id: "verdelune",
    name: "Verdelune",
    category: "Crystal Clutches",
    price: 3850,
    compareAt: 5700,
    description:
      "Drenched in dazzling emerald-green crystals with exquisite gold-toned accents, this stunning metal-body clutch brings a touch of royal glamour to every occasion. Its distinctive silhouette and brilliant sparkle make it the perfect finishing touch for weddings, festive celebrations, and elegant evening affairs.",
    image: "/archive/015.jpg",
  },
  {
    id: "aqua-pearl-symphony",
    name: "Aqua Pearl Symphony",
    category: "Crystal Clutches",
    price: 3850,
    compareAt: 5700,
    description:
      "A statement of timeless elegance, featuring a lustrous pearl centre, shimmering aqua-blue crystals, and a luxurious metal finish. This exquisite metal clutch adds a touch of refined glamour to your wedding, festive, and evening looks.",
    image: "/archive/004.jpg",
    tag: "Bestseller",
  },
  {
    id: "zar-e-noor",
    name: "Zar-é-Noor Clutch",
    category: "Crystal Clutches",
    price: 6000,
    compareAt: 7500,
    description:
      "A statement of refined taste, crafted with a striking metal silhouette and exquisite detailing. Designed for the woman who appreciates exclusivity, elegance, and understated opulence.",
    image: "/archive/051.jpg",
  },
  {
    id: "emerald-royale-cage",
    name: "Emerald Royale Cage Clutch",
    category: "Crystal Clutches",
    price: 3850,
    compareAt: 5500,
    description:
      "Inspired by the beauty of a peacock, this exquisite metal-body clutch features dazzling emerald-green stones, shimmering crystal embellishments, and elegant gold accents. A true statement of artistry and glamour for weddings and festive looks.",
    image: "/archive/095.jpg",
    tag: "Bestseller",
  },
  {
    id: "golden-bloom",
    name: "Golden Bloom Clutch",
    category: "Crystal Clutches",
    price: 3850,
    compareAt: 5500,
    description:
      "A breathtaking flower-shaped metal clutch, adorned with intricate gold detailing, sparkling crystal embellishments, and delicate pearl accents. An exquisite blend of artistry and glamour, designed to make every wedding and festive look feel extraordinary.",
    image: "/archive/088.jpg",
  },
  {
    id: "scarlet-majesty",
    name: "Scarlet Majesty",
    category: "Crystal Clutches",
    price: 3500,
    compareAt: 5500,
    description:
      "A luxurious gold-tone metal-body clutch featuring a striking ruby-red floral design, emerald-green accents, a delicate pearl handle, and elegant golden chain tassels. A captivating blend of colour, sparkle, and regal charm for wedding and festive looks.",
    image: "/archive/008.jpg",
  },
  {
    id: "carnival-royale",
    name: "Carnival Royale Clutch",
    category: "Crystal Clutches",
    price: 4850,
    compareAt: 6500,
    description:
      "A statement-making masterpiece adorned with intricate multicolored crystal artwork, featuring a charming floral centerpiece and playful details. Handcrafted for the woman who loves bold colors, sparkle, and unforgettable wedding looks.",
    image: "/archive/065.jpg",
    tag: "New",
  },
  {
    id: "crystal-royale",
    name: "Crystal Royale Clutch",
    category: "Crystal Clutches",
    price: 3500,
    compareAt: 5500,
    description:
      "A dazzling crystal-encrusted mini bag with a timeless silhouette, elegant, glamorous, and effortlessly luxurious.",
    image: "/archive/082.jpg",
  },
  {
    id: "rose-pearl-bow",
    name: "Rosé Pearl Bow Clutch",
    category: "Crystal Clutches",
    price: 4500,
    compareAt: 6000,
    description:
      "A little sparkle, a lot of elegance. Meet the Rosé Pearl Bow Clutch, made to steal the spotlight at every special occasion. Glamorous bow design, elegant pearl handle, and dazzling crystal detailing.",
    image: "/archive/030.jpg",
    tag: "New",
  },
  {
    id: "blooming-crystal-silver",
    name: "Blooming Crystal Clutch Silver",
    category: "Crystal Clutches",
    price: 5000,
    compareAt: 6500,
    description:
      "A beautifully embellished floral clutch, covered in shimmering beads and delicate crystal detailing, elegant, feminine, and effortlessly luxurious.",
    image: "/archive/020.jpg",
  },
  {
    id: "rose-garden",
    name: "Rosé Garden Clutch",
    category: "Crystal Clutches",
    price: 3500,
    compareAt: 5500,
    description:
      "A dreamy burst of fuchsia sparkle, delicate pearls and crystal florals, finished with a chic pearl handle. Perfect for weddings, mehndi, and evening glam.",
    image: "/archive/022.jpg",
  },
  {
    id: "aurora-jewel",
    name: "Aurora Jewel Clutch",
    category: "Crystal Clutches",
    price: 6000,
    compareAt: 7500,
    description:
      "A dazzling crystal-encrusted clutch bursting with pink, blue, and rainbow-toned sparkle, accented with elegant gold detailing. Opulent, dreamy, and irresistibly glamorous.",
    image: "/archive/094.jpg",
    tag: "Bestseller",
  },
  {
    id: "ruby-kiss",
    name: "Ruby Kiss Clutch",
    category: "Crystal Clutches",
    price: 3500,
    compareAt: 5500,
    description:
      "A dazzling ruby-red crystal clutch with a pearl handle, bold, romantic, and irresistibly glamorous. Perfect for weddings, festive looks, and evening glam.",
    image: "/archive/024.jpg",
  },
  {
    id: "pearl-bow-luxe",
    name: "Pearl Bow Luxe",
    category: "Crystal Clutches",
    price: 3500,
    compareAt: 5500,
    description:
      "A dazzling statement clutch adorned with luminous pearls, crystal embellishments, and a sculpted bow, an elegant blend of romance, sparkle, and timeless luxury.",
    image: "/archive/064.jpg",
  },
  {
    id: "crystal-noir",
    name: "Crystal Noir Mini Bag",
    category: "Crystal Clutches",
    price: 3500,
    compareAt: 5500,
    description:
      "A dazzling crystal mini bag with a sleek silver chain, made to sparkle from every angle. Perfect for weddings, soirées, and luxe evening looks.",
    image: "/archive/066.jpg",
  },
  {
    id: "celestial-bow",
    name: "Celestial Bow",
    category: "Crystal Clutches",
    price: 3500,
    compareAt: 5500,
    description:
      "A dazzling bow-inspired clutch adorned with vibrant gemstones, crystal sparkle, and a pearl handle, playful, glamorous, and irresistibly luxurious.",
    image: "/archive/014.jpg",
  },
  {
    id: "sapphire-stardust",
    name: "Sapphire Stardust Clutch",
    category: "Crystal Clutches",
    price: 5200,
    compareAt: 7500,
    description:
      "A dazzling statement clutch adorned with shimmering crystals, pearls, and deep sapphire-blue stones. Elegant, glamorous, and made to steal the spotlight.",
    image: "/archive/003.jpg",
  },
  {
    id: "golden-belle",
    name: "Golden Belle Clutch",
    category: "Crystal Clutches",
    price: 3500,
    compareAt: 5500,
    description:
      "So Golden Belle Clutch gives the feeling of a luxurious, glamorous, and beautifully crafted golden clutch.",
    image: "/archive/037.jpg",
  },
  {
    id: "butterfly-metal",
    name: "Butterfly Metal Clutch",
    category: "Crystal Clutches",
    price: 3500,
    compareAt: 5500,
    description:
      "A statement metal clutch designed to elevate your look with timeless luxury. Perfect for weddings, festive soirées, and special occasions.",
    image: "/archive/069.jpg",
  },
  {
    id: "midnight-bow",
    name: "Midnight Bow Clutch",
    category: "Crystal Clutches",
    price: 4350,
    compareAt: 6000,
    description:
      "A striking blend of purple crystals and dazzling silver sparkle, finished with an elegant jeweled bow, bold, glamorous, and irresistibly luxurious.",
    image: "/archive/086.jpg",
  },
  {
    id: "lips-pearl-royale",
    name: "Lips Pearl Royale Mini Clutch",
    category: "Crystal Clutches",
    price: 3500,
    compareAt: 5500,
    description:
      "Exquisite golden embellishments and dazzling stones with a timeless pearl handle. A mini clutch to make your look instantly royal, because luxury is always in the details.",
    image: "/archive/027.jpg",
  },
  {
    id: "emerald-royale",
    name: "Emerald Royale Clutch",
    category: "Crystal Clutches",
    price: 5850,
    compareAt: 7000,
    description:
      "A statement of pure opulence, intricately embellished with sparkling crystals and rich emerald-green stones. This clutch brings royal glamour to every occasion.",
    image: "/archive/036.jpg",
  },
];

// Naming pools for remaining studio gallery photos from `archive.json`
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
  "Midnight",
  "Opal",
  "Velvet",
  "Golden",
  "Luminous",
];

const designNames = [
  "Petal",
  "Bloom",
  "Lustre",
  "Gala",
  "Marquise",
  "Riviera",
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
  "A distinctive occasion clutch with an expressive silhouette and considered detail. A polished finishing touch for weddings, celebrations, and evening plans.",
  "An elegant statement piece designed to bring texture and presence to special occasions. Pair it with formalwear for a refined finish.",
  "A thoughtfully selected clutch for celebrations and nights worth remembering. Its decorative character makes it an effortless final touch.",
  "A compact occasion bag with a graceful profile, made to complement festive looks, wedding wear, and evening styling.",
];

const defaultPrices = [3500, 3800, 4200, 4500, 4850, 5200, 5600, 6000];
const curatedImages = new Set(curatedProducts.map((product) => product.image));

const approvedGalleryAssets = archive.filter(
  (item) =>
    item.reference.startsWith("galler_v2-") ||
    item.reference.startsWith("gallery_v3-") ||
    item.reference.startsWith("gallery_v4-")
);

const studioProducts: Product[] = approvedGalleryAssets
  .filter((item) => !curatedImages.has(item.src))
  .map((item, index) => {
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
      ...(index % 13 === 0 ? { tag: "New" } : {}),
    };
  });

export const products: Product[] = [...curatedProducts, ...studioProducts];

export const formatPrice = (price: number): string =>
  `Rs ${price.toLocaleString("en-PK")}`;
