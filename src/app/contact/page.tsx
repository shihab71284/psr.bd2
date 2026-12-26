import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Us | PSR.BD — Chittagong Tax Chamber",
  description:
    "Contact PSR.BD / BTCP Tax Compliance Chamber at 114, Alkaran, GPO, Kotowali, Chittagong, 4000. Phone: +8801578367800, Email: support@psr.bd.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 text-slate-900">
      <h1 className="text-3xl font-bold text-slate-900">Contact Us (যোগাযোগ)</h1>
      <div className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700">
        <p><strong>Chamber Address:</strong> 114, Alkaran, GPO, Kotowali, Chittagong, 4000, Bangladesh</p>
        <p><strong>Phone / WhatsApp:</strong> +8801578-367800</p>
        <p><strong>Email:</strong> support@psr.bd</p>
        <p><strong>Hours:</strong> Saturday – Thursday, 09:30 AM – 07:30 PM (Friday Closed)</p>
      </div>
      <p className="mt-6 text-sm">
        <Link href="/" className="font-semibold text-emerald-700 underline">← হোমপেজে ফিরে যান</Link>
        {" · "}
        <Link href="/psr-guide" className="font-semibold text-emerald-700 underline">PSR সম্পূর্ণ গাইড</Link>
        {" · "}
        <Link href="/knowledge-base" className="font-semibold text-emerald-700 underline">জ্ঞানভান্ডার</Link>
        {" · "}
        <Link href="/about" className="font-semibold text-emerald-700 underline">আমাদের সম্পর্কে</Link>
        {" · "}
        <Link href="/compare/bdtax-taxmate-alternative" className="font-semibold text-emerald-700 underline">BDTax/Taxmate তুলনা</Link>
      </p>
    </main>
  );
}
