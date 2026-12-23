import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, products, siteConfig } from "@/data/site";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductCard } from "@/components/ProductCard";
import { ProductVariantTable } from "@/components/ProductVariantTable";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CheckIcon } from "@/components/Icons";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const otherProducts = products.filter((item) => item.slug !== product.slug);

  const enquiryMessage = `Hello ${siteConfig.brandName}, I would like to enquire about ${product.name} (${product.podLabel}). Please share availability and bulk pricing.`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-slate-500 sm:text-sm">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-teal-700 hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href="/products"
              className="hover:text-teal-700 hover:underline"
            >
              Products
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-navy-900" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      {/* Main product layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <ProductGallery
            productName={product.name}
            podLabel={product.podLabel}
            images={product.images}
          />
        </div>

        <div className="lg:col-span-6">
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
              <span className="rounded bg-teal-50 px-2 py-0.5 text-xs font-semibold text-teal-700">
                {product.discountLabel}
              </span>
            )}
          </div>

          <h1 className="mt-3 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
            {product.name}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {product.description}
          </p>

          {/* Price & MOQ summary box */}
          <dl className="mt-6 grid grid-cols-1 gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Price
              </dt>
              <dd className="mt-1 text-xl font-bold text-navy-900 tabular-nums">
                {product.priceLabel}
              </dd>
              {product.mrpLabel && (
                <dd className="text-xs text-slate-500 tabular-nums">
                  {product.mrpLabel}
                </dd>
              )}
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Pack / Minimum Order
              </dt>
              <dd className="mt-1 text-sm font-semibold text-navy-900">
                {product.moqLabel}
              </dd>
            </div>
          </dl>

          {/* Available sizes */}
          <div className="mt-6">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-sm font-semibold text-navy-900">
                Available Sizes (inches)
              </h2>
              <Link
                href="/#size-chart"
                className="text-xs font-semibold text-teal-700 hover:underline"
              >
                Size chart guide
              </Link>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <Link
                  key={size}
                  href={`/contact?product=${encodeURIComponent(
                    product.slug
                  )}&size=${encodeURIComponent(size)}`}
                  title={`Request quote for ${size} inches`}
                  className="rounded-md border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-navy-900 tabular-nums transition-colors hover:border-teal-600 hover:bg-teal-50 hover:text-teal-700"
                >
                  {size}
                </Link>
              ))}
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Select any size above to pre-fill the quote form.
            </p>
          </div>

          {/* Actions */}
          <div className="mt-7 space-y-3 border-t border-slate-200 pt-6">
            <Link
              href={`/contact?product=${encodeURIComponent(product.slug)}`}
              className="inline-flex w-full items-center justify-center rounded-md bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
            >
              Request Bulk Quote
            </Link>
            <WhatsAppButton
              message={enquiryMessage}
              label="Enquire on WhatsApp"
              fullWidth
            />
          </div>

          {/* Recommended use */}
          <div className="mt-6 rounded-md border border-teal-100 bg-teal-50/50 p-4 text-sm text-slate-700">
            <span className="font-semibold text-navy-900">Best suited for:</span>{" "}
            {product.recommendedFor}
          </div>
        </div>
      </div>

      {/* Real pack variants table */}
      <ProductVariantTable
        productSlug={product.slug}
        variants={product.variants}
      />

      {/* Features & Specs */}
      <div className="mt-14 grid grid-cols-1 gap-8 border-t border-slate-200 pt-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="text-xl font-bold text-navy-900">Key Features</h2>
          <ul className="mt-4 space-y-3">
            {product.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-600/20">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <h2 className="text-xl font-bold text-navy-900">Specifications</h2>
          <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">
            <table className="w-full border-collapse text-left text-sm">
              <tbody className="divide-y divide-slate-200">
                {product.specs.map((spec) => (
                  <tr key={spec.label}>
                    <th
                      scope="row"
                      className="w-2/5 bg-slate-50 px-4 py-3 font-medium text-navy-900"
                    >
                      {spec.label}
                    </th>
                    <td className="px-4 py-3 text-slate-600">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Other products */}
      <section className="mt-16 border-t border-slate-200 pt-10">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-bold text-navy-900">Other Products</h2>
          <Link
            href="/products"
            className="text-sm font-semibold text-teal-700 hover:underline"
          >
            View all products
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {otherProducts.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
