# Fhelkon — E-Commerce Packaging Poly Bags Website (v1 Preview)

First version of the **Fhelkon** B2B website built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

> **Important:** This version uses dummy data only, has no backend or database, and keeps WhatsApp sending disabled until a real business number is configured.

---

## Tech Stack

- **Next.js** (App Router, static-ready routes)
- **TypeScript**
- **Tailwind CSS**
- **Reusable UI components** in `/components`
- **Centralized dummy data** in `/data/site.ts`

---

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero, featured products, size chart, why Fhelkon, how to order, and FAQ |
| `/products` | Product catalogue with **size** and **POD** filters |
| `/products/[slug]` | Image gallery placeholders, sizes, features, specifications, and disabled **Enquire on WhatsApp** button |
| `/about` | Company story and supplier independence notice |
| `/contact` | Validated quote form (name, phone, size, POD, quantity, city) that previews the formatted enquiry message |

Shared layout elements included on all pages:
- Responsive sticky header with **Fhelkon** text logo and mobile drawer menu
- Deep navy footer containing the independence disclaimer: *"Fhelkon is an independent supplier and is not affiliated with Amazon."*
- Floating bottom-right WhatsApp button (disabled popover notice until a live number is added)

---

## Checklist: Dummy Values to Replace Before Launch

All sample data lives in **`/data/site.ts`**. Replace the items below before deploying to production:

### 1. Contact Details (`siteConfig`)
- [ ] `phoneDisplay`: Replace `"+91 00000 00000"` with the real phone number (formatted)
- [ ] `phoneRaw`: Replace `"+910000000000"` with the real dialable phone number
- [ ] `email`: Replace `"hello@example.com"` with the real business email address
- [ ] `address`: Replace `"123 Sample Street, New Delhi 110000"` with the real office/warehouse address
- [ ] `businessHours`: Replace `"Mon – Sat, 9:30 AM – 6:30 PM IST (sample)"` with actual hours
- [ ] `serviceArea`: Update `"Supplying online sellers across India (sample)"` if delivery coverage differs

### 2. Enable WhatsApp Enquiries (`siteConfig`)
- [ ] `whatsappNumber`: Replace `"910000000000"` with the real WhatsApp Business number (country code + digits only, no `+` or spaces)
- [ ] `whatsappEnabled`: Change from `false` to `true` **only after** replacing `whatsappNumber` (this automatically activates the product page button, quote preview send button, and floating WhatsApp button)
- [ ] `versionNote`: Remove or update `"Preview v1 · Sample data shown"` in the header badge

### 3. Pricing & Minimum Order Quantity (`siteConfig` & `products`)
- [ ] `samplePriceLabel`: Replace `"Sample price ₹0.00"` with actual pricing (or `"Request quote for latest rate"`)
- [ ] `minimumOrderLabel`: Replace `"500 pieces (sample)"` with the real MOQ
- [ ] `minimumOrderQuantity`: Update `500` to enforce the real MOQ in the `/contact` quote form validation

### 4. Product Details & Specifications (`products`)
- [ ] Verify final product names, descriptions, and features for:
  - `Amazon Printed Poly Bag (with POD)`
  - `Amazon Printed Poly Bag (without POD)`
  - `Plain Courier Bag`
- [ ] Replace placeholder `"LDPE poly film — add final micron spec"` in each product's `specs` array with exact film thickness (micron), material, and closure details
- [ ] Add real size-specific pricing or per-size availability if different from the 9 default sizes (`6x8`, `8x10`, `10x12`, `10x13`, `10x14`, `12x14`, `12x16`, `14x18`, `16x20`)

### 5. Product Images (`components/ProductPlaceholder.tsx` & `public/`)
- [ ] Add real product photography under `/public/images/products/`
- [ ] Replace the grey placeholder blocks rendered by `ProductPlaceholder` in `ProductCard`, `ProductGallery`, and the home page hero with `next/image` components pointing to real photos

### 6. Size Chart & Company Story (`sizeChart`, `aboutContent`, `faqs`)
- [ ] Verify typical packing examples in `sizeChart` against actual internal bag measurements (confirm whether widths/lengths include the sealing flap)
- [ ] Replace `aboutContent.storyParagraphs` and warehouse location snapshot in `/app/about/page.tsx` (`"New Delhi"` sample card) with Fhelkon's real founding story and dispatch details
- [ ] Update the `faqs` answers regarding sample pricing and WhatsApp status once real data is live
- [ ] Keep `siteConfig.disclaimer` intact: *"Fhelkon is an independent supplier and is not affiliated with Amazon."*

---

## Project Structure

```text
app/
  layout.tsx                 # Shared header, footer, floating WhatsApp button, fonts
  globals.css                # Tailwind v4 theme palette (white, deep navy, teal)
  not-found.tsx              # Custom 404 page
  page.tsx                   # Home page
  about/page.tsx             # About page
  contact/page.tsx           # Quote form & contact details page
  products/page.tsx          # Catalogue with size & POD filters
  products/[slug]/page.tsx   # Dynamic product detail pages
components/
  FaqAccordion.tsx           # Expandable FAQ list
  FloatingWhatsApp.tsx       # Fixed bottom-right WhatsApp button / disabled notice
  Footer.tsx                 # Navy footer with independence disclaimer
  Header.tsx                 # Sticky header + accessible mobile drawer menu
  Icons.tsx                  # Inline SVG icon set
  Logo.tsx                   # Fhelkon text logo
  ProductCard.tsx            # Reusable catalogue card
  ProductCatalog.tsx         # Client-side size & POD filter UI
  ProductGallery.tsx         # Product detail placeholder gallery
  ProductPlaceholder.tsx     # Labelled grey image placeholder
  QuoteForm.tsx              # Validated quote form with formatted message preview
  SizeChart.tsx              # Responsive 9-size dimensions table
  WhatsAppButton.tsx         # Product/quote WhatsApp button (disabled by default)
data/
  site.ts                    # All dummy data, products, sizes, FAQs & helpers
```

---

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

For a production build:

```bash
npm run build
npm run start
```

> **Windows PowerShell tip:** If script execution policy blocks `npm`, use `npm.cmd` (e.g., `npm.cmd run dev`).
