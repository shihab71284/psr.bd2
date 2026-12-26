import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { KNOWLEDGE_ARTICLES } from "@/lib/content";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = KNOWLEDGE_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "নিবন্ধ পাওয়া যায়নি | BTCP" };
  return {
    title: `${article.titleBn} | BTCP — PSR.BD`,
    description: article.summaryBn,
    keywords: [article.titleBn, article.categoryBn, "আয়কর আইন ২০২৩", "পিএসআর সনদ", "ট্যাক্স কমপ্লায়েন্স", "psr.bd"],
    alternates: { canonical: `https://psr.bd/knowledge-base/${article.slug}` },
    openGraph: {
      title: `${article.titleBn} | BTCP — PSR.BD`,
      description: article.summaryBn,
      url: `https://psr.bd/knowledge-base/${article.slug}`,
      siteName: "BTCP — PSR.BD",
      images: [{ url: "https://psr.bd/og-image.svg", width: 1200, height: 630, alt: article.titleBn }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${article.titleBn} | BTCP — PSR.BD`,
      description: article.summaryBn,
      images: ["https://psr.bd/og-image.svg"],
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = KNOWLEDGE_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();
  const quickAnswer = article.quickAnswerBn ?? article.summaryBn;
  const related = KNOWLEDGE_ARTICLES.filter((a) => a.slug !== article.slug);
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.titleBn,
    description: article.summaryBn,
    inLanguage: "bn",
    dateModified: ["e-return-password-reset-otp-problem", "revised-return-section-180", "zero-return-psr-trade-licence-renewal", "return-verify-psr-check-online"].includes(article.slug) ? "2026-12-26" : article.slug === "individual-return-guide" ? "2026-12-24" : "2026-12-21",
    author: { "@type": "Person", name: "S M Sihabul Islam" },
    reviewedBy: { "@type": "Person", name: "S M Sihabul Islam" },
    publisher: { "@type": "Organization", "@id": "https://psr.bd/#localbusiness", name: "BTCP — PSR.BD", url: "https://psr.bd/" },
    mainEntityOfPage: `https://psr.bd/knowledge-base/${article.slug}`,
  };
  const faqJsonLd = article.faqBn?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        inLanguage: "bn",
        mainEntity: article.faqBn.map((f) => ({
          "@type": "Question",
          name: f.qBn,
          acceptedAnswer: { "@type": "Answer", text: f.aBn },
        })),
      }
    : null;
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      {faqJsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      ) : null}
      <Link href="/knowledge-base" className="text-sm font-medium text-emerald-700 hover:underline">← জ্ঞানভান্ডারে ফিরে যান</Link>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">{article.categoryBn}</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">{article.titleBn}</h1>
        <p className="mt-2 text-xs text-slate-500">
          সর্বশেষ হালনাগাদ: {["e-return-password-reset-otp-problem", "revised-return-section-180", "zero-return-psr-trade-licence-renewal", "return-verify-psr-check-online"].includes(article.slug) ? <time dateTime="2026-12-26">২৬ ডিসেম্বর ২০২৬</time> : article.slug === "individual-return-guide" ? <time dateTime="2026-12-24">২৪ ডিসেম্বর ২০২৬</time> : <time dateTime="2026-12-21">২১ ডিসেম্বর ২০২৬</time>} · পর্যালোচনা: S M Sihabul Islam
        </p>
      </div>
      <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
        <h2 className="text-base font-semibold text-emerald-900">সংক্ষেপে উত্তর</h2>
        <p className="mt-2 leading-relaxed text-slate-700">{quickAnswer}</p>
      </section>
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        {article.bodyBn.map((p, i) => (
          <p key={i} className="leading-relaxed text-slate-700">{p}</p>
        ))}
        {article.tablesBn?.map((table, ti) => (
          <figure key={ti} className="overflow-x-auto pt-2">
            <figcaption className="mb-2 text-sm font-semibold text-slate-900">{table.captionBn}</figcaption>
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr>
                  {table.headersBn.map((h, hi) => (
                    <th key={hi} className="border border-slate-200 bg-slate-50 px-3 py-2 text-left font-semibold text-slate-900">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rowsBn.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td key={ci} className="border border-slate-200 px-3 py-2 text-slate-700">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </figure>
        ))}
      </div>
      {article.faqBn?.length ? (
        <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">সাধারণ প্রশ্নোত্তর</h2>
          {article.faqBn.map((f, i) => (
            <div key={i}>
              <h3 className="font-medium text-slate-900">{f.qBn}</h3>
              <p className="mt-1 leading-relaxed text-slate-700">{f.aBn}</p>
            </div>
          ))}
        </section>
      ) : null}
      <nav aria-label="সম্পর্কিত গাইড ও টুল" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900">সম্পর্কিত গাইড ও টুল</h2>
        <ul className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
          <li><Link href="/psr-guide" className="text-emerald-700 hover:underline">PSR সম্পূর্ণ গাইড (পিলার পেজ)</Link></li>
          <li><Link href="/calculators" className="text-emerald-700 hover:underline">ফ্রি ট্যাক্স ক্যালকুলেটর</Link></li>
          <li><Link href="/guides/a-challan-sonali-bank-e-challan-guide" className="text-emerald-700 hover:underline">এ-চালান ও সোনালী ব্যাংক ই-চালান গাইড</Link></li>
          <li><Link href="/deadlines" className="text-emerald-700 hover:underline">জাতীয় কর সময়সীমা ক্যালেন্ডার</Link></li>
          <li><Link href="/knowledge-base" className="text-emerald-700 hover:underline">সকল জ্ঞানভান্ডার আর্টিকেল</Link></li>
          {related.map((a) => (
            <li key={a.slug}>
              <Link href={`/knowledge-base/${a.slug}`} className="text-emerald-700 hover:underline">{a.titleBn}</Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-slate-500">
          ঠিকানা: 114, Alkaran, GPO, Kotowali, Chittagong, 4000 · ফোন:{" "}
          <a href="tel:+8801578367800" className="hover:text-emerald-700">+8801578-367800</a>
        </p>
      </nav>
      <p className="text-xs text-slate-400">* এই তথ্য শুধুমাত্র সাধারণ নির্দেশনার জন্য এবং তা আইনি পরামর্শ হিসেবে বিবেচিত হবে না। নির্দিষ্ট ক্ষেত্রে সর্বশেষ এনবিআর প্রজ্ঞাপন ও বিশেষজ্ঞ মতামত যাচাই করুন।</p>
    </div>
  );
}
