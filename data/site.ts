/**
 * CENTRALIZED DUMMY DATA & SITE CONFIGURATION
 * ---------------------------------------------------------------------------
 * All sample contact details, products, sizes, pricing labels, MOQ, FAQs,
 * and company copy live in this file so they can be replaced in one place.
 *
 * IMPORTANT:
 * - Replace `phoneDisplay`, `phoneRaw`, `whatsappNumber`, `email`, and `address`
 *   with Fhelkon's real business details before launching.
 * - Flip `whatsappEnabled` to `true` only AFTER setting a real `whatsappNumber`.
 * - No customer reviews or certifications are included in this first version.
 */

export const ALL_SIZES = [
  "6x8",
  "8x10",
  "10x12",
  "10x13",
  "10x14",
  "12x14",
  "12x16",
  "14x18",
  "16x20",
] as const;

export type BagSize = (typeof ALL_SIZES)[number];

export interface SizeChartRow {
  size: BagSize;
  inchesLabel: string;
  cmLabel: string;
  typicalUse: string;
}

export interface ProductImageSlot {
  id: string;
  viewLabel: string;
  caption: string;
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
  moqLabel: string;
  sizes: readonly BagSize[];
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

export const siteConfig = {
  brandName: "Fhelkon",
  tagline: "E-commerce packaging poly bags for Indian online sellers.",
  metaTitle: "Fhelkon — E-Commerce Packaging Poly Bags Supplier",
  metaDescription:
    "Fhelkon supplies e-commerce packaging poly bags to online sellers across India, including printed poly bags (with and without POD) and plain courier bags.",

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

  // Commercial labels (DUMMY VALUES — replace before launch)
  samplePriceLabel: "Sample price ₹0.00",
  minimumOrderLabel: "500 pieces (sample)",
  minimumOrderQuantity: 500,

  // Required independence disclaimer
  disclaimer:
    "Fhelkon is an independent supplier and is not affiliated with Amazon.",

  // Dummy data banner note (can be removed once live data is in place)
  versionNote: "Preview v1 · Sample data shown",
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
    size: "8x10",
    inchesLabel: '8" × 10"',
    cmLabel: "20.3 × 25.4 cm",
    typicalUse: "Cosmetics, phone covers, socks, compact retail boxes",
  },
  {
    size: "10x12",
    inchesLabel: '10" × 12"',
    cmLabel: "25.4 × 30.5 cm",
    typicalUse: "Single T-shirt, folded light apparel, paperback books",
  },
  {
    size: "10x13",
    inchesLabel: '10" × 13"',
    cmLabel: "25.4 × 33.0 cm",
    typicalUse: "Apparel packets, stationery sets, slim documents",
  },
  {
    size: "10x14",
    inchesLabel: '10" × 14"',
    cmLabel: "25.4 × 35.6 cm",
    typicalUse: "Kurtis, shirts, multiple folded garments, soft goods",
  },
  {
    size: "12x14",
    inchesLabel: '12" × 14"',
    cmLabel: "30.5 × 35.6 cm",
    typicalUse: "Jeans, light hoodies, standard shoe-free apparel bundles",
  },
  {
    size: "12x16",
    inchesLabel: '12" × 16"',
    cmLabel: "30.5 × 40.6 cm",
    typicalUse: "Sarees, multi-pack apparel, medium retail cartons",
  },
  {
    size: "14x18",
    inchesLabel: '14" × 18"',
    cmLabel: "35.6 × 45.7 cm",
    typicalUse: "Winter wear, bedding sets, bulky soft products",
  },
  {
    size: "16x20",
    inchesLabel: '16" × 20"',
    cmLabel: "40.6 × 50.8 cm",
    typicalUse: "Large multi-item parcels, jackets, outer-packed boxes",
  },
];

export const products: Product[] = [
  {
    slug: "amazon-printed-poly-bag-with-pod",
    name: "Amazon Printed Poly Bag (with POD)",
    shortName: "Printed Poly Bag (with POD)",
    categoryLabel: "Printed Poly Bag",
    hasPod: true,
    podLabel: "With POD",
    shortDescription:
      "Printed e-commerce poly bag with an attached clear POD (Proof of Delivery) document jacket for shipping labels and invoices.",
    description:
      "Designed for online sellers who insert printed invoices or shipping labels inside a dedicated pouch on the outside of the parcel. Available in all nine standard inch sizes with a sample minimum order of 500 pieces.",
    priceLabel: siteConfig.samplePriceLabel,
    moqLabel: siteConfig.minimumOrderLabel,
    sizes: ALL_SIZES,
    images: [
      {
        id: "front",
        viewLabel: "Front View",
        caption: "Placeholder showing bag front layout and label area",
      },
      {
        id: "pod-jacket",
        viewLabel: "POD Jacket Detail",
        caption: "Placeholder highlighting the clear Proof of Delivery sleeve",
      },
      {
        id: "seal-flap",
        viewLabel: "Adhesive Flap",
        caption: "Placeholder showing peel-and-seal closure flap",
      },
    ],
    features: [
      "Integrated clear POD jacket for inserting shipping labels or invoices",
      "Available across 9 standard sizes from 6x8 to 16x20 inches",
      "Self-adhesive peel-and-seal flap for quick pack-out",
      "Opaque inner lining for parcel privacy (sample specification)",
      "Consistent flat-lay sizing for easier packing table storage",
      "Supplied in bulk packs starting from 500 pieces (sample MOQ)",
    ],
    specs: [
      { label: "Product Name", value: "Amazon Printed Poly Bag (with POD)" },
      { label: "POD Jacket", value: "Yes — clear document sleeve attached" },
      { label: "Available Sizes", value: "9 sizes (6x8 to 16x20 inches)" },
      { label: "Sample Price", value: siteConfig.samplePriceLabel },
      { label: "Minimum Order", value: siteConfig.minimumOrderLabel },
      { label: "Closure Type", value: "Peel-and-seal adhesive flap (sample)" },
      { label: "Material Spec", value: "LDPE poly film — add final micron spec" },
    ],
    recommendedFor:
      "Sellers who prefer inserting printed shipping labels and GST invoices inside a sleeve rather than using adhesive thermal stickers directly on the bag.",
  },
  {
    slug: "amazon-printed-poly-bag-without-pod",
    name: "Amazon Printed Poly Bag (without POD)",
    shortName: "Printed Poly Bag (without POD)",
    categoryLabel: "Printed Poly Bag",
    hasPod: false,
    podLabel: "Without POD",
    shortDescription:
      "Printed e-commerce poly bag without a POD sleeve, suited for sellers using direct thermal or adhesive shipping labels.",
    description:
      "A streamlined printed poly bag without the external document jacket. Ideal for high-volume packing desks that affix self-adhesive thermal labels directly onto the outer surface of each bag.",
    priceLabel: siteConfig.samplePriceLabel,
    moqLabel: siteConfig.minimumOrderLabel,
    sizes: ALL_SIZES,
    images: [
      {
        id: "front",
        viewLabel: "Front View",
        caption: "Placeholder showing clean front surface without POD jacket",
      },
      {
        id: "seal-flap",
        viewLabel: "Seal Strip Detail",
        caption: "Placeholder showing peel-and-seal closure edge",
      },
      {
        id: "back",
        viewLabel: "Back / Seam View",
        caption: "Placeholder showing side seam and back construction",
      },
    ],
    features: [
      "Clean outer face without POD jacket for adhesive or thermal labels",
      "Available across 9 standard sizes from 6x8 to 16x20 inches",
      "Self-adhesive peel-and-seal flap for fast dispatch",
      "Lightweight profile helps keep parcel weight low",
      "Side-sealed construction for everyday courier handling",
      "Supplied in bulk packs starting from 500 pieces (sample MOQ)",
    ],
    specs: [
      { label: "Product Name", value: "Amazon Printed Poly Bag (without POD)" },
      { label: "POD Jacket", value: "No — smooth outer surface" },
      { label: "Available Sizes", value: "9 sizes (6x8 to 16x20 inches)" },
      { label: "Sample Price", value: siteConfig.samplePriceLabel },
      { label: "Minimum Order", value: siteConfig.minimumOrderLabel },
      { label: "Closure Type", value: "Peel-and-seal adhesive flap (sample)" },
      { label: "Material Spec", value: "LDPE poly film — add final micron spec" },
    ],
    recommendedFor:
      "Sellers running direct thermal label printers who want a lower-complexity bag with quick peel-and-stick labelling.",
  },
  {
    slug: "plain-courier-bag",
    name: "Plain Courier Bag",
    shortName: "Plain Courier Bag",
    categoryLabel: "Unprinted Courier Bag",
    hasPod: false,
    podLabel: "Without POD",
    shortDescription:
      "Unprinted plain courier bag without a POD sleeve for D2C orders, multi-marketplace dispatch, and general parcel shipping.",
    description:
      "A versatile, unprinted mailing bag for online sellers shipping across multiple sales channels, direct-to-consumer websites, or wholesale dispatches. Offered across all nine standard sizes with a sample MOQ of 500 pieces.",
    priceLabel: siteConfig.samplePriceLabel,
    moqLabel: siteConfig.minimumOrderLabel,
    sizes: ALL_SIZES,
    images: [
      {
        id: "front",
        viewLabel: "Front View",
        caption: "Placeholder showing unprinted plain courier bag front",
      },
      {
        id: "flap",
        viewLabel: "Adhesive Flap",
        caption: "Placeholder showing top sealing flap detail",
      },
      {
        id: "side",
        viewLabel: "Edge / Seam View",
        caption: "Placeholder showing side seal and flat profile",
      },
    ],
    features: [
      "Unprinted plain finish suitable for any store or courier network",
      "No POD jacket — attach adhesive labels or custom stickers directly",
      "Available across 9 standard sizes from 6x8 to 16x20 inches",
      "Peel-and-seal flap for straightforward packing",
      "Uniform pack counts for easier inventory planning",
      "Supplied in bulk packs starting from 500 pieces (sample MOQ)",
    ],
    specs: [
      { label: "Product Name", value: "Plain Courier Bag" },
      { label: "Print Finish", value: "Plain / unprinted" },
      { label: "POD Jacket", value: "No — smooth unprinted surface" },
      { label: "Available Sizes", value: "9 sizes (6x8 to 16x20 inches)" },
      { label: "Sample Price", value: siteConfig.samplePriceLabel },
      { label: "Minimum Order", value: siteConfig.minimumOrderLabel },
      { label: "Material Spec", value: "LDPE poly film — add final micron spec" },
    ],
    recommendedFor:
      "D2C brands, multi-channel sellers, and fulfilment teams needing neutral, unprinted courier bags across standard sizes.",
  },
];

export const whyFhelkon: FeatureItem[] = [
  {
    id: "sizing",
    title: "9 Standard Sizes Ready",
    description:
      "From compact 6x8 pouches to spacious 16x20 mailers, choose the exact dimensions your SKU mix needs.",
    icon: "ruler",
  },
  {
    id: "pod-options",
    title: "POD & Non-POD Options",
    description:
      "Order printed poly bags with or without a document jacket, or unprinted plain courier bags from one supplier.",
    icon: "layers",
  },
  {
    id: "simple-moq",
    title: "Clear Sample MOQ",
    description:
      "Straightforward wholesale ordering starting at 500 pieces (sample) with transparent quote previews.",
    icon: "package",
  },
  {
    id: "dispatch",
    title: "Built for Indian Sellers",
    description:
      "Focused purely on day-to-day e-commerce packaging needs with simple quote requests and pan-India enquiry support.",
    icon: "truck",
  },
];

export const howToOrder: OrderStep[] = [
  {
    step: "01",
    title: "Select Bag Type & Size",
    description:
      "Pick between Printed Poly Bags (with or without POD) or Plain Courier Bags, and check our size chart in inches.",
  },
  {
    step: "02",
    title: "Submit a Quote Request",
    description:
      "Share your name, phone number, required size, POD preference, quantity, and delivery city via the contact form.",
  },
  {
    step: "03",
    title: "Confirm Pricing & Availability",
    description:
      "Review live per-piece pricing, stock availability, and estimated dispatch timelines once real numbers are live.",
  },
  {
    step: "04",
    title: "Pack & Dispatch",
    description:
      "Finalize your order quantity (minimum 500 pieces, sample) and coordinate delivery directly with the Fhelkon team.",
  },
];

export const faqs: FaqItem[] = [
  {
    id: "moq",
    question: "What is the minimum order quantity (MOQ)?",
    answer:
      "The sample minimum order quantity shown on this preview site is 500 pieces (sample). Final MOQs per size and product type can be updated in /data/site.ts before launch.",
  },
  {
    id: "pod-diff",
    question: "What is the difference between 'with POD' and 'without POD'?",
    answer:
      "Bags with POD include an attached clear plastic sleeve (Proof of Delivery jacket) where you slide in printed shipping labels or invoices. Bags without POD have a smooth outer face suited for adhesive or thermal sticker labels.",
  },
  {
    id: "sizes",
    question: "Which bag sizes are available?",
    answer:
      "We list nine standard sizes in inches: 6x8, 8x10, 10x12, 10x13, 10x14, 12x14, 12x16, 14x18, and 16x20. Check the size chart on the home page for approximate centimetre conversions and typical item uses.",
  },
  {
    id: "prices",
    question: "Why do all products show 'Sample price ₹0.00'?",
    answer:
      "This is the first version of the Fhelkon website built with dummy data. All prices are placeholders until final wholesale rates are confirmed and updated in /data/site.ts.",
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
      "The phone and WhatsApp number in this preview is a placeholder (+91 00000 00000). WhatsApp sending stays disabled until a real business number is entered and enabled in /data/site.ts. You can still test the quote form on the Contact page to preview the formatted message.",
  },
];

export const aboutContent = {
  eyebrow: "About Fhelkon",
  heading: "Straightforward e-commerce packaging supply for online sellers in India.",
  intro:
    "Fhelkon is built around a simple goal: make ordering everyday shipping poly bags clear, predictable, and fast for growing e-commerce businesses across India.",
  storyParagraphs: [
    "Online sellers spend enough time managing inventory, listings, and returns. Ordering basic dispatch consumables like poly bags and courier mailers should not slow down your packing floor.",
    "This preview version introduces Fhelkon's core catalogue: printed poly bags with a POD document jacket, printed poly bags without a POD jacket, and unprinted plain courier bags across nine standard inch sizes.",
    "Once you are ready to go live, this placeholder company story can be replaced in /data/site.ts with Fhelkon's real founding background, operating warehouse details, and dispatch capacity.",
  ],
  focusAreas: [
    {
      title: "Focused Catalogue",
      description:
        "We concentrate on high-turnover poly bag sizes and practical POD/non-POD formats instead of an overwhelming list of unrelated packaging items.",
    },
    {
      title: "Clear B2B Enquiries",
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

/**
 * Helper to build a WhatsApp chat URL only when real WhatsApp sending is enabled.
 * Returns `null` while placeholder data is active.
 */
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
