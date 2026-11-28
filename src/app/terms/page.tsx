import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions | PSR.BD",
  description:
    "Terms and Conditions of using PSR.BD calculators, Section 264 PSR guides, and legal compliance tools.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 text-slate-900">
      <h1 className="text-3xl font-bold text-slate-900">Terms &amp; Conditions</h1>
      <p className="mt-2 text-sm text-slate-500">Effective Date: November 2026 &bull; https://psr.bd</p>
      <div className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700">
        <p>
          PSR.BD provides educational tax compliance guides, Section 104 / Section 264 calculators,
          and practice management software aligned with the Income Tax Act 2023 of Bangladesh.
        </p>
        <p>
          Automated calculator outputs are informational estimates and do not constitute formal legal
          representation unless engaged directly with a licensed tax practitioner. Official tax filings
          and PSR verification are governed by the National Board of Revenue (NBR).
        </p>
      </div>
      <p className="mt-6 text-sm">
        <Link href="/contact" className="font-semibold text-emerald-700 underline">Contact Us →</Link>
      </p>
    </main>
  );
}
