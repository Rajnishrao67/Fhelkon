import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <p className="font-mono text-sm font-semibold text-teal-700">404</p>
      <h1 className="mt-2 text-2xl font-bold text-navy-900 sm:text-3xl">
        Page not found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        The page you are looking for does not exist or may have moved.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-md bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
        >
          Go to Home
        </Link>
        <Link
          href="/products"
          className="rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50"
        >
          View Products
        </Link>
      </div>
    </div>
  );
}
