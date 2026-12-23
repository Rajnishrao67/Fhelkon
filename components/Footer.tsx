import Link from "next/link";
import { navLinks, products, siteConfig } from "@/data/site";
import { Logo } from "@/components/Logo";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/Icons";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="space-y-4">
            <Logo inverted size="lg" />
            <p className="text-sm leading-relaxed text-slate-300">
              {siteConfig.tagline}
            </p>
            <p className="inline-block rounded border border-navy-700 bg-navy-900 px-2.5 py-1 text-xs font-medium text-teal-300">
              MOQ: {siteConfig.minimumOrderLabel}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-teal-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#size-chart"
                  className="transition-colors hover:text-teal-300"
                >
                  Size Chart
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="transition-colors hover:text-teal-300"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              Products
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {products.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="transition-colors hover:text-teal-300"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              Contact (Sample)
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                <span>{siteConfig.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-teal-300"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Independence disclaimer & copyright */}
        <div className="mt-12 border-t border-navy-800 pt-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-medium text-slate-200">
              {siteConfig.disclaimer}
            </p>
            <p className="text-xs text-slate-400">
              © {siteConfig.copyrightYear} {siteConfig.brandName}. Preview build
              using dummy data.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
