"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  ALL_SIZES,
  buildQuoteMessage,
  siteConfig,
  type BagSize,
} from "@/data/site";
import { CheckIcon, CopyIcon, InfoIcon } from "@/components/Icons";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const POD_OPTIONS = [
  "Printed Poly Bag (With POD)",
  "Plain Courier Bag (With POD)",
  "Transparent BOPP Bag (No POD)",
  "Printed Poly Bag (Without POD)",
  "Not sure yet",
] as const;

interface FormState {
  name: string;
  phone: string;
  size: string;
  pod: string;
  quantity: string;
  city: string;
  notes: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

function inferPodFromProductSlug(slug: string | null): string {
  if (slug === "printed-poly-bag-with-pod") return "Printed Poly Bag (With POD)";
  if (slug === "plain-courier-bag-with-pod") return "Plain Courier Bag (With POD)";
  if (slug === "transparent-bopp-poly-bag") return "Transparent BOPP Bag (No POD)";
  if (slug === "printed-poly-bag-without-pod") return "Printed Poly Bag (Without POD)";
  return "Printed Poly Bag (With POD)";
}

export function QuoteForm() {
  const searchParams = useSearchParams();
  const initialSizeParam = searchParams.get("size");
  const initialProductParam = searchParams.get("product");
  const initialPackParam = searchParams.get("pack");

  const validSize =
    initialSizeParam && ALL_SIZES.includes(initialSizeParam as BagSize)
      ? initialSizeParam
      : "10x12";

  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    size: validSize,
    pod: inferPodFromProductSlug(initialProductParam),
    quantity: String(siteConfig.minimumOrderQuantity),
    city: "",
    notes: initialPackParam ? `Interested in pack option: ${initialPackParam}` : "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [previewMessage, setPreviewMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = "Please enter your full name.";
    } else if (values.name.trim().length < 2) {
      nextErrors.name = "Name must be at least 2 characters.";
    }

    const digitsOnly = values.phone.replace(/\D/g, "");
    if (!values.phone.trim()) {
      nextErrors.phone = "Please enter your phone or WhatsApp number.";
    } else if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone =
        "Please enter a valid 10-digit Indian phone number (with optional +91).";
    }

    if (!values.size.trim()) {
      nextErrors.size = "Please select a bag size.";
    }

    if (!values.pod.trim()) {
      nextErrors.pod = "Please select a bag / POD preference.";
    }

    const parsedQty = Number(values.quantity);
    if (!values.quantity.trim()) {
      nextErrors.quantity = "Please enter your required quantity.";
    } else if (!Number.isInteger(parsedQty) || parsedQty <= 0) {
      nextErrors.quantity = "Please enter a valid whole number of pieces.";
    } else if (parsedQty < siteConfig.minimumOrderQuantity) {
      nextErrors.quantity = `Minimum wholesale quote quantity is ${siteConfig.minimumOrderQuantity} pieces.`;
    }

    if (!values.city.trim()) {
      nextErrors.city = "Please enter your delivery city.";
    } else if (values.city.trim().length < 2) {
      nextErrors.city = "Please enter a valid city name.";
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (previewMessage) {
      setPreviewMessage(null);
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreviewMessage(null);
      return;
    }

    setErrors({});
    setCopied(false);
    setPreviewMessage(
      buildQuoteMessage({
        name: form.name,
        phone: form.phone,
        size: form.size,
        pod: form.pod,
        quantity: form.quantity,
        city: form.city,
        notes: form.notes,
      })
    );
  };

  const handleCopy = async () => {
    if (!previewMessage) return;
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setForm({
      name: "",
      phone: "",
      size: "10x12",
      pod: "Printed Poly Bag (With POD)",
      quantity: String(siteConfig.minimumOrderQuantity),
      city: "",
      notes: "",
    });
    setErrors({});
    setPreviewMessage(null);
    setCopied(false);
  };

  const inputBase =
    "mt-1.5 block w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2";

  const fieldClasses = (field: keyof FormState) =>
    errors[field]
      ? `${inputBase} border-red-400 focus:border-red-500 focus:ring-red-200`
      : `${inputBase} border-slate-300 focus:border-teal-600 focus:ring-teal-600/20`;

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-lg border border-slate-200 bg-white p-5 sm:p-7"
      >
        <div className="mb-6 border-b border-slate-100 pb-4">
          <h2 className="text-xl font-semibold text-navy-900">
            Request a Bulk Quote
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Fill in your requirement below to validate and preview the exact
            quote message that would be sent.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Name */}
          <div>
            <label
              htmlFor="quote-name"
              className="block text-sm font-medium text-navy-900"
            >
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="quote-name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="e.g., Rahul Sharma"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "error-name" : undefined}
              className={fieldClasses("name")}
            />
            {errors.name && (
              <p id="error-name" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.name}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label
              htmlFor="quote-phone"
              className="block text-sm font-medium text-navy-900"
            >
              Phone / WhatsApp Number <span className="text-red-600">*</span>
            </label>
            <input
              id="quote-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              placeholder="e.g., +91 98765 43210"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "error-phone" : undefined}
              className={fieldClasses("phone")}
            />
            {errors.phone && (
              <p id="error-phone" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Size */}
          <div>
            <label
              htmlFor="quote-size"
              className="block text-sm font-medium text-navy-900"
            >
              Bag Size (inches) <span className="text-red-600">*</span>
            </label>
            <select
              id="quote-size"
              name="size"
              value={form.size}
              onChange={(e) => handleChange("size", e.target.value)}
              aria-invalid={Boolean(errors.size)}
              aria-describedby={errors.size ? "error-size" : undefined}
              className={fieldClasses("size")}
            >
              {ALL_SIZES.map((size) => (
                <option key={size} value={size}>
                  {size} inches
                </option>
              ))}
              <option value="Multiple sizes / Mixed order">
                Multiple sizes / Mixed order
              </option>
            </select>
            {errors.size && (
              <p id="error-size" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.size}
              </p>
            )}
          </div>

          {/* POD */}
          <div>
            <label
              htmlFor="quote-pod"
              className="block text-sm font-medium text-navy-900"
            >
              Bag Type / POD Option <span className="text-red-600">*</span>
            </label>
            <select
              id="quote-pod"
              name="pod"
              value={form.pod}
              onChange={(e) => handleChange("pod", e.target.value)}
              aria-invalid={Boolean(errors.pod)}
              aria-describedby={errors.pod ? "error-pod" : undefined}
              className={fieldClasses("pod")}
            >
              {POD_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.pod && (
              <p id="error-pod" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.pod}
              </p>
            )}
          </div>

          {/* Quantity */}
          <div>
            <label
              htmlFor="quote-quantity"
              className="block text-sm font-medium text-navy-900"
            >
              Quantity (pieces) <span className="text-red-600">*</span>
            </label>
            <input
              id="quote-quantity"
              name="quantity"
              type="number"
              min={siteConfig.minimumOrderQuantity}
              step={100}
              inputMode="numeric"
              value={form.quantity}
              onChange={(e) => handleChange("quantity", e.target.value)}
              aria-invalid={Boolean(errors.quantity)}
              aria-describedby={
                errors.quantity ? "error-quantity" : "hint-quantity"
              }
              className={`${fieldClasses("quantity")} tabular-nums`}
            />
            {errors.quantity ? (
              <p
                id="error-quantity"
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {errors.quantity}
              </p>
            ) : (
              <p id="hint-quantity" className="mt-1.5 text-xs text-slate-500">
                Wholesale quotes start at {siteConfig.minimumOrderQuantity}{" "}
                pieces (smaller 1 Kg / 50 pcs packs also listed).
              </p>
            )}
          </div>

          {/* City */}
          <div>
            <label
              htmlFor="quote-city"
              className="block text-sm font-medium text-navy-900"
            >
              City <span className="text-red-600">*</span>
            </label>
            <input
              id="quote-city"
              name="city"
              type="text"
              autoComplete="address-level2"
              value={form.city}
              onChange={(e) => handleChange("city", e.target.value)}
              placeholder="e.g., Delhi, Mumbai, Bengaluru"
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? "error-city" : undefined}
              className={fieldClasses("city")}
            />
            {errors.city && (
              <p id="error-city" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.city}
              </p>
            )}
          </div>

          {/* Optional notes */}
          <div className="sm:col-span-2">
            <label
              htmlFor="quote-notes"
              className="block text-sm font-medium text-navy-900"
            >
              Additional Notes{" "}
              <span className="font-normal text-slate-500">(optional)</span>
            </label>
            <textarea
              id="quote-notes"
              name="notes"
              rows={3}
              value={form.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
              placeholder="Mention pack weight (1 Kg / 2 Kg / 3 Kg / 50 pcs), size breakdown, or dispatch urgency..."
              className={fieldClasses("notes")}
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-1.5 text-xs text-slate-500">
            <InfoIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
            <span>
              No data is stored or sent yet. Submitting previews the formatted
              message below.
            </span>
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-navy-800 transition-colors hover:bg-slate-50"
            >
              Reset
            </button>
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center rounded-md bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 sm:flex-initial"
            >
              Preview Quote Message
            </button>
          </div>
        </div>
      </form>

      {/* Validated message preview */}
      {previewMessage && (
        <section
          aria-live="polite"
          className="rounded-lg border border-teal-200 bg-teal-50/70 p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal-600 text-white">
                <CheckIcon className="h-4 w-4" />
              </span>
              <h3 className="text-base font-semibold text-navy-900">
                Ready — Message Preview (Not Sent)
              </h3>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-md border border-teal-300 bg-white px-3 py-1.5 text-xs font-semibold text-teal-700 transition-colors hover:bg-teal-50"
            >
              {copied ? (
                <>
                  <CheckIcon className="h-3.5 w-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <CopyIcon className="h-3.5 w-3.5" />
                  <span>Copy Message</span>
                </>
              )}
            </button>
          </div>

          <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-md border border-teal-200/80 bg-white p-4 font-sans text-sm leading-relaxed text-navy-900">
            {previewMessage}
          </pre>

          <div className="mt-4">
            <WhatsAppButton
              message={previewMessage}
              label="Send via WhatsApp"
            />
          </div>
        </section>
      )}
    </div>
  );
}
