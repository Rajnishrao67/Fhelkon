"use client";

import { useState } from "react";
import { buildWhatsappUrl, siteConfig } from "@/data/site";
import { InfoIcon, WhatsAppIcon } from "@/components/Icons";

interface WhatsAppButtonProps {
  message: string;
  label?: string;
  fullWidth?: boolean;
  className?: string;
}

export function WhatsAppButton({
  message,
  label = "Enquire on WhatsApp",
  fullWidth = false,
  className = "",
}: WhatsAppButtonProps) {
  const [showNote, setShowNote] = useState(false);
  const url = buildWhatsappUrl(message);

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 rounded-md bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 ${
          fullWidth ? "w-full" : ""
        } ${className}`}
      >
        <WhatsAppIcon className="h-4 w-4 shrink-0" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <div className={fullWidth ? "w-full" : "inline-block"}>
      <button
        type="button"
        aria-disabled="true"
        onClick={() => setShowNote((prev) => !prev)}
        className={`inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-md border border-slate-300 bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-200/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 ${
          fullWidth ? "w-full" : ""
        } ${className}`}
        title={siteConfig.whatsappDisabledNotice}
      >
        <WhatsAppIcon className="h-4 w-4 shrink-0 text-slate-500" />
        <span>{label} (Disabled)</span>
      </button>

      <p
        role="status"
        className={`mt-2 flex items-start gap-1.5 text-xs leading-relaxed text-slate-600 ${
          showNote ? "font-medium text-navy-900" : ""
        }`}
      >
        <InfoIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
        <span>
          {siteConfig.whatsappDisabledNotice} Placeholder number:{" "}
          <span className="font-mono">{siteConfig.phoneDisplay}</span>.
        </span>
      </p>
    </div>
  );
}
