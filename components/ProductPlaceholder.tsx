import Image from "next/image";

interface ProductPlaceholderProps {
  productName: string;
  viewLabel?: string;
  podLabel?: string;
  /** Optional real image path under /public (e.g. "/images/products/bag.jpg") or configured URL. */
  src?: string;
  compact?: boolean;
  className?: string;
}

export function ProductPlaceholder({
  productName,
  viewLabel,
  podLabel,
  src,
  compact = false,
  className = "",
}: ProductPlaceholderProps) {
  if (src) {
    return (
      <div
        className={`relative overflow-hidden border border-slate-200 bg-white ${className}`}
      >
        <Image
          src={src}
          alt={`${productName}${viewLabel ? ` — ${viewLabel}` : ""}`}
          fill
          sizes={compact ? "140px" : "(max-width: 768px) 100vw, 50vw"}
          className="object-contain p-3"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden bg-slate-200/85 border border-slate-300/80 text-center select-none ${
        compact ? "p-2.5" : "p-6"
      } ${className}`}
      role="img"
      aria-label={`Placeholder image for ${productName}${viewLabel ? ` — ${viewLabel}` : ""}`}
    >
      <div
        className={`pointer-events-none flex flex-col items-center justify-center border border-dashed border-slate-400/75 bg-slate-100/60 rounded-sm ${
          compact ? "w-full h-full px-1.5 py-2" : "w-4/5 max-w-[260px] aspect-[4/5] px-4 py-5"
        }`}
      >
        {!compact && (
          <div className="mb-3 w-full max-w-[120px] border-t-2 border-b border-dashed border-slate-400/80 py-1">
            <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-500">
              Peel &amp; Seal
            </span>
          </div>
        )}

        <span
          className={`font-semibold leading-snug text-navy-900 ${
            compact ? "text-[10px]" : "text-sm sm:text-base"
          }`}
        >
          {productName}
        </span>

        {!compact && viewLabel && (
          <span className="mt-2 inline-block rounded bg-slate-200 px-2 py-0.5 text-xs font-medium text-slate-700">
            {viewLabel}
          </span>
        )}

        {!compact && (
          <span className="mt-3 text-[11px] font-mono uppercase tracking-wider text-slate-500">
            Add Product Photo
          </span>
        )}

        {!compact && podLabel && (
          <span className="mt-2 rounded border border-slate-300 bg-white/80 px-2 py-0.5 text-[11px] font-medium text-navy-800">
            {podLabel}
          </span>
        )}
      </div>
    </div>
  );
}
