import Link from "next/link";
import {
  ALL_SIZES,
  faqs,
  howToOrder,
  products,
  siteConfig,
  totalListedVariants,
  whyFhelkon,
  type FeatureItem,
} from "@/data/site";
import { ProductCard } from "@/components/ProductCard";
import { ProductPlaceholder } from "@/components/ProductPlaceholder";
import { SizeChart } from "@/components/SizeChart";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  ArrowRightIcon,
  LayersIcon,
  PackageIcon,
  RulerIcon,
  TruckIcon,
} from "@/components/Icons";

function FeatureIcon({ icon }: { icon: FeatureItem["icon"] }) {
  const iconClass = "h-5 w-5 text-teal-700";
  switch (icon) {
    case "ruler":
      return <RulerIcon className={iconClass} />;
    case "layers":
      return <LayersIcon className={iconClass} />;
    case "package":
      return <PackageIcon className={iconClass} />;
    case "truck":
      return <TruckIcon className={iconClass} />;
  }
}

export default function HomePage() {
  return (
    <>
      {/* Hero section */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-teal-600"
                  aria-hidden="true"
                />
                B2B Packaging Supplier · India
              </p>

              <h1 className="mt-5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl lg:leading-[1.12]">
                E-commerce packaging poly bags for Indian online sellers.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Lightweight, tamper-proof printed poly bags with POD jackets,
                waterproof plain courier mailers, and transparent self-adhesive
                BOPP bags — available in 1 Kg, 2 Kg, 3 Kg, and 50-piece packs.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                >
                  <span>Browse Products</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md border border-navy-800/20 bg-white px-6 py-3 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                >
                  Request a Quote
                </Link>
              </div>

              <dl className="mt-9 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3">
                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    Listed Packs
                  </dt>
                  <dd className="mt-1 text-lg font-bold text-navy-900 tabular-nums">
                    {totalListedVariants} options
                  </dd>
                  <dd className="text-xs text-slate-500">
                    50 pcs, 1 / 2 / 3 Kg
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    Starting Price
                  </dt>
                  <dd className="mt-1 text-lg font-bold text-navy-900 tabular-nums">
                    ₹335
                  </dd>
                  <dd className="text-xs text-slate-500">
                    M.R.P. ₹899 – ₹2,599
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-xs font-medium text-slate-500">
                    Size Coverage
                  </dt>
                  <dd className="mt-1 text-lg font-bold text-navy-900 tabular-nums">
                    {ALL_SIZES.length} sizes
                  </dd>
                  <dd className="text-xs text-slate-500">
                    {ALL_SIZES[0]} to {ALL_SIZES[ALL_SIZES.length - 1]} in
                  </dd>
                </div>
              </dl>
            </div>

            {/* Clean placeholder visual showcase */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <ProductPlaceholder
                  productName={products[0].name}
                  viewLabel="From ₹335"
                  podLabel="8 Listed Packs · 8×9 to 14×17 in"
                  src={products[0].images[0]?.src}
                  className="aspect-[4/3] w-full rounded-md border border-slate-200"
                />
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <ProductPlaceholder
                    productName={products[1].shortName}
                    src={products[1].images[0]?.src}
                    compact
                    className="h-20 rounded-md border border-slate-200"
                  />
                  <ProductPlaceholder
                    productName={products[2].shortName}
                    src={products[2].images[0]?.src}
                    compact
                    className="h-20 rounded-md border border-slate-200"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="py-14 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                Core Catalogue
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
                Fhelkon Packaging Poly Bags
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Browse our {totalListedVariants} listed packs across Printed POD
                bags, waterproof Plain Courier Mailers, and Transparent BOPP
                bags — plus wholesale Printed Poly Bags without POD.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-600"
            >
              <span>Filter by size &amp; POD</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Size chart */}
      <section
        id="size-chart"
        className="scroll-mt-20 border-y border-slate-200 bg-slate-50/70 py-14 sm:py-18 lg:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              Dimensions Guide
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              Poly Bag Size Chart (Inches)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Standard and actively listed sizes with starting pack prices.
              Select any row to open the quote form pre-filled with that size.
            </p>
          </div>

          <div className="mt-8">
            <SizeChart />
          </div>
        </div>
      </section>

      {/* Why Fhelkon */}
      <section className="py-14 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              Why {siteConfig.brandName}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              Practical B2B packaging supply without unnecessary friction
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Focused on clear sizing, clean product options, and direct quote
              enquiries for Indian e-commerce sellers.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyFhelkon.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-teal-600/50"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-teal-50 ring-1 ring-inset ring-teal-600/20">
                  <FeatureIcon icon={item.icon} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to order */}
      <section className="border-y border-slate-200 bg-navy-950 py-14 text-white sm:py-18 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-400">
              Ordering Process
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              How to Order from {siteConfig.brandName}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
              Four straightforward steps from choosing dimensions to bulk
              dispatch.
            </p>
          </div>

          <ol className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {howToOrder.map((step) => (
              <li
                key={step.step}
                className="rounded-lg border border-navy-800 bg-navy-900/70 p-5"
              >
                <span className="font-mono text-sm font-bold text-teal-400">
                  {step.step}
                </span>
                <h3 className="mt-3 text-base font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-500"
            >
              <span>Prepare a Quote Request</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <span className="text-xs text-slate-400">
              Listed packs from ₹335 · Wholesale quotes from 500 pcs
            </span>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 py-14 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              Common Questions
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Quick answers about sizes, pack weights, pricing, POD sleeves, and
              order enquiries.
            </p>
          </div>

          <div className="mt-8">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-slate-200 bg-teal-50/60 py-12 sm:py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <h2 className="text-xl font-bold text-navy-900 sm:text-2xl">
              Need multiple sizes for your packing desk?
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Use the quote form to specify your sizes, POD preference,
              quantity, and city and preview your enquiry message instantly.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-md bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            Go to Quote Form
          </Link>
        </div>
      </section>
    </>
  );
}
