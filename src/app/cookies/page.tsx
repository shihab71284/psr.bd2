import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cookie Policy | PSR.BD",
  description:
    "Cookie Policy for PSR.BD — essential authentication cookies, Google Analytics 4 (G-7R4Z3777T7), and consent controls.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 text-slate-900">
      <h1 className="text-3xl font-bold text-slate-900">Cookie Policy (কুকি নীতিমালা)</h1>
      <p className="mt-2 text-sm text-slate-500">Effective Date: November 2026 &bull; https://psr.bd</p>
      <div className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700">
        <p>
          <strong>Essential Cookies (`btcp_session` &amp; `psr_cookie_consent`):</strong> Required for
          authenticated chamber sessions and remembering your cookie consent preference.
        </p>
        <p>
          <strong>Analytics Cookies (Google Analytics 4 — `G-7R4Z3777T7`):</strong> Used to understand
          aggregate usage of our tax calculators and legal guides so we can improve platform reliability.
        </p>
        <p>
          You may accept all cookies or restrict to essential cookies only via our consent banner, or
          manage cookies directly in your browser settings.
        </p>
      </div>
      <p className="mt-6 text-sm">
        <Link href="/privacy" className="font-semibold text-emerald-700 underline">Privacy Policy →</Link>
      </p>
    </main>
  );
}
