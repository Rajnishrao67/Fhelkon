"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { buildWhatsappUrl, siteConfig } from "@/data/site";
import { CloseIcon, WhatsAppIcon } from "@/components/Icons";

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);
  const whatsappUrl = buildWhatsappUrl(
    `Hello ${siteConfig.brandName}, I would like to enquire about e-commerce packaging poly bags.`
  );

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  if (whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex h-13 items-center gap-2 rounded-full bg-teal-600 px-4 text-sm font-semibold text-white shadow-lg transition-all hover:bg-teal-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 sm:px-5"
      >
        <WhatsAppIcon className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="WhatsApp enquiry status"
          className="w-72 rounded-lg border border-slate-200 bg-white p-4 shadow-xl sm:w-80"
        >
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold text-navy-900">
              WhatsApp Disabled (Preview)
            </h3>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-navy-900"
              aria-label="Close WhatsApp notice"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            {siteConfig.whatsappDisabledNotice}
          </p>
          <p className="mt-2 rounded bg-slate-50 px-2.5 py-1.5 font-mono text-xs text-slate-700">
            Current sample: {siteConfig.phoneDisplay}
          </p>
          <div className="mt-3 flex items-center justify-between gap-2">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="inline-flex flex-1 items-center justify-center rounded-md bg-teal-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-700"
            >
              Open Quote Form
            </Link>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="WhatsApp enquiry (currently disabled)"
        className="inline-flex h-12 items-center gap-2 rounded-full border border-navy-700 bg-navy-900 px-4 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-navy-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 sm:h-13 sm:px-5"
      >
        <WhatsAppIcon className="h-5 w-5 text-teal-400" />
        <span className="hidden sm:inline">WhatsApp</span>
        <span className="rounded bg-navy-800 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-300">
          Off
        </span>
      </button>
    </div>
  );
}
