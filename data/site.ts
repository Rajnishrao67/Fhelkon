/**
 * CENTRALIZED PRODUCT CATALOGUE & SITE CONFIGURATION
 * ---------------------------------------------------------------------------
 * Updated with real FHELKON product listings, sizes, pack weights/counts,
 * INR selling prices, M.R.P., and factual features provided by the owner.
 *
 * Still placeholder / to replace before launch:
 * - `phoneDisplay`, `phoneRaw`, `whatsappNumber`, `email`, `address`
 * - `whatsappEnabled` (keep `false` until real WhatsApp number is entered)
 * - Real product image files (drop into `/public/images/products/` and set
 *   `imageSrc` on products/image slots below)
 *
 * NOTE: No customer reviews, star ratings, or certifications are included.
 */

export const ALL_SIZES = [
  "6x8",
  "8x9",
  "8x10",
  "8x11",
  "9x14",
  "10x12",
  "10x13",
  "10x14",
  "11x14",
  "12x14",
  "12x15",
  "12x16",
  "14x17",
  "14x18",
  "16x20",
] as const;

export type BagSize = (typeof ALL_SIZES)[number];

export interface SizeChartRow {
  size: BagSize;
  inchesLabel: string;
  cmLabel: string;
  typicalUse: string;
  listedPacks?: string;
  startingPrice?: number;
}

export interface ProductVariant {
  id: string;
  asin: string;
  size: BagSize;
  sizeLabel: string;
  packLabel: string;
  tierLabel?: string;
  price: number;
  mrp: number;
  discountPercent: number;
  listingTitle: string;
}

export interface ProductImageSlot {
  id: string;
  viewLabel: string;
  caption: string;
  /** Add a local path like "/images/products/printed-pod-front.jpg" once uploaded. */
  src?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  categoryLabel: string;
  hasPod: boolean;
  podLabel: string;
  shortDescription: string;
  description: string;
  priceLabel: string;
  mrpLabel?: string;
  discountLabel?: string;
  moqLabel: string;
  sizes: readonly BagSize[];
  variants: ProductVariant[];
  images: ProductImageSlot[];
  features: string[];
  specs: ProductSpec[];
  recommendedFor: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: "ruler" | "layers" | "package" | "truck";
}

export interface OrderStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export const siteConfig = {
  brandName: "Fhelkon",
  tagline: "E-commerce packaging poly bags for Indian online sellers.",
  metaTitle: "Fhelkon — E-Commerce Packaging Poly Bags Supplier",
  metaDescription:
    "Fhelkon supplies lightweight, tamper-proof printed poly bags with POD jackets, waterproof plain courier mailers, and transparent self-adhesive BOPP bags across India.",

  // Contact details (DUMMY VALUES — replace before launch)
  phoneDisplay: "+91 00000 00000",
  phoneRaw: "+910000000000",
  email: "hello@example.com",
  address: "123 Sample Street, New Delhi 110000",
  businessHours: "Mon – Sat, 9:30 AM – 6:30 PM IST (sample)",
  serviceArea: "Supplying online sellers across India (sample)",

  // WhatsApp configuration
  // Keep `whatsappEnabled` false until a real number replaces 910000000000.
  whatsappNumber: "910000000000",
  whatsappEnabled: false,
  whatsappDisabledNotice:
    "WhatsApp sending is disabled until a real business number is added in /data/site.ts.",

  // Default commercial labels for wholesale quotes
  samplePriceLabel: "Quote on request",
  minimumOrderLabel: "500 pieces (wholesale sample) · 1 Kg / 50 pcs retail packs",
  minimumOrderQuantity: 500,

  // Required independence disclaimer
  disclaimer:
    "Fhelkon is an independent supplier and is not affiliated with Amazon.",

  // Header status badge
  versionNote: "14 Listed Packs · Sample Contact Info",
  copyrightYear: 2026,
} as const;

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const sizeChart: SizeChartRow[] = [
  {
    size: "6x8",
    inchesLabel: '6" × 8"',
    cmLabel: "15.2 × 20.3 cm",
    typicalUse: "Small accessories, cables, jewellery pouches, spare parts",
  },
  {
    size: "8x9",
    inchesLabel: '8" × 9"',
    cmLabel: "20.3 × 22.9 cm",
    typicalUse: "Compact retail packets, cables, beauty kits, small apparel",
    listedPacks: "Printed POD (1 Kg)",
    startingPrice: 369,
  },
  {
    size: "8x10",
    inchesLabel: '8" × 10"',
    cmLabel: "20.3 × 25.4 cm",
    typicalUse: "Cosmetics, phone covers, socks, compact retail boxes",
    listedPacks: "Printed POD (1 Kg)",
    startingPrice: 348,
  },
  {
    size: "8x11",
    inchesLabel: '8" × 11"',
    cmLabel: "20.3 × 27.9 cm",
    typicalUse: "Slim accessories, folded innerwear, A5 packets",
    listedPacks: "Printed POD (1 Kg)",
    startingPrice: 369,
  },
  {
    size: "9x14",
    inchesLabel: '9" × 14"',
    cmLabel: "22.9 × 35.6 cm",
    typicalUse: "Shirts, folded kurtis, tall narrow retail boxes",
    listedPacks: "Printed POD (2 Kg)",
    startingPrice: 749,
  },
  {
    size: "10x12",
    inchesLabel: '10" × 12"',
    cmLabel: "25.4 × 30.5 cm",
    typicalUse: "Single T-shirt, folded light apparel, paperback books",
    listedPacks: "Printed POD (1 Kg) · BOPP Clear (1 Kg)",
    startingPrice: 335,
  },
  {
    size: "10x13",
    inchesLabel: '10" × 13"',
    cmLabel: "25.4 × 33.0 cm",
    typicalUse: "Apparel packets, stationery sets, slim documents",
    listedPacks: "Printed POD (3 Kg)",
    startingPrice: 999,
  },
  {
    size: "10x14",
    inchesLabel: '10" × 14"',
    cmLabel: "25.4 × 35.6 cm",
    typicalUse: "Kurtis, shirts, multiple folded garments, soft goods",
    listedPacks: "Printed POD Economy (50 Pcs)",
    startingPrice: 339,
  },
  {
    size: "11x14",
    inchesLabel: '11" × 14"',
    cmLabel: "27.9 × 35.6 cm",
    typicalUse: "Clear inner garment packing, sarees, apparel protection",
    listedPacks: "BOPP Clear (1 Kg)",
    startingPrice: 499,
  },
  {
    size: "12x14",
    inchesLabel: '12" × 14"',
    cmLabel: "30.5 × 35.6 cm",
    typicalUse: "Jeans, light hoodies, standard apparel bundles",
  },
  {
    size: "12x15",
    inchesLabel: '12" × 15"',
    cmLabel: "30.5 × 38.1 cm",
    typicalUse: "Folded denim, medium apparel sets, retail mailers",
    listedPacks: "Plain Courier POD (2 Kg)",
    startingPrice: 549,
  },
  {
    size: "12x16",
    inchesLabel: '12" × 16"',
    cmLabel: "30.5 × 40.6 cm",
    typicalUse: "Sarees, multi-pack apparel, medium retail cartons",
  },
  {
    size: "14x17",
    inchesLabel: '14" × 17"',
    cmLabel: "35.6 × 43.2 cm",
    typicalUse: "Heavy garments, twin apparel packs, medium parcels",
    listedPacks: "Printed POD (1 Kg)",
    startingPrice: 429,
  },
  {
    size: "14x18",
    inchesLabel: '14" × 18"',
    cmLabel: "35.6 × 45.7 cm",
    typicalUse: "Winter wear, bedding sets, bulky soft products",
    listedPacks: "Plain Courier POD (1 Kg)",
    startingPrice: 399,
  },
  {
    size: "16x20",
    inchesLabel: '16" × 20"',
    cmLabel: "40.6 × 50.8 cm",
    typicalUse: "Large multi-item parcels, jackets, outer-packed boxes",
    listedPacks: "Plain Courier POD (1 Kg / 3 Kg)",
    startingPrice: 399,
  },
];

export const products: Product[] = [
  {
    slug: "printed-poly-bag-with-pod",
    name: "Printed Poly Bag with POD Jacket",
    shortName: "Printed Poly Bag (POD)",
    categoryLabel: "Printed Poly Bag",
    hasPod: true,
    podLabel: "With POD",
    shortDescription:
      "Lightweight tamper-proof printed shipping, mailing, and courier poly bags with an integrated POD document jacket. Available in 8 listed packs starting at ₹335.",
    description:
      "Fhelkon Printed Poly Bags with POD Jacket are built for fast, reliable e-commerce parcel packing and delivery. Choose from 1 Kg, 2 Kg, 3 Kg bulk weight packs or the 50-piece Economy pack across 8 inch dimensions.",
    priceLabel: "From ₹335",
    mrpLabel: "M.R.P. ₹899 – ₹2,599",
    discountLabel: "Up to 66% off",
    moqLabel: "1 Kg / 50 pcs packs · Wholesale quotes from 500 pcs",
    sizes: ["8x9", "8x10", "8x11", "9x14", "10x12", "10x13", "10x14", "14x17"],
    variants: [
      {
        id: "pod-8x9-1kg",
        asin: "B0H4Z8KWR4",
        size: "8x9",
        sizeLabel: "8 × 9 inch",
        packLabel: "1 Kg",
        price: 369,
        mrp: 999,
        discountPercent: 63,
        listingTitle:
          "Printed Poly Bag with POD Jacket – 8 x 9 Inch (1 Kg) | Lightweight Tamper-Proof Shipping, Mailing & Courier Bags",
      },
      {
        id: "pod-8x10-1kg",
        asin: "B0FYXMHG16",
        size: "8x10",
        sizeLabel: "8 × 10 inch",
        packLabel: "1 Kg",
        price: 348,
        mrp: 999,
        discountPercent: 65,
        listingTitle:
          "Printed Poly Bag with POD Jacket – 8 x 10 Inch (1 Kg) | Lightweight Tamper-Proof Shipping, Mailing & Courier Bags",
      },
      {
        id: "pod-8x11-1kg",
        asin: "B0H6B3W5LT",
        size: "8x11",
        sizeLabel: "8 × 11 inch",
        packLabel: "1 Kg",
        price: 369,
        mrp: 999,
        discountPercent: 63,
        listingTitle:
          "Printed Poly Bag with POD Jacket – 8 x 11 Inch (1 Kg) | Lightweight Tamper-Proof Shipping, Mailing & Courier Bags",
      },
      {
        id: "pod-9x14-2kg",
        asin: "B0H6299VKL",
        size: "9x14",
        sizeLabel: "9 × 14 inch",
        packLabel: "2 Kg",
        price: 749,
        mrp: 1999,
        discountPercent: 63,
        listingTitle:
          "Printed Polybag with POD Jacket – 9 x 14 Inch (2 Kg) | Lightweight Tamper-Proof Shipping, Mailing & Courier polybags",
      },
      {
        id: "pod-10x12-1kg",
        asin: "B0FWYM6LMS",
        size: "10x12",
        sizeLabel: "10 × 12 inch",
        packLabel: "1 Kg",
        price: 335,
        mrp: 999,
        discountPercent: 66,
        listingTitle:
          "Printed Poly Bag with POD Jacket – 10 x 12 Inch (1 Kg) | Lightweight Tamper-Proof Shipping, Mailing & Courier Bags",
      },
      {
        id: "pod-10x13-3kg",
        asin: "B0H7WRK8TF",
        size: "10x13",
        sizeLabel: "10 × 13 inch",
        packLabel: "3 Kg",
        price: 999,
        mrp: 2599,
        discountPercent: 62,
        listingTitle:
          "Printed Poly Bag with POD Jacket – 10 x 13 Inch (3 Kg) | Lightweight Tamper-Proof Shipping, Mailing & Courier Bags",
      },
      {
        id: "pod-10x14-50pcs",
        asin: "B0FP2PMF5K",
        size: "10x14",
        sizeLabel: "10 × 14 inch",
        packLabel: "50 Pcs",
        tierLabel: "Economy",
        price: 339,
        mrp: 899,
        discountPercent: 62,
        listingTitle:
          "Printed Economy Poly Bag With Pod Jacket (10 x 14 Inch - 50 Pcs)",
      },
      {
        id: "pod-14x17-1kg",
        asin: "B0GV55L11H",
        size: "14x17",
        sizeLabel: "14 × 17 inch",
        packLabel: "1 Kg",
        price: 429,
        mrp: 999,
        discountPercent: 57,
        listingTitle:
          "Printed Poly Bag with POD Jacket – 14 x 17 Inch (1 Kg) | Lightweight Tamper-Proof Shipping, Mailing & Courier Bags",
      },
    ],
    images: [
      {
        id: "front",
        viewLabel: "Front View",
        caption: "Upload real product photo to /public/images/products/ and set src in data/site.ts",
      },
      {
        id: "pod-jacket",
        viewLabel: "POD Jacket Detail",
        caption: "Placeholder highlighting the integrated Proof of Delivery sleeve",
      },
      {
        id: "seal-flap",
        viewLabel: "Tamper-Proof Seal",
        caption: "Placeholder showing peel-and-seal adhesive closure flap",
      },
    ],
    features: [
      "Integrated POD (Proof of Delivery) document jacket for invoices and shipping labels",
      "Lightweight construction helps keep courier parcel weight low",
      "Tamper-proof shipping, mailing, and courier bag design",
      "Available in 1 Kg, 2 Kg, 3 Kg packs and a 50-piece Economy pack",
      "8 listed sizes: 8×9, 8×10, 8×11, 9×14, 10×12, 10×13, 10×14, and 14×17 inches",
      "Built for everyday e-commerce parcel, packaging, and delivery operations",
    ],
    specs: [
      { label: "Brand", value: "FHELKON" },
      { label: "Product Type", value: "Printed Shipping, Mailing & Courier Poly Bag" },
      { label: "POD Jacket", value: "Yes — integrated document jacket" },
      { label: "Listed Sizes", value: "8×9, 8×10, 8×11, 9×14, 10×12, 10×13, 10×14, 14×17 in" },
      { label: "Pack Options", value: "1 Kg, 2 Kg, 3 Kg, and 50 Pcs (Economy)" },
      { label: "Price Range", value: "₹335 – ₹999 (M.R.P. ₹899 – ₹2,599)" },
      { label: "Key Traits", value: "Lightweight, tamper-proof" },
      { label: "Material / Micron", value: "Add final micron spec in /data/site.ts" },
    ],
    recommendedFor:
      "E-commerce sellers who insert printed shipping labels and invoices inside a POD sleeve across small, medium, and tall apparel/retail parcels.",
  },
  {
    slug: "plain-courier-bag-with-pod",
    name: "Plain Courier & Poly Mailer Bags (with POD)",
    shortName: "Plain Courier Bag (POD)",
    categoryLabel: "Plain Courier Bag",
    hasPod: true,
    podLabel: "With POD",
    shortDescription:
      "Waterproof, tamper-evident self-seal adhesive plain courier and poly mailer bags with POD jacket. Available in 12×15, 14×18, and 16×20 inch packs starting at ₹399.",
    description:
      "Unprinted plain polybags and poly mailer shipping bags engineered with a waterproof outer body, tamper-evident self-seal adhesive strip, and built-in POD jacket. Ideal for all e-commerce sellers and multi-channel dispatch.",
    priceLabel: "From ₹399",
    mrpLabel: "M.R.P. ₹999 – ₹2,499",
    discountLabel: "Up to 73% off",
    moqLabel: "1 Kg / 2 Kg / 3 Kg packs · Wholesale quotes from 500 pcs",
    sizes: ["12x15", "14x18", "16x20"],
    variants: [
      {
        id: "plain-pod-12x15-2kg",
        asin: "B0GF22FXTG",
        size: "12x15",
        sizeLabel: "12 × 15 inch",
        packLabel: "2 Kg Pack",
        price: 549,
        mrp: 1999,
        discountPercent: 73,
        listingTitle:
          "Poly Mailer Shipping Bags 12x15 Inch With Pod (2 KG Pack) – Waterproof, Tamper-Evident Self-Seal Adhesive Courier Bags",
      },
      {
        id: "plain-pod-14x18-1kg",
        asin: "B0G6Z88N83",
        size: "14x18",
        sizeLabel: "14 × 18 inch",
        packLabel: "1 Kg Pack",
        price: 399,
        mrp: 999,
        discountPercent: 60,
        listingTitle:
          "Plain PolyBags for Packing 14x18 Inch With Pod (1 KG Pack) – Waterproof, Tamper-Evident Self-Seal Adhesive Courier Bags",
      },
      {
        id: "plain-pod-16x20-1kg",
        asin: "B0G5Z6W4GH",
        size: "16x20",
        sizeLabel: "16 × 20 inch",
        packLabel: "1 Kg Pack",
        price: 399,
        mrp: 999,
        discountPercent: 60,
        listingTitle:
          "Poly Mailer Shipping Bags 16x20 Inch With Pod (1 KG Pack) – Waterproof, Tamper-Evident Self-Seal Adhesive Courier Bags",
      },
      {
        id: "plain-pod-16x20-3kg",
        asin: "B0GQTFRXPG",
        size: "16x20",
        sizeLabel: "16 × 20 inch",
        packLabel: "3 Kg Pack",
        price: 999,
        mrp: 2499,
        discountPercent: 60,
        listingTitle:
          "Plain PolyBags for Packing 16x20 Inch With Pod (3 KG Pack) – Waterproof, Tamper-Evident Self-Seal Adhesive Courier Bags",
      },
    ],
    images: [
      {
        id: "front",
        viewLabel: "Front View",
        caption: "Upload real product photo to /public/images/products/ and set src in data/site.ts",
      },
      {
        id: "adhesive",
        viewLabel: "Self-Seal Strip",
        caption: "Placeholder showing tamper-evident self-seal adhesive flap",
      },
      {
        id: "pod",
        viewLabel: "POD Sleeve Detail",
        caption: "Placeholder showing clear document sleeve on plain mailer",
      },
    ],
    features: [
      "Waterproof outer construction protects parcels in transit",
      "Tamper-evident self-seal adhesive closure for secure packing",
      "Integrated POD jacket for invoices and shipping documents",
      "Unprinted plain surface suitable for all sellers and couriers",
      "Larger dispatch dimensions: 12×15, 14×18, and 16×20 inches",
      "Offered in 1 Kg, 2 Kg, and 3 Kg pack weights",
    ],
    specs: [
      { label: "Brand", value: "FHELKON" },
      { label: "Product Type", value: "Plain Poly Mailer / Courier Bag" },
      { label: "POD Jacket", value: "Yes — with POD pouch" },
      { label: "Listed Sizes", value: "12×15, 14×18, 16×20 inches" },
      { label: "Pack Options", value: "1 Kg, 2 Kg, and 3 Kg packs" },
      { label: "Price Range", value: "₹399 – ₹999 (M.R.P. ₹999 – ₹2,499)" },
      { label: "Protection", value: "Waterproof, tamper-evident self-seal adhesive" },
      { label: "Material / Micron", value: "Add final micron spec in /data/site.ts" },
    ],
    recommendedFor:
      "Multi-marketplace and D2C sellers shipping medium-to-large apparel, winter wear, bedding, or outer-packed parcels across India.",
  },
  {
    slug: "transparent-bopp-poly-bag",
    name: "Transparent Self-Adhesive BOPP Poly Bag",
    shortName: "Transparent BOPP Bag",
    categoryLabel: "BOPP Transparent Bag",
    hasPod: false,
    podLabel: "Without POD",
    shortDescription:
      "Crystal-clear self-adhesive BOPP transparent plastic poly bags (1 Kg packs) for product protection, apparel folding, and clean inner packing. Priced at ₹499.",
    description:
      "Fhelkon transparent BOPP plastic poly bags come with a built-in self-adhesive seal flap for neat, dust-free inner packaging of garments, retail goods, and SKU-sorted inventory before outer courier packing.",
    priceLabel: "₹499",
    mrpLabel: "M.R.P. ₹999",
    discountLabel: "50% off",
    moqLabel: "1 Kg packs · Wholesale quotes from 500 pcs",
    sizes: ["10x12", "11x14"],
    variants: [
      {
        id: "bopp-10x12-1kg",
        asin: "B0GNHXK4RT",
        size: "10x12",
        sizeLabel: "10 × 12 inch",
        packLabel: "Pack of 1 Kg",
        price: 499,
        mrp: 999,
        discountPercent: 50,
        listingTitle:
          "10x12 Transparent Polybags (Pack of 1kg) Self Adhesive BOPP Transparent Plastic Poly Bag 10x12 Inch Packing Material",
      },
      {
        id: "bopp-11x14-1kg",
        asin: "B0GQ4NYSKZ",
        size: "11x14",
        sizeLabel: "11 × 14 inch",
        packLabel: "Pack of 1 Kg",
        price: 499,
        mrp: 999,
        discountPercent: 50,
        listingTitle:
          "11x14 Transparent Polybags (Pack of 1kg) Self Adhesive BOPP Transparent Plastic Poly Bag 11x14 Inch Packing Material",
      },
    ],
    images: [
      {
        id: "front",
        viewLabel: "Clear Bag View",
        caption: "Upload real product photo to /public/images/products/ and set src in data/site.ts",
      },
      {
        id: "seal",
        viewLabel: "Self-Adhesive Flap",
        caption: "Placeholder showing peel-and-seal adhesive closure strip",
      },
      {
        id: "clarity",
        viewLabel: "BOPP Finish Detail",
        caption: "Placeholder showing transparent plastic clarity for SKU visibility",
      },
    ],
    features: [
      "Transparent BOPP plastic film keeps products and barcodes clearly visible",
      "Self-adhesive flap seals cleanly without extra tape",
      "Ideal inner packing layer for garments, textiles, and retail SKUs",
      "Available in 10×12 inch and 11×14 inch (1 Kg packs)",
      "No POD jacket — compact flat profile for neat shelf storage",
      "Suited for warehouse organization and pre-dispatch kitting",
    ],
    specs: [
      { label: "Brand", value: "FHELKON" },
      { label: "Product Type", value: "Self-Adhesive Transparent Plastic Poly Bag" },
      { label: "Material", value: "BOPP (Biaxially Oriented Polypropylene)" },
      { label: "POD Jacket", value: "No — transparent unprinted bag" },
      { label: "Listed Sizes", value: "10×12 inch, 11×14 inch" },
      { label: "Pack Size", value: "Pack of 1 Kg" },
      { label: "Price", value: "₹499 (M.R.P. ₹999 — 50% off)" },
      { label: "Closure", value: "Self-adhesive strip" },
    ],
    recommendedFor:
      "Apparel brands, wholesalers, and online sellers needing clean, see-through self-adhesive packing bags for product presentation and inner protection.",
  },
  {
    slug: "printed-poly-bag-without-pod",
    name: "Printed Poly Bag (without POD)",
    shortName: "Printed Poly Bag (No POD)",
    categoryLabel: "Printed Poly Bag",
    hasPod: false,
    podLabel: "Without POD",
    shortDescription:
      "Wholesale printed e-commerce poly bag without a POD sleeve for sellers using direct thermal or adhesive shipping stickers. Available on bulk quote.",
    description:
      "For fulfilment desks running direct thermal printers that apply self-adhesive labels straight onto the outer bag surface. Submit a quote request with your preferred size and quantity to receive current bulk pricing.",
    priceLabel: "Quote on request",
    moqLabel: "500 pieces (sample wholesale MOQ)",
    sizes: ["6x8", "8x10", "10x12", "10x13", "10x14", "12x14", "12x16", "14x18", "16x20"],
    variants: [],
    images: [
      {
        id: "front",
        viewLabel: "Front View",
        caption: "Upload real product photo to /public/images/products/ and set src in data/site.ts",
      },
      {
        id: "seal-flap",
        viewLabel: "Seal Strip Detail",
        caption: "Placeholder showing peel-and-seal closure edge",
      },
      {
        id: "back",
        viewLabel: "Back / Seam View",
        caption: "Placeholder showing side seam and smooth outer surface",
      },
    ],
    features: [
      "Smooth outer surface without POD jacket for direct thermal sticker labels",
      "Available across standard sizes from 6×8 to 16×20 inches on wholesale quote",
      "Peel-and-seal adhesive closure for fast dispatch",
      "Lightweight profile suitable for high-volume packing tables",
      "Supplied in bulk quantities starting from 500 pieces (sample MOQ)",
    ],
    specs: [
      { label: "Brand", value: "FHELKON" },
      { label: "Product Type", value: "Printed Poly Bag (without POD)" },
      { label: "POD Jacket", value: "No — smooth outer surface" },
      { label: "Available Sizes", value: "9 standard sizes (6×8 to 16×20 in)" },
      { label: "Pricing", value: "Quote on request" },
      { label: "Minimum Order", value: "500 pieces (sample wholesale MOQ)" },
      { label: "Material / Micron", value: "Add final micron spec in /data/site.ts" },
    ],
    recommendedFor:
      "High-volume sellers using direct thermal adhesive labels who do not need an external document sleeve.",
  },
];

export const totalListedVariants = products.reduce(
  (sum, product) => sum + product.variants.length,
  0
);

export const whyFhelkon: FeatureItem[] = [
  {
    id: "sizing",
    title: "Wide Range of Sizes",
    description:
      "Listed packs from 8×9 to 16×20 inches plus wholesale sizing across 6×8 to 16×20 inches to match your SKU mix.",
    icon: "ruler",
  },
  {
    id: "pod-options",
    title: "POD, Plain & BOPP Bags",
    description:
      "Order printed POD bags, waterproof plain courier mailers with POD, and transparent self-adhesive BOPP bags from one catalogue.",
    icon: "layers",
  },
  {
    id: "simple-moq",
    title: "Flexible Pack Sizes",
    description:
      "Start small with 50-piece Economy packs or 1 Kg packs, or scale up to 2 Kg, 3 Kg packs and bulk wholesale quotes.",
    icon: "package",
  },
  {
    id: "dispatch",
    title: "Built for Indian Sellers",
    description:
      "Lightweight, tamper-proof and tamper-evident self-seal packaging designed for day-to-day e-commerce dispatch.",
    icon: "truck",
  },
];

export const howToOrder: OrderStep[] = [
  {
    step: "01",
    title: "Choose Bag Type & Size",
    description:
      "Select Printed Poly Bags (with/without POD), Plain Courier Mailers, or Transparent BOPP Bags using our size chart.",
  },
  {
    step: "02",
    title: "Pick Pack Weight or Bulk Qty",
    description:
      "Compare listed 50-piece, 1 Kg, 2 Kg, and 3 Kg packs or request custom wholesale quantities starting at 500 pieces.",
  },
  {
    step: "03",
    title: "Submit a Quote Request",
    description:
      "Share your name, phone number, required size, POD preference, quantity, and delivery city via the contact form.",
  },
  {
    step: "04",
    title: "Confirm & Dispatch",
    description:
      "Finalize live pricing, stock availability, and delivery timelines directly with the Fhelkon team.",
  },
];

export const faqs: FaqItem[] = [
  {
    id: "pack-sizes",
    question: "Which pack weights and sizes are currently listed?",
    answer:
      "Listed packs include Printed Poly Bags with POD (8×9, 8×10, 8×11, 10×12, and 14×17 in 1 Kg; 9×14 in 2 Kg; 10×13 in 3 Kg; 10×14 Economy in 50 Pcs), Plain Courier Mailers with POD (12×15 in 2 Kg; 14×18 in 1 Kg; 16×20 in 1 Kg and 3 Kg), and Transparent BOPP Bags (10×12 and 11×14 in 1 Kg).",
  },
  {
    id: "pricing",
    question: "What are the listed prices for Fhelkon poly bags?",
    answer:
      "Printed Poly Bags with POD range from ₹335 to ₹999 depending on size and pack weight. Plain Courier Mailers with POD range from ₹399 to ₹999. Transparent BOPP 1 Kg packs are ₹499. Bulk wholesale pricing can be requested via the Contact page.",
  },
  {
    id: "pod-diff",
    question: "What is the difference between 'with POD' and 'without POD'?",
    answer:
      "Bags with POD include an attached clear plastic sleeve (Proof of Delivery jacket) where you slide in printed shipping labels or invoices. Bags without POD have a smooth outer face suited for adhesive or thermal sticker labels, or inner BOPP garment packing.",
  },
  {
    id: "traits",
    question: "Are the courier bags waterproof and tamper-evident?",
    answer:
      "Yes — the listed plain poly mailers and courier bags feature waterproof, tamper-evident self-seal adhesive construction, and the printed POD shipping bags are lightweight and tamper-proof.",
  },
  {
    id: "affiliation",
    question: "Is Fhelkon affiliated with Amazon?",
    answer:
      "No. Fhelkon is an independent packaging supplier and is not affiliated with, endorsed by, or sponsored by Amazon.",
  },
  {
    id: "whatsapp",
    question: "Why is the WhatsApp enquiry button disabled?",
    answer:
      "The phone and WhatsApp number in this preview is still a placeholder (+91 00000 00000). WhatsApp sending stays disabled until a real business number is entered and enabled in /data/site.ts. You can still use the Quote Form on the Contact page to preview your formatted message.",
  },
];

export const aboutContent = {
  eyebrow: "About Fhelkon",
  heading: "Straightforward e-commerce packaging supply for online sellers in India.",
  intro:
    "Fhelkon supplies lightweight, tamper-proof printed poly bags, waterproof plain courier mailers, and transparent self-adhesive BOPP packing bags designed for everyday parcel dispatch.",
  storyParagraphs: [
    "Online sellers spend enough time managing inventory, listings, and returns. Ordering dependable shipping bags across multiple sizes should be clear and fast.",
    "Our catalogue covers three actively priced packaging lines — Printed Poly Bags with POD Jacket (8 variants from 8×9 to 14×17 inches), Plain Courier & Poly Mailer Bags with POD (4 variants from 12×15 to 16×20 inches), and Transparent Self-Adhesive BOPP Poly Bags (10×12 and 11×14 inches) — plus wholesale Printed Poly Bags without POD on request.",
    "When you are ready to launch, replace the sample phone, email, and address in /data/site.ts and upload your product photography under /public/images/products/.",
  ],
  focusAreas: [
    {
      title: "14 Listed Pack Variants",
      description:
        "Choose between 50-piece Economy packs, 1 Kg packs, 2 Kg packs, and 3 Kg packs across practical e-commerce dimensions.",
    },
    {
      title: "Clear B2B Quotes",
      description:
        "Every quote request captures exact size, POD preference, quantity, and city so pricing conversations start with the right specifications.",
    },
    {
      title: "Independent Supplier",
      description:
        "Fhelkon operates independently to supply Indian online sellers and is not affiliated with Amazon or any marketplace.",
    },
  ],
} as const;

export function buildWhatsappUrl(message: string): string | null {
  if (!siteConfig.whatsappEnabled) {
    return null;
  }
  const cleanNumber = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (!cleanNumber || /^91?0+$/.test(cleanNumber)) {
    return null;
  }
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export interface QuoteMessageInput {
  name: string;
  phone: string;
  size: string;
  pod: string;
  quantity: string;
  city: string;
  notes?: string;
}

export function buildQuoteMessage(input: QuoteMessageInput): string {
  const lines = [
    `Hello ${siteConfig.brandName}, I would like a packaging quote:`,
    `• Name: ${input.name.trim()}`,
    `• Phone: ${input.phone.trim()}`,
    `• Bag Size: ${input.size}`,
    `• POD Option: ${input.pod}`,
    `• Quantity: ${input.quantity} pieces`,
    `• Delivery City: ${input.city.trim()}`,
  ];

  if (input.notes && input.notes.trim().length > 0) {
    lines.push(`• Notes: ${input.notes.trim()}`);
  }

  lines.push("Please share pricing and availability.");
  return lines.join("\n");
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
