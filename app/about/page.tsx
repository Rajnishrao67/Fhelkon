import type { Metadata } from "next";
import Link from "next/link";
import {
  aboutContent,
  ALL_SIZES,
  siteConfig,
  totalListedVariants,
} from "@/data/site";
import { ArrowRightIcon, InfoIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.brandName}, an independent supplier of e-commerce packaging poly bags in India.`,
};

export default function AboutPage() {
  return (
    <div>
      {/* Header band */}
      <section className="border-b border-slate-200 bg-slate-50/70 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
            {aboutContent.eyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            {aboutContent.heading}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {aboutContent.intro}
          </p>
        </div>
      </section>

      {/* Story content */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-5 text-base leading-relaxed text-slate-700">
            {aboutContent.storyParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex items-start gap-2.5 rounded-md border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
            <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
            <p>{siteConfig.disclaimer}</p>
          </div>

          {/* Focus areas */}
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {aboutContent.focusAreas.map((area) => (
              <div
                key={area.title}
                className="rounded-lg border border-slate-200 bg-white p-5"
              >
                <h2 className="text-base font-semibold text-navy-900">
                  {area.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {area.description}
                </p>
              </div>
            ))}
          </div>

          {/* Snapshot facts */}
          <dl className="mt-12 grid grid-cols-1 gap-4 rounded-lg border border-navy-900/10 bg-navy-950 p-6 text-white sm:grid-cols-3">
            <div>
              <dt className="text-xs uppercase tracking-wider text-teal-400">
                Listed Pack Variants
              </dt>
              <dd className="mt-1 text-2xl font-bold tabular-nums">
                {totalListedVariants}
              </dd>
              <dd className="mt-0.5 text-xs text-slate-300">
                Across {ALL_SIZES.length} catalogue sizes
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-teal-400">
                Price Range
              </dt>
              <dd className="mt-1 text-2xl font-bold tabular-nums">
                ₹335 – ₹999
              </dd>
              <dd className="mt-0.5 text-xs text-slate-300">
                50 pcs, 1 Kg, 2 Kg &amp; 3 Kg packs
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-teal-400">
                Base Location (Sample)
              </dt>
              <dd className="mt-1 text-lg font-bold">New Delhi</dd>
              <dd className="mt-0.5 text-xs text-slate-300">
                {siteConfig.address}
              </dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
            >
              <span>Explore Products</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
