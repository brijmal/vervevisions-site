import type { Metadata } from "next";
import Link from "next/link";
import TeamProfiles from "@/app/components/TeamProfiles";

export const metadata: Metadata = {
  title: "About | Verve Visions",
  description:
    "Verve Visions builds practical tools for Indian businesses, CAs, and families — including MSME Pay Clock, GSTR-2B Reconciler, and Main Theek Hoon.",
};

const productLinkClass =
  "font-semibold text-zinc-800 underline-offset-2 hover:underline dark:text-zinc-200";

export default function About() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
            About Verve Visions
          </h1>
          <p className="mt-4 text-xl text-zinc-600 dark:text-zinc-400">
            We create technology to enrich people's lives.
          </p>

          <div className="mt-12 space-y-8 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            <p>
              Verve Visions builds practical tools for Indian businesses, CAs,
              and families: paying MSME suppliers on time, matching GST books
              before you file, and a simple daily check-in for people living
              alone.
            </p>
            <p>
              <Link href="/msme-pay-clock" className={productLinkClass}>
                MSME Pay Clock
              </Link>{" "}
              helps Indian businesses pay MSME suppliers within the MSMED
              15/45-day window, with deadline alerts, a GRN-to-payment approval
              workflow up to CFO or CEO, WhatsApp-based working, and a clear
              view of Section 37(2)(g) (earlier 43B(h)) exposure. Paying small
              suppliers on time helps keep MSMEs — and the millions they employ
              — going.
            </p>
            <p>
              <Link href="/gstr-2b" className={productLinkClass}>
                GSTR-2B Reconciler
              </Link>{" "}
              is a books-versus-GSTR-2B matching aid for CAs, showing ITC at
              risk before GSTR-3B. It is not a filing tool. The aim is cleaner
              compliance for small firms.
            </p>
            <p>
              <Link
                href="/products/main-theek-hoon"
                className={productLinkClass}
              >
                Main Theek Hoon
              </Link>{" "}
              is a privacy-first daily check-in app for seniors and people
              living alone. You confirm you&apos;re okay with one tap; if a
              check-in is missed, trusted contacts can be alerted by SMS. There
              is no GPS tracking. It is a quiet way to help people feel safe,
              and to give their families peace of mind.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-4 max-w-4xl">
          <TeamProfiles />
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <Link
            href="/contact"
            className="inline-block rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </div>
  );
}
