"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ALL_SIZES, type BagSize, type Product } from "@/data/site";
import { ProductCard } from "@/components/ProductCard";
import { FilterIcon } from "@/components/Icons";

type PodFilter = "all" | "with-pod" | "without-pod";

interface ProductCatalogProps {
  items: Product[];
}

export function ProductCatalog({ items }: ProductCatalogProps) {
  const searchParams = useSearchParams();
  const initialPodParam = searchParams.get("pod");
  const initialSizeParam = searchParams.get("size");

  const validInitialPod: PodFilter =
    initialPodParam === "with-pod" || initialPodParam === "without-pod"
      ? initialPodParam
      : "all";

  const validInitialSize: BagSize | "all" =
    initialSizeParam && ALL_SIZES.includes(initialSizeParam as BagSize)
      ? (initialSizeParam as BagSize)
      : "all";

  const [podFilter, setPodFilter] = useState<PodFilter>(validInitialPod);
  const [sizeFilter, setSizeFilter] = useState<BagSize | "all">(
    validInitialSize
  );

  const filteredProducts = useMemo(() => {
    return items.filter((product) => {
      if (podFilter === "with-pod" && !product.hasPod) return false;
      if (podFilter === "without-pod" && product.hasPod) return false;
      if (sizeFilter !== "all" && !product.sizes.includes(sizeFilter)) {
        return false;
      }
      return true;
    });
  }, [items, podFilter, sizeFilter]);

  const hasActiveFilters = podFilter !== "all" || sizeFilter !== "all";

  const clearFilters = () => {
    setPodFilter("all");
    setSizeFilter("all");
  };

  const podOptions: { value: PodFilter; label: string }[] = [
    { value: "all", label: "All Products" },
    { value: "with-pod", label: "With POD" },
    { value: "without-pod", label: "Without POD" },
  ];

  return (
    <div className="space-y-8">
      {/* Filter panel */}
      <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
            {/* POD filter */}
            <div>
              <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy-800">
                <FilterIcon className="h-3.5 w-3.5 text-teal-700" />
                POD Option
              </span>
              <div
                role="group"
                aria-label="Filter products by POD option"
                className="flex flex-wrap gap-2"
              >
                {podOptions.map((option) => {
                  const selected = podFilter === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setPodFilter(option.value)}
                      aria-pressed={selected}
                      className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1 ${
                        selected
                          ? "bg-navy-900 text-white"
                          : "border border-slate-300 bg-white text-navy-800 hover:border-teal-600 hover:text-teal-700"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size dropdown (compact for desktop & mobile) */}
            <div className="sm:min-w-[200px]">
              <label
                htmlFor="catalog-size-select"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-navy-800"
              >
                Bag Size (inches)
              </label>
              <select
                id="catalog-size-select"
                value={sizeFilter}
                onChange={(event) =>
                  setSizeFilter(event.target.value as BagSize | "all")
                }
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-navy-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
              >
                <option value="all">All sizes (9 available)</option>
                {ALL_SIZES.map((size) => (
                  <option key={size} value={size}>
                    {size} inches
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-slate-200 pt-3 lg:border-t-0 lg:pt-0">
            <p className="text-sm text-slate-600" aria-live="polite">
              Showing{" "}
              <span className="font-semibold text-navy-900 tabular-nums">
                {filteredProducts.length}
              </span>{" "}
              of {items.length} products
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-sm font-semibold text-teal-700 hover:text-teal-600 hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Quick size chip bar */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-slate-200/80 pt-4">
          <span className="mr-1 text-xs font-medium text-slate-500">
            Quick size:
          </span>
          <button
            type="button"
            onClick={() => setSizeFilter("all")}
            aria-pressed={sizeFilter === "all"}
            className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
              sizeFilter === "all"
                ? "bg-teal-600 text-white"
                : "border border-slate-300 bg-white text-slate-700 hover:border-teal-600"
            }`}
          >
            All
          </button>
          {ALL_SIZES.map((size) => {
            const active = sizeFilter === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => setSizeFilter(size)}
                aria-pressed={active}
                className={`rounded-full px-2.5 py-1 font-mono text-xs font-medium tabular-nums transition-colors ${
                  active
                    ? "bg-teal-600 text-white"
                    : "border border-slate-300 bg-white text-slate-700 hover:border-teal-600"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
          <h3 className="text-base font-semibold text-navy-900">
            No products match your selected filters
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Try resetting the POD option or selecting another size.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 inline-flex items-center justify-center rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
