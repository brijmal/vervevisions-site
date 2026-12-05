import Link from "next/link";
import MTHLogo from "@/app/components/mth/MTHLogo";
import { GSTR_2B_PRODUCT_PATH } from "@/lib/gstr-2b/constants";
import { MTH_PRODUCT_PATH } from "@/lib/mth/constants";
import { PAY_CLOCK_PRODUCT_PATH } from "@/lib/pay-clock/constants";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl lg:text-6xl">
            We create technology to enrich people's lives.
          </h1>
          <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            At Verve Visions, we build tech that matters—tools that simplify,
            inspire, and make a real difference for the people who use them.
          </p>
        </div>
      </section>

      {/* Products — lead with Pay Clock and GSTR-2B */}
      <section className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/30">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-center text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Our products
          </p>
          <ul className="mx-auto mt-10 grid max-w-4xl gap-10 sm:grid-cols-2">
            <li>
              <div
                className="flex h-[72px] w-[72px] items-center justify-center rounded-2xl border border-zinc-200 bg-white text-sm font-semibold tracking-tight text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
                aria-hidden
              >
                37(2)(g)
              </div>
              <h2 className="mt-5 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
                MSME Pay Clock
              </h2>
              <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
                Section 37(2)(g) (earlier 43B(h)) / MSMED payment timing for
                Accounts Payable and CAs—from Verve Visions.
              </p>
              <Link
                href={PAY_CLOCK_PRODUCT_PATH}
                className="mt-4 inline-block text-sm font-semibold text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-50"
              >
                Learn about Pay Clock →
              </Link>
            </li>
            <li>
              <div
                className="flex h-[72px] w-[72px] items-center justify-center rounded-2xl border border-zinc-200 bg-white text-sm font-semibold tracking-tight text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
                aria-hidden
              >
                GSTR-2B
              </div>
              <h2 className="mt-5 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
                GSTR-2B Reconciler
              </h2>
              <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
                Books vs GSTR-2B matching — exact, fuzzy, and missing — with ITC
                at risk before you file GSTR-3B.
              </p>
              <Link
                href={GSTR_2B_PRODUCT_PATH}
                className="mt-4 inline-block text-sm font-semibold text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-50"
              >
                Learn about GSTR-2B →
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* Other products — MTH */}
      <section className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-center text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Other products
          </p>
          <ul className="mx-auto mt-10 grid max-w-4xl gap-10 sm:grid-cols-2">
            <li>
              <MTHLogo size={72} />
              <h2 className="mt-5 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
                Main Theek Hoon
              </h2>
              <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
                A simple daily check-in app for seniors and people living alone.
                Privacy-first, no GPS tracking—peace of mind for you and your
                family.
              </p>
              <Link
                href={MTH_PRODUCT_PATH}
                className="mt-4 inline-block text-sm font-semibold text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-50"
              >
                Learn about MTH →
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-2xl bg-zinc-900 px-6 py-16 text-center dark:bg-zinc-800 sm:px-12">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            Ready to build something that matters?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-zinc-300">
            Tell us about your idea. We’d love to help you bring it to life.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-100"
          >
            Contact us
          </Link>
        </div>
      </section>
    </div>
  );
}
