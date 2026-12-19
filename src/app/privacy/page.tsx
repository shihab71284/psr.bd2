import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | PSR.BD",
  description:
    "Privacy Policy for PSR.BD — how we protect client e-TIN, tax simulation data, session cookies, and analytics.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 text-slate-900">
      <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
      <p className="mt-2 text-sm text-slate-500">Effective Date: November 2026 &bull; https://psr.bd</p>
      <div className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700">
        <p>
          PSR.BD respects taxpayer and client confidentiality. Public tax calculators and Section 104
          Audit Shield simulations run locally in your browser without storing personal TIN or income records.
        </p>
        <p>
          Authenticated chamber accounts use encrypted HTTP-only session cookies (`btcp_session`) solely
          to maintain secure sign-in. Aggregated site usage is measured via Google Analytics 4 (`G-7R4Z3777T7`)
          without transmitting personally identifiable tax data.
        </p>
        <h2 className="font-semibold text-slate-900">Advertising cookies</h2>
        <p>
          Third parties, including Google, use cookies to serve ads based on your prior visits to
          this website and other websites. Google&apos;s use of advertising cookies enables it and
          its partners to serve ads to you based on your visit to this site and/or other sites on
          the Internet. You may opt out of personalised advertising by visiting{" "}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-emerald-700 underline">Google Ads Settings</a>.
        </p>
        <p>
          For privacy requests, contact <a href="mailto:support@psr.bd" className="text-emerald-700 underline">support@psr.bd</a>.
        </p>
      </div>
      <p className="mt-6 text-sm">
        <Link href="/cookies" className="font-semibold text-emerald-700 underline">Cookie Policy →</Link>
      </p>
    </main>
  );
}
