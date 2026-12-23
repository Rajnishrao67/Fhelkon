"use client";

import { useState } from "react";
import type { ProductImageSlot } from "@/data/site";
import { ProductPlaceholder } from "@/components/ProductPlaceholder";

interface ProductGalleryProps {
  productName: string;
  podLabel: string;
  images: ProductImageSlot[];
}

export function ProductGallery({
  productName,
  podLabel,
  images,
}: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeImage = images[selectedIndex] ?? images[0];

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
        <ProductPlaceholder
          productName={productName}
          viewLabel={activeImage.viewLabel}
          podLabel={podLabel}
          src={activeImage.src}
          className="aspect-[4/3] w-full border-0 sm:aspect-square lg:aspect-[4/3]"
        />
        <div className="border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600">
          <span className="font-semibold text-navy-900">
            {activeImage.viewLabel}:
          </span>{" "}
          {activeImage.caption}
        </div>
      </div>

      {images.length > 1 && (
        <div
          className="grid grid-cols-3 gap-3"
          role="group"
          aria-label="Product image views"
        >
          {images.map((img, index) => {
            const isActive = index === selectedIndex;
            return (
              <button
                key={img.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-pressed={isActive}
                className={`overflow-hidden rounded-md border-2 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1 ${
                  isActive
                    ? "border-teal-600"
                    : "border-slate-200 hover:border-slate-400"
                }`}
              >
                <ProductPlaceholder
                  productName={img.viewLabel}
                  src={img.src}
                  compact
                  className="aspect-[4/3] w-full border-0"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
