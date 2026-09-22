import type { Metadata } from "next";
import Link from "next/link";
import {
  PAY_CLOCK_APP_URL,
  PAY_CLOCK_PRODUCT_NAME,
  PAY_CLOCK_TAGLINE,
} from "@/lib/pay-clock/constants";
import { absoluteUrl } from "@/lib/site";

const canonical = absoluteUrl("/products/msme-pay-clock");

export const metadata: Metadata = {
  title: `${PAY_CLOCK_PRODUCT_NAME} | Section 43B(h) Payment Clock | Verve Visions`,
  description:
    "MSME Pay Clock helps Accounts Payable teams and Chartered Accountants track Section 43B(h) / MSMED payment timelines. Early-access pilot from Verve Visions.",
  alternates: {
    canonical,
  },
  openGraph: {
    title: `${PAY_CLOCK_PRODUCT_NAME} | Verve Visions`,
    description:
      "A payment timing clock for Section 43B(h) / MSMED—built for Accounts Payable and CAs. Early-access pilot.",
    url: canonical,
    type: "website",
    siteName: "Verve Visions",
  },
};

const whoItsFor = [
  {
    title: "Accounts Payable teams",
    description:
      "See payment clocks against MSME supplier invoices so you can prioritise payouts before 43B(h) timelines slip.",
  },
  {
    title: "Chartered Accountants & advisors",
    description:
      "Help clients stay ahead of MSMED / 43B(h) exposure with a clear view of days remaining—not a spreadsheet scramble at year-end.",
  },
];

export default function MsmePayClockPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Verve Visions Product
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl lg:text-6xl">
            {PAY_CLOCK_PRODUCT_NAME}
          </h1>
          <p className="mt-2 text-xl text-zinc-600 dark:text-zinc-400">
            {PAY_CLOCK_TAGLINE}
          </p>
          <p className="mt-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            A focused tool to track how long you have to pay MSME suppliers under
            Section 43B(h) of the Income-tax Act and the MSMED Act payment
            norms—so Accounts Payable and CAs can act before the clock runs out.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={PAY_CLOCK_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-zinc-900 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              Open MSME Pay Clock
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

      {/* What it is */}
      <section className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/30">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
              What the 43B(h) / MSMED clock does
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              Section 43B(h) ties certain deductions for payments to micro and
              small enterprises to timely settlement under the MSMED Act. Miss
              the window and tax and compliance risk can follow—often discovered
              late, when fixing it is hardest.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              MSME Pay Clock turns those rules into a practical countdown:
              understand remaining days against supplier invoices, spot what
              needs attention soon, and keep AP and advisory workflows aligned
              with the clock—not with year-end surprises.
            </p>
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
            Who it&apos;s for
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {whoItsFor.map((item) => (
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

      {/* Pilot */}
      <section className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/30">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
              Early-access pilot
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              MSME Pay Clock is in an early-access pilot. Features and workflows
              may evolve as we learn from Accounts Payable teams and CAs using
              it in real invoice cycles. Feedback from pilot users shapes what
              we build next.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              Ready to try it? Open the app on its dedicated site—or get in touch
              if you want to discuss a pilot for your team.
            </p>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
            Disclaimer
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            MSME Pay Clock is a productivity and awareness tool. It does not
            replace professional tax, legal, or accounting advice. Section 43B(h)
            and MSMED Act obligations depend on facts specific to each business
            and invoice. Always confirm treatment with a qualified Chartered
            Accountant or advisor before relying on any timeline for compliance
            or tax purposes.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl bg-zinc-900 px-6 py-12 text-center dark:bg-zinc-800 sm:px-10">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            Stay ahead of the payment clock
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-zinc-300">
            Track Section 43B(h) / MSMED timelines for AP and advisory work—in
            an early-access pilot from Verve Visions.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={PAY_CLOCK_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-100"
            >
              Open MSME Pay Clock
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
