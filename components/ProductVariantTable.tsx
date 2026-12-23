import Link from "next/link";
import { formatInr, type ProductVariant } from "@/data/site";

interface ProductVariantTableProps {
  productSlug: string;
  variants: ProductVariant[];
}

export function ProductVariantTable({
  productSlug,
  variants,
}: ProductVariantTableProps) {
  if (variants.length === 0) return null;

  return (
    <section className="mt-12 border-t border-slate-200 pt-10">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-navy-900">
            Available Packs &amp; Pricing
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Real listed sizes, pack weights/counts, selling prices, and M.R.P.
            Select any pack to pre-fill the quote form.
          </p>
        </div>
        <span className="text-xs font-medium text-slate-500">
          {variants.length} pack options
        </span>
      </div>

      <div className="mt-5 overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-navy-800">
                <th scope="col" className="px-4 py-3.5 sm:px-5">
                  Size
                </th>
                <th scope="col" className="px-4 py-3.5 sm:px-5">
                  Pack
                </th>
                <th scope="col" className="px-4 py-3.5 sm:px-5">
                  Price
                </th>
                <th scope="col" className="px-4 py-3.5 sm:px-5">
                  M.R.P.
                </th>
                <th scope="col" className="px-4 py-3.5 sm:px-5">
                  Savings
                </th>
                <th scope="col" className="px-4 py-3.5 sm:px-5">
                  Ref ID
                </th>
                <th scope="col" className="px-4 py-3.5 text-right sm:px-5">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {variants.map((variant) => (
                <tr
                  key={variant.id}
                  className="transition-colors hover:bg-teal-50/40"
                >
                  <td className="whitespace-nowrap px-4 py-3.5 font-mono font-semibold text-navy-900 tabular-nums sm:px-5">
                    {variant.sizeLabel}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-slate-700 sm:px-5">
                    <span className="font-medium">{variant.packLabel}</span>
                    {variant.tierLabel && (
                      <span className="ml-2 rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-600">
                        {variant.tierLabel}
                      </span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-base font-bold text-navy-900 tabular-nums sm:px-5">
                    {formatInr(variant.price)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-slate-500 line-through tabular-nums sm:px-5">
                    {formatInr(variant.mrp)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 sm:px-5">
                    <span className="inline-flex rounded bg-teal-50 px-2 py-0.5 text-xs font-semibold text-teal-700 tabular-nums">
                      {variant.discountPercent}% off
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-slate-500 sm:px-5">
                    {variant.asin}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-right sm:px-5">
                    <Link
                      href={`/contact?product=${encodeURIComponent(
                        productSlug
                      )}&size=${encodeURIComponent(
                        variant.size
                      )}&pack=${encodeURIComponent(variant.packLabel)}`}
                      className="text-xs font-semibold text-teal-700 hover:text-teal-600 hover:underline"
                    >
                      Request quote
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
