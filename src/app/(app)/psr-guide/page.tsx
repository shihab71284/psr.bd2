import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "PSR সম্পূর্ণ গাইড: পিএসআর কী, কোথায় লাগে, কীভাবে পাবেন | BTCP — PSR.BD",
  description:
    "পিএসআর (Proof of Submission of Return) সম্পূর্ণ গাইড: ধারা ২৬৪ অনুযায়ী কোথায় লাগে, ই-রিটার্ন দাখিল করে কীভাবে পাবেন ও ডাউনলোড করবেন, যাচাই, টিন সনদের সঙ্গে পার্থক্য এবং সংশ্লিষ্ট সব গাইড ও ক্যালকুলেটর এক পেজে।",
  keywords: ["PSR", "পিএসআর", "Proof of Submission of Return", "ধারা ২৬৪", "ই-রিটার্ন দাখিল", "psr.bd"],
  alternates: { canonical: "https://psr.bd/psr-guide" },
  openGraph: {
    title: "PSR সম্পূর্ণ গাইড | BTCP — PSR.BD",
    description: "পিএসআর কী, কোথায় লাগে, কীভাবে পাবেন ও যাচাই করবেন — সংশ্লিষ্ট গাইডসহ এক পেজে।",
    url: "https://psr.bd/psr-guide",
    siteName: "BTCP — PSR.BD",
    images: [{ url: "https://psr.bd/og-image.svg", width: 1200, height: 630, alt: "PSR সম্পূর্ণ গাইড" }],
  },
  twitter: { card: "summary_large_image", title: "PSR সম্পূর্ণ গাইড | BTCP — PSR.BD", images: ["https://psr.bd/og-image.svg"] },
};

const CLUSTER = [
  { href: "/knowledge-base/individual-return-guide", title: "আয়কর রিটার্ন দাখিল ২০২৬-২৭: ব্যক্তি করদাতার সম্পূর্ণ গাইড", note: "করমুক্ত সীমা ৪,০০,০০০ টাকা, স্ল্যাব, ই-রিটার্নের ধাপ ও উদাহরণ — পিএসআর পাওয়ার প্রথম ধাপ।" },
  { href: "/knowledge-base/psr-certificate-section-264", title: "পিএসআর (PSR) কী: ধারা ২৬৪ অনুযায়ী কোথায় লাগে", note: "২০ লাখ টাকার বেশি ব্যাংক ঋণ, ট্রেড লাইসেন্স নবায়ন, জমি-ফ্ল্যাট রেজিস্ট্রিসহ তালিকাভুক্ত সেবা; ১২টি ক্ষেত্রে টিন সনদই যথেষ্ট।" },
  { href: "/knowledge-base/psr-for-bank-loan-bangladesh", title: "ব্যাংক ঋণের জন্য পিএসআর", note: "ঋণ নেওয়া বা নবায়নের সময় কোন করবর্ষের পিএসআর দেখাতে হয়।" },
  { href: "/knowledge-base/psr-for-land-registration-bd", title: "জমি-ফ্ল্যাট রেজিস্ট্রির জন্য পিএসআর", note: "শহর এলাকায় দলিল রেজিস্ট্রির আগে পিএসআর প্রস্তুত রাখুন।" },
  { href: "/knowledge-base/minimum-tax-bangladesh-2026", title: "ন্যূনতম কর ২০২৬-২৭", note: "সারা দেশে ৫,০০০ টাকা; প্রথমবার রিটার্নে ১,০০০ টাকা।" },
  { href: "/knowledge-base/investment-tax-rebate-calculation", title: "বিনিয়োগ কর রেয়াতের হিসাব", note: "করযোগ্য আয়ের ৩%, বিনিয়োগের ১০% ও ৭,৫০,০০০ টাকার মধ্যে সবচেয়ে কমটি।" },
  { href: "/knowledge-base/late-return-penalty-section-266", title: "দেরিতে রিটার্ন দিলে বাড়তি কর", note: "জানুয়ারি–মার্চে ২% (কমপক্ষে ৩,০০০ টাকা), এপ্রিল–জুনে ৫% (কমপক্ষে ৫,০০০ টাকা)।" },
  { href: "/knowledge-base/tds-source-tax-adjustment-bd", title: "উৎসে কর (TDS) সমন্বয়", note: "পিএসআর না থাকলে উৎসে কর ৫০% বেশি হারে কাটা হয় — যেমন ব্যাংক মুনাফায় ১০%-এর বদলে ১৫%।" },
  { href: "/knowledge-base/sanchaypatra-tax-deduction-rules", title: "সঞ্চয়পত্রের কর কর্তনের নিয়ম", note: "১০ লাখ টাকার বেশি সঞ্চয়পত্র/এফডিআরে পিএসআর লাগে।" },
  { href: "/guides/a-challan-sonali-bank-e-challan-guide", title: "এ-চালান ও সোনালী ব্যাংক ই-চালান গাইড", note: "রিটার্নের বাকি কর পরিশোধের ধাপে ধাপে নিয়ম।" },
  { href: "/knowledge-base/zero-return-psr-trade-licence-renewal", title: "ট্রেড লাইসেন্স নবায়নে PSR ও জিরো রিটার্ন", note: "নতুন লাইসেন্সে টিন সনদ, নবায়নে পিএসআর; আয় কম হলেও জিরো রিটার্নে বৈধ পিএসআর।" },
  { href: "/knowledge-base/return-verify-psr-check-online", title: "রিটার্ন জমা হয়েছে কি না অনলাইনে যাচাই", note: "লগইন ছাড়াই Return Verify/PSR পেজে টিন ও করবর্ষ দিয়ে চেক করুন।" },
  { href: "/knowledge-base/e-return-password-reset-otp-problem", title: "ই-রিটার্ন পাসওয়ার্ড রিসেট ও OTP সমস্যা", note: "Forgot Password দিয়ে OTP-তে নতুন পাসওয়ার্ড; OTP না এলে করণীয়।" },
  { href: "/knowledge-base/revised-return-section-180", title: "রিটার্নে ভুল হলে সংশোধিত রিটার্ন (ধারা ১৮০)", note: "১৮০ দিনের মধ্যে একবার, লিখিত কারণসহ সংশোধনের নিয়ম।" },
  { href: "/calculators", title: "ফ্রি ট্যাক্স ক্যালকুলেটর", note: "রিটার্ন দেওয়ার আগে নিজের করের হিসাব যাচাই করুন।" },
  { href: "/deadlines", title: "জাতীয় কর সময়সীমা ক্যালেন্ডার", note: "কোন তারিখের মধ্যে দিলে রেয়াত, কখন থেকে বাড়তি কর।" },
];

const FAQ = [
  { q: "পিএসআর (PSR) কীভাবে পাব?", a: "আলাদা আবেদন লাগে না। etaxnbr.gov.bd-তে ই-রিটার্ন জমা দিলেই প্রাপ্তিস্বীকারপত্র ও কর সনদ তৈরি হয় — সেই প্রাপ্তিস্বীকারপত্রই পিএসআর। পরে Tax record মেনু থেকে যেকোনো সময় ডাউনলোড করা যায়।" },
  { q: "কোন করবর্ষের পিএসআর দেখাতে হয়?", a: "সাধারণত সর্বশেষ করবর্ষের পিএসআর দেখাতে হয়। তাই ঋণ, লাইসেন্স নবায়ন বা রেজিস্ট্রির কাজ সামনে থাকলে আগেভাগে চলতি করবর্ষের রিটার্ন দিয়ে রাখুন; ৩১ ডিসেম্বর ২০২৬-এর মধ্যে দিলে বাড়তি কর লাগবে না।" },
  { q: "পিএসআর কীভাবে যাচাই করা হয়?", a: "ব্যাংক ও অফিস এনবিআরের Return Verify পেজে টিন ও করবর্ষ বসিয়ে যাচাই করতে পারে — লগইন লাগে না। নাম, টিন ও করবর্ষ মিললেই পিএসআর বৈধ।" },
  { q: "আয় করমুক্ত সীমার নিচে হলেও কি পিএসআর পাওয়া যায়?", a: "হ্যাঁ। শূন্য-কর (জিরো) রিটার্ন দাখিল করেও বৈধ পিএসআর পাওয়া যায়।" },
  { q: "টিন সনদ থাকলেই কি পিএসআর লাগবে না?", a: "ধারা ২৬৪-এর ১২টি ক্ষেত্রে (যেমন প্রথমবার ট্রেড লাইসেন্স, ক্রেডিট কার্ড) টিন সনদই যথেষ্ট। বাকি তালিকাভুক্ত সেবায় — যেমন ২০ লাখ টাকার বেশি ব্যাংক ঋণ বা ট্রেড লাইসেন্স নবায়নে — পিএসআর লাগে।" },
  { q: "ট্রেড লাইসেন্স নবায়নে কি পিএসআর লাগবেই?", a: "হ্যাঁ, সিটি কর্পোরেশন/পৌরসভায় নবায়নে সর্বশেষ করবর্ষের পিএসআর লাগে; প্রথমবার নতুন লাইসেন্সে টিন সনদই যথেষ্ট। আয় কম হলে জিরো রিটার্ন দিয়েও বৈধ পিএসআর পাওয়া যায়।" },
  { q: "রিটার্ন জমা হয়েছে কি না অনলাইনে কীভাবে যাচাই করব?", a: "etaxnbr.gov.bd-র ReturnVerify/PSR পেজে টিন ও করবর্ষ বসিয়ে Verify চাপলেই লগইন ছাড়াই ফল দেখা যায়। প্রাপ্তিস্বীকারপত্র ডাউনলোড করতে লগইন করে Tax record মেনুতে যান।" },
  { q: "ই-রিটার্ন পাসওয়ার্ড ভুলে গেলে কী করব?", a: "লগইন পেজে Forgot Password-এ ক্লিক করে টিন ও নিবন্ধিত মোবাইলে আসা OTP দিয়ে নতুন পাসওয়ার্ড সেট করুন। নতুন করে রেজিস্ট্রেশন করবেন না।" },
  { q: "রিটার্নে ভুল হলে সংশোধন করা যায় কি?", a: "হ্যাঁ, ধারা ১৮০ অনুযায়ী মূল রিটার্নের ১৮০ দিনের মধ্যে একবার, লিখিত কারণসহ সংশোধিত রিটার্ন দেওয়া যায়; বাড়তি কর হলে পরিশোধ করতে হয়।" },
];

export default function PsrGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "PSR সম্পূর্ণ গাইড: পিএসআর কী, কোথায় লাগে, কীভাবে পাবেন ও যাচাই করবেন",
        description: metadata.description,
        inLanguage: "bn",
        dateModified: "2026-12-26",
        author: { "@type": "Person", name: "S M Sihabul Islam" },
        reviewedBy: { "@type": "Person", name: "S M Sihabul Islam" },
        publisher: { "@type": "Organization", "@id": "https://psr.bd/#localbusiness", name: "BTCP — PSR.BD", url: "https://psr.bd/" },
        mainEntityOfPage: "https://psr.bd/psr-guide",
      },
      {
        "@type": "FAQPage",
        inLanguage: "bn",
        mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "ItemList",
        name: "PSR ও রিটার্ন দাখিল: সংশ্লিষ্ট গাইড ও টুল",
        itemListElement: CLUSTER.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.title, url: `https://psr.bd${c.href}` })),
      },
    ],
  };
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/knowledge-base" className="text-sm font-medium text-emerald-700 hover:underline">← জ্ঞানভান্ডারে ফিরে যান</Link>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">পিএসআর সম্পূর্ণ গাইড</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">PSR সম্পূর্ণ গাইড: পিএসআর কী, কোথায় লাগে, কীভাবে পাবেন</h1>
        <p className="mt-2 text-xs text-slate-500">সর্বশেষ হালনাগাদ: <time dateTime="2026-12-26">২৬ ডিসেম্বর ২০২৬</time> · পর্যালোচনা: S M Sihabul Islam</p>
      </div>
      <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
        <h2 className="text-base font-semibold text-emerald-900">সংক্ষেপে উত্তর</h2>
        <p className="mt-2 leading-relaxed text-slate-700">
          পিএসআর (Proof of Submission of Return) আলাদা করে আবেদন করে নেওয়ার সনদ নয় — রিটার্ন দাখিল করলেই যে প্রাপ্তিস্বীকারপত্র পাওয়া যায়, সেটিই পিএসআর। আয়কর আইন ২০২৩-এর ধারা ২৬৪ অনুযায়ী ২০ লাখ টাকার বেশি ব্যাংক ঋণ, ট্রেড লাইসেন্স নবায়ন, জমি-ফ্ল্যাট রেজিস্ট্রি ও ১০ লাখ টাকার বেশি এফডিআর/সঞ্চয়পত্রসহ তালিকাভুক্ত সেবায় সর্বশেষ করবর্ষের পিএসআর লাগে; ১২টি ক্ষেত্রে শুধু টিন সনদই যথেষ্ট। পিএসআর না থাকলে উৎসে কর ৫০% বেশি হারে কাটা হয়। এই পেজ থেকে রিটার্ন গাইড, ধারা ২৬৪-এর বিস্তারিত, ক্যালকুলেটর ও চালান গাইড — সব এক জায়গায় পাবেন।
        </p>
      </section>
      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">ধাপে ধাপে: পিএসআর হাতে পাওয়া</h2>
        <ol className="list-decimal space-y-2 pl-5 leading-relaxed text-slate-700">
          <li>e-TIN না থাকলে এনবিআরের ই-টিন সিস্টেমে (incometax.gov.bd) বিনামূল্যে ১২ সংখ্যার টিন নিন — নিজের এনআইডিতে নিবন্ধিত মোবাইল সিম লাগবে।</li>
          <li>etaxnbr.gov.bd-তে টিন ও মোবাইল নম্বর দিয়ে নিবন্ধন করে ওটিপি যাচাই করুন, করবর্ষ বেছে আয়-বিনিয়োগের তফসিল পূরণ করুন।</li>
          <li>উৎসে কাটা কর মিলিয়ে বাকি কর থাকলে এ-চালান/অনলাইন পেমেন্টে পরিশোধ করে রিটার্ন জমা দিন।</li>
          <li>প্রাপ্তিস্বীকারপত্র ও কর সনদ সংরক্ষণ করুন — প্রাপ্তিস্বীকারপত্রই আপনার পিএসআর; পরে Tax record মেনু থেকে আবার ডাউনলোড করা যায়।</li>
          <li>সেবা নেওয়ার সময় সর্বশেষ করবর্ষের পিএসআর দেখান; প্রতিষ্ঠান Return Verify পেজে টিন ও করবর্ষ দিয়ে যাচাই করতে পারবে।</li>
        </ol>
      </section>
      <nav aria-label="PSR ক্লাস্টার: সংশ্লিষ্ট গাইড ও টুল" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">সংশ্লিষ্ট গাইড ও টুল (ক্লাস্টার ম্যাপ)</h2>
        <ul className="mt-3 space-y-3">
          {CLUSTER.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="font-medium text-emerald-700 hover:underline">{c.title}</Link>
              <p className="text-sm text-slate-600">{c.note}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-slate-500">
          ঠিকানা: 114, Alkaran, GPO, Kotowali, Chittagong, 4000 · ফোন:{" "}
          <a href="tel:+8801578367800" className="hover:text-emerald-700">+8801578-367800</a>
        </p>
      </nav>
      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">সাধারণ প্রশ্নোত্তর</h2>
        {FAQ.map((f) => (
          <div key={f.q}>
            <h3 className="font-medium text-slate-900">{f.q}</h3>
            <p className="mt-1 leading-relaxed text-slate-700">{f.a}</p>
          </div>
        ))}
      </section>
      <p className="text-xs text-slate-400">* এই তথ্য শুধুমাত্র সাধারণ নির্দেশনার জন্য এবং তা আইনি পরামর্শ হিসেবে বিবেচিত হবে না। নির্দিষ্ট ক্ষেত্রে সর্বশেষ এনবিআর প্রজ্ঞাপন ও বিশেষজ্ঞ মতামত যাচাই করুন।</p>
    </div>
  );
}
