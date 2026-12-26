import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | PSR.BD — Bangladesh Tax Compliance Platform",
  description:
    "About BTCP / PSR.BD — built by tax lawyers and legal-tech engineers in Chittagong for Income Tax Act 2023 Section 264 PSR, Section 104 Audit Shield, and chamber management.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 text-slate-900">
      <h1 className="text-3xl font-bold text-slate-900">About PSR.BD (BTCP)</h1>
      <p className="mt-4 text-base leading-relaxed text-slate-700">
        <strong>PSR.BD (Bangladesh Tax Compliance Platform)</strong> হলো বাংলাদেশের আয়কর আইন ২০২৩
        অনুযায়ী করদাতা, ব্যবসায়ী ও কর আইনজীবীদের জন্য নির্মিত একটি সমন্বিত কমপ্লায়েন্স ও লিগ্যাল-টেক প্ল্যাটফর্ম।
      </p>
      <div className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700">
        <p>
          <strong>আমাদের লক্ষ্য:</strong> আয়কর আইন ২০২৩-এর ধারা ২৬৪ (৪৩টি সেবায় বাধ্যতামূলক PSR),
          ধারা ১০৪ (১৫% গ্রোথ অডিট শিল্ড), এবং ধারা ১৬৬ (হিসাব খাতা ও ক্যাশ লোন কমপ্লায়েন্স) সম্পর্কে
          সহজ ও নির্ভুল ডিজিটাল টুল সবার জন্য উন্মুক্ত করা।
        </p>
        <p>
          <strong>প্রতিষ্ঠাতা ও চেম্বার:</strong> এস এম শিহাবুল ইসলাম &bull; ১১৪, আলকরণ, জিপিও, কোতোয়ালি, চট্টগ্রাম-৪০০০।
        </p>
      </div>
      <div className="mt-6 flex gap-4 text-sm font-semibold text-emerald-700">
        <Link href="/psr-guide" className="underline">PSR সম্পূর্ণ গাইড</Link>
        <Link href="/knowledge-base" className="underline">জ্ঞানভান্ডার</Link>
        <Link href="/compare/bdtax-taxmate-alternative" className="underline">BDTax/Taxmate তুলনা</Link>
        <Link href="/contact" className="underline">Contact Us</Link>
        <Link href="/privacy" className="underline">Privacy Policy</Link>
        <Link href="/terms" className="underline">Terms &amp; Conditions</Link>
        <Link href="/cookies" className="underline">Cookie Policy</Link>
      </div>
    </main>
  );
}
