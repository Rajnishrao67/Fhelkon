# Fhelkon — E-Commerce Packaging Poly Bags Website

B2B website for **Fhelkon** built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## What Is Live

All **14 real FHELKON packaging poly bag listings** (sizes, pack weights/counts, selling prices, M.R.P., discounts, and product traits) are now loaded into [`/data/site.ts`](data/site.ts):

- **Printed Poly Bag with POD Jacket** (8 packs, ₹335 – ₹999): `8x9` (1 Kg), `8x10` (1 Kg), `8x11` (1 Kg), `9x14` (2 Kg), `10x12` (1 Kg), `10x13` (3 Kg), `10x14` (50 Pcs Economy), `14x17` (1 Kg)
- **Plain Courier & Poly Mailer Bags with POD** (4 packs, ₹399 – ₹999): `12x15` (2 Kg), `14x18` (1 Kg), `16x20` (1 Kg), `16x20` (3 Kg)
- **Transparent Self-Adhesive BOPP Poly Bag** (2 packs, ₹499): `10x12` (1 Kg), `11x14` (1 Kg)
- **Printed Poly Bag (without POD)**: wholesale quote option across 9 standard sizes (`6x8` to `16x20`)

No customer reviews, star ratings, or certifications are included anywhere on the site.

---

## Remaining Dummy Values to Replace Before Launch

All remaining sample values live in **`/data/site.ts`**:

### 1. Contact Details (`siteConfig`)
- [ ] `phoneDisplay`: Replace `"+91 00000 00000"`
- [ ] `phoneRaw`: Replace `"+910000000000"`
- [ ] `email`: Replace `"hello@example.com"`
- [ ] `address`: Replace `"123 Sample Street, New Delhi 110000"`
- [ ] `businessHours`: Update sample business hours
- [ ] `serviceArea`: Update delivery area text if needed

### 2. Enable WhatsApp Enquiries (`siteConfig`)
- [ ] `whatsappNumber`: Replace `"910000000000"` with the real WhatsApp Business number (digits only, with country code)
- [ ] `whatsappEnabled`: Switch from `false` to `true` only after replacing `whatsappNumber`
- [ ] `versionNote`: Remove or update `"14 Listed Packs · Sample Contact Info"`

### 3. Real Product Photos (`/public/images/products/` & `data/site.ts`)
- [ ] Save product images into `/public/images/products/` (e.g., `printed-pod-front.jpg`, `plain-pod-front.jpg`, `bopp-clear-front.jpg`)
- [ ] Add `src: "/images/products/<filename>"` to each matching entry inside `product.images` in `/data/site.ts` — `ProductPlaceholder` automatically switches from the grey placeholder to `next/image`

### 4. Optional Details
- [ ] Add final film thickness (micron) specs inside each product's `specs` array in `/data/site.ts`
- [ ] Update `aboutContent.storyParagraphs` and the New Delhi base location card in `/app/about/page.tsx`
- [ ] Keep `siteConfig.disclaimer` intact: *"Fhelkon is an independent supplier and is not affiliated with Amazon."*

---

## Running Locally

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
npm run start
```

> **Windows PowerShell tip:** If execution policy blocks `npm`, use `npm.cmd`.
