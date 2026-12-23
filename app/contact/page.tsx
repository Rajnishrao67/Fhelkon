import { Suspense } from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { QuoteForm } from "@/components/QuoteForm";
import { InfoIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact & Quote",
  description:
    "Request a packaging poly bag quote from Fhelkon by specifying bag size, POD preference, quantity, and delivery city.",
};

function QuoteFormFallback() {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-600">
      Loading quote form...
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
          Get in Touch
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Contact &amp; Quote Request
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Enter your bag size, POD option, quantity, and city to generate a
          formatted quote message preview.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Suspense fallback={<QuoteFormFallback />}>
            <QuoteForm />
          </Suspense>
        </div>

        <aside className="space-y-5 lg:col-span-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <h2 className="text-base font-semibold text-navy-900">
              Sample Contact Details
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Placeholder details — update in /data/site.ts before launch.
            </p>

            <ul className="mt-5 space-y-4 text-sm text-slate-700">
              <li className="flex items-start gap-3">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Phone / WhatsApp
                  </p>
                  <p className="mt-0.5 font-medium text-navy-900">
                    {siteConfig.phoneDisplay}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Email
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-0.5 block font-medium text-navy-900 hover:text-teal-700 hover:underline"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Address
                  </p>
                  <p className="mt-0.5 font-medium text-navy-900">
                    {siteConfig.address}
                  </p>
                </div>
              </li>
            </ul>

            <div className="mt-5 border-t border-slate-200 pt-4 text-xs text-slate-600">
              <p>{siteConfig.businessHours}</p>
              <p className="mt-1">{siteConfig.serviceArea}</p>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="flex items-start gap-2.5">
              <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
              <div className="text-xs leading-relaxed text-slate-600">
                <p className="font-semibold text-navy-900">
                  WhatsApp sending is currently off
                </p>
                <p className="mt-1">{siteConfig.whatsappDisabledNotice}</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
