import type { Metadata } from "next";
import Link from "next/link";
import {
  GSTR_2B_APP_URL,
  GSTR_2B_PRODUCT_NAME,
  GSTR_2B_PRODUCT_PATH,
  GSTR_2B_TAGLINE,
} from "@/lib/gstr-2b/constants";
import { absoluteUrl } from "@/lib/site";

const canonical = absoluteUrl(GSTR_2B_PRODUCT_PATH);

export const metadata: Metadata = {
  title: `${GSTR_2B_PRODUCT_NAME} | Books vs GSTR-2B Matching | Verve Visions`,
  description:
    "Match purchase invoices in the client's books to GSTR-2B. Exact matches auto-clear; mismatches and ITC at risk are flagged for CA review before GSTR-3B. Built by Verve Visions.",
  alternates: {
    canonical,
  },
  openGraph: {
    title: `${GSTR_2B_PRODUCT_NAME} | Verve Visions`,
    description:
      "Books vs GSTR-2B matching — exact, fuzzy, and missing — with ITC at risk before you file GSTR-3B.",
    url: canonical,
    type: "website",
    siteName: "Verve Visions",
  },
};

const features = [
  {
    title: "Exact, fuzzy, and missing",
    description:
      "Exact matches auto-clear. Typos and one-day date slips are flagged for review. Missing-in-2B invoices stay visible until they appear or are written off.",
  },
  {
    title: "ITC at risk before 3B",
    description:
      "See GST in the books that GSTR-2B does not yet support—the figure that should not go into GSTR-3B until it is fixed.",
  },
  {
    title: "Built for CA review",
    description:
      "Upload books and GSTR-2B CSVs, let the engine match and flag, then the practising CA reviews before claiming 3B ITC.",
  },
];

const matchFields = [
  "Invoice number and date",
  "Supplier GSTIN",
  "Taxable value",
  "CGST / SGST / IGST",
];

export default function Gstr2bPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Verve Visions Product
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl lg:text-6xl">
            {GSTR_2B_PRODUCT_NAME}
          </h1>
          <p className="mt-2 text-xl text-zinc-600 dark:text-zinc-400">
            {GSTR_2B_TAGLINE}
          </p>
          <p className="mt-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            Books vs GSTR-2B matching — exact, fuzzy, and missing — with ITC at
            risk before you file GSTR-3B. A matching aid for CAs, not a filing
            tool.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={GSTR_2B_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-zinc-900 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              Open GSTR-2B Reconciler
            </a>
            <Link
              href="/contact"
              className="rounded-full border border-zinc-300 px-8 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-900"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>

      {/* What it does */}
      <section className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/30">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
              What it does
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              For each purchase invoice in the client&apos;s books, the
              reconciler looks for the same entry in GSTR-2B across invoice
              number and date, supplier GSTIN, taxable value, and CGST/SGST/IGST.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {matchFields.map((field) => (
                <li
                  key={field}
                  className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  {field}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              Upload books and GSTR-2B CSVs → match and flag → the CA reviews
              before claiming 3B ITC. Exact matches auto-clear; fuzzy mismatches
              and missing rows are flagged for human review.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
            Built for practising CAs and GST teams
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-1">
            {features.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-6 dark:border-zinc-800 dark:bg-zinc-900/30"
              >
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                  {item.title}
                </h3>
                <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/30">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
              Disclaimer
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              Matching aid only. Confirm on gst.gov.in and have a practising
              Chartered Accountant review before claiming ITC or filing GSTR-3B.
              GSTR-2B Reconciler is a matching aid for CAs, not a filing tool.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-2xl bg-zinc-900 px-6 py-12 text-center dark:bg-zinc-800 sm:px-10">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            Match books to GSTR-2B before you file
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-zinc-300">
            Exact, fuzzy, and missing matches with ITC at risk—built for
            practising CAs and GST teams, from Verve Visions.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={GSTR_2B_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-100"
            >
              Open GSTR-2B Reconciler
            </a>
            <Link
              href="/contact"
              className="rounded-full border border-zinc-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-zinc-400"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
