import Link from "next/link";
import type { Product } from "@/data/site";
import { ProductPlaceholder } from "@/components/ProductPlaceholder";
import { ArrowRightIcon } from "@/components/Icons";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const leadImage = product.images[0];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors hover:border-teal-600/60">
      <Link
        href={`/products/${product.slug}`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-600"
      >
        <ProductPlaceholder
          productName={product.name}
          podLabel={product.podLabel}
          src={leadImage?.src}
          className="aspect-[4/3] w-full border-x-0 border-t-0 transition-colors group-hover:bg-slate-200"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
              product.hasPod
                ? "bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-600/20"
                : "bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-300/70"
            }`}
          >
            {product.podLabel}
          </span>
          <span className="text-xs font-medium text-slate-500">
            {product.categoryLabel}
          </span>
          {product.discountLabel && (
            <span className="ml-auto rounded bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-teal-700">
              {product.discountLabel}
            </span>
          )}
        </div>

        <h3 className="mt-3 text-lg font-semibold leading-snug text-navy-900">
          <Link
            href={`/products/${product.slug}`}
            className="hover:text-teal-700 focus:outline-none focus-visible:underline"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
          {product.shortDescription}
        </p>

        <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-xs">
          <div>
            <dt className="text-slate-500">Price</dt>
            <dd className="mt-0.5 text-base font-bold text-navy-900 tabular-nums">
              {product.priceLabel}
            </dd>
            {product.mrpLabel && (
              <dd className="text-[11px] text-slate-500 tabular-nums">
                {product.mrpLabel}
              </dd>
            )}
          </div>
          <div>
            <dt className="text-slate-500">Packs / Sizes</dt>
            <dd className="mt-0.5 font-semibold text-navy-900 tabular-nums">
              {product.variants.length > 0
                ? `${product.variants.length} listed packs`
                : `${product.sizes.length} wholesale sizes`}
            </dd>
            <dd className="text-[11px] text-slate-500">
              {product.sizes[0]} – {product.sizes[product.sizes.length - 1]} in
            </dd>
          </div>
        </dl>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
          <span className="truncate text-xs font-medium text-slate-500">
            {product.variants.length > 0 ? "1 Kg / 2 Kg / 3 Kg / 50 pcs" : "MOQ: 500 pcs (sample)"}
          </span>
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-600"
          >
            <span>View details</span>
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
