import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { products, totalListedVariants } from "@/data/site";
import { ProductCatalog } from "@/components/ProductCatalog";
import { InfoIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse Fhelkon printed POD poly bags, waterproof plain courier mailers, and transparent BOPP bags with size and POD filters.",
};

function CatalogFallback() {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
      Loading product filters...
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
          Catalogue
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Packaging Poly Bags
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Filter across {products.length} product lines ({totalListedVariants}{" "}
          listed packs starting from ₹335) by POD jacket option or bag size in
          inches.
        </p>
      </div>

      <div className="mt-5 flex items-start gap-2 rounded-md border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
        <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
        <p>
          Prices and pack weights reflect your real listings. Product image
          slots are ready for real photos under{" "}
          <code className="font-mono text-navy-900">/public/images/products/</code>
          .{" "}
          <Link
            href="/#size-chart"
            className="font-semibold text-teal-700 hover:underline"
          >
            View full size chart
          </Link>
        </p>
      </div>

      <div className="mt-8">
        <Suspense fallback={<CatalogFallback />}>
          <ProductCatalog items={products} />
        </Suspense>
      </div>
    </div>
  );
}
